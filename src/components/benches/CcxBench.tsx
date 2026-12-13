import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";

const RAW_TOKENS = 42_800;
const COMPACT_TOKENS = 6_420;

export function CcxBench({ messages }: { readonly messages: MessageDict }) {
  const [compacted, setCompacted] = useState(false);
  const current = compacted ? COMPACT_TOKENS : RAW_TOKENS;
  const savedPct = Math.round(((RAW_TOKENS - COMPACT_TOKENS) / RAW_TOKENS) * 100);

  return (
    <div className="space-y-4 rounded-xl border border-[var(--lab-line)] bg-[var(--lab-bg)] p-4">
      <p className="text-xs text-[var(--lab-muted)]">{t(messages, "bench.ccx.prompt")}</p>
      <div className="rounded-lg border border-[var(--lab-line)] bg-[var(--lab-dark-bg)] p-3 font-mono text-xs text-[var(--lab-dark-ink)]">
        <div className="flex items-center justify-between text-[var(--lab-dark-muted)]">
          <span>session: claude-code ↔ codex</span>
          <span>{current.toLocaleString()} tok</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all duration-300"
            style={{ width: compacted ? "15%" : "100%" }}
          />
        </div>
        <p className="mt-2 text-[11px] text-emerald-300">
          {compacted
            ? `${t(messages, "bench.ccx.tokensSaved")}: -${savedPct}% (handoff packet ready)`
            : "raw transcript: 18 tool calls, 4 diffs, 2 test runs"}
        </p>
      </div>
      <button
        type="button"
        onClick={() => {
          setCompacted((v) => !v);
        }}
        className="min-h-10 rounded-lg bg-[var(--lab-ink)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--lab-surface)] transition-opacity hover:opacity-90"
      >
        {t(messages, "bench.ccx.run")}
      </button>
    </div>
  );
}
