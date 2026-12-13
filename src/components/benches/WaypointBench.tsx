import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { type NodeStatus, WAYPOINT_SCENARIOS } from "./waypointData";

function nodeTone(status: NodeStatus): string {
  if (status === "pass") return "border-[#046c42] bg-[#ecfdf5] text-[#046c42]";
  if (status === "stop") return "border-[#b91c1c] bg-[#fef2f2] text-[#991b1b]";
  if (status === "redact") return "border-[#111110] bg-[#ffe14d] text-[#111110]";
  return "border-[var(--lab-line)] bg-[var(--lab-bg)] text-[var(--lab-muted)] opacity-60";
}

export function WaypointBench({ messages }: { readonly messages: MessageDict }) {
  const [scenarioId, setScenarioId] = useState<string>("injection");
  const scenario = WAYPOINT_SCENARIOS.find((s) => s.id === scenarioId) ?? WAYPOINT_SCENARIOS[0];
  if (!scenario) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--lab-line-strong)] bg-[var(--lab-surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#2e4fa8] px-3.5 py-2 text-white">
        <span className="font-mono text-[11px] font-semibold">
          {t(messages, "bench.waypoint.title")}
        </span>
        <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px]">
          {scenario.totalMs}
        </span>
      </div>

      <div className="space-y-3 p-3.5">
        <div role="group" aria-label="Test payload" className="grid grid-cols-4 gap-1">
          {WAYPOINT_SCENARIOS.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setScenarioId(item.id);
                }}
                aria-pressed={active}
                className={`cursor-pointer rounded-[5px] border px-1.5 py-1.5 font-mono text-[10px] font-medium transition-all ${
                  active
                    ? "border-[#111110] bg-[#2e4fa8] text-white shadow-[2px_2px_0_#111110]"
                    : "border-[var(--lab-line)] bg-[var(--lab-bg)] text-[var(--lab-ink)] hover:border-[#2e4fa8]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-md border border-[var(--lab-line)] bg-[var(--lab-bg)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--lab-ink)]">
          <span className="text-[var(--lab-muted)]">in: </span>
          {scenario.input}
        </div>

        <ol className="grid grid-cols-5 gap-1.5 font-mono">
          {scenario.stages.map((stage) => (
            <li
              key={stage.id}
              className={`flex flex-col items-center rounded-[5px] border px-1 py-2 text-center transition-all ${nodeTone(stage.status)}`}
            >
              <span className="text-[9px] font-bold tracking-[0.02em]">{stage.id}</span>
              <span className="mt-0.5 text-[8px] uppercase">{stage.status}</span>
              <span className="mt-1 text-[9px] opacity-85">{stage.ms}</span>
            </li>
          ))}
        </ol>

        <div className="rounded-lg border border-[var(--lab-line)] bg-[#181b24] p-3 font-mono text-[10px] text-[#e6eaf5]">
          <div className="flex items-center justify-between">
            <span
              className={
                scenario.outcome === "fail"
                  ? "font-semibold text-[#fca5a5]"
                  : "font-semibold text-[#86efac]"
              }
            >
              {scenario.effectType}
            </span>
            <span className="text-[#b8c0d8]">Effect.gen</span>
          </div>
          <p className="mt-1.5 overflow-x-auto whitespace-nowrap text-[#d6dcf0]">
            {scenario.payload}
          </p>
        </div>
      </div>
    </div>
  );
}
