import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { CIVIC_TOPICS } from "./qdqData";

export function QuiDitQuoiBench({ messages }: { readonly messages: MessageDict }) {
  const [topicId, setTopicId] = useState<string>("energy");
  const [onlyVerified, setOnlyVerified] = useState(true);
  const [activeSourceId, setActiveSourceId] = useState<string>("e-a");

  const topic = CIVIC_TOPICS.find((item) => item.id === topicId) ?? CIVIC_TOPICS[0];
  if (!topic) return null;

  const selectedClaim = topic.positions.find((p) => p.id === activeSourceId) ?? topic.positions[0];

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--lab-line-strong)] bg-[var(--lab-surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#6c3bff] px-3 py-2 text-white">
        <div role="group" aria-label={t(messages, "bench.qdq.filter")} className="flex gap-1">
          {CIVIC_TOPICS.map((item) => {
            const active = item.id === topic.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTopicId(item.id);
                  setActiveSourceId(item.positions[0].id);
                }}
                aria-pressed={active}
                className={`cursor-pointer rounded-[4px] px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                  active
                    ? "bg-[#c6f432] text-[#111110]"
                    : "bg-black/20 text-white hover:bg-black/35"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setOnlyVerified((v) => !v);
          }}
          aria-pressed={onlyVerified}
          className="cursor-pointer rounded-[4px] border border-white/30 bg-white px-2 py-1 font-mono text-[10px] font-semibold text-[#111110] hover:bg-white/90"
        >
          {onlyVerified ? "Verified only: ON" : "Show blocked draft"}
        </button>
      </div>

      <div className="space-y-3 p-3.5">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {topic.positions.map((pos) => {
            const selected = pos.id === selectedClaim.id;
            return (
              <button
                key={pos.id}
                type="button"
                onClick={() => {
                  setActiveSourceId(pos.id);
                }}
                aria-pressed={selected}
                className={`cursor-pointer rounded-lg border p-2.5 text-left transition-all ${
                  selected
                    ? "border-[#111110] bg-[var(--lab-bg)] shadow-[2px_2px_0_#111110]"
                    : "border-[var(--lab-line)] bg-[var(--lab-surface)] hover:border-[var(--lab-line-strong)]"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[9px] uppercase">
                  <span className="font-bold text-[var(--lab-ink)]">{pos.camp}</span>
                  <span className="rounded bg-[#ecfdf5] px-1.5 py-0.5 font-semibold text-[#046c42]">
                    SRC ✓
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-snug font-medium text-[var(--lab-ink)]">
                  {pos.summary}
                </p>
                <p className="mt-1.5 font-mono text-[9px] text-[var(--lab-muted)]">
                  {pos.sourceRef}
                </p>
              </button>
            );
          })}
        </div>

        <div className="rounded-md border border-[var(--lab-line)] bg-[var(--lab-bg)] p-2.5 text-xs">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--lab-muted)]">
            <span>
              PRIMARY SOURCE · {selectedClaim.sourceRef} ({selectedClaim.sourceDate})
            </span>
            <span className="font-semibold text-[#046c42]">VERIFIED</span>
          </div>
          <p className="mt-1 leading-relaxed text-[var(--lab-ink)]">“{selectedClaim.excerpt}”</p>
        </div>

        {!onlyVerified ? (
          <div className="rounded-md border border-[#b91c1c]/40 bg-[#fef2f2] p-2.5 text-xs">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <strong className="text-[#991b1b]">Unverified Claim</strong>
              <span className="rounded bg-[#991b1b] px-1.5 py-0.5 font-semibold text-white">
                BLOCKED BY GATE
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#7f1d1d]">
              Rejected before publish: social screenshot with zero primary source URL or date.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
