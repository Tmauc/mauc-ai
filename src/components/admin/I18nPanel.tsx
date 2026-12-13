import { useState } from "react";
import { LOCALES } from "../../i18n/registry";
import type { Locale } from "../../i18n/types";
import { I18nRowCard } from "./I18nRowCard";

export interface AdminI18nRow {
  readonly key: string;
  readonly values: Record<string, { value: string; stale: boolean; overridden: boolean }>;
}

export function I18nPanel({ initialRows }: { readonly initialRows: readonly AdminI18nRow[] }) {
  const [rows, setRows] = useState<AdminI18nRow[]>([...initialRows]);
  const [filter, setFilter] = useState("");
  const [targetLocale, setTargetLocale] = useState<Locale>("fr");
  const [status, setStatus] = useState("");
  const [translating, setTranslating] = useState(false);

  const visibleRows = rows.filter(
    (r) =>
      r.key.toLowerCase().includes(filter.toLowerCase()) ||
      (r.values.en?.value ?? "").toLowerCase().includes(filter.toLowerCase()),
  );

  const updateCell = (key: string, locale: Locale, value: string): void => {
    setRows((prev) =>
      prev.map((row) =>
        row.key === key
          ? {
              ...row,
              values: { ...row.values, [locale]: { value, stale: false, overridden: true } },
            }
          : row,
      ),
    );
  };

  const saveKey = async (row: AdminI18nRow): Promise<void> => {
    setStatus(`Saving ${row.key}...`);
    const entries = LOCALES.map((locale) => ({
      key: row.key,
      locale,
      value: row.values[locale]?.value ?? "",
    })).filter((e) => e.value.length > 0);
    const res = await fetch("/api/admin/i18n", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entries }),
    });
    setStatus(res.ok ? `Saved ${row.key}.` : "Failed to save key.");
  };

  const translateVisibleBatch = async (): Promise<void> => {
    if (translating || targetLocale === "en") return;
    setTranslating(true);
    setStatus(`Translating batch to ${targetLocale.toUpperCase()}...`);
    const entries = Object.fromEntries(
      visibleRows.slice(0, 12).map((r) => [r.key, r.values.en?.value ?? ""]),
    );
    try {
      const res = await fetch("/api/admin/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sourceLocale: "en", targetLocale, entries, persist: true }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { readonly error?: string };
        setStatus(err.error ?? "Translation failed.");
        return;
      }
      const data = (await res.json()) as {
        readonly provider: string;
        readonly translated: Record<string, string>;
      };
      setRows((prev) =>
        prev.map((row) => {
          const val = data.translated[row.key];
          if (!val) return row;
          return {
            ...row,
            values: {
              ...row.values,
              [targetLocale]: { value: val, stale: false, overridden: true },
            },
          };
        }),
      );
      setStatus(`Translated ${Object.keys(data.translated).length} keys via ${data.provider}.`);
    } finally {
      setTranslating(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="search"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
          }}
          placeholder="Filter i18n keys (e.g. hero., mascot., legal.)..."
          className="min-h-10 w-full max-w-sm rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-3 text-xs"
        />
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Target language for AI translation"
            value={targetLocale}
            onChange={(e) => {
              setTargetLocale(e.target.value as Locale);
            }}
            className="min-h-10 rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-2.5 font-mono text-xs uppercase"
          >
            {LOCALES.filter((l) => l !== "en").map((loc) => (
              <option key={loc} value={loc}>
                EN → {loc.toUpperCase()}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={translating}
            onClick={() => {
              void translateVisibleBatch();
            }}
            className="min-h-10 rounded-lg bg-[var(--lab-ink)] px-3.5 font-mono text-xs text-white disabled:opacity-50"
          >
            {translating ? "Translating..." : "AI Translate Visible (max 12)"}
          </button>
        </div>
      </div>

      {status ? <p className="font-mono text-xs text-[var(--lab-muted)]">{status}</p> : null}

      <div className="space-y-2.5">
        {visibleRows.slice(0, 30).map((row) => (
          <I18nRowCard
            key={row.key}
            row={row}
            onUpdate={updateCell}
            onSave={(r) => {
              void saveKey(r);
            }}
          />
        ))}
      </div>
    </div>
  );
}
