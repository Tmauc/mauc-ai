import { CARD_HEIGHT, CARD_WIDTH } from "./layout";

export interface SpringBody {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  homeX: number;
  homeY: number;
  restRotate: number;
  rotate: number;
  scale: number;
  vs: number;
  dragging: boolean;
}

const STIFFNESS = 0.1;
const DAMPING = 0.79;
const SCALE_STIFFNESS = 0.22;
const SCALE_DAMPING = 0.68;
const SETTLE_EPSILON = 0.1;

export function createSpringBody(
  x: number,
  y: number,
  restRotate: number,
  reduced: boolean,
): SpringBody {
  return {
    x,
    y,
    w: CARD_WIDTH,
    h: CARD_HEIGHT,
    vx: 0,
    vy: 0,
    targetX: x,
    targetY: y,
    homeX: x,
    homeY: y,
    restRotate,
    rotate: reduced ? 0 : restRotate,
    scale: 1,
    vs: 0,
    dragging: false,
  };
}

export function restoreBodiesHome(bodies: Iterable<SpringBody>): void {
  for (const body of bodies) {
    body.w = CARD_WIDTH;
    body.h = CARD_HEIGHT;
    body.targetX = body.homeX;
    body.targetY = body.homeY;
  }
}

export function areBodiesNearHome(bodies: Iterable<SpringBody>, threshold = 18): boolean {
  for (const body of bodies) {
    if (Math.hypot(body.homeX - body.x, body.homeY - body.y) > threshold) return false;
  }
  return true;
}

export function triggerExpandBounce(bodies: Map<string, SpringBody>, skipId: string | null): void {
  for (const [id, body] of bodies) {
    if (id === skipId) continue;
    body.scale = 0.95;
    body.vs = 0.032;
  }
}

export function resetBodyToPoint(
  body: SpringBody,
  x: number,
  y: number,
  rotate: number,
  reduced: boolean,
): void {
  body.w = CARD_WIDTH;
  body.h = CARD_HEIGHT;
  body.homeX = x;
  body.homeY = y;
  body.targetX = x;
  body.targetY = y;
  body.restRotate = rotate;
  body.scale = 1;
  body.vs = 0;
  if (reduced) {
    body.x = x;
    body.y = y;
    body.rotate = 0;
  }
}

export function stepSpringBody(body: SpringBody): boolean {
  if (body.dragging) {
    const targetTilt = Math.max(-7, Math.min(7, body.vx * 0.45));
    body.rotate += (targetTilt - body.rotate) * 0.25;
    return true;
  }

  const dx = body.targetX - body.x;
  const dy = body.targetY - body.y;
  body.vx = (body.vx + dx * STIFFNESS) * DAMPING;
  body.vy = (body.vy + dy * STIFFNESS) * DAMPING;
  body.x += body.vx;
  body.y += body.vy;

  const tiltTarget = body.restRotate + Math.max(-6, Math.min(6, body.vx * 0.35));
  body.rotate += (tiltTarget - body.rotate) * 0.2;

  body.vs = (body.vs + (1 - body.scale) * SCALE_STIFFNESS) * SCALE_DAMPING;
  body.scale += body.vs;

  const scaleMoving = Math.abs(1 - body.scale) > 0.001 || Math.abs(body.vs) > 0.001;
  const posMoving =
    Math.abs(dx) > SETTLE_EPSILON ||
    Math.abs(dy) > SETTLE_EPSILON ||
    Math.abs(body.vx) > SETTLE_EPSILON ||
    Math.abs(body.vy) > SETTLE_EPSILON ||
    Math.abs(body.rotate - body.restRotate) > 0.05;

  if (!posMoving) {
    body.x = body.targetX;
    body.y = body.targetY;
    body.vx = 0;
    body.vy = 0;
    body.rotate = body.restRotate;
  }
  if (!scaleMoving) {
    body.scale = 1;
    body.vs = 0;
  }
  return posMoving || scaleMoving;
}
