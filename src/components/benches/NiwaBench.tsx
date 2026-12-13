import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";

const KATAS = [
  { code: "K001", label: "pnpm minimumReleaseAge (7d) & SHA-40 CI" },
  { code: "K002", label: "Zero tracked .env / .dev.vars secrets" },
  { code: "K003", label: "Gitleaks secret scan clean" },
  { code: "K012", label: "Zero hidden bidi / zero-width chars" },
] as const;

export function NiwaBench({ messages }: { readonly messages: MessageDict }) {
  const [checkedCount, setCheckedCount] = useState(0);

  return (
    <div className="space-y-3 rounded-xl border border-[var(--lab-line)] bg-[var(--lab-bg)] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium text-[var(--lab-ink)]">
          {t(messages, "bench.niwa.title")}
        </span>
        <button
          type="button"
          onClick={() => {
            setCheckedCount(KATAS.length);
          }}
          className="min-h-9 rounded-lg bg-[var(--lab-ink)] px-3 font-mono text-xs text-[var(--lab-surface)]"
        >
          {t(messages, "bench.niwa.run")}
        </button>
      </div>
      <ul className="space-y-1.5 font-mono text-xs">
        {KATAS.map((kata, idx) => {
          const passed = idx < checkedCount;
          return (
            <li
              key={kata.code}
              className="flex items-center justify-between rounded-md border border-[var(--lab-line)] bg-[var(--lab-surface)] px-3 py-2"
            >
              <span className="text-[var(--lab-ink)]">
                <strong>{kata.code}</strong> · {kata.label}
              </span>
              <span className={passed ? "text-emerald-700" : "text-[var(--lab-muted)]"}>
                {passed ? "PASS" : "IDLE"}
              </span>
            </li>
          );
        })}
      </ul>
      {checkedCount === KATAS.length ? (
        <p className="font-mono text-xs text-emerald-700">{t(messages, "bench.niwa.passed")}</p>
      ) : null}
    </div>
  );
}
