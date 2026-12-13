import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import { resolvePlateTheme } from "../../lib/ui/plateInk";
import { BenchRouter } from "../benches/BenchRouter";
import { ProjectEmblem } from "../canvas/emblems";
import { DrawerShell } from "../ui/DrawerShell";

interface BenchDrawerProps {
  readonly project: ProjectItem | null;
  readonly messages: MessageDict;
  readonly onClose: () => void;
}

export function BenchDrawer({ project, messages, onClose }: BenchDrawerProps) {
  const theme = project ? resolvePlateTheme(project.accent, project.benchKind) : null;

  return (
    <DrawerShell
      open={project !== null}
      titleId="bench-drawer-title"
      eyebrow={project && theme ? `${project.category} · ${theme.badge}` : ""}
      title={project?.title ?? ""}
      closeLabel={t(messages, "a11y.closeDrawer")}
      onClose={onClose}
      headerTheme={
        project && theme
          ? {
              plate: theme.plate,
              ink: theme.ink,
              emblem: <ProjectEmblem kind={project.benchKind} compact={false} />,
            }
          : undefined
      }
    >
      {project && theme ? (
        <div className="space-y-6">
          <p className="text-sm leading-relaxed text-[var(--lab-ink)]">{project.summary}</p>

          {project.benchKind !== "none" ? (
            <section aria-label={t(messages, "drawer.benchTitle")} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--lab-muted)] uppercase">
                  {t(messages, "drawer.benchTitle")}
                </h3>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-8 rounded-full"
                  style={{ backgroundColor: theme.plate, border: "1px solid rgba(17,17,16,0.18)" }}
                />
              </div>
              <BenchRouter kind={project.benchKind} messages={messages} />
            </section>
          ) : (
            <p className="text-xs text-[var(--lab-muted)]">{t(messages, "drawer.noBench")}</p>
          )}

          {project.highlights.length > 0 ? (
            <section className="space-y-2">
              <h3 className="text-xs font-semibold text-[var(--lab-muted)]">
                {t(messages, "drawer.overview")}
              </h3>
              <ul className="space-y-1.5 text-sm text-[var(--lab-ink)]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: theme.paperInk }}
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="space-y-2">
            <h3 className="text-xs font-semibold text-[var(--lab-muted)]">
              {t(messages, "drawer.stack")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[4px] border border-[var(--lab-line)] bg-[var(--lab-bg)] px-2.5 py-1 font-mono text-xs text-[var(--lab-ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap gap-3 border-t border-[var(--lab-line)] pt-5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: theme.plate,
                color: theme.ink,
                boxShadow: `3px 3px 0 ${theme.shadow}`,
              }}
              className="inline-flex min-h-11 items-center rounded-[6px] border border-[var(--lab-ink)]/25 px-4 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            >
              {t(messages, "drawer.github")} ↗
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-[6px] border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-4 text-sm font-medium text-[var(--lab-ink)] hover:bg-[var(--lab-bg)]"
              >
                {t(messages, "drawer.live")} ↗
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </DrawerShell>
  );
}
