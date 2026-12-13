import { useState, type SyntheticEvent } from "react";
import { LOCALES } from "../../i18n/registry";
import type { Locale } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import { ProjectEditorForm } from "./ProjectEditorForm";
import {
  draftToPayload,
  EMPTY_PROJECT_DRAFT,
  projectToDraft,
  type ProjectDraft,
} from "./projectFormHelpers";

export function ProjectsPanel({
  initialProjects,
}: {
  readonly initialProjects: readonly ProjectItem[];
}) {
  const [locale, setLocale] = useState<Locale>("en");
  const [projects, setProjects] = useState<readonly ProjectItem[]>(initialProjects);
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState<ProjectDraft>(EMPTY_PROJECT_DRAFT);

  const reload = async (targetLocale: Locale): Promise<void> => {
    const res = await fetch(`/api/admin/projects?locale=${targetLocale}`);
    if (!res.ok) return;
    const data = (await res.json()) as { readonly projects: ProjectItem[] };
    setProjects(data.projects);
  };

  const handleSave = async (ev: SyntheticEvent): Promise<void> => {
    ev.preventDefault();
    setStatus("Saving...");
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draftToPayload(draft, locale)),
    });
    if (res.ok) {
      setStatus(`Saved "${draft.id}" (${locale}).`);
      await reload(locale);
    } else {
      setStatus("Validation error — check slug and https:// URLs.");
    }
  };

  const handleDelete = async (id: string): Promise<void> => {
    const res = await fetch("/api/admin/projects", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setStatus(`Deleted "${id}".`);
      await reload(locale);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs font-semibold text-[var(--lab-ink)] uppercase">
            Repositories & Specimens ({projects.length})
          </h2>
          <div className="flex gap-1">
            {LOCALES.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => {
                  setLocale(loc);
                  void reload(loc);
                }}
                className={`min-h-8 rounded px-2 font-mono text-xs uppercase ${
                  locale === loc
                    ? "bg-[var(--lab-ink)] text-white"
                    : "border border-[var(--lab-line)]"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>
        <ul className="space-y-2">
          {projects.map((p) => (
            <li
              key={p.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-[var(--lab-line)] bg-[var(--lab-surface)] p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--lab-ink)]">
                  {p.title}{" "}
                  <span className="font-mono text-xs font-normal text-[var(--lab-muted)]">
                    ({p.id})
                  </span>
                </p>
                <p className="truncate text-xs text-[var(--lab-muted)]">
                  {p.visible ? "Visible" : "Hidden/Memory"} · {p.category} · {p.domain}
                </p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setDraft(projectToDraft(p));
                  }}
                  className="min-h-8 rounded border border-[var(--lab-line-strong)] px-2.5 font-mono text-xs"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    void handleDelete(p.id);
                  }}
                  className="min-h-8 rounded border border-red-300 px-2.5 font-mono text-xs text-red-700"
                >
                  Del
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <ProjectEditorForm
        locale={locale}
        draft={draft}
        status={status}
        onChange={setDraft}
        onSubmit={(ev) => {
          void handleSave(ev);
        }}
      />
    </div>
  );
}
