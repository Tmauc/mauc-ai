import type { APIRoute } from "astro";
import { Effect, Layer, Schema } from "effect";
import { getAllMessageKeys, hashSourceText } from "../../../i18n/translator";
import { TranslateBatchRequestSchema } from "../../../lib/agent/schema";
import { translateEntriesBatch } from "../../../lib/agent/translator";
import { reserveDailyBudget } from "../../../lib/db/auditRepo";
import { SqlDriverTag } from "../../../lib/db/driver";
import { applyI18nMutations } from "../../../lib/db/i18nRepo";
import { resolveSqlDriver } from "../../../lib/db/runtime";
import { PayloadTooLargeError, readJsonWithLimit } from "../../../lib/security/requestGuard";
import { buildProviderConfigs, parseDailyCap, readServerEnv } from "../../../lib/server/env";

const AdminTranslatePayloadSchema = Schema.Struct({
  ...TranslateBatchRequestSchema.fields,
  persist: Schema.optional(Schema.Boolean),
});

export const POST: APIRoute = async ({ request, locals }) => {
  let raw: unknown;
  try {
    raw = await readJsonWithLimit(request, 12_288);
  } catch (err) {
    const status = err instanceof PayloadTooLargeError ? 413 : 400;
    return Response.json(
      { error: status === 413 ? "Payload too large" : "Invalid JSON payload" },
      { status },
    );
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
  const keys = Object.keys(body.entries);
  const knownKeys = new Set(getAllMessageKeys());
  if (keys.length === 0 || keys.length > 25 || keys.some((k) => !knownKeys.has(k))) {
    return Response.json({ error: "Invalid translation keys or batch size" }, { status: 400 });
  }

  const env = readServerEnv(locals);
  const cap = parseDailyCap(env.DAILY_LLM_CALL_CAP, 1000);
  if (cap < 1) {
    return Response.json({ error: "Daily LLM budget cap is misconfigured" }, { status: 503 });
  }

  const driver = await resolveSqlDriver(env);
  const layer = Layer.succeed(SqlDriverTag, driver);

  const budget = await Effect.runPromise(
    reserveDailyBudget("llm_calls", cap).pipe(Effect.provide(layer)),
  );
  if (!budget.allowed) {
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
    console.error("Admin translation failed", result.left.message);
    return Response.json({ error: "Translation failed" }, { status: 502 });
  }

  if (body.persist) {
    const toSave = Object.entries(result.right.translated).map(([key, value]) => ({
      key,
      locale: body.targetLocale,
      value,
      sourceHash: hashSourceText(body.entries[key] ?? value),
    }));
    await Effect.runPromise(applyI18nMutations(toSave).pipe(Effect.provide(layer)));
  }

  return Response.json({
    ok: true,
    provider: result.right.provider,
    translated: result.right.translated,
  });
};
