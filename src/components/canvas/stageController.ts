import type { SpringBody } from "../../lib/physics/spring";
import { attachPointerDrag } from "./pointerDrag";
import {
  applyDrawerState,
  handleStageBreakpointResize,
  snapBodiesToTargets,
  stepStageFrame,
  type StageModeContext,
  type StageModeState,
} from "./stageDrawerMode";
import {
  applyDeskRepulsion,
  bindChatRepulsion,
  nudgeStageBody,
  renderBodyTransform,
  resetStageBodies,
} from "./stageTransforms";

export interface StageController {
  readonly resetLayout: () => void;
  readonly nudgeCard: (id: string, dx: number, dy: number) => void;
  readonly setDrawerState: (reservePx: number, activeId: string | null) => void;
  readonly destroy: () => void;
}

const isDesktop = (): boolean => window.innerWidth >= 1024;
const isReduced = (): boolean => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function attachStageController(
  stage: HTMLElement,
  ids: readonly string[],
  onActivate: (id: string) => void,
  onRestoredHome: () => void,
): StageController {
  const bodies = new Map<string, SpringBody>();
  const elements = new Map<string, HTMLElement>();
  const state: StageModeState = {
    drawerReservePx: 0,
    awaitingExpand: false,
    lastFullId: null,
    wasDesktop: isDesktop(),
  };
  let rafId = 0;

  const getBounds = () => ({ width: stage.clientWidth || 1100, height: stage.clientHeight || 580 });
  const renderAll = (): void => {
    if (!isDesktop()) return;
    for (const [id, b] of bodies) renderBodyTransform(elements.get(id), b, isReduced());
  };
  const wake = (): void => {
    if (!rafId && isDesktop()) rafId = requestAnimationFrame(tick);
  };
  const syncDeskTargets = (): void => {
    if (!isDesktop() || state.drawerReservePx > 0 || state.awaitingExpand) return;
    applyDeskRepulsion(stage, bodies.values(), getBounds());
    if (isReduced()) {
      snapBodiesToTargets(bodies.values());
      renderAll();
      return;
    }
    wake();
  };
  const resetLayout = (): void => {
    if (!isDesktop()) return;
    resetStageBodies(ids, bodies, elements, getBounds(), isReduced());
    syncDeskTargets();
  };

  for (const id of ids) {
    const el = stage.querySelector<HTMLElement>(`[data-card-id="${id}"]`);
    if (el) elements.set(id, el);
  }

  const drag = attachPointerDrag({
    stage,
    bodies,
    isDesktop,
    getBounds,
    getDrawerReserve: () => state.drawerReservePx,
    onWake: wake,
    onLayoutDirty: syncDeskTargets,
    onActivate,
  });

  const modeCtx: StageModeContext = {
    stage,
    bodies,
    elements,
    state,
    getBounds,
    isDesktop,
    isReduced,
    cancelDrag: drag.cancelDrag,
    resetLayout,
    renderAll,
    syncDeskTargets,
    onRestoredHome,
    wake,
  };

  function tick(): void {
    rafId = 0;
    if (!isDesktop()) return;
    if (stepStageFrame(modeCtx)) rafId = requestAnimationFrame(tick);
  }

  resetLayout();

  const ro = new ResizeObserver(() => {
    handleStageBreakpointResize(modeCtx);
  });
  ro.observe(stage);
  const detachChat = bindChatRepulsion(syncDeskTargets);

  return {
    resetLayout,
    nudgeCard: (id, dx, dy) => {
      const b = bodies.get(id);
      if (!b || !isDesktop()) return;
      nudgeStageBody(b, dx, dy, getBounds(), state.drawerReservePx);
      syncDeskTargets();
    },
    setDrawerState: (reservePx, activeId) => {
      applyDrawerState(modeCtx, reservePx, activeId);
    },
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      detachChat();
      drag.destroy();
    },
  };
}
