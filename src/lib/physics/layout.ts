export interface CardPoint {
  readonly x: number;
  readonly y: number;
  readonly rotate: number;
}

export interface StageBounds {
  readonly width: number;
  readonly height: number;
}

export const CARD_WIDTH = 252;
export const CARD_HEIGHT = 164;
export const STAGE_MAX_WIDTH = 1360;
export const STAGE_MAX_HEIGHT = 760;

const STAGE_PAD_X = 28;
const STAGE_PAD_TOP = 18;
const STAGE_PAD_BOTTOM = 24;

const REST_ANGLES = [-1.4, 1.1, -0.8, 1.4, -1.1, 0.9, -0.6, 1.2] as const;

export function clampCardPosition(
  point: { readonly x: number; readonly y: number },
  bounds: StageBounds,
  drawerReservePx = 0,
): { readonly x: number; readonly y: number } {
  const usableW = Math.max(CARD_WIDTH + STAGE_PAD_X * 2, bounds.width - drawerReservePx);
  const maxX = Math.max(STAGE_PAD_X, usableW - CARD_WIDTH - STAGE_PAD_X);
  const maxY = Math.max(STAGE_PAD_TOP, bounds.height - CARD_HEIGHT - STAGE_PAD_BOTTOM);
  return {
    x: Math.round(Math.min(maxX, Math.max(STAGE_PAD_X, point.x))),
    y: Math.round(Math.min(maxY, Math.max(STAGE_PAD_TOP, point.y))),
  };
}

export function computeInitialLayout(count: number, bounds: StageBounds): CardPoint[] {
  const cols = bounds.width >= 1020 ? 3 : 2;
  const rows = Math.max(1, Math.ceil(count / cols));
  const usableW = Math.max(CARD_WIDTH * cols, bounds.width - STAGE_PAD_X * 2);
  const usableH = Math.max(CARD_HEIGHT * rows, bounds.height - STAGE_PAD_TOP - STAGE_PAD_BOTTOM);
  const cellW = usableW / cols;
  const cellH = usableH / rows;

  const points: CardPoint[] = [];
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const jitterX = (i % 2 === 0 ? -1 : 1) * 14;
    const jitterY = (col === 1 ? 18 : -8) + (row === 1 ? 8 : 0);
    const rawX = STAGE_PAD_X + col * cellW + (cellW - CARD_WIDTH) / 2 + jitterX;
    const rawY = STAGE_PAD_TOP + row * cellH + (cellH - CARD_HEIGHT) / 2 + jitterY;
    const clamped = clampCardPosition({ x: rawX, y: rawY }, bounds);
    points.push({
      x: clamped.x,
      y: clamped.y,
      rotate: REST_ANGLES[i % REST_ANGLES.length] ?? 0,
    });
  }
  return points;
}
