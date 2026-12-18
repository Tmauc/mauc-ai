import { useStore } from "@nanostores/react";
import { useCallback, useRef } from "react";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import { trackPageViewOnce } from "../../lib/dom/analyticsBeacon";
import {
  $aboutOpen,
  $activeProjectId,
  $pocketCompact,
  $pocketFullId,
  $resetCounter,
  $selectedProjectId,
  closeAllDrawers,
  finishPocketRestore,
  openProjectDrawer,
  resetTransientLabState,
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
  const pocketCompact = useStore($pocketCompact);
  const pocketFullId = useStore($pocketFullId);
  const controllerRef = useRef<StageController | null>(null);

  const projectIdsKey = projects.map((p) => p.id).join("|");
  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null;

  const attachStage = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el) return;
      const ids = projectIdsKey ? projectIdsKey.split("|") : [];
      trackPageViewOnce(locale);
      const ctrl = attachStageController(el, ids, openProjectDrawer, finishPocketRestore);
      controllerRef.current = ctrl;
      const unsubReset = $resetCounter.listen(() => {
        ctrl.resetLayout();
      });
      const syncReserve = (): void => {
        const activeId = $activeProjectId.get();
        const isOpen = activeId !== null || $aboutOpen.get();
        if (!isOpen) {
          ctrl.setDrawerState(0, null);
          return;
        }
        const overlap = Math.round(el.getBoundingClientRect().right - (window.innerWidth - 540));
        ctrl.setDrawerState(Math.max(1, overlap), activeId);
      };
      const unsubDrawer = $activeProjectId.listen(syncReserve);
      const unsubAbout = $aboutOpen.listen(syncReserve);
      window.addEventListener("resize", syncReserve);
      const urlProject = new URLSearchParams(window.location.search).get("project");
      if (urlProject && ids.includes(urlProject)) {
        openProjectDrawer(urlProject);
      }
      syncReserve();
      return () => {
        window.removeEventListener("resize", syncReserve);
        unsubReset();
        unsubDrawer();
        unsubAbout();
        ctrl.destroy();
        controllerRef.current = null;
        resetTransientLabState();
      };
    },
    [locale, projectIdsKey],
  );

  return (
    <section
      aria-label={t(messages, "a11y.labRegion")}
      className="relative mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-4 pb-16 sm:px-6 lg:px-8 lg:pb-0"
    >
      <div
        ref={attachStage}
        className="relative isolate grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:block lg:min-h-[580px] lg:flex-1"
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            messages={messages}
            selected={selectedId === project.id || activeProjectId === project.id}
            minimized={pocketCompact && pocketFullId !== project.id}
            onOpen={openProjectDrawer}
            onNudge={(id, dx, dy) => {
              controllerRef.current?.nudgeCard(id, dx, dy);
            }}
          />
        ))}
      </div>

      <BenchDrawer project={activeProject} messages={messages} onClose={closeAllDrawers} />
      <AboutDrawer open={aboutOpen} locale={locale} messages={messages} onClose={closeAllDrawers} />
    </section>
  );
}
