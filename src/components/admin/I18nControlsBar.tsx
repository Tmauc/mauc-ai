import { LOCALES } from "../../i18n/registry";
import type { Locale } from "../../i18n/types";

const TARGET_LOCALES: readonly Locale[] = LOCALES.filter((l) => l !== "en");

interface I18nControlsBarProps {
  readonly totalCount: number;
  readonly staleCount: number;
  readonly batchCount: number;
  readonly namespaces: readonly { readonly name: string; readonly count: number }[];
  readonly namespace: string;
  readonly staleOnly: boolean;
  readonly filter: string;
  readonly targetLocale: Locale;
  readonly busyKey: string | null;
  readonly status: { readonly text: string; readonly error: boolean } | null;
  readonly onNamespace: (ns: string) => void;
  readonly onToggleStale: () => void;
  readonly onFilter: (value: string) => void;
  readonly onTargetLocale: (locale: Locale) => void;
  readonly onTranslateBatch: () => void;
}

export function I18nControlsBar(props: I18nControlsBarProps) {
  return (
    <div className="space-y-3 rounded-xl border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <input
            type="search"
            value={props.filter}
            onChange={(e) => {
              props.onFilter(e.target.value);
            }}
            placeholder="Search key or copy (e.g. hero., Nalo, Whisper)..."
            className="min-h-10 w-full max-w-sm rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-bg)] px-3 text-xs focus:border-[var(--lab-ink)] focus:outline-none"
          />
          {props.staleCount > 0 ? (
            <button
              type="button"
              aria-pressed={props.staleOnly}
              onClick={props.onToggleStale}
              className={`min-h-10 cursor-pointer rounded-lg border px-3 font-mono text-xs ${
                props.staleOnly
                  ? "border-[#9b1c1c] bg-[#9b1c1c] text-white"
                  : "border-[var(--lab-line-strong)] bg-[var(--lab-surface)] text-[#9b1c1c]"
              }`}
            >
              Stale ({props.staleCount})
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Target translation language"
            className="inline-flex rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-bg)] p-0.5"
          >
            {TARGET_LOCALES.map((loc) => (
              <button
                key={loc}
                type="button"
                aria-pressed={props.targetLocale === loc}
                onClick={() => {
                  props.onTargetLocale(loc);
                }}
                className={`min-h-9 cursor-pointer rounded-md px-2.5 font-mono text-xs font-medium uppercase transition-colors ${
                  props.targetLocale === loc
                    ? "bg-[#111110] text-white"
                    : "text-[var(--lab-muted)] hover:text-[var(--lab-ink)]"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={props.busyKey !== null || props.batchCount === 0}
            onClick={props.onTranslateBatch}
            className="min-h-10 cursor-pointer rounded-[6px] border border-[#111110] bg-[#111110] px-3.5 font-mono text-xs font-semibold text-white shadow-[3px_3px_0_#ff6b35] transition-transform hover:-translate-y-0.5 disabled:opacity-45"
          >
            {props.busyKey === "__batch__"
              ? "Translating..."
              : `AI Translate ${props.batchCount} → ${props.targetLocale.toUpperCase()}`}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--lab-line)] pt-3">
        <button
          type="button"
          aria-pressed={props.namespace === "all"}
          onClick={() => {
            props.onNamespace("all");
          }}
          className={`min-h-8 cursor-pointer rounded-full border px-3 font-mono text-[11px] transition-colors ${
            props.namespace === "all"
              ? "border-[#111110] bg-[#111110] text-white"
              : "border-[var(--lab-line)] bg-[var(--lab-bg)] text-[var(--lab-muted)] hover:text-[var(--lab-ink)]"
          }`}
        >
          all ({props.totalCount})
        </button>
        {props.namespaces.map((ns) => (
          <button
            key={ns.name}
            type="button"
            aria-pressed={props.namespace === ns.name}
            onClick={() => {
              props.onNamespace(ns.name);
            }}
            className={`min-h-8 cursor-pointer rounded-full border px-3 font-mono text-[11px] transition-colors ${
              props.namespace === ns.name
                ? "border-[#111110] bg-[#111110] text-white"
                : "border-[var(--lab-line)] bg-[var(--lab-bg)] text-[var(--lab-muted)] hover:text-[var(--lab-ink)]"
            }`}
          >
            {ns.name} ({ns.count})
          </button>
        ))}
      </div>

      {props.status ? (
        <p
          role="status"
          className={`rounded-lg px-3 py-2 font-mono text-xs ${
            props.status.error
              ? "border border-[#f8b4b4] bg-[#fde8e8] text-[#9b1c1c]"
              : "border border-[var(--lab-line)] bg-[var(--lab-bg)] text-[var(--lab-ink)]"
          }`}
        >
          {props.status.text}
        </p>
      ) : null}
    </div>
  );
}
