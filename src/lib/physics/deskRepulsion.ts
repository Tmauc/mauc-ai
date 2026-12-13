import { clampCardPosition, type StageBounds } from "./layout";
import type { SpringBody } from "./spring";

export interface ObstacleRect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

const CARD_GAP = 16;
const BUBBLE_PAD = 18;
const PASSES = 8;

export function observeChatBubble(onResize: () => void): () => void {
  let ro: ResizeObserver | null = null;
  let rafId = 0;
  rafId = requestAnimationFrame(() => {
    rafId = 0;
    onResize();
    const bubble = document.querySelector<HTMLElement>('[data-neko-bubble="true"]');
    if (!bubble) return;
    ro = new ResizeObserver(onResize);
    ro.observe(bubble);
  });
  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    ro?.disconnect();
  };
}

export function readChatObstacle(stage: HTMLElement): ObstacleRect | null {
  const bubble = document.querySelector<HTMLElement>('[data-neko-bubble="true"]');
  if (!bubble) return null;
  const bRect = bubble.getBoundingClientRect();
  if (bRect.width < 10 || bRect.height < 10) return null;
  const sRect = stage.getBoundingClientRect();
  return {
    x: bRect.left - sRect.left - BUBBLE_PAD,
    y: bRect.top - sRect.top - BUBBLE_PAD,
    w: bRect.width + BUBBLE_PAD * 2,
    h: bRect.height + BUBBLE_PAD * 2 + 110,
  };
}

function pushFromObstacle(body: SpringBody, obs: ObstacleRect): void {
  const bx = body.targetX;
  const by = body.targetY;
  const overlapX = Math.min(bx + body.w, obs.x + obs.w) - Math.max(bx, obs.x);
  const overlapY = Math.min(by + body.h, obs.y + obs.h) - Math.max(by, obs.y);
  if (overlapX <= 0 || overlapY <= 0) return;

  const pushLeft = bx + body.w - obs.x;
  const pushUp = by + body.h - obs.y;
  const pushRight = obs.x + obs.w - bx;
  const pushDown = obs.y + obs.h - by;

  const minH = pushLeft <= pushRight ? -pushLeft : pushRight;
  const minV = pushUp <= pushDown ? -pushUp : pushDown;
  if (Math.abs(minH) <= Math.abs(minV) * 1.15) {
    body.targetX += minH;
  } else {
    body.targetY += minV;
  }
}

function separatePair(a: SpringBody, b: SpringBody): void {
  if (a.dragging && b.dragging) return;
  const dx = b.targetX + b.w / 2 - (a.targetX + a.w / 2);
  const dy = b.targetY + b.h / 2 - (a.targetY + a.h / 2);
  const overlapX = (a.w + b.w) / 2 + CARD_GAP - Math.abs(dx);
  const overlapY = (a.h + b.h) / 2 + CARD_GAP - Math.abs(dy);
  if (overlapX <= 0 || overlapY <= 0) return;

  const wa = a.dragging ? 0 : b.dragging ? 1 : 0.5;
  const wb = b.dragging ? 0 : a.dragging ? 1 : 0.5;
  if (overlapX < overlapY) {
    const dir = dx === 0 ? (a.restRotate >= 0 ? 1 : -1) : Math.sign(dx);
    a.targetX -= dir * overlapX * wa;
    b.targetX += dir * overlapX * wb;
  } else {
    const dir = dy === 0 ? 1 : Math.sign(dy);
    a.targetY -= dir * overlapY * wa;
    b.targetY += dir * overlapY * wb;
  }
}

export function computeDeskTargets(
  bodies: readonly SpringBody[],
  bounds: StageBounds,
  obstacle: ObstacleRect | null,
): void {
  for (const body of bodies) {
    if (body.dragging) {
      body.targetX = body.x;
      body.targetY = body.y;
    } else {
      body.targetX = body.homeX;
      body.targetY = body.homeY;
    }
  }

  for (let pass = 0; pass < PASSES; pass++) {
    if (obstacle) {
      for (const body of bodies) {
        if (!body.dragging) pushFromObstacle(body, obstacle);
      }
    }
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];
        if (a && b) separatePair(a, b);
      }
    }
    for (const body of bodies) {
      if (body.dragging) continue;
      const clamped = clampCardPosition({ x: body.targetX, y: body.targetY }, bounds, 0);
      body.targetX = clamped.x;
      body.targetY = clamped.y;
    }
  }
}
