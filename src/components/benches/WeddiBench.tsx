import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";

export function WeddiBench({ messages }: { readonly messages: MessageDict }) {
  const [mode, setMode] = useState<"guest" | "host">("guest");

  return (
    <div className="space-y-3 rounded-xl border border-[var(--lab-line)] bg-[var(--lab-bg)] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium text-[var(--lab-ink)]">
          {t(messages, "bench.weddi.title")}
        </span>
        <button
          type="button"
          onClick={() => {
            setMode((m) => (m === "guest" ? "host" : "guest"));
          }}
          className="min-h-9 rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-3 font-mono text-xs text-[var(--lab-ink)]"
        >
          {t(messages, "bench.weddi.toggle")}
        </button>
      </div>
      <div className="rounded-lg border border-[var(--lab-line)] bg-[var(--lab-surface)] p-4 text-xs">
        {mode === "guest" ? (
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] text-[var(--lab-muted)] uppercase">
              Guest Journey · weddi.events
            </p>
            <p className="font-medium text-[var(--lab-ink)]">
              Editorial invitation, schedule, dietary RSVP & venue map.
            </p>
          </div>
        ) : (
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] text-[var(--lab-muted)] uppercase">
              Host Cockpit · Shipyard Core
            </p>
            <p className="font-medium text-[var(--lab-ink)]">
              112/128 RSVPs confirmed · custom domain live · 0ms edge cache.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
