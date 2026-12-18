import { useState } from "react";
import { LOCALES } from "../../i18n/registry";
import type { Locale } from "../../i18n/types";
import { I18nControlsBar } from "./I18nControlsBar";
import {
  collectNamespaces,
  filterI18nRows,
  patchRowCell,
  patchTranslatedRows,
  saveI18nRowApi,
  translateI18nChunkApi,
  type AdminI18nRow,
} from "./i18nHelpers";
import { I18nRowCard } from "./I18nRowCard";

export type { AdminI18nRow } from "./i18nHelpers";

const CHUNK_SIZE = 4;

export function I18nPanel({ initialRows }: { readonly initialRows: readonly AdminI18nRow[] }) {
  const [rows, setRows] = useState<AdminI18nRow[]>([...initialRows]);
  const [dirtyKeys, setDirtyKeys] = useState<Set<string>>(() => new Set());
  const [namespace, setNamespace] = useState("all");
  const [staleOnly, setStaleOnly] = useState(false);
  const [filter, setFilter] = useState("");
  const [targetLocale, setTargetLocale] = useState<Locale>("fr");
  const [status, setStatus] = useState<{ readonly text: string; readonly error: boolean } | null>(
    null,
  );
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const namespaces = collectNamespaces(rows);
  const staleCount = rows.filter((r) => LOCALES.some((l) => r.values[l]?.stale)).length;
  const visibleRows = filterI18nRows(rows, namespace, staleOnly, filter);

  const updateCell = (key: string, locale: Locale, value: string): void => {
    setRows((prev) => patchRowCell(prev, key, locale, value));
    setDirtyKeys((prev) => new Set(prev).add(key));
  };

  const saveKey = async (row: AdminI18nRow): Promise<void> => {
    setBusyKey(row.key);
    setStatus({ text: `Saving ${row.key}...`, error: false });
    try {
      const ok = await saveI18nRowApi(row);
      if (ok) setDirtyKeys((prev) => new Set([...prev].filter((k) => k !== row.key)));
      setStatus({ text: ok ? `Saved ${row.key}.` : `Failed to save ${row.key}.`, error: !ok });
    } finally {
      setBusyKey(null);
    }
  };

  const translateRows = async (batch: readonly AdminI18nRow[], marker: string): Promise<void> => {
    if (busyKey || batch.length === 0) return;
    setBusyKey(marker);
    let done = 0;
    let provider = "";
    try {
      for (let i = 0; i < batch.length; i += CHUNK_SIZE) {
        const slice = batch.slice(i, i + CHUNK_SIZE);
        setStatus({
          text: `Translating ${done + 1}-${done + slice.length} / ${batch.length} to ${targetLocale.toUpperCase()}...`,
          error: false,
        });
        const entries = Object.fromEntries(slice.map((r) => [r.key, r.values.en?.value ?? ""]));
        const res = await translateI18nChunkApi(entries, targetLocale);
        if (!res.ok || !res.translated) {
          setStatus({ text: res.error ?? "Translation failed.", error: true });
          return;
        }
        setRows((prev) => patchTranslatedRows(prev, targetLocale, res.translated ?? {}));
        done += Object.keys(res.translated).length;
        provider = res.provider ?? "";
      }
      setStatus({
        text: `Translated ${done} key${done > 1 ? "s" : ""} to ${targetLocale.toUpperCase()} via ${provider}.`,
        error: false,
      });
    } finally {
      setBusyKey(null);
    }
  };

  const displayRows =
    showAll || namespace !== "all" || filter.trim() ? visibleRows : visibleRows.slice(0, 24);
  const batchTarget = visibleRows.slice(0, 12);

  return (
    <div className="space-y-4">
      <I18nControlsBar
        totalCount={rows.length}
        staleCount={staleCount}
        batchCount={batchTarget.length}
        namespaces={namespaces}
        namespace={namespace}
        staleOnly={staleOnly}
        filter={filter}
        targetLocale={targetLocale}
        busyKey={busyKey}
        status={status}
        onNamespace={setNamespace}
        onToggleStale={() => {
          setStaleOnly((v) => !v);
        }}
        onFilter={setFilter}
        onTargetLocale={setTargetLocale}
        onTranslateBatch={() => {
          void translateRows(batchTarget, "__batch__");
        }}
      />

      <div className="space-y-3">
        {displayRows.map((row) => (
          <I18nRowCard
            key={row.key}
            row={row}
            targetLocale={targetLocale}
            dirty={dirtyKeys.has(row.key)}
            busy={busyKey !== null}
            onUpdate={updateCell}
            onSave={(r) => void saveKey(r)}
            onTranslateOne={(r) => void translateRows([r], r.key)}
          />
        ))}
      </div>

      {!showAll &&
      namespace === "all" &&
      !filter.trim() &&
      visibleRows.length > displayRows.length ? (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => {
              setShowAll(true);
            }}
            className="min-h-10 cursor-pointer rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-4 font-mono text-xs text-[var(--lab-ink)] hover:border-[var(--lab-ink)]"
          >
            Show all {visibleRows.length} keys
          </button>
        </div>
      ) : null}
    </div>
  );
}
