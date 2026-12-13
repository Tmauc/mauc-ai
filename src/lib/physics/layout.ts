export interface CardPoint {
  readonly x: number;
  readonly y: number;
  readonly rotate: number;
}

export interface StageBounds {
  readonly width: number;
  readonly height: number;
}

export const CARD_WIDTH = 278;
export const CARD_HEIGHT = 198;
export const MINI_CARD_WIDTH = 218;
export const MINI_CARD_HEIGHT = 74;
export const STAGE_MAX_WIDTH = 1360;
export const STAGE_MAX_HEIGHT = 760;

const STAGE_PAD_X = 24;
const STAGE_PAD_TOP = 14;
const STAGE_PAD_BOTTOM = 28;

const REST_ANGLES = [-1.2, 0.9, -0.7, 1.1, -0.9, 0.8, -0.5, 1.0] as const;

const EDITORIAL_SLOTS: readonly { readonly fx: number; readonly fy: number }[] = [
  { fx: 0.03, fy: 0.03 },
  { fx: 0.45, fy: 0.02 },
  { fx: 0.9, fy: 0.28 },
  { fx: 0.06, fy: 0.89 },
  { fx: 0.39, fy: 0.48 },
  { fx: 0.79, fy: 0.86 },
];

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
  const spanX = Math.max(0, bounds.width - CARD_WIDTH - STAGE_PAD_X * 2);
  const spanY = Math.max(0, bounds.height - CARD_HEIGHT - STAGE_PAD_TOP - STAGE_PAD_BOTTOM);
  const useEditorial = count <= EDITORIAL_SLOTS.length && bounds.width >= 1040 && spanY >= 340;

  if (useEditorial) {
    return Array.from({ length: count }, (_, i) => {
      const slot = EDITORIAL_SLOTS[i] ?? { fx: 0.5, fy: 0.5 };
      const clamped = clampCardPosition(
        { x: STAGE_PAD_X + slot.fx * spanX, y: STAGE_PAD_TOP + slot.fy * spanY },
        bounds,
      );
      return { x: clamped.x, y: clamped.y, rotate: REST_ANGLES[i % REST_ANGLES.length] ?? 0 };
    });
  }

  const cols = bounds.width >= 960 ? 3 : 2;
  const rows = Math.max(1, Math.ceil(count / cols));
  const cellW = Math.max(CARD_WIDTH, bounds.width - STAGE_PAD_X * 2) / cols;
  const cellH = Math.min(560, Math.max(CARD_HEIGHT * rows, bounds.height - 42)) / rows;

  return Array.from({ length: count }, (_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const clamped = clampCardPosition(
      {
        x: STAGE_PAD_X + col * cellW + (cellW - CARD_WIDTH) / 2,
        y: STAGE_PAD_TOP + row * cellH + (cellH - CARD_HEIGHT) / 2,
      },
      bounds,
    );
    return { x: clamped.x, y: clamped.y, rotate: REST_ANGLES[i % REST_ANGLES.length] ?? 0 };
  });
}
