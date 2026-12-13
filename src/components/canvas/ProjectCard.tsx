import type { KeyboardEvent } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";

interface ProjectCardProps {
  readonly project: ProjectItem;
  readonly messages: MessageDict;
  readonly selected: boolean;
  readonly onOpen: (id: string) => void;
  readonly onNudge: (id: string, dx: number, dy: number) => void;
}

export function ProjectCard({ project, messages, selected, onOpen, onNudge }: ProjectCardProps) {
  const handleKeyDown = (ev: KeyboardEvent<HTMLButtonElement>): void => {
    if (!ev.shiftKey) return;
    const step = 32;
    if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      onNudge(project.id, -step, 0);
    } else if (ev.key === "ArrowRight") {
      ev.preventDefault();
      onNudge(project.id, step, 0);
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      onNudge(project.id, 0, -step);
    } else if (ev.key === "ArrowDown") {
      ev.preventDefault();
      onNudge(project.id, 0, step);
    }
  };

  return (
    <button
      type="button"
      data-card-id={project.id}
      onClick={() => {
        if (window.innerWidth < 1024) onOpen(project.id);
      }}
      onKeyDown={handleKeyDown}
      aria-label={t(messages, "a11y.cardAction", { title: project.title })}
      title={t(messages, "a11y.cardMoveHint")}
      className={`group flex w-full cursor-pointer flex-col justify-between rounded-xl border bg-[var(--lab-surface)] p-4 text-left shadow-[0_1px_2px_rgba(17,17,16,0.05),0_10px_28px_rgba(17,17,16,0.05)] transition-shadow hover:shadow-[0_4px_12px_rgba(17,17,16,0.08),0_18px_36px_rgba(17,17,16,0.09)] lg:absolute lg:top-0 lg:left-0 lg:h-[164px] lg:w-[252px] lg:touch-none lg:select-none ${
        selected
          ? "border-[var(--lab-ink)] ring-1 ring-[var(--lab-ink)]"
          : "border-[var(--lab-line)]"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-[var(--lab-muted)] uppercase">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            {project.category}
          </span>
          <span className="font-mono text-[11px] text-[var(--lab-muted)]">{project.year}</span>
        </div>
        <h2 className="mt-2.5 text-[15px] font-semibold tracking-tight text-[var(--lab-ink)]">
          {project.title}
        </h2>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--lab-muted)]">
          {project.tagline}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-[var(--lab-line)] bg-[var(--lab-bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--lab-muted)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </button>
  );
}
