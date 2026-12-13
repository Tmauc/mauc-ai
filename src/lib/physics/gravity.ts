import {
  CARD_HEIGHT,
  CARD_WIDTH,
  MINI_CARD_HEIGHT,
  MINI_CARD_WIDTH,
  type StageBounds,
} from "./layout";
import type { MascotLiveField } from "./mascotField";
import type { SpringBody } from "./spring";

const GRAVITY_Y = 0.32;
const AIR_DAMP = 0.975;
const GROUND_FRICTION = 0.82;
const STACK_FRICTION = 0.88;
const BOUNCE_MIN = 1.6;
const GAP = 12;
const PAD_X = 20;
const PAD_TOP = 16;
const PAD_BOTTOM = 12;
const SLEEP = 0.08;

const bounce = (impact: number): number => (impact > BOUNCE_MIN ? impact * 0.22 : 0);

export function applyPocketSizes(bodies: Map<string, SpringBody>, activeId: string | null): void {
  for (const [id, body] of bodies) {
    body.w = id === activeId ? CARD_WIDTH : MINI_CARD_WIDTH;
    body.h = id === activeId ? CARD_HEIGHT : MINI_CARD_HEIGHT;
  }
}

export function kickBodiesIntoPocket(bodies: readonly SpringBody[]): void {
  bodies.forEach((body, idx) => {
    body.vx += -2.8 - (idx % 3) * 0.7;
    body.vy += idx % 2 === 0 ? -1.4 : 0.8;
  });
}

function applyMascotNudge(body: SpringBody, mascot: Readonly<MascotLiveField>): boolean {
  if (!mascot.active) return false;
  const dx = body.x + body.w / 2 - mascot.x;
  const dy = body.y + body.h / 2 - mascot.y;
  const reachX = body.w / 2 + 72;
  const reachY = body.h / 2 + 72;
  if (Math.abs(dx) >= reachX || Math.abs(dy) >= reachY) return false;

  const dist = Math.max(12, Math.hypot(dx, dy));
  const boost = 1 + Math.min(1.8, Math.hypot(mascot.vx, mascot.vy) * 0.18);
  const strength = (1 - dist / Math.hypot(reachX, reachY)) * 1.45 * boost;
  body.vx += (dx / dist) * strength + mascot.vx * 0.12;
  body.vy += (dy / dist) * strength + mascot.vy * 0.12;
  return true;
}

function resolveAxisImpulse(a: SpringBody, b: SpringBody, axis: "x" | "y", dir: number): void {
  const relV = axis === "x" ? (b.vx - a.vx) * dir : (b.vy - a.vy) * dir;
  if (relV >= 0) return;
  const impulse = -(1 + (-relV > BOUNCE_MIN ? 0.16 : 0)) * relV * 0.5;
  if (axis === "x") {
    a.vx -= dir * impulse;
    b.vx += dir * impulse;
  } else {
    a.vy -= dir * impulse;
    b.vy += dir * impulse;
    a.vx *= STACK_FRICTION;
    b.vx *= STACK_FRICTION;
  }
}

function resolvePairCollision(a: SpringBody, b: SpringBody, pocketBottom: number): boolean {
  const dx = b.x + b.w / 2 - (a.x + a.w / 2);
  const dy = b.y + b.h / 2 - (a.y + a.h / 2);
  const overlapX = (a.w + b.w) / 2 + GAP - Math.abs(dx);
  const overlapY = (a.h + b.h) / 2 + GAP - Math.abs(dy);
  if (overlapX <= 0 || overlapY <= 0) return false;

  if (overlapX < overlapY) {
    const dir = dx === 0 ? (a.restRotate >= 0 ? 1 : -1) : Math.sign(dx);
    const corr = Math.max(0, overlapX - 0.25) * 0.5;
    a.x -= dir * corr;
    b.x += dir * corr;
    resolveAxisImpulse(a, b, "x", dir);
  } else {
    const dir = dy === 0 ? 1 : Math.sign(dy);
    const corr = Math.max(0, overlapY - 0.25);
    if (a.y + a.h >= pocketBottom - 1 && dir < 0) b.y -= corr;
    else if (b.y + b.h >= pocketBottom - 1 && dir > 0) a.y -= corr;
    else {
      a.y -= dir * corr * 0.5;
      b.y += dir * corr * 0.5;
    }
    resolveAxisImpulse(a, b, "y", dir);
  }
  return true;
}

function constrainBodyToPocket(body: SpringBody, right: number, bottom: number): void {
  const maxX = Math.max(PAD_X, right - body.w);
  const maxY = Math.max(PAD_TOP, bottom - body.h);
  if (body.x < PAD_X) {
    body.x = PAD_X;
    body.vx = bounce(-body.vx);
  } else if (body.x > maxX) {
    body.x = maxX;
    body.vx = -bounce(body.vx);
  }
  if (body.y < PAD_TOP) {
    body.y = PAD_TOP;
    body.vy = bounce(-body.vy);
  } else if (body.y >= maxY) {
    body.y = maxY;
    body.vy = -bounce(body.vy);
    body.vx *= GROUND_FRICTION;
  }
  if (Math.abs(body.vx) < SLEEP) body.vx = 0;
  if (Math.abs(body.vy) < SLEEP && body.y >= maxY - 0.5) body.vy = 0;
  const tiltTarget = body.restRotate + Math.max(-5, Math.min(5, body.vx * 0.45));
  body.rotate += (tiltTarget - body.rotate) * 0.16;
}

export function stepGravityPocket(
  bodies: readonly SpringBody[],
  bounds: StageBounds,
  drawerReservePx: number,
  mascotLocal?: Readonly<MascotLiveField>,
): boolean {
  const pocketRight = Math.max(PAD_X + 260, bounds.width - drawerReservePx - PAD_X);
  const pocketBottom = Math.max(PAD_TOP + 220, bounds.height - PAD_BOTTOM);
  let active = false;

  for (const body of bodies) {
    if (mascotLocal && applyMascotNudge(body, mascotLocal)) active = true;
    body.vy = (body.vy + GRAVITY_Y) * AIR_DAMP;
    body.vx *= AIR_DAMP;
    body.x += body.vx;
    body.y += body.vy;
  }

  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];
        if (a && b && resolvePairCollision(a, b, pocketBottom)) active = true;
      }
    }
    for (const body of bodies) constrainBodyToPocket(body, pocketRight, pocketBottom);
  }
  return active;
}
