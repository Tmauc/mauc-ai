import type { CSSProperties } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import { resolvePlateTheme } from "../../lib/ui/plateInk";
import { CardPlate, nudgeFromKey } from "./CardPlate";

interface ProjectCardProps {
  readonly project: ProjectItem;
  readonly index?: number;
  readonly messages: MessageDict;
  readonly selected: boolean;
  readonly minimized?: boolean;
  readonly onOpen: (id: string) => void;
  readonly onNudge: (id: string, dx: number, dy: number) => void;
  readonly onHover?: (id: string, el: HTMLElement) => void;
}

export function ProjectCard({
  project,
  index = 0,
  messages,
  selected,
  minimized = false,
  onOpen,
  onNudge,
  onHover,
}: ProjectCardProps) {
  const theme = resolvePlateTheme(project.accent, project.benchKind);
  const primaryTech = project.stack[0];
  const cardStyle = {
    animationDelay: `${index * 50}ms`,
    "--plate-shadow": theme.shadow,
  } as CSSProperties;

  return (
    <button
      type="button"
      data-card-id={project.id}
      data-minimized={minimized ? "true" : "false"}
      data-selected={selected ? "true" : "false"}
      onClick={() => {
        if (window.innerWidth < 1024) onOpen(project.id);
      }}
      onMouseEnter={(ev) => {
        onHover?.(project.id, ev.currentTarget);
      }}
      onKeyDown={(ev) => {
        nudgeFromKey(ev, project.id, onNudge);
      }}
      aria-label={t(messages, "a11y.cardAction", { title: project.title })}
      title={t(messages, "a11y.cardMoveHint")}
      style={cardStyle}
      className={`lab-card-enter lab-press-card group flex w-full cursor-grab flex-col overflow-hidden rounded-[8px] border bg-[var(--lab-surface)] text-left lg:absolute lg:top-0 lg:left-0 lg:touch-none lg:select-none ${
        minimized
          ? "lg:h-[74px] lg:w-[218px] lg:flex-row lg:opacity-95"
          : "lg:h-[198px] lg:w-[278px] lg:opacity-100"
      } ${selected ? "border-[var(--lab-ink)]" : "border-[var(--lab-line-strong)]"}`}
    >
      <CardPlate kind={project.benchKind} theme={theme} minimized={minimized} />

      <div
        className={`flex min-w-0 flex-1 flex-col justify-between ${
          minimized ? "px-3.5 py-2.5 lg:justify-center lg:px-3 lg:py-2" : "px-3.5 py-2.5"
        }`}
      >
        <div className="min-w-0">
          <h2
            className={`truncate font-semibold tracking-[-0.02em] text-[var(--lab-ink)] ${
              minimized ? "text-[16px] lg:text-[13.5px]" : "text-[16px]"
            }`}
          >
            {project.title}
          </h2>
          <p
            className={`mt-0.5 line-clamp-2 text-[12px] leading-[1.35] text-[var(--lab-muted)] ${
              minimized ? "lg:hidden" : ""
            }`}
          >
            {project.tagline}
          </p>
          <p
            style={{ color: theme.paperInk }}
            className={
              minimized
                ? "hidden font-mono text-[10px] font-medium tracking-wider uppercase lg:mt-0.5 lg:block"
                : "hidden"
            }
          >
            {theme.badge} · {project.category}
          </p>
        </div>

        <div
          className={`mt-2 flex items-center justify-between gap-2 border-t border-[var(--lab-line)] pt-2 ${
            minimized ? "lg:hidden" : ""
          }`}
        >
          <span
            style={{ color: theme.paperInk }}
            className="truncate font-mono text-[10px] font-medium tracking-wider uppercase"
          >
            {project.category}
          </span>
          {primaryTech ? (
            <span className="shrink-0 rounded-[3px] border border-[var(--lab-line)] bg-[var(--lab-bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--lab-muted)]">
              {primaryTech}
            </span>
          ) : null}
        </div>
      </div>
    </button>
  );
}
