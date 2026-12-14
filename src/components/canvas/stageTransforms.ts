import {
  computeDeskTargets,
  observeChatBubble,
  readChatObstacle,
} from "../../lib/physics/deskRepulsion";
import {
  clampCardPosition,
  computeInitialLayout,
  type StageBounds,
} from "../../lib/physics/layout";
import { createSpringBody, resetBodyToPoint, type SpringBody } from "../../lib/physics/spring";
import { $mascotChatOpen } from "../../stores/labStore";

export function renderBodyTransform(
  el: HTMLElement | undefined,
  body: SpringBody,
  reduced: boolean,
): void {
  if (!el) return;
  const r = reduced ? 0 : body.rotate;
  const s = reduced ? 1 : body.scale;
  el.style.transform = `translate3d(${body.x.toFixed(1)}px,${body.y.toFixed(1)}px,0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`;
}

export function resetStageBodies(
  ids: readonly string[],
  bodies: Map<string, SpringBody>,
  elements: Map<string, HTMLElement>,
  bounds: StageBounds,
  reduced: boolean,
): void {
  const pts = computeInitialLayout(ids.length, bounds);
  ids.forEach((id, idx) => {
    const pt = pts[idx] ?? { x: 24, y: 24, rotate: 0 };
    const cur = bodies.get(id);
    if (cur) resetBodyToPoint(cur, pt.x, pt.y, pt.rotate, reduced);
    else bodies.set(id, createSpringBody(pt.x, pt.y, pt.rotate, reduced));
    const b = bodies.get(id);
    if (b) renderBodyTransform(elements.get(id), b, reduced);
  });
}

export function clampStageHomeBodies(bodies: Iterable<SpringBody>, bounds: StageBounds): void {
  for (const b of bodies) {
    const c = clampCardPosition({ x: b.homeX, y: b.homeY }, bounds, 0);
    Object.assign(b, { homeX: c.x, homeY: c.y, targetX: c.x, targetY: c.y });
  }
}

export function nudgeStageBody(
  body: SpringBody,
  dx: number,
  dy: number,
  bounds: StageBounds,
  drawerReservePx: number,
): void {
  const c = clampCardPosition(
    { x: body.targetX + dx, y: body.targetY + dy },
    bounds,
    drawerReservePx,
  );
  Object.assign(body, {
    targetX: c.x,
    targetY: c.y,
    ...(drawerReservePx === 0 ? { homeX: c.x, homeY: c.y } : {}),
  });
}

export function applyDeskRepulsion(
  stage: HTMLElement,
  bodies: Iterable<SpringBody>,
  bounds: StageBounds,
): void {
  const obstacle = $mascotChatOpen.get() ? readChatObstacle(stage) : null;
  computeDeskTargets(Array.from(bodies), bounds, obstacle);
}

export function clearStageInlineStyles(elements: Map<string, HTMLElement>): void {
  for (const el of elements.values()) {
    el.style.transform = "";
    el.style.zIndex = "";
  }
}

export function bindChatRepulsion(onChange: () => void): () => void {
  let stopBubble: (() => void) | null = null;
  const unsub = $mascotChatOpen.listen((open) => {
    stopBubble?.();
    stopBubble = open ? observeChatBubble(onChange) : null;
    if (!open) onChange();
  });
  return () => {
    stopBubble?.();
    unsub();
  };
}
