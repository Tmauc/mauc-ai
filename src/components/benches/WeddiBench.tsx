import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { DIET_OPTIONS, type DietOption, WEDDI_THEMES } from "./weddiData";
import { WeddiHostCockpit } from "./WeddiHostCockpit";

export function WeddiBench({ messages }: { readonly messages: MessageDict }) {
  const [mode, setMode] = useState<"guest" | "host">("guest");
  const [themeId, setThemeId] = useState<string>("bordeaux");
  const [attending, setAttending] = useState(true);
  const [diet, setDiet] = useState<DietOption>("veggie");

  const theme = WEDDI_THEMES.find((item) => item.id === themeId) ?? WEDDI_THEMES[0];
  if (!theme) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--lab-line-strong)] bg-[var(--lab-surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--lab-line)] bg-[var(--lab-bg)] px-3 py-2">
        <div
          role="group"
          aria-label={t(messages, "bench.weddi.title")}
          className="flex rounded-[5px] bg-black/5 p-0.5"
        >
          {(["guest", "host"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setMode(tab);
              }}
              aria-pressed={mode === tab}
              className={`cursor-pointer rounded-[4px] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase transition-colors ${
                mode === tab
                  ? "bg-[var(--lab-ink)] text-[var(--lab-surface)]"
                  : "text-[var(--lab-muted)] hover:text-[var(--lab-ink)]"
              }`}
            >
              {tab === "guest" ? "Guest site" : "Host cockpit"}
            </button>
          ))}
        </div>

        <div role="group" aria-label="Editorial theme" className="flex items-center gap-1.5">
          {WEDDI_THEMES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setThemeId(item.id);
              }}
              aria-label={item.label}
              aria-pressed={item.id === theme.id}
              className={`h-5 w-5 cursor-pointer rounded-full border transition-transform ${
                item.id === theme.id
                  ? "scale-110 border-[var(--lab-ink)] ring-2 ring-[var(--lab-ink)]/30"
                  : "border-black/25 hover:scale-105"
              }`}
              style={{
                background: `linear-gradient(135deg, ${item.bg} 50%, ${item.ink} 50%)`,
              }}
            />
          ))}
        </div>
      </div>

      {mode === "guest" ? (
        <div
          className="p-4 transition-colors duration-300"
          style={{ backgroundColor: theme.bg, color: theme.ink }}
        >
          <div className="rounded-lg border p-4 text-center" style={{ borderColor: theme.border }}>
            <p
              className="font-mono text-[9px] tracking-[0.2em] uppercase"
              style={{ color: theme.muted }}
            >
              camille-hugo.weddi.events
            </p>
            <p className="mt-1.5 font-serif text-xl italic">Camille &amp; Hugo</p>
            <p className="mt-0.5 font-mono text-[10px]" style={{ color: theme.muted }}>
              19 · 09 · 2026 · Luberon, Provence
            </p>

            <div className="mt-3.5 flex justify-center gap-1.5">
              {([true, false] as const).map((choice) => (
                <button
                  key={String(choice)}
                  type="button"
                  onClick={() => {
                    setAttending(choice);
                  }}
                  aria-pressed={attending === choice}
                  style={
                    attending === choice
                      ? {
                          backgroundColor: theme.btnBg,
                          color: theme.btnInk,
                          borderColor: theme.btnBg,
                        }
                      : { borderColor: theme.border, color: theme.ink }
                  }
                  className="cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] font-semibold transition-all"
                >
                  {choice ? "Attending ✓" : "Regrets"}
                </button>
              ))}
            </div>

            {attending ? (
              <div className="mt-2.5 flex justify-center gap-1">
                {DIET_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setDiet(opt.id);
                    }}
                    aria-pressed={diet === opt.id}
                    style={{
                      borderColor: diet === opt.id ? theme.ink : theme.border,
                      color: theme.ink,
                    }}
                    className={`cursor-pointer rounded border px-2 py-0.5 font-mono text-[9px] ${
                      diet === opt.id ? "font-bold underline underline-offset-2" : "opacity-75"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <WeddiHostCockpit theme={theme} attending={attending} diet={diet} />
      )}
    </div>
  );
}
