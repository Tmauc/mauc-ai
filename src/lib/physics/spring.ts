export interface SpringBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  restRotate: number;
  rotate: number;
  dragging: boolean;
}

const STIFFNESS = 0.14;
const DAMPING = 0.78;
const SETTLE_EPSILON = 0.08;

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

  const tiltTarget = body.restRotate + Math.max(-5, Math.min(5, body.vx * 0.35));
  body.rotate += (tiltTarget - body.rotate) * 0.18;

  const moving =
    Math.abs(dx) > SETTLE_EPSILON ||
    Math.abs(dy) > SETTLE_EPSILON ||
    Math.abs(body.vx) > SETTLE_EPSILON ||
    Math.abs(body.vy) > SETTLE_EPSILON ||
    Math.abs(body.rotate - body.restRotate) > 0.05;

  if (!moving) {
    body.x = body.targetX;
    body.y = body.targetY;
    body.vx = 0;
    body.vy = 0;
    body.rotate = body.restRotate;
  }
  return moving;
}
