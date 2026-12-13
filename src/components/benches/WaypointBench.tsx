import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";

const STAGES = [
  { id: "guard.input", ms: "1ms", note: "NFKC + anti-injection + history scrub" },
  { id: "knowledge", ms: "2ms", note: "Intl.Segmenter retrieval from D1" },
  { id: "llm.route", ms: "310ms", note: "Schema-constrained Effect.Layer call" },
  { id: "guard.output", ms: "1ms", note: "Leak filter + PII scrub + audit log" },
] as const;

export function WaypointBench({ messages }: { readonly messages: MessageDict }) {
  const [step, setStep] = useState(1);

  return (
    <div className="space-y-3 rounded-xl border border-[var(--lab-line)] bg-[var(--lab-bg)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-medium text-[var(--lab-ink)]">
          {t(messages, "bench.waypoint.title")}
        </span>
        <button
          type="button"
          onClick={() => {
            setStep((s) => (s >= STAGES.length ? 1 : s + 1));
          }}
          className="min-h-9 rounded-lg bg-[var(--lab-ink)] px-3 font-mono text-xs text-[var(--lab-surface)]"
        >
          {t(messages, "bench.waypoint.step")}
        </button>
      </div>
      <ol className="space-y-1.5 font-mono text-xs">
        {STAGES.map((stage, idx) => {
          const active = idx < step;
          return (
            <li
              key={stage.id}
              className={`flex items-center justify-between rounded-md border px-3 py-2 ${
                active
                  ? "border-[var(--lab-ink)] bg-[var(--lab-surface)] text-[var(--lab-ink)]"
                  : "border-[var(--lab-line)] bg-transparent text-[var(--lab-muted)]"
              }`}
            >
              <span>
                {idx + 1}. {stage.id} — {stage.note}
              </span>
              <span>{active ? stage.ms : "—"}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
