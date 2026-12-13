import type { APIRoute } from "astro";
import { Effect, Layer, Schema } from "effect";
import { hashSourceText } from "../../../i18n/translator";
import { TranslateBatchRequestSchema } from "../../../lib/agent/schema";
import { translateEntriesBatch } from "../../../lib/agent/translator";
import { incrementDailyCounter } from "../../../lib/db/auditRepo";
import { SqlDriverTag } from "../../../lib/db/driver";
import { upsertI18nEntries } from "../../../lib/db/i18nRepo";
import { resolveSqlDriver } from "../../../lib/db/runtime";
import { readJsonWithLimit } from "../../../lib/security/requestGuard";
import { buildProviderConfigs, readServerEnv } from "../../../lib/server/env";

const AdminTranslatePayloadSchema = Schema.Struct({
  ...TranslateBatchRequestSchema.fields,
  persist: Schema.optional(Schema.Boolean),
});

export const POST: APIRoute = async ({ request, locals }) => {
  let raw: unknown;
  try {
    raw = await readJsonWithLimit(request, 12_288);
  } catch {
    return Response.json({ error: "Payload too large or invalid JSON" }, { status: 400 });
  }

  const decoded = Effect.runSync(
    Effect.either(
      Schema.decodeUnknown(AdminTranslatePayloadSchema)(raw, { onExcessProperty: "error" }),
    ),
  );
  if (decoded._tag === "Left") {
    return Response.json({ error: "Invalid translation batch schema" }, { status: 400 });
  }

  const body = decoded.right;
  const env = readServerEnv(locals);
  const driver = await resolveSqlDriver(env);
  const layer = Layer.succeed(SqlDriverTag, driver);

  const cap = Number(env.DAILY_LLM_CALL_CAP ?? "1000");
  const count = await Effect.runPromise(
    incrementDailyCounter("llm_calls").pipe(Effect.provide(layer)),
  );
  if (Number.isFinite(cap) && count > cap) {
    return Response.json({ error: "Daily LLM budget cap reached" }, { status: 429 });
  }

  const result = await Effect.runPromise(
    Effect.either(
      translateEntriesBatch(
        body.entries,
        body.sourceLocale,
        body.targetLocale,
        buildProviderConfigs(env),
      ),
    ),
  );

  if (result._tag === "Left") {
    return Response.json({ error: result.left.message }, { status: 502 });
  }

  if (body.persist) {
    const toSave = Object.entries(result.right.translated).map(([key, value]) => ({
      key,
      locale: body.targetLocale,
      value,
      sourceHash: hashSourceText(body.entries[key] ?? value),
    }));
    await Effect.runPromise(upsertI18nEntries(toSave).pipe(Effect.provide(layer)));
  }

  return Response.json({
    ok: true,
    provider: result.right.provider,
    translated: result.right.translated,
  });
};
