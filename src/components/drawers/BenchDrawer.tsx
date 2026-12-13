import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import { BenchRouter } from "../benches/BenchRouter";
import { DrawerShell } from "../ui/DrawerShell";

interface BenchDrawerProps {
  readonly project: ProjectItem | null;
  readonly messages: MessageDict;
  readonly onClose: () => void;
}

export function BenchDrawer({ project, messages, onClose }: BenchDrawerProps) {
  if (!project) return null;

  return (
    <DrawerShell
      open
      titleId="bench-drawer-title"
      eyebrow={`${project.category} · ${project.year}`}
      title={project.title}
      closeLabel={t(messages, "a11y.closeDrawer")}
      onClose={onClose}
    >
      <div className="space-y-6">
        <p className="text-sm leading-relaxed text-[var(--lab-ink)]">{project.summary}</p>

        {project.benchKind !== "none" ? (
          <section aria-label={t(messages, "drawer.benchTitle")} className="space-y-2">
            <h3 className="font-mono text-xs font-medium tracking-wider text-[var(--lab-muted)] uppercase">
              {t(messages, "drawer.benchTitle")}
            </h3>
            <BenchRouter kind={project.benchKind} messages={messages} />
          </section>
        ) : (
          <p className="text-xs text-[var(--lab-muted)]">{t(messages, "drawer.noBench")}</p>
        )}

        {project.highlights.length > 0 ? (
          <section className="space-y-2">
            <h3 className="font-mono text-xs font-medium tracking-wider text-[var(--lab-muted)] uppercase">
              {t(messages, "drawer.overview")}
            </h3>
            <ul className="space-y-1.5 text-sm text-[var(--lab-ink)]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--lab-ink)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="space-y-2">
          <h3 className="font-mono text-xs font-medium tracking-wider text-[var(--lab-muted)] uppercase">
            {t(messages, "drawer.stack")}
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--lab-line)] bg-[var(--lab-bg)] px-2.5 py-1 font-mono text-xs text-[var(--lab-ink)]"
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
            className="inline-flex min-h-11 items-center rounded-lg bg-[var(--lab-ink)] px-4 text-sm font-medium text-[var(--lab-surface)] transition-opacity hover:opacity-90"
          >
            {t(messages, "drawer.github")} ↗
          </a>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-4 text-sm font-medium text-[var(--lab-ink)] hover:bg-[var(--lab-bg)]"
            >
              {t(messages, "drawer.live")} ↗
            </a>
          ) : null}
        </div>
      </div>
    </DrawerShell>
  );
}
