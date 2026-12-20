import type { APIRoute } from "astro";
import { Effect, Layer, Schema } from "effect";
import { LOCALES } from "../../../i18n/registry";
import { getAllMessageKeys, getStaticMessages, hashSourceText } from "../../../i18n/translator";
import type { Locale } from "../../../i18n/types";
import { LocaleSchema } from "../../../lib/agent/schema";
import { SqlDriverTag } from "../../../lib/db/driver";
import {
  applyI18nMutations,
  buildAdminI18nRows,
  listAllI18nOverrides,
} from "../../../lib/db/i18nRepo";
import { resolveSqlDriver } from "../../../lib/db/runtime";
import { PayloadTooLargeError, readJsonWithLimit } from "../../../lib/security/requestGuard";
import { readServerEnv } from "../../../lib/server/env";

const SaveEntriesSchema = Schema.Struct({
  entries: Schema.Array(
    Schema.Struct({
      key: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(80)),
      locale: LocaleSchema,
      value: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(1200)),
    }),
  ).pipe(Schema.minItems(1), Schema.maxItems(100)),
});

const DeleteEntrySchema = Schema.Struct({
  key: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(80)),
  locale: LocaleSchema,
});

export const GET: APIRoute = async ({ locals }) => {
  const driver = await resolveSqlDriver(readServerEnv(locals));
  const overrides = await Effect.runPromise(
    listAllI18nOverrides().pipe(Effect.provide(Layer.succeed(SqlDriverTag, driver))),
  );
  return Response.json({ locales: LOCALES, rows: buildAdminI18nRows(overrides) });
};

export const POST: APIRoute = async ({ request, locals }) => {
  let raw: unknown;
  try {
    raw = await readJsonWithLimit(request, 32_768);
  } catch (err) {
    const status = err instanceof PayloadTooLargeError ? 413 : 400;
    return Response.json(
      { error: status === 413 ? "Payload too large" : "Invalid payload" },
      { status },
    );
  }
  const decoded = Effect.runSync(
    Effect.either(Schema.decodeUnknown(SaveEntriesSchema)(raw, { onExcessProperty: "error" })),
  );
  if (decoded._tag === "Left") {
    return Response.json({ error: "Invalid i18n entries payload" }, { status: 400 });
  }

  const knownKeys = new Set(getAllMessageKeys());
  if (decoded.right.entries.some((e) => !knownKeys.has(e.key))) {
    return Response.json({ error: "Unknown i18n key" }, { status: 400 });
  }

  const enBase = getStaticMessages("en");
  const batchEn = new Map(
    decoded.right.entries.filter((e) => e.locale === "en").map((e) => [e.key, e.value]),
  );

  const driver = await resolveSqlDriver(readServerEnv(locals));
  const layer = Layer.succeed(SqlDriverTag, driver);
  const saved = await Effect.runPromise(
    Effect.gen(function* () {
      const existing = yield* listAllI18nOverrides();
      const existingEn = new Map(
        existing.filter((o) => o.locale === "en").map((o) => [o.key, o.value]),
      );
      const upserts: { key: string; locale: Locale; value: string; sourceHash: string }[] = [];
      const deletes: { key: string; locale: Locale }[] = [];

      for (const entry of decoded.right.entries) {
        const staticVal = getStaticMessages(entry.locale)[entry.key];
        if (staticVal !== undefined && entry.value === staticVal) {
          deletes.push({ key: entry.key, locale: entry.locale });
          continue;
        }
        const effectiveEn =
          batchEn.get(entry.key) ?? existingEn.get(entry.key) ?? enBase[entry.key] ?? entry.value;
        upserts.push({
          key: entry.key,
          locale: entry.locale,
          value: entry.value,
          sourceHash: hashSourceText(effectiveEn),
        });
      }
      yield* applyI18nMutations(upserts, deletes);
      return upserts.length + deletes.length;
    }).pipe(Effect.provide(layer)),
  );
  return Response.json({ ok: true, saved });
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  let raw: unknown;
  try {
    raw = await readJsonWithLimit(request, 1024);
  } catch (err) {
    const status = err instanceof PayloadTooLargeError ? 413 : 400;
    return Response.json(
      { error: status === 413 ? "Payload too large" : "Invalid payload" },
      { status },
    );
  }
  const decoded = Effect.runSync(
    Effect.either(Schema.decodeUnknown(DeleteEntrySchema)(raw, { onExcessProperty: "error" })),
  );
  if (decoded._tag === "Left") {
    return Response.json({ error: "Invalid delete payload" }, { status: 400 });
  }
  const { key, locale } = decoded.right;
  const staticVal = getStaticMessages(locale)[key] ?? "";
  const driver = await resolveSqlDriver(readServerEnv(locals));
  await Effect.runPromise(
    applyI18nMutations([], [{ key, locale }]).pipe(
      Effect.provide(Layer.succeed(SqlDriverTag, driver)),
    ),
  );
  return Response.json({ ok: true, value: staticVal });
};
