import { useStore } from "@nanostores/react";
import { useRef } from "react";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import { trackPageViewOnce } from "../../lib/dom/analyticsBeacon";
import {
  $aboutOpen,
  $activeProjectId,
  $resetCounter,
  $selectedProjectId,
  closeAllDrawers,
  openProjectDrawer,
} from "../../stores/labStore";
import { AboutDrawer } from "../drawers/AboutDrawer";
import { BenchDrawer } from "../drawers/BenchDrawer";
import { ProjectCard } from "./ProjectCard";
import { attachStageController, type StageController } from "./stageController";

interface LabCanvasProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly projects: readonly ProjectItem[];
}

export function LabCanvas({ locale, messages, projects }: LabCanvasProps) {
  const activeProjectId = useStore($activeProjectId);
  const aboutOpen = useStore($aboutOpen);
  const selectedId = useStore($selectedProjectId);
  const controllerRef = useRef<StageController | null>(null);

  const projectIds = projects.map((p) => p.id);
  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null;

  return (
    <section
      aria-label={t(messages, "a11y.labRegion")}
      className="relative mx-auto w-full max-w-[1360px] px-4 pb-28 sm:px-6 lg:px-8"
    >
      <div
        ref={(el) => {
          if (!el) return;
          trackPageViewOnce(locale);
          const urlProject = new URLSearchParams(window.location.search).get("project");
          if (urlProject && projectIds.includes(urlProject)) {
            openProjectDrawer(urlProject);
          }
          const ctrl = attachStageController(el, projectIds, openProjectDrawer);
          controllerRef.current = ctrl;
          const unsubReset = $resetCounter.listen(() => {
            ctrl.resetLayout();
          });
          const unsubDrawer = $activeProjectId.listen((id) => {
            ctrl.setDrawerReserve(id ? 520 : 0);
          });
          const unsubAbout = $aboutOpen.listen((open) => {
            ctrl.setDrawerReserve(open ? 520 : 0);
          });
          return () => {
            unsubReset();
            unsubDrawer();
            unsubAbout();
            ctrl.destroy();
            controllerRef.current = null;
          };
        }}
        className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:block lg:h-[580px] xl:h-[640px]"
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            messages={messages}
            selected={selectedId === project.id || activeProjectId === project.id}
            onOpen={openProjectDrawer}
            onNudge={(id, dx, dy) => {
              controllerRef.current?.nudgeCard(id, dx, dy);
            }}
          />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--lab-line)] pt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {projects.map((project) => {
            const isCurrent = activeProjectId === project.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  openProjectDrawer(project.id);
                }}
                aria-pressed={isCurrent}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                  isCurrent
                    ? "border-[var(--lab-ink)] bg-[var(--lab-ink)] text-[var(--lab-surface)]"
                    : "border-[var(--lab-line)] bg-[var(--lab-surface)] text-[var(--lab-ink)] hover:border-[var(--lab-line-strong)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: isCurrent ? "#ffffff" : project.accent }}
                />
                {project.title}
              </button>
            );
          })}
        </div>
        <p className="font-mono text-xs text-[var(--lab-muted)]">
          {t(messages, "dock.specimens", { count: projects.length })}
        </p>
      </div>

      <BenchDrawer project={activeProject} messages={messages} onClose={closeAllDrawers} />
      <AboutDrawer open={aboutOpen} messages={messages} onClose={closeAllDrawers} />
    </section>
  );
}
