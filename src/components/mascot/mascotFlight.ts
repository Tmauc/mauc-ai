import { resetMascotField, updateMascotField } from "../../lib/physics/mascotField";
import { $aboutOpen, $activeProjectId, $mascotChatOpen, $mascotMood } from "../../stores/labStore";
import {
  clampViewportPoint,
  computePocketOrbitPoint,
  ensureMascotScript,
  getMascotHomePoint,
  readLiveMascotScreenPos,
  saveMascotMotion,
  type MascotPlacement,
  type MascotViewHandle,
} from "./mascotTargets";

export type { MascotPlacement } from "./mascotTargets";

const ORBIT_STEP_MS = 50;

export function attachMascotFlight(options: {
  readonly stageRoot: HTMLElement;
  readonly anchorEl: HTMLElement;
  readonly onPlacement: (placement: MascotPlacement) => void;
}): () => void {
  ensureMascotScript();
  options.stageRoot.className = "pointer-events-none fixed inset-0 z-30 hidden lg:block";
  let rafId = 0;
  let orbitStartMs = performance.now();
  let lastOrbitSent = 0;
  let returningHome = false;
  let lastH: "left" | "right" = "right";
  let lastV: "above" | "below" = "above";

  const isDesktop = (): boolean => window.innerWidth >= 1024;
  const isDrawerOpen = (): boolean => $activeProjectId.get() !== null || $aboutOpen.get();
  const getView = (): MascotViewHandle | null =>
    options.stageRoot.querySelector<MascotViewHandle>("mascot-view");

  const home = getMascotHomePoint();
  const initialLive = readLiveMascotScreenPos(getView()?.instance);
  let curX = initialLive?.x ?? home.x;
  let curY = initialLive?.y ?? home.y;

  const syncAnchor = (x: number, y: number): void => {
    if (!isDesktop()) {
      options.anchorEl.style.transform = "";
      return;
    }
    options.anchorEl.style.transform = `translate3d(${(x - 56).toFixed(1)}px, ${(y - 46).toFixed(1)}px, 0)`;
    const h: "left" | "right" = x < 380 ? "left" : "right";
    const v: "above" | "below" = y < 370 ? "below" : "above";
    if (h !== lastH || v !== lastV) {
      lastH = h;
      lastV = v;
      options.onPlacement({ h, v });
    }
  };

  const flyTo = (x: number, y: number): void => {
    const view = getView();
    if (!view || !isDesktop()) return;
    const pt = clampViewportPoint(x, y, isDrawerOpen());
    view.follow?.(pt.x, pt.y);
  };

  const syncDrawerMode = (): void => {
    if (!isDesktop()) return;
    if (isDrawerOpen()) {
      returningHome = false;
      $mascotChatOpen.set(false);
      orbitStartMs = performance.now();
      lastOrbitSent = 0;
      const first = computePocketOrbitPoint(0);
      flyTo(first.x, first.y);
    } else {
      returningHome = true;
      const rest = getMascotHomePoint();
      getView()?.follow?.(rest.x, rest.y);
    }
  };

  const onResize = (): void => {
    if (!isDesktop()) {
      options.anchorEl.style.transform = "";
      getView()?.stopFollowing?.();
      return;
    }
    const rest = getMascotHomePoint();
    if (!isDrawerOpen() && !returningHome) {
      curX = rest.x;
      curY = rest.y;
    }
    syncAnchor(curX, curY);
  };

  const tick = (now: number): void => {
    rafId = requestAnimationFrame(tick);
    if (!isDesktop()) {
      options.anchorEl.style.transform = "";
      return;
    }
    if (isDrawerOpen() && now - lastOrbitSent >= ORBIT_STEP_MS) {
      lastOrbitSent = now;
      const next = computePocketOrbitPoint((now - orbitStartMs) / 1000);
      flyTo(next.x, next.y);
    }
    const live = readLiveMascotScreenPos(getView()?.instance);
    if (live) {
      updateMascotField(live.x, live.y, live.x - curX, live.y - curY, live.flying);
      curX = live.x;
      curY = live.y;
      const rest = getMascotHomePoint();
      if (returningHome && !live.flying && Math.hypot(live.x - rest.x, live.y - rest.y) <= 32) {
        returningHome = false;
        getView()?.stopFollowing?.();
      }
    }
    syncAnchor(curX, curY);
  };

  syncAnchor(curX, curY);
  if (isDesktop()) {
    if (isDrawerOpen()) syncDrawerMode();
    else if (Math.hypot(curX - home.x, curY - home.y) > 28) {
      returningHome = true;
      getView()?.follow?.(home.x, home.y);
    }
  }
  rafId = requestAnimationFrame(tick);
  window.addEventListener("resize", onResize, { passive: true });

  const unsubProj = $activeProjectId.listen(syncDrawerMode);
  const unsubAbout = $aboutOpen.listen(syncDrawerMode);
  const unsubMood = $mascotMood.listen((mood) => {
    if (mood !== "idle") getView()?.trigger?.(mood);
  });

  return () => {
    saveMascotMotion({ x: curX, y: curY, vx: -165, vy: 75, swirl: 1 });
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", onResize);
    resetMascotField();
    unsubProj();
    unsubAbout();
    unsubMood();
  };
}
