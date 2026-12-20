import { Effect } from "effect";
import { SqlDriverTag, type DbError } from "./driver";

export {
  checkSlidingRateLimit,
  incrementDailyCounter,
  readDailyCounter,
  reserveDailyBudget,
} from "./rateLimitRepo";

export interface AgentLogInput {
  readonly locale: string;
  readonly sessionHash: string;
  readonly promptRedacted: string;
  readonly replyRedacted: string;
  readonly status: string;
  readonly provider: string;
  readonly activeProject: string | null;
  readonly suggestedProject: string | null;
  readonly latencyMs: number;
  readonly traceJson: string;
}

export interface AgentLogRow extends AgentLogInput {
  readonly id: number;
  readonly day: string;
  readonly createdAt: string;
}

export function recordAgentLog(input: AgentLogInput): Effect.Effect<void, DbError, SqlDriverTag> {
  return Effect.gen(function* () {
    const driver = yield* SqlDriverTag;
    const now = new Date().toISOString();
    yield* driver.execute(
      `INSERT INTO agent_audit_logs
        (day, locale, session_hash, prompt_redacted, reply_redacted, status, provider, active_project, suggested_project, latency_ms, trace_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        now.slice(0, 10),
        input.locale,
        input.sessionHash,
        input.promptRedacted.slice(0, 240),
        input.replyRedacted.slice(0, 360),
        input.status,
        input.provider,
        input.activeProject,
        input.suggestedProject,
        Math.round(input.latencyMs),
        input.traceJson.slice(0, 2000),
        now,
      ],
    );
  });
}

export function listAgentLogs(options?: {
  readonly status?: string;
  readonly locale?: string;
  readonly limit?: number;
}): Effect.Effect<AgentLogRow[], DbError, SqlDriverTag> {
  return Effect.gen(function* () {
    const driver = yield* SqlDriverTag;
    const clauses: string[] = [];
    const params: (string | number)[] = [];
    if (options?.status && options.status !== "all") {
      clauses.push("status = ?");
      params.push(options.status);
    }
    if (options?.locale && options.locale !== "all") {
      clauses.push("locale = ?");
      params.push(options.locale);
    }
    const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
    const limit = Math.max(1, Math.min(200, options?.limit ?? 60));
    params.push(limit);

    const rows = yield* driver.query(
      `SELECT * FROM agent_audit_logs ${where} ORDER BY id DESC LIMIT ?`,
      params,
    );
    return rows.map((r) => ({
      id: Number(r.id ?? 0),
      day: String(r.day ?? ""),
      locale: String(r.locale ?? "en"),
      sessionHash: String(r.session_hash ?? ""),
      promptRedacted: String(r.prompt_redacted ?? ""),
      replyRedacted: String(r.reply_redacted ?? ""),
      status: String(r.status ?? ""),
      provider: String(r.provider ?? ""),
      activeProject: typeof r.active_project === "string" ? r.active_project : null,
      suggestedProject: typeof r.suggested_project === "string" ? r.suggested_project : null,
      latencyMs: Number(r.latency_ms ?? 0),
      traceJson: String(r.trace_json ?? "[]"),
      createdAt: String(r.created_at ?? ""),
    }));
  });
}
