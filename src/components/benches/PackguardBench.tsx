import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";

export function PackguardBench({ messages }: { readonly messages: MessageDict }) {
  const [checked, setChecked] = useState(false);

  return (
    <div className="space-y-3 rounded-xl border border-[var(--lab-line)] bg-[var(--lab-bg)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-medium text-[var(--lab-ink)]">
          {t(messages, "bench.packguard.title")}
        </span>
        <button
          type="button"
          onClick={() => {
            setChecked(true);
          }}
          className="min-h-9 rounded-lg bg-[var(--lab-ink)] px-3 font-mono text-xs text-[var(--lab-surface)]"
        >
          {t(messages, "bench.packguard.run")}
        </button>
      </div>
      <div className="rounded-md border border-[var(--lab-line)] bg-[var(--lab-surface)] p-3 font-mono text-xs">
        {checked
          ? "pkg@2.1.0 published 2h ago → BLOCKED (policy: minimumReleaseAge = 7d)"
          : "Waiting for release-age policy check..."}
      </div>
    </div>
  );
}
