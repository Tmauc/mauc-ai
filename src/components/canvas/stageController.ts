import { clampCardPosition, computeInitialLayout } from "../../lib/physics/layout";
import { stepSpringBody, type SpringBody } from "../../lib/physics/spring";
import { attachPointerDrag } from "./pointerDrag";

export interface StageController {
  readonly resetLayout: () => void;
  readonly nudgeCard: (id: string, dx: number, dy: number) => void;
  readonly setDrawerReserve: (reservePx: number) => void;
  readonly destroy: () => void;
}

export function attachStageController(
  stage: HTMLElement,
  ids: readonly string[],
  onActivate: (id: string) => void,
): StageController {
  const bodies = new Map<string, SpringBody>();
  const elements = new Map<string, HTMLElement>();
  let rafId = 0;
  let drawerReservePx = 0;

  const isDesktop = (): boolean => window.innerWidth >= 1024;
  const reducedMotion = (): boolean =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const getBounds = () => ({ width: stage.clientWidth || 1100, height: stage.clientHeight || 620 });

  const applyTransform = (id: string, body: SpringBody): void => {
    const el = elements.get(id);
    if (!el || !isDesktop()) return;
    const rot = reducedMotion() ? 0 : body.rotate;
    el.style.transform = `translate3d(${body.x.toFixed(1)}px, ${body.y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
  };

  const tick = (): void => {
    rafId = 0;
    if (!isDesktop()) return;
    let active = false;
    for (const [id, body] of bodies) {
      if (stepSpringBody(body)) active = true;
      applyTransform(id, body);
    }
    if (active) rafId = requestAnimationFrame(tick);
  };

  const wake = (): void => {
    if (!rafId && isDesktop()) rafId = requestAnimationFrame(tick);
  };

  const resetLayout = (): void => {
    const points = computeInitialLayout(ids.length, getBounds());
    ids.forEach((id, idx) => {
      const pt = points[idx] ?? { x: 24, y: 24, rotate: 0 };
      const existing = bodies.get(id);
      if (existing) {
        existing.targetX = pt.x;
        existing.targetY = pt.y;
        existing.restRotate = pt.rotate;
        if (reducedMotion()) {
          existing.x = pt.x;
          existing.y = pt.y;
          existing.rotate = 0;
        }
      } else {
        bodies.set(id, {
          x: pt.x,
          y: pt.y,
          vx: 0,
          vy: 0,
          targetX: pt.x,
          targetY: pt.y,
          restRotate: pt.rotate,
          rotate: reducedMotion() ? 0 : pt.rotate,
          dragging: false,
        });
      }
      const body = bodies.get(id);
      if (body) applyTransform(id, body);
    });
    wake();
  };

  const clampAll = (): void => {
    const bounds = getBounds();
    for (const [id, body] of bodies) {
      const clamped = clampCardPosition(
        { x: body.targetX, y: body.targetY },
        bounds,
        drawerReservePx,
      );
      body.targetX = clamped.x;
      body.targetY = clamped.y;
      if (reducedMotion()) {
        body.x = clamped.x;
        body.y = clamped.y;
        applyTransform(id, body);
      }
    }
    wake();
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
    onActivate,
  });

  const ro = new ResizeObserver(() => {
    if (isDesktop()) clampAll();
  });
  ro.observe(stage);

  return {
    resetLayout,
    nudgeCard: (id, dx, dy) => {
      const body = bodies.get(id);
      if (!body || !isDesktop()) return;
      const clamped = clampCardPosition(
        { x: body.targetX + dx, y: body.targetY + dy },
        getBounds(),
        drawerReservePx,
      );
      body.targetX = clamped.x;
      body.targetY = clamped.y;
      wake();
    },
    setDrawerReserve: (reservePx) => {
      drawerReservePx = reservePx;
      if (isDesktop()) clampAll();
    },
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      detachDrag();
    },
  };
}
