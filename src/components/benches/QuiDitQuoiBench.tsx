import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";

const SAMPLES = [
  {
    topic: "Energy",
    verified: true,
    source: "Official program PDF p.14",
    quote: "Grid modernization & nuclear maintenance",
  },
  {
    topic: "Housing",
    verified: true,
    source: "Parliamentary transcript",
    quote: "Targeted rental supply incentives",
  },
  {
    topic: "Unverified Claim",
    verified: false,
    source: "No primary source",
    quote: "Blocked from publication by rule",
  },
] as const;

export function QuiDitQuoiBench({ messages }: { readonly messages: MessageDict }) {
  const [onlyVerified, setOnlyVerified] = useState(true);
  const rows = onlyVerified ? SAMPLES.filter((s) => s.verified) : SAMPLES;

  return (
    <div className="space-y-3 rounded-xl border border-[var(--lab-line)] bg-[var(--lab-bg)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium text-[var(--lab-ink)]">
          {t(messages, "bench.qdq.title")}
        </span>
        <button
          type="button"
          onClick={() => {
            setOnlyVerified((v) => !v);
          }}
          aria-pressed={onlyVerified}
          className="min-h-9 rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-3 font-mono text-xs text-[var(--lab-ink)]"
        >
          {onlyVerified ? "Verified only: ON" : "Show blocked draft"}
        </button>
      </div>
      <p className="text-xs text-[var(--lab-muted)]">{t(messages, "bench.qdq.rule")}</p>
      <ul className="space-y-1.5 text-xs">
        {rows.map((row) => (
          <li
            key={row.topic}
            className="rounded-md border border-[var(--lab-line)] bg-[var(--lab-surface)] p-2.5"
          >
            <div className="flex items-center justify-between font-mono text-[11px]">
              <strong className="text-[var(--lab-ink)]">{row.topic}</strong>
              <span className={row.verified ? "text-emerald-700" : "text-amber-700"}>
                {row.verified ? "VERIFIED" : "BLOCKED"}
              </span>
            </div>
            <p className="mt-1 text-[var(--lab-ink)]">{row.quote}</p>
            <p className="mt-0.5 font-mono text-[10px] text-[var(--lab-muted)]">{row.source}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
