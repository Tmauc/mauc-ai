import {
  PLAY_BASE_SPEED,
  stepPlayfulTarget,
  type PlayState,
  type Point2D,
} from "../../lib/physics/playfulEvade";
import {
  clampViewportPoint,
  ensureMascotScript,
  getMascotHomePoint,
  getPersistentMascotStage,
  loadMascotMotion,
  readLiveMascotScreenPos,
  saveMascotMotion,
  type MascotViewHandle,
} from "./mascotTargets";

const SEND_INTERVAL_MS = 45;
const EMOTE_COOLDOWN_MS = 1400;
const DEFAULT_STAGE_CLASS = "pointer-events-none fixed inset-0 z-30 hidden lg:block";
const LEGAL_STAGE_CLASS =
  "pointer-events-none fixed inset-0 z-0 hidden overflow-hidden opacity-85 lg:block";

function createInitialPlayState(view: MascotViewHandle | null): PlayState {
  const live = readLiveMascotScreenPos(view?.instance);
  const saved = loadMascotMotion();
  const origin = live ?? saved ?? getMascotHomePoint();
  return {
    x: origin.x,
    y: origin.y,
    vx: saved ? saved.vx : -PLAY_BASE_SPEED,
    vy: saved ? saved.vy : -PLAY_BASE_SPEED * 0.55,
    swirl: saved ? saved.swirl : 1,
  };
}

export function attachLegalMascotPlay(): () => void {
  const stageRoot = getPersistentMascotStage();
  if (!stageRoot) return () => undefined;
  ensureMascotScript();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    stageRoot.className = DEFAULT_STAGE_CLASS;
    return () => undefined;
  }

  stageRoot.className = LEGAL_STAGE_CLASS;

  let rafId = 0;
  let lastFrameMs = performance.now();
  let lastSentMs = 0;
  let lastEmoteMs = 0;
  let emoteFlip = false;
  let pointer: Point2D | null = null;

  const getView = (): MascotViewHandle | null =>
    stageRoot.querySelector<MascotViewHandle>("mascot-view");

  const state = createInitialPlayState(getView());

  const onPointerMove = (ev: PointerEvent): void => {
    pointer = { x: ev.clientX, y: ev.clientY };
  };
  const onPointerLeave = (): void => {
    pointer = null;
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerleave", onPointerLeave);

  const tick = (now: number): void => {
    rafId = requestAnimationFrame(tick);
    if (window.innerWidth < 1024) return;
    const dt = (now - lastFrameMs) / 1000;
    lastFrameMs = now;

    const view = getView();
    const live = readLiveMascotScreenPos(view?.instance);
    const nekoPos: Point2D = live ? { x: live.x, y: live.y } : { x: state.x, y: state.y };

    const { dodgedClose } = stepPlayfulTarget(
      state,
      nekoPos,
      pointer,
      { width: window.innerWidth, height: window.innerHeight },
      dt,
      now,
    );

    if (dodgedClose && now - lastEmoteMs >= EMOTE_COOLDOWN_MS) {
      lastEmoteMs = now;
      emoteFlip = !emoteFlip;
      view?.trigger?.(emoteFlip ? "surprise" : "joy");
    }

    if (now - lastSentMs >= SEND_INTERVAL_MS) {
      lastSentMs = now;
      const pt = clampViewportPoint(state.x, state.y, false);
      view?.follow?.(pt.x, pt.y);
    }
  };

  rafId = requestAnimationFrame(tick);
  return () => {
    const view = getView();
    const live = readLiveMascotScreenPos(view?.instance);
    saveMascotMotion({
      x: live?.x ?? state.x,
      y: live?.y ?? state.y,
      vx: state.vx,
      vy: state.vy,
      swirl: state.swirl,
    });
    view?.stopFollowing?.();
    stageRoot.className = DEFAULT_STAGE_CLASS;
    cancelAnimationFrame(rafId);
    window.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerleave", onPointerLeave);
  };
}
