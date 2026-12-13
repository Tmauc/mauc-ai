import {
  applyPocketSizes,
  kickBodiesIntoPocket,
  stepGravityPocket,
} from "../../lib/physics/gravity";
import { getLocalMascotField } from "../../lib/physics/mascotField";
import {
  areBodiesNearHome,
  restoreBodiesHome,
  stepSpringBody,
  triggerExpandBounce,
  type SpringBody,
} from "../../lib/physics/spring";
import { attachPointerDrag } from "./pointerDrag";
import {
  applyDeskRepulsion,
  bindChatRepulsion,
  clampStageHomeBodies,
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
  let rafId = 0;
  let drawerReservePx = 0;
  let awaitingExpand = false;
  let lastFullId: string | null = null;

  const getBounds = () => ({ width: stage.clientWidth || 1100, height: stage.clientHeight || 580 });
  const renderAll = (): void => {
    if (!isDesktop()) return;
    for (const [id, b] of bodies) renderBodyTransform(elements.get(id), b, isReduced());
  };
  const wake = (): void => {
    if (!rafId && isDesktop()) rafId = requestAnimationFrame(tick);
  };
  const syncDeskTargets = (): void => {
    if (!isDesktop() || drawerReservePx > 0 || awaitingExpand) return;
    applyDeskRepulsion(stage, bodies.values(), getBounds());
    wake();
  };

  const tick = (): void => {
    rafId = 0;
    if (!isDesktop()) return;
    let active = false;
    if (drawerReservePx > 0 && !isReduced()) {
      const list = Array.from(bodies.values());
      stepGravityPocket(list, getBounds(), drawerReservePx, getLocalMascotField(stage));
      renderAll();
      active = true;
    } else {
      for (const b of bodies.values()) if (stepSpringBody(b)) active = true;
      renderAll();
      if (awaitingExpand && areBodiesNearHome(bodies.values())) {
        awaitingExpand = false;
        triggerExpandBounce(bodies, lastFullId);
        onRestoredHome();
        syncDeskTargets();
        active = true;
      }
    }
    if (active) rafId = requestAnimationFrame(tick);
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
  resetLayout();

  const detachDrag = attachPointerDrag({
    stage,
    bodies,
    isDesktop,
    getBounds,
    getDrawerReserve: () => drawerReservePx,
    onWake: wake,
    onLayoutDirty: syncDeskTargets,
    onActivate,
  });
  const ro = new ResizeObserver(() => {
    if (!isDesktop()) return;
    if (drawerReservePx === 0) clampStageHomeBodies(bodies.values(), getBounds());
    if (drawerReservePx === 0) syncDeskTargets();
    else wake();
  });
  ro.observe(stage);
  const detachChat = bindChatRepulsion(syncDeskTargets);

  return {
    resetLayout,
    nudgeCard: (id, dx, dy) => {
      const b = bodies.get(id);
      if (!b || !isDesktop()) return;
      nudgeStageBody(b, dx, dy, getBounds(), drawerReservePx);
      syncDeskTargets();
    },
    setDrawerState: (reservePx, activeId) => {
      const prev = drawerReservePx;
      drawerReservePx = reservePx;
      if (!isDesktop()) return;
      if (reservePx > 0) {
        awaitingExpand = false;
        lastFullId = activeId;
        applyPocketSizes(bodies, activeId);
        if (prev === 0 && !isReduced()) kickBodiesIntoPocket(Array.from(bodies.values()));
      } else if (prev > 0) {
        restoreBodiesHome(bodies.values());
        if (isReduced()) onRestoredHome();
        else awaitingExpand = true;
      }
      wake();
    },
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      detachChat();
      detachDrag();
    },
  };
}
