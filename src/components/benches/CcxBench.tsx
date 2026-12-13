import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { CCX_LAYERS, CCX_ROUTES, TOTAL_RAW_TOKENS } from "./ccxData";

const ALL_LAYER_IDS = new Set<string>(CCX_LAYERS.map((layer) => layer.id));
const COMPACT_LAYER_IDS = new Set<string>(
  CCX_LAYERS.filter((layer) => layer.essential).map((layer) => layer.id),
);

function nextLayerSet(prev: ReadonlySet<string>, id: string): ReadonlySet<string> {
  const next = new Set(prev);
  if (next.has(id) && next.size > 1) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

export function CcxBench({ messages }: { readonly messages: MessageDict }) {
  const [routeId, setRouteId] = useState<string>(CCX_ROUTES[0]?.id ?? "claude-codex");
  const [enabled, setEnabled] = useState<ReadonlySet<string>>(ALL_LAYER_IDS);

  const route = CCX_ROUTES.find((r) => r.id === routeId) ?? CCX_ROUTES[0];
  const activeLayers = CCX_LAYERS.filter((layer) => enabled.has(layer.id));
  const currentTokens = activeLayers.reduce((sum, layer) => sum + layer.tokens, 0);
  const savedPct = Math.round(((TOTAL_RAW_TOKENS - currentTokens) / TOTAL_RAW_TOKENS) * 100);
  const isCompact = !enabled.has("reads") && !enabled.has("tools");

  return (
    <div className="overflow-hidden rounded-xl border border-[#2f2f2b] bg-[#1a1a18] text-[#f5f4f0]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5">
        <div role="group" aria-label="Agent handoff route" className="flex gap-1">
          {CCX_ROUTES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setRouteId(item.id);
              }}
              aria-pressed={item.id === route?.id}
              className={`cursor-pointer rounded-[4px] px-2 py-1 font-mono text-[10px] transition-colors ${
                item.id === route?.id
                  ? "bg-[#ffe14d] font-semibold text-[#111110]"
                  : "bg-white/5 text-[#c8c6be] hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.from} → {item.to}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setEnabled(isCompact ? ALL_LAYER_IDS : COMPACT_LAYER_IDS);
          }}
          className="cursor-pointer rounded-[4px] border border-[#ffe14d]/60 bg-[#ffe14d]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#ffe14d] hover:bg-[#ffe14d] hover:text-[#111110]"
        >
          {isCompact ? "restore raw" : t(messages, "bench.ccx.run")}
        </button>
      </div>

      <div className="space-y-3 p-3.5">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between font-mono text-[11px]">
            <span className="text-[#c8c6be]">
              $ ccx handoff --from {route?.from} --to {route?.to}
            </span>
            <span className="font-semibold text-[#ffe14d]">
              {currentTokens.toLocaleString()} tok {savedPct > 0 ? `(-${savedPct}%)` : ""}
            </span>
          </div>
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            {CCX_LAYERS.map((layer) => (
              <div
                key={layer.id}
                className="h-full transition-all duration-300"
                style={{
                  width: `${enabled.has(layer.id) ? (layer.tokens / TOTAL_RAW_TOKENS) * 100 : 0}%`,
                  backgroundColor: layer.color,
                }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Context layers">
          {CCX_LAYERS.map((layer) => {
            const active = enabled.has(layer.id);
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  setEnabled((prev) => nextLayerSet(prev, layer.id));
                }}
                aria-pressed={active}
                className={`flex cursor-pointer items-center justify-between rounded-[5px] border px-2.5 py-1.5 text-left font-mono text-[10px] ${
                  active
                    ? "border-white/20 bg-white/[0.06] text-[#f5f4f0]"
                    : "border-white/5 text-[#9a9890] line-through"
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: active ? layer.color : "#52524c" }}
                  />
                  {layer.label}
                </span>
                <span className="ml-1 shrink-0 text-[9px] text-[#c8c6be]">
                  {(layer.tokens / 1000).toFixed(1)}k
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-md border border-white/10 bg-black/35 p-2.5 font-mono text-[10px] leading-relaxed">
          <div className="mb-1 flex items-center justify-between text-[#c8c6be]">
            <span>packet → {route?.format}</span>
            <span className={isCompact ? "text-[#ffe14d]" : "text-[#c8c6be]"}>
              {isCompact ? "READY · COMPACT" : `${activeLayers.length}/4 LAYERS`}
            </span>
          </div>
          {activeLayers.map((layer) => (
            <div key={layer.id} className="truncate text-[#e6e4dc]">
              <span className="text-[#ffe14d]">+</span> {layer.snippet}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
