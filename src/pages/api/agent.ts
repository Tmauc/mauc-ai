import type { APIRoute } from "astro";
import { Effect, Layer, Schema } from "effect";
import { createKnowledgeIndex } from "../../knowledge/service";
import { runAgentPipeline } from "../../lib/agent/runtime";
import { AgentRequestSchema } from "../../lib/agent/schema";
import {
  checkSlidingRateLimit,
  incrementDailyCounter,
  readDailyCounter,
  recordAgentLog,
} from "../../lib/db/auditRepo";
import { SqlDriverTag } from "../../lib/db/driver";
import { listProjects } from "../../lib/db/projectsRepo";
import { resolveSqlDriver } from "../../lib/db/runtime";
import { scrubPii } from "../../lib/security/piiScrubber";
import {
  extractTrustedIp,
  hashDailyIdentifier,
  InvalidJsonError,
  PayloadTooLargeError,
  readJsonWithLimit,
} from "../../lib/security/requestGuard";
import { buildProviderConfigs, readServerEnv } from "../../lib/server/env";

const MAX_BODY_BYTES = 4096;

export const POST: APIRoute = async ({ request, locals, clientAddress }) => {
  let rawBody: unknown;
  try {
    rawBody = await readJsonWithLimit(request, MAX_BODY_BYTES);
  } catch (err) {
    if (err instanceof PayloadTooLargeError) {
      return Response.json({ error: "Payload too large" }, { status: 413 });
    }
    if (err instanceof InvalidJsonError) {
      return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }
    return Response.json({ error: "Bad request" }, { status: 400 });
  }

  const decoded = Effect.runSync(
    Effect.either(Schema.decodeUnknown(AgentRequestSchema)(rawBody, { onExcessProperty: "error" })),
  );
  if (decoded._tag === "Left") {
    return Response.json({ error: "Invalid request schema" }, { status: 400 });
  }

  const req = decoded.right;
  const env = readServerEnv(locals);
  const driver = await resolveSqlDriver(env);
  const layer = Layer.succeed(SqlDriverTag, driver);

  const rawIp = extractTrustedIp(request, clientAddress, import.meta.env.DEV);
  const ipHash = await hashDailyIdentifier(rawIp, env.RATE_LIMIT_SECRET ?? "");

  const rl = await Effect.runPromise(
    checkSlidingRateLimit({
      bucket: "agent",
      ipHash,
      windowMs: 60_000,
      maxHits: 12,
      minGapMs: 700,
    }).pipe(Effect.provide(layer)),
  );

  if (!rl.allowed) {
    return Response.json(
      { error: "Rate limit exceeded", status: "rate_limited", retryAfter: rl.retryAfterSec },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  const projects = await Effect.runPromise(
    listProjects(req.locale, { includeHidden: true }).pipe(Effect.provide(layer)),
  );
  const knowledge = createKnowledgeIndex(projects);

  const cap = Number(env.DAILY_LLM_CALL_CAP ?? "1000");
  const currentDailyCalls = await Effect.runPromise(
    readDailyCounter("llm_calls").pipe(Effect.provide(layer)),
  );
  const providers = buildProviderConfigs(env);

  const result = await Effect.runPromise(
    runAgentPipeline(req, knowledge, {
      ...providers,
      isProd: import.meta.env.PROD,
      budgetExceeded: Number.isFinite(cap) && currentDailyCalls >= cap,
    }),
  );

  if (result.trace.provider !== "local" && result.trace.provider !== "guardrail") {
    await Effect.runPromise(incrementDailyCounter("llm_calls").pipe(Effect.provide(layer)));
  }

  await Effect.runPromise(
    recordAgentLog({
      locale: req.locale,
      sessionHash: ipHash,
      promptRedacted: scrubPii(req.message),
      replyRedacted: scrubPii(result.reply),
      status: result.status,
      provider: result.trace.provider,
      activeProject: req.activeProject ?? null,
      suggestedProject: result.suggestedProjectId ?? result.targetProjectId,
      latencyMs: result.trace.totalMs,
      traceJson: JSON.stringify(result.trace.spans),
    }).pipe(Effect.provide(layer)),
  );

  return Response.json(result, { status: 200 });
};
