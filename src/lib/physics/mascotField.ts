export interface MascotLiveField {
  x: number;
  y: number;
  vx: number;
  vy: number;
  active: boolean;
  flying: boolean;
}

const field: MascotLiveField = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  active: false,
  flying: false,
};

export function updateMascotField(
  x: number,
  y: number,
  vx: number,
  vy: number,
  flying: boolean,
): void {
  field.x = x;
  field.y = y;
  field.vx = vx;
  field.vy = vy;
  field.active = true;
  field.flying = flying;
}

export function resetMascotField(): void {
  field.active = false;
  field.flying = false;
  field.vx = 0;
  field.vy = 0;
}

export function getLocalMascotField(stage: HTMLElement): Readonly<MascotLiveField> | undefined {
  if (!field.active) return undefined;
  const rect = stage.getBoundingClientRect();
  return { ...field, x: field.x - rect.left, y: field.y - rect.top };
}
