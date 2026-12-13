export interface PlayState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  swirl: number;
}

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export const PLAY_BASE_SPEED = 165;
const PLAY_MARGIN_X = 88;
const PLAY_MARGIN_Y = 108;

const EVADE_RADIUS = 230;
const EMOTE_RADIUS = 165;
const MAX_SPEED = 460;

function applyPointerEvasion(
  state: PlayState,
  nekoPos: Point2D,
  pointer: Point2D,
  dt: number,
): boolean {
  const dx = nekoPos.x - pointer.x;
  const dy = nekoPos.y - pointer.y;
  const dist = Math.hypot(dx, dy);
  if (dist >= EVADE_RADIUS) return false;

  const safeDist = Math.max(12, dist);
  const nx = dx / safeDist;
  const ny = dy / safeDist;
  const swirlAngle = state.swirl * 0.62;
  const cos = Math.cos(swirlAngle);
  const sin = Math.sin(swirlAngle);
  const push = (1 - dist / EVADE_RADIUS) * 1450 * dt;
  state.vx += (nx * cos - ny * sin) * push;
  state.vy += (nx * sin + ny * cos) * push;
  return dist < EMOTE_RADIUS;
}

function bounceEdges(state: PlayState, maxX: number, maxY: number): void {
  if (state.x < PLAY_MARGIN_X + 24 && state.vx < 0) {
    state.vx = Math.abs(state.vx) * 1.05;
    state.swirl *= -1;
  } else if (state.x > maxX - 24 && state.vx > 0) {
    state.vx = -Math.abs(state.vx) * 1.05;
    state.swirl *= -1;
  }
  if (state.y < PLAY_MARGIN_Y + 24 && state.vy < 0) {
    state.vy = Math.abs(state.vy) * 1.05;
  } else if (state.y > maxY - 24 && state.vy > 0) {
    state.vy = -Math.abs(state.vy) * 1.05;
  }
}

export function stepPlayfulTarget(
  state: PlayState,
  nekoPos: Point2D,
  pointer: Point2D | null,
  viewport: { readonly width: number; readonly height: number },
  dtSec: number,
  nowMs: number,
): { readonly dodgedClose: boolean } {
  const dt = Math.min(0.05, Math.max(0.008, dtSec));
  const angle = Math.atan2(state.vy, state.vx) + Math.sin(nowMs / 480) * 1.15 * dt;
  const speed = Math.hypot(state.vx, state.vy) || PLAY_BASE_SPEED;
  const relaxed = speed + (PLAY_BASE_SPEED - speed) * Math.min(1, dt * 2.4);
  state.vx = Math.cos(angle) * relaxed;
  state.vy = Math.sin(angle) * relaxed;

  const dodgedClose = pointer ? applyPointerEvasion(state, nekoPos, pointer, dt) : false;

  const maxX = Math.max(PLAY_MARGIN_X + 40, viewport.width - PLAY_MARGIN_X);
  const maxY = Math.max(PLAY_MARGIN_Y + 40, viewport.height - PLAY_MARGIN_Y);
  bounceEdges(state, maxX, maxY);

  const nextSpeed = Math.hypot(state.vx, state.vy);
  if (nextSpeed > MAX_SPEED) {
    const scale = MAX_SPEED / nextSpeed;
    state.vx *= scale;
    state.vy *= scale;
  }

  state.x = Math.min(maxX, Math.max(PLAY_MARGIN_X, state.x + state.vx * dt));
  state.y = Math.min(maxY, Math.max(PLAY_MARGIN_Y, state.y + state.vy * dt));

  if (pointer && Math.hypot(state.x - pointer.x, state.y - pointer.y) < 120) {
    state.x = Math.min(maxX, Math.max(PLAY_MARGIN_X, viewport.width - pointer.x));
    state.y = Math.min(maxY, Math.max(PLAY_MARGIN_Y, viewport.height - pointer.y));
    state.swirl *= -1;
  }

  return { dodgedClose };
}
