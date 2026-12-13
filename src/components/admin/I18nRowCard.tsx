import { LOCALES } from "../../i18n/registry";
import type { Locale } from "../../i18n/types";
import type { AdminI18nRow } from "./I18nPanel";

interface I18nRowCardProps {
  readonly row: AdminI18nRow;
  readonly onUpdate: (key: string, locale: Locale, value: string) => void;
  readonly onSave: (row: AdminI18nRow) => void;
}

export function I18nRowCard({ row, onUpdate, onSave }: I18nRowCardProps) {
  return (
    <div className="rounded-xl border border-[var(--lab-line)] bg-[var(--lab-surface)] p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[var(--lab-ink)]">{row.key}</span>
        <button
          type="button"
          onClick={() => {
            onSave(row);
          }}
          className="min-h-8 rounded border border-[var(--lab-line-strong)] px-2.5 font-mono text-[11px]"
        >
          Save Row
        </button>
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {LOCALES.map((loc) => {
          const cell = row.values[loc] ?? { value: "", stale: false, overridden: false };
          return (
            <label key={loc} className="block space-y-1">
              <span className="font-mono text-[10px] text-[var(--lab-muted)] uppercase">
                {loc} {cell.stale ? "· STALE" : ""}
              </span>
              <input
                type="text"
                value={cell.value}
                onChange={(e) => {
                  onUpdate(row.key, loc, e.target.value);
                }}
                className="min-h-9 w-full rounded border border-[var(--lab-line)] px-2.5 text-xs text-[var(--lab-ink)]"
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}
