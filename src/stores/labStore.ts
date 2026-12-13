import { atom } from "nanostores";

export type MascotMood = "idle" | "joy" | "surprise" | "tap";

export const $activeProjectId = atom<string | null>(null);
export const $aboutOpen = atom<boolean>(false);
export const $selectedProjectId = atom<string | null>(null);
export const $pocketCompact = atom<boolean>(false);
export const $pocketFullId = atom<string | null>(null);
export const $resetCounter = atom<number>(0);
export const $mascotMood = atom<MascotMood>("idle");
export const $mascotChatOpen = atom<boolean>(false);

export function openProjectDrawer(id: string): void {
  $aboutOpen.set(false);
  $selectedProjectId.set(id);
  $activeProjectId.set(id);
  $pocketCompact.set(true);
  $pocketFullId.set(id);
  if (typeof window !== "undefined") {
    const url = new URL(window.location.href);
    url.searchParams.set("project", id);
    window.history.replaceState({}, "", url.toString());
  }
}

export function openAboutDrawer(): void {
  $activeProjectId.set(null);
  $aboutOpen.set(true);
  $pocketCompact.set(true);
  $pocketFullId.set(null);
}

export function finishPocketRestore(): void {
  $pocketCompact.set(false);
  $pocketFullId.set(null);
}

export function closeAllDrawers(): void {
  $activeProjectId.set(null);
  $aboutOpen.set(false);
  if (typeof window !== "undefined") {
    if (window.innerWidth < 1024) finishPocketRestore();
    const url = new URL(window.location.href);
    if (url.searchParams.has("project")) {
      url.searchParams.delete("project");
      window.history.replaceState({}, "", url.toString());
    }
  }
}

export function triggerCanvasReset(): void {
  $resetCounter.set($resetCounter.get() + 1);
  $mascotMood.set("tap");
}

export function setMascotMood(mood: MascotMood): void {
  $mascotMood.set(mood);
}
