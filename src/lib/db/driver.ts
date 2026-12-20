import { Context, Data, type Effect } from "effect";

export type SqlParam = string | number | null;
export type SqlRow = Record<string, SqlParam>;

export interface SqlStatement {
  readonly sql: string;
  readonly params?: readonly SqlParam[];
}

export class DbError extends Data.TaggedError("DbError")<{
  readonly message: string;
  readonly cause?: unknown;
}> {}

export interface SqlDriver {
  readonly query: (sql: string, params?: readonly SqlParam[]) => Effect.Effect<SqlRow[], DbError>;
  readonly execute: (sql: string, params?: readonly SqlParam[]) => Effect.Effect<void, DbError>;
  readonly batch: (statements: readonly SqlStatement[]) => Effect.Effect<void, DbError>;
  readonly execScript: (script: string) => Effect.Effect<void, DbError>;
}

export class SqlDriverTag extends Context.Tag("mauc-ai/SqlDriver")<SqlDriverTag, SqlDriver>() {}

export const SCHEMA_STATEMENTS: readonly string[] = [
  `CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    domain TEXT NOT NULL,
    year TEXT NOT NULL,
    bench_kind TEXT NOT NULL DEFAULT 'none',
    accent TEXT NOT NULL DEFAULT '#111110',
    github_url TEXT NOT NULL,
    live_url TEXT,
    stack_json TEXT NOT NULL DEFAULT '[]',
    sort_order INTEGER NOT NULL DEFAULT 0,
    visible INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS project_translations (
    project_id TEXT NOT NULL,
    locale TEXT NOT NULL,
    title TEXT NOT NULL,
    tagline TEXT NOT NULL,
    summary TEXT NOT NULL,
    highlights_json TEXT NOT NULL DEFAULT '[]',
    source_hash TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL,
    PRIMARY KEY (project_id, locale),
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS i18n_entries (
    key TEXT NOT NULL,
    locale TEXT NOT NULL,
    value TEXT NOT NULL,
    source_hash TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL,
    PRIMARY KEY (key, locale)
  )`,
  `CREATE TABLE IF NOT EXISTS analytics_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    day TEXT NOT NULL,
    path TEXT NOT NULL,
    locale TEXT NOT NULL,
    referrer_host TEXT NOT NULL DEFAULT '',
    device_type TEXT NOT NULL DEFAULT 'desktop',
    visitor_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_analytics_day ON analytics_events(day)`,
  `CREATE INDEX IF NOT EXISTS idx_analytics_visitor ON analytics_events(day, visitor_hash)`,
  `CREATE TABLE IF NOT EXISTS agent_audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    day TEXT NOT NULL,
    locale TEXT NOT NULL,
    session_hash TEXT NOT NULL,
    prompt_redacted TEXT NOT NULL,
    reply_redacted TEXT NOT NULL,
    status TEXT NOT NULL,
    provider TEXT NOT NULL,
    active_project TEXT,
    suggested_project TEXT,
    latency_ms INTEGER NOT NULL DEFAULT 0,
    trace_json TEXT NOT NULL DEFAULT '[]',
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_audit_created ON agent_audit_logs(created_at)`,
  `CREATE INDEX IF NOT EXISTS idx_audit_day ON agent_audit_logs(day)`,
  `CREATE TABLE IF NOT EXISTS rate_limit_hits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bucket TEXT NOT NULL,
    ip_hash TEXT NOT NULL,
    hit_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_rl_lookup ON rate_limit_hits(bucket, ip_hash, hit_at)`,
  `CREATE TABLE IF NOT EXISTS daily_counters (
    day TEXT NOT NULL,
    counter_key TEXT NOT NULL,
    count INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, counter_key)
  )`,
];
