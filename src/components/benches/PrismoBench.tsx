import { PrismoCard, type Rarity } from "@prismojs/react";
import "@prismojs/react/styles";
import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";

const PRESETS: readonly { readonly id: Rarity; readonly label: string }[] = [
  { id: "rare holo", label: "holo" },
  { id: "rare rainbow", label: "rainbow" },
  { id: "rare secret", label: "gold" },
  { id: "radiant", label: "radiant" },
];

export function PrismoBench({ messages }: { readonly messages: MessageDict }) {
  const [rarity, setRarity] = useState<Rarity>("rare holo");

  return (
    <div className="space-y-4 rounded-xl border border-[var(--lab-line)] bg-[var(--lab-bg)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-[var(--lab-muted)]">
          {t(messages, "bench.prismo.preset")}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setRarity(item.id);
              }}
              aria-pressed={rarity === item.id}
              className={`min-h-9 rounded-md border px-2.5 font-mono text-xs uppercase transition-colors ${
                rarity === item.id
                  ? "border-[var(--lab-ink)] bg-[var(--lab-ink)] text-[var(--lab-surface)]"
                  : "border-[var(--lab-line)] bg-[var(--lab-surface)] text-[var(--lab-ink)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center py-2">
        <div className="w-[210px]">
          <PrismoCard rarity={rarity}>
            <svg
              viewBox="0 0 280 390"
              className="block h-auto w-full"
              role="img"
              aria-label="Prismo optical card"
            >
              <defs>
                <linearGradient id="prismoBase" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#141413" />
                  <stop offset="100%" stopColor="#262624" />
                </linearGradient>
              </defs>
              <rect width="280" height="390" rx="18" fill="url(#prismoBase)" />
              <rect
                x="16"
                y="16"
                width="248"
                height="358"
                rx="12"
                fill="none"
                stroke="#474743"
                strokeWidth="1"
              />
              <circle
                cx="140"
                cy="175"
                r="56"
                fill="none"
                stroke="#93c5fd"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <polygon
                points="140,115 190,210 90,210"
                fill="none"
                stroke="#f8f8f6"
                strokeWidth="2"
              />
              <text x="28" y="48" fill="#b8b8b2" fontFamily="monospace" fontSize="11">
                SPECIMEN 01 · PRISMO
              </text>
              <text
                x="28"
                y="346"
                fill="#f8f8f6"
                fontFamily="sans-serif"
                fontSize="18"
                fontWeight="600"
              >
                OPTICAL FOIL
              </text>
              <text x="28" y="366" fill="#b8b8b2" fontFamily="monospace" fontSize="10">
                {rarity.toUpperCase()}
              </text>
            </svg>
          </PrismoCard>
        </div>
      </div>

      <p className="text-center text-xs text-[var(--lab-muted)]">
        {t(messages, "bench.prismo.tiltHint")}
      </p>
    </div>
  );
}
