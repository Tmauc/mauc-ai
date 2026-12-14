import {
  applyPocketSizes,
  kickBodiesIntoPocket,
  stepGravityPocket,
} from "../../lib/physics/gravity";
import type { StageBounds } from "../../lib/physics/layout";
import { getLocalMascotField } from "../../lib/physics/mascotField";
import {
  areBodiesNearHome,
  restoreBodiesHome,
  stepSpringBody,
  triggerExpandBounce,
  type SpringBody,
} from "../../lib/physics/spring";
import { clampStageHomeBodies, clearStageInlineStyles } from "./stageTransforms";

export interface StageModeState {
  drawerReservePx: number;
  awaitingExpand: boolean;
  lastFullId: string | null;
  wasDesktop: boolean;
}

export interface StageModeContext {
  readonly stage: HTMLElement;
  readonly bodies: Map<string, SpringBody>;
  readonly elements: Map<string, HTMLElement>;
  readonly state: StageModeState;
  readonly getBounds: () => StageBounds;
  readonly isDesktop: () => boolean;
  readonly isReduced: () => boolean;
  readonly cancelDrag: () => void;
  readonly resetLayout: () => void;
  readonly renderAll: () => void;
  readonly syncDeskTargets: () => void;
  readonly onRestoredHome: () => void;
  readonly wake: () => void;
}

export function stepStageFrame(ctx: StageModeContext): boolean {
  if (ctx.state.drawerReservePx > 0 && !ctx.isReduced()) {
    stepGravityPocket(
      Array.from(ctx.bodies.values()),
      ctx.getBounds(),
      ctx.state.drawerReservePx,
      getLocalMascotField(ctx.stage),
    );
    ctx.renderAll();
    return true;
  }
  let active = false;
  for (const b of ctx.bodies.values()) if (stepSpringBody(b)) active = true;
  ctx.renderAll();
  if (ctx.state.awaitingExpand && areBodiesNearHome(ctx.bodies.values())) {
    ctx.state.awaitingExpand = false;
    triggerExpandBounce(ctx.bodies, ctx.state.lastFullId);
    ctx.onRestoredHome();
    ctx.syncDeskTargets();
    return true;
  }
  return active;
}

export function handleStageBreakpointResize(ctx: StageModeContext): void {
  const desktop = ctx.isDesktop();
  if (!desktop) {
    if (ctx.state.wasDesktop) {
      ctx.cancelDrag();
      clearStageInlineStyles(ctx.elements);
      if (ctx.state.drawerReservePx === 0) ctx.onRestoredHome();
    }
    ctx.state.wasDesktop = false;
    return;
  }
  if (!ctx.state.wasDesktop || ctx.bodies.size === 0) {
    ctx.resetLayout();
    if (ctx.state.drawerReservePx > 0) applyPocketSizes(ctx.bodies, ctx.state.lastFullId);
    ctx.state.wasDesktop = true;
    return;
  }
  if (ctx.state.drawerReservePx === 0) {
    clampStageHomeBodies(ctx.bodies.values(), ctx.getBounds());
    ctx.syncDeskTargets();
  } else ctx.wake();
  ctx.state.wasDesktop = true;
}

export function snapBodiesToTargets(bodies: Iterable<SpringBody>): void {
  for (const b of bodies) Object.assign(b, { x: b.targetX, y: b.targetY, vx: 0, vy: 0 });
}

function snapBodiesToHome(bodies: Iterable<SpringBody>): void {
  for (const b of bodies)
    Object.assign(b, { x: b.homeX, y: b.homeY, targetX: b.homeX, targetY: b.homeY, vx: 0, vy: 0 });
}

function snapBodiesToStaticPocket(
  bodies: Iterable<SpringBody>,
  bounds: StageBounds,
  drawerReservePx: number,
): void {
  const usableW = Math.max(240, bounds.width - drawerReservePx - 24);
  let y = 16;
  for (const b of bodies) {
    const x = Math.max(20, Math.min(usableW - b.w, 24));
    const ny = Math.min(Math.max(16, bounds.height - b.h - 12), y);
    Object.assign(b, { x, y: ny, targetX: x, targetY: ny, vx: 0, vy: 0, rotate: 0 });
    y += b.h + 12;
  }
}

export function applyDrawerState(
  ctx: StageModeContext,
  reservePx: number,
  activeId: string | null,
): void {
  const prevReserve = ctx.state.drawerReservePx;
  ctx.state.drawerReservePx = reservePx;
  if (!ctx.isDesktop()) {
    if (reservePx === 0) ctx.onRestoredHome();
    return;
  }
  ctx.cancelDrag();
  if (reservePx > 0) {
    ctx.state.awaitingExpand = false;
    ctx.state.lastFullId = activeId;
    applyPocketSizes(ctx.bodies, activeId);
    if (ctx.isReduced()) {
      snapBodiesToStaticPocket(ctx.bodies.values(), ctx.getBounds(), reservePx);
      ctx.renderAll();
      return;
    }
    if (prevReserve === 0) kickBodiesIntoPocket(Array.from(ctx.bodies.values()));
    ctx.wake();
    return;
  }
  if (prevReserve > 0) {
    restoreBodiesHome(ctx.bodies.values());
    if (ctx.isReduced()) {
      snapBodiesToHome(ctx.bodies.values());
      ctx.onRestoredHome();
      ctx.renderAll();
      return;
    }
    ctx.state.awaitingExpand = true;
  }
  ctx.wake();
}
