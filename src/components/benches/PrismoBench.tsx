import { PrismoCard, type Rarity } from "@prismojs/react";
import "@prismojs/react/styles";
import { useState } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import { NEKO_DECK, PRISMO_PRESETS } from "./prismoDeck";

export function PrismoBench({ messages }: { readonly messages: MessageDict }) {
  const [cardId, setCardId] = useState<string>("yokai-flame");
  const [rarity, setRarity] = useState<Rarity>("radiant");

  const card = NEKO_DECK.find((item) => item.id === cardId) ?? NEKO_DECK[0];
  if (!card) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--lab-line-strong)] bg-[var(--lab-surface)]">
      <div
        role="group"
        aria-label={t(messages, "bench.prismo.preset")}
        className="grid grid-cols-3 border-b border-[var(--lab-line)] bg-[var(--lab-bg)] p-1 sm:grid-cols-6"
      >
        {PRISMO_PRESETS.map((item) => {
          const active = rarity === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setRarity(item.id);
              }}
              aria-pressed={active}
              className={`min-h-8 cursor-pointer rounded-[5px] px-1 font-mono text-[10px] font-medium tracking-[0.04em] uppercase transition-all ${
                active
                  ? "bg-[var(--lab-ink)] text-[var(--lab-surface)] shadow-[1px_1px_0_#ff6b35]"
                  : "text-[var(--lab-muted)] hover:text-[var(--lab-ink)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        className="relative flex flex-col items-center px-4 pt-5 pb-4"
        style={{
          backgroundImage: "radial-gradient(rgba(17,17,16,0.08) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div className="mb-3 flex w-full items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[var(--lab-muted)] uppercase">
          <span>{card.label}</span>
          <span>{card.code}</span>
        </div>

        <div className="w-[232px]">
          <PrismoCard key={`${card.id}-${rarity}`} rarity={rarity}>
            <img
              src={card.src}
              alt={`${card.label} Neko (${card.code}), ${rarity}`}
              width={600}
              height={838}
              className="block h-auto w-full select-none"
            />
          </PrismoCard>
        </div>

        <div
          role="group"
          aria-label="Neko collector deck"
          className="mt-5 grid w-full grid-cols-6 gap-2"
        >
          {NEKO_DECK.map((item) => {
            const active = item.id === card.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCardId(item.id);
                  setRarity(item.defaultRarity);
                }}
                aria-label={`${item.label} (${item.code})`}
                aria-pressed={active}
                className={`group relative cursor-pointer overflow-hidden rounded-[6px] border transition-all duration-200 ${
                  active
                    ? "-translate-y-1 border-[var(--lab-ink)] shadow-[2px_3px_0_#111110] ring-2 ring-[#ff6b35]"
                    : "border-[var(--lab-line-strong)] opacity-75 hover:-translate-y-0.5 hover:opacity-100"
                }`}
              >
                <img
                  src={item.src}
                  alt=""
                  width={600}
                  height={838}
                  className="block aspect-[600/838] w-full object-cover select-none"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
