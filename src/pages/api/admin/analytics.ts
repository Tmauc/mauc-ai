import type { APIRoute } from "astro";
import { Effect, Layer } from "effect";
import { getAnalyticsSummary, purgeExpiredTelemetry } from "../../../lib/db/analyticsRepo";
import { listAgentLogs } from "../../../lib/db/auditRepo";
import { SqlDriverTag } from "../../../lib/db/driver";
import { resolveSqlDriver } from "../../../lib/db/runtime";
import { readServerEnv } from "../../../lib/server/env";

export const GET: APIRoute = async ({ url, locals }) => {
  const days = Number(url.searchParams.get("days") ?? "30");
  const status = url.searchParams.get("status") ?? "all";
  const locale = url.searchParams.get("locale") ?? "all";

  const driver = await resolveSqlDriver(readServerEnv(locals));
  const layer = Layer.succeed(SqlDriverTag, driver);

  const [summary, logs] = await Effect.runPromise(
    Effect.gen(function* () {
      yield* purgeExpiredTelemetry(30);
      const stats = yield* getAnalyticsSummary(Number.isFinite(days) ? days : 30);
      const audit = yield* listAgentLogs({ status, locale, limit: 80 });
      return [stats, audit] as const;
    }).pipe(Effect.provide(layer)),
  );

  return Response.json({ summary, logs });
};
