import { useState } from "react";
import type { AgentLogRow } from "../../lib/db/auditRepo";

interface AuditLogsPanelProps {
  readonly logs: readonly AgentLogRow[];
}

const STATUSES = ["all", "answered", "deflected", "blocked_injection", "rate_limited"] as const;

export function AuditLogsPanel({ logs }: AuditLogsPanelProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [localeFilter, setLocaleFilter] = useState<string>("all");

  const filtered = logs.filter((row) => {
    if (statusFilter !== "all" && row.status !== statusFilter) return false;
    if (localeFilter !== "all" && row.locale !== localeFilter) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {STATUSES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => {
              setStatusFilter(st);
            }}
            className={`min-h-9 rounded-lg px-3 font-mono text-xs ${
              statusFilter === st
                ? "bg-[var(--lab-ink)] text-white"
                : "border border-[var(--lab-line)] bg-[var(--lab-surface)] text-[var(--lab-ink)]"
            }`}
          >
            {st}
          </button>
        ))}
        <select
          aria-label="Filter logs by locale"
          value={localeFilter}
          onChange={(e) => {
            setLocaleFilter(e.target.value);
          }}
          className="min-h-9 rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-2.5 font-mono text-xs uppercase"
        >
          <option value="all">ALL LOCALES</option>
          <option value="en">EN</option>
          <option value="fr">FR</option>
          <option value="es">ES</option>
          <option value="ja">JA</option>
        </select>
      </div>

      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <p className="rounded-xl border border-[var(--lab-line)] bg-[var(--lab-surface)] p-4 text-xs text-[var(--lab-muted)]">
            No PII-scrubbed agent conversations match this filter yet.
          </p>
        ) : (
          filtered.map((log) => (
            <article
              key={log.id}
              className="rounded-xl border border-[var(--lab-line)] bg-[var(--lab-surface)] p-4 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--lab-muted)]">
                <span>
                  #{log.id} · {log.locale.toUpperCase()} · {log.status} · {log.provider} ·{" "}
                  {log.latencyMs}ms
                </span>
                <span>{log.createdAt.slice(0, 19).replace("T", " ")}</span>
              </div>
              <p className="mt-2 font-medium text-[var(--lab-ink)]">
                Visitor: {log.promptRedacted}
              </p>
              <p className="mt-1 text-[var(--lab-muted)]">Neko: {log.replyRedacted}</p>
              {log.suggestedProject ? (
                <p className="mt-1 font-mono text-[10px] text-emerald-700">
                  redirected → {log.suggestedProject}
                </p>
              ) : null}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
