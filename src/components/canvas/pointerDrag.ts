import { clampCardPosition, type StageBounds } from "../../lib/physics/layout";
import type { SpringBody } from "../../lib/physics/spring";

interface DragState {
  readonly id: string;
  readonly card: HTMLElement;
  readonly startX: number;
  readonly startY: number;
  readonly origX: number;
  readonly origY: number;
  moved: boolean;
}

export function attachPointerDrag(options: {
  readonly stage: HTMLElement;
  readonly bodies: Map<string, SpringBody>;
  readonly isDesktop: () => boolean;
  readonly getBounds: () => StageBounds;
  readonly getDrawerReserve: () => number;
  readonly onWake: () => void;
  readonly onLayoutDirty: () => void;
  readonly onActivate: (id: string) => void;
}): () => void {
  let activeDrag: DragState | null = null;
  let topZ = 10;

  const onPointerDown = (ev: PointerEvent): void => {
    if (!options.isDesktop() || ev.button !== 0) return;
    const card = (ev.target as HTMLElement | null)?.closest<HTMLElement>("[data-card-id]");
    const id = card?.dataset.cardId;
    if (!card || !id) return;
    const body = options.bodies.get(id);
    if (!body) return;
    topZ += 1;
    card.style.zIndex = String(topZ);
    card.dataset.dragging = "true";
    body.dragging = true;
    activeDrag = {
      id,
      card,
      startX: ev.clientX,
      startY: ev.clientY,
      origX: body.x,
      origY: body.y,
      moved: false,
    };
    card.setPointerCapture(ev.pointerId);
    options.onWake();
  };

  const onPointerMove = (ev: PointerEvent): void => {
    if (!activeDrag) return;
    const body = options.bodies.get(activeDrag.id);
    if (!body) return;
    const dx = ev.clientX - activeDrag.startX;
    const dy = ev.clientY - activeDrag.startY;
    if (Math.hypot(dx, dy) > 6) activeDrag.moved = true;
    const nextX = activeDrag.origX + dx;
    const nextY = activeDrag.origY + dy;
    body.vx = nextX - body.x;
    body.vy = nextY - body.y;
    body.x = nextX;
    body.y = nextY;
    body.targetX = nextX;
    body.targetY = nextY;
    options.onLayoutDirty();
  };

  const onPointerUp = (): void => {
    if (!activeDrag) return;
    const { id, card, moved } = activeDrag;
    card.dataset.dragging = "false";
    const body = options.bodies.get(id);
    activeDrag = null;
    if (body) {
      body.dragging = false;
      const clamped = clampCardPosition(
        { x: body.x, y: body.y },
        options.getBounds(),
        options.getDrawerReserve(),
      );
      body.targetX = clamped.x;
      body.targetY = clamped.y;
      if (options.getDrawerReserve() === 0) {
        body.homeX = clamped.x;
        body.homeY = clamped.y;
      }
    }
    if (!moved) options.onActivate(id);
    options.onLayoutDirty();
    options.onWake();
  };

  options.stage.addEventListener("pointerdown", onPointerDown);
  options.stage.addEventListener("pointermove", onPointerMove);
  options.stage.addEventListener("pointerup", onPointerUp);
  options.stage.addEventListener("pointercancel", onPointerUp);

  return () => {
    options.stage.removeEventListener("pointerdown", onPointerDown);
    options.stage.removeEventListener("pointermove", onPointerMove);
    options.stage.removeEventListener("pointerup", onPointerUp);
    options.stage.removeEventListener("pointercancel", onPointerUp);
  };
}
