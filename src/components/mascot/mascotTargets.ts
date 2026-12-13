export interface MascotPlacement {
  readonly h: "left" | "right";
  readonly v: "above" | "below";
}

export interface LiveMascotInstance {
  readonly flight?: string;
  readonly transform?: ArrayLike<number>;
  readonly ribbon?: { readonly vertices?: ArrayLike<number> } | null;
}

export interface MascotViewHandle extends HTMLElement {
  trigger?: (name: string) => void;
  follow?: (clientX: number, clientY: number) => void;
  stopFollowing?: () => void;
  readonly instance?: LiveMascotInstance;
}

let mascotScriptLoaded = false;

export function ensureMascotScript(): void {
  if (mascotScriptLoaded || typeof document === "undefined") return;
  mascotScriptLoaded = true;
  const script = document.createElement("script");
  script.type = "module";
  script.src = "/mascot/mascot.js";
  document.head.appendChild(script);
}

function num(list: ArrayLike<number>, idx: number, fallback: number): number {
  return list[idx] ?? fallback;
}

export function readLiveMascotScreenPos(
  inst: LiveMascotInstance | undefined,
): { readonly x: number; readonly y: number; readonly flying: boolean } | null {
  const m = inst?.transform;
  if (!m || m.length < 6) return null;
  const tx = num(m, 4, 0);
  const ty = num(m, 5, 0);
  const flight = inst.flight ?? "rest";
  const verts = inst.ribbon?.vertices;

  if ((flight === "fly" || flight === "straighten") && verts && verts.length >= 2) {
    const vx = num(verts, 0, 0);
    const vy = num(verts, 1, 0);
    return {
      x: num(m, 0, 1) * vx + num(m, 2, 0) * vy + tx,
      y: num(m, 1, 0) * vx + num(m, 3, 1) * vy + ty,
      flying: true,
    };
  }
  return { x: tx + 34, y: ty + 52, flying: flight !== "rest" };
}

export function clampViewportPoint(
  x: number,
  y: number,
  drawerOpen: boolean,
): { readonly x: number; readonly y: number } {
  const maxX = Math.max(84, window.innerWidth - (drawerOpen ? 580 : 96));
  const maxY = Math.max(130, window.innerHeight - 108);
  return {
    x: Math.min(maxX, Math.max(76, x)),
    y: Math.min(maxY, Math.max(108, y)),
  };
}

export function getMascotHomePoint(): { readonly x: number; readonly y: number } {
  return {
    x: Math.max(96, window.innerWidth - 116),
    y: Math.max(130, window.innerHeight - 134),
  };
}

export interface SavedMascotMotion {
  readonly x: number;
  readonly y: number;
  readonly vx: number;
  readonly vy: number;
  readonly swirl: number;
}

const POS_STORAGE_KEY = "tmauc_neko_motion";
let lastMotion: SavedMascotMotion | null = null;

export function getPersistentMascotStage(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  return document.getElementById("neko-persistent-stage");
}

export function saveMascotMotion(motion: SavedMascotMotion): void {
  lastMotion = motion;
  try {
    sessionStorage.setItem(POS_STORAGE_KEY, JSON.stringify(motion));
  } catch {
    // Ignore storage restriction in private mode
  }
}

export function loadMascotMotion(): SavedMascotMotion | null {
  if (lastMotion) return lastMotion;
  try {
    const raw = sessionStorage.getItem(POS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedMascotMotion>;
    if (typeof parsed.x === "number" && typeof parsed.y === "number") {
      return {
        x: parsed.x,
        y: parsed.y,
        vx: typeof parsed.vx === "number" ? parsed.vx : -165,
        vy: typeof parsed.vy === "number" ? parsed.vy : 75,
        swirl: typeof parsed.swirl === "number" ? parsed.swirl : 1,
      };
    }
  } catch {
    // Ignore malformed storage
  }
  return null;
}

export function computePocketOrbitPoint(elapsedSec: number): {
  readonly x: number;
  readonly y: number;
} {
  const minX = 92;
  const maxX = Math.max(220, window.innerWidth - 590);
  const minY = 136;
  const maxY = Math.max(240, window.innerHeight - 116);
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const rx = Math.min(360, Math.max(85, (maxX - minX) * 0.44));
  const ry = Math.min(270, Math.max(85, (maxY - minY) * 0.42));

  const angle = elapsedSec * 1.05;
  const breath = Math.sin(elapsedSec * 0.43) * 0.22;
  const tilt = Math.sin(elapsedSec * 0.57) * 0.5;
  const zigX = Math.sin(elapsedSec * 3.8) * Math.min(58, rx * 0.22);
  const zigY = Math.cos(elapsedSec * 4.6) * Math.min(52, ry * 0.24);
  const x = cx + Math.cos(angle) * rx * (0.76 + breath) + zigX;
  const y = cy + Math.sin(angle + tilt) * ry * (0.76 - breath * 0.7) + zigY;
  return clampViewportPoint(x, y, true);
}
