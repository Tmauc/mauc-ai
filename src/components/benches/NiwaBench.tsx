import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { ALL_KATA_CODES, NIWA_KATAS } from "./niwaData";

const INITIAL_BREACHED = new Set<string>(["K001", "K012"]);
const FULL_BREACH = new Set<string>(["K001", "K003", "K009", "K012"]);

function flipCode(prev: ReadonlySet<string>, code: string): ReadonlySet<string> {
  const next = new Set(prev);
  if (next.has(code)) next.delete(code);
  else next.add(code);
  return next;
}

export function NiwaBench({ messages }: { readonly messages: MessageDict }) {
  const [breached, setBreached] = useState<ReadonlySet<string>>(INITIAL_BREACHED);
  const [selectedCode, setSelectedCode] = useState<string>("K001");

  const activeKata = NIWA_KATAS.find((k) => k.code === selectedCode) ?? NIWA_KATAS[0];
  const passedCount = ALL_KATA_CODES.length - breached.size;
  const allClean = breached.size === 0;
  const isFailed = activeKata ? breached.has(activeKata.code) : false;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--lab-line-strong)] bg-[var(--lab-surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#00a95c] px-3.5 py-2 text-[#111110]">
        <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
          <span>niwa check</span>
          <span className="rounded bg-[#111110] px-1.5 py-0.5 text-[10px] text-white">
            {passedCount}/12
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {allClean ? (
            <button
              type="button"
              onClick={() => {
                setBreached(FULL_BREACH);
              }}
              className="cursor-pointer rounded-[4px] border border-[#111110]/30 bg-white/85 px-2 py-1 font-mono text-[10px] font-semibold text-[#111110] hover:bg-white"
            >
              Simulate breach
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setBreached(new Set());
            }}
            className="cursor-pointer rounded-[4px] bg-[#111110] px-2.5 py-1 font-mono text-[10px] font-semibold text-white hover:opacity-90"
          >
            {t(messages, "bench.niwa.run")}
          </button>
        </div>
      </div>

      <div className="space-y-3 p-3.5">
        <div className="grid grid-cols-6 gap-1" role="group" aria-label="K001 to K012 matrix">
          {ALL_KATA_CODES.map((code) => {
            const inspectable = NIWA_KATAS.some((k) => k.code === code);
            const failed = breached.has(code);
            return (
              <button
                key={code}
                type="button"
                disabled={!inspectable}
                onClick={() => {
                  setSelectedCode(code);
                }}
                aria-pressed={code === selectedCode}
                className={`rounded-[4px] border py-1 font-mono text-[10px] font-semibold transition-all ${
                  inspectable ? "cursor-pointer" : "cursor-default opacity-65"
                } ${
                  failed
                    ? "border-[#b91c1c] bg-[#fef2f2] text-[#991b1b]"
                    : "border-[#046c42]/30 bg-[#ecfdf5] text-[#046c42]"
                } ${code === selectedCode ? "ring-2 ring-[#111110]" : ""}`}
              >
                {code}
              </button>
            );
          })}
        </div>

        {activeKata ? (
          <div className="overflow-hidden rounded-lg border border-[var(--lab-line)] bg-[#181a18] font-mono text-[11px] text-[#e6e6e0]">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5 text-[10px]">
              <span className="truncate text-[#c8c8c0]">
                {activeKata.code} · {activeKata.name} ({activeKata.file})
              </span>
              <button
                type="button"
                onClick={() => {
                  setBreached((prev) => flipCode(prev, activeKata.code));
                }}
                className={`ml-2 shrink-0 cursor-pointer rounded px-2 py-0.5 font-semibold ${
                  isFailed ? "bg-[#00a95c] text-[#111110]" : "bg-white/10 text-[#f5f4f0]"
                }`}
              >
                {isFailed ? "Patch" : "Break"}
              </button>
            </div>
            <div className="space-y-1.5 p-3">
              <div
                className={`overflow-x-auto rounded px-2 py-1.5 text-[10px] whitespace-nowrap ${
                  isFailed ? "bg-[#7f1d1d]/45 text-[#fecaca]" : "bg-[#064e3b]/55 text-[#a7f3d0]"
                }`}
              >
                {isFailed ? `- ${activeKata.vulnerable}` : `+ ${activeKata.patched}`}
              </div>
              <p className="text-[10px] text-[#c8c8c0]">
                {isFailed
                  ? `ALERT: ${activeKata.finding}`
                  : `VERIFIED: ${activeKata.code} clean · zero-trust invariant holds`}
              </p>
            </div>
          </div>
        ) : null}

        {allClean ? (
          <p className="font-mono text-[11px] font-semibold text-[#046c42]">
            ✓ {t(messages, "bench.niwa.passed")}
          </p>
        ) : null}
      </div>
    </div>
  );
}
