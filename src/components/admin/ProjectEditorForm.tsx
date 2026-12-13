import type { SyntheticEvent } from "react";
import type { Locale } from "../../i18n/types";
import type { BenchKind } from "../../lib/db/seedData";
import type { ProjectDraft } from "./projectFormHelpers";

const BENCHES: readonly BenchKind[] = [
  "none",
  "prismo",
  "ccx",
  "niwa",
  "waypoint",
  "weddi",
  "qui-dit-quoi",
  "packguard",
];
const INPUT_CLS = "min-h-9 w-full rounded border border-[var(--lab-line-strong)] px-2.5";

interface ProjectEditorFormProps {
  readonly locale: Locale;
  readonly draft: ProjectDraft;
  readonly status: string;
  readonly onChange: (next: ProjectDraft) => void;
  readonly onSubmit: (ev: SyntheticEvent) => void;
}

export function ProjectEditorForm({
  locale,
  draft,
  status,
  onChange,
  onSubmit,
}: ProjectEditorFormProps) {
  const field = (key: keyof ProjectDraft, placeholder: string, required = true) => (
    <input
      required={required}
      placeholder={placeholder}
      value={String(draft[key])}
      onChange={(e) => {
        onChange({ ...draft, [key]: e.target.value });
      }}
      className={INPUT_CLS}
    />
  );

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-3 rounded-xl border border-[var(--lab-line)] bg-[var(--lab-surface)] p-4 text-xs"
    >
      <h2 className="font-mono font-semibold text-[var(--lab-ink)] uppercase">
        Upsert Specimen ({locale.toUpperCase()})
      </h2>
      <div className="grid grid-cols-2 gap-2">
        {field("id", "slug-id")}
        {field("title", "Title")}
        {field("category", "Category")}
        {field("domain", "Domain (ui|ai|security|civic)")}
        <select
          value={draft.benchKind}
          onChange={(e) => {
            onChange({ ...draft, benchKind: e.target.value as BenchKind });
          }}
          className="min-h-9 rounded border border-[var(--lab-line-strong)] px-2"
        >
          {BENCHES.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={draft.sortOrder}
          onChange={(e) => {
            onChange({ ...draft, sortOrder: Number(e.target.value) });
          }}
          className={INPUT_CLS}
        />
      </div>
      {field("githubUrl", "https://github.com/Tmauc/...")}
      {field("liveUrl", "Live URL (optional https://...)", false)}
      {field("stack", "Stack (comma-separated)")}
      {field("tagline", "Tagline")}
      <textarea
        required
        rows={3}
        placeholder="Summary"
        value={draft.summary}
        onChange={(e) => {
          onChange({ ...draft, summary: e.target.value });
        }}
        className="w-full rounded border border-[var(--lab-line-strong)] p-2.5"
      />
      <textarea
        rows={2}
        placeholder="Highlights (1 per line)"
        value={draft.highlights}
        onChange={(e) => {
          onChange({ ...draft, highlights: e.target.value });
        }}
        className="w-full rounded border border-[var(--lab-line-strong)] p-2.5"
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={draft.visible}
          onChange={(e) => {
            onChange({ ...draft, visible: e.target.checked });
          }}
        />
        <span>Visible on drafting desk</span>
      </label>
      <div className="flex items-center justify-between gap-2">
        <button
          type="submit"
          className="min-h-9 rounded-lg bg-[var(--lab-ink)] px-4 font-mono text-xs text-white"
        >
          Save Specimen
        </button>
        {status ? (
          <span className="font-mono text-[11px] text-[var(--lab-muted)]">{status}</span>
        ) : null}
      </div>
    </form>
  );
}
