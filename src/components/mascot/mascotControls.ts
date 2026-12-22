import { localizedPath } from "../../i18n/registry";
import type { Locale } from "../../i18n/types";
import { startLocalVoice, stopLocalVoice, type VoicePhase } from "../../lib/voice/voiceController";
import { $mascotChatOpen, openProjectDrawer, setMascotMood } from "../../stores/labStore";
import { attachMascotFlight, type MascotPlacement } from "./mascotFlight";
import { getPersistentMascotStage } from "./mascotTargets";

export function toggleMascotVoice(
  phase: VoicePhase,
  locale: Locale,
  onTranscript: (text: string) => void,
): void {
  if (phase === "listening") {
    stopLocalVoice();
    return;
  }
  $mascotChatOpen.set(true);
  void startLocalVoice(locale, onTranscript);
}

export function toggleMascotChat(currentlyOpen: boolean): void {
  $mascotChatOpen.set(!currentlyOpen);
  setMascotMood("tap");
}

export function openMascotProject(
  projectId: string,
  locale: Locale,
  mode: "drawer" | "navigate",
): void {
  if (mode === "navigate") {
    window.location.assign(
      `${localizedPath(locale, "lab")}?project=${encodeURIComponent(projectId)}`,
    );
    return;
  }
  openProjectDrawer(projectId);
}

export function attachPersistentMascotFlight(
  anchorEl: HTMLElement | null,
  onPlacement: (placement: MascotPlacement) => void,
): (() => void) | undefined {
  const stageRoot = getPersistentMascotStage();
  if (!anchorEl || !stageRoot) return undefined;
  return attachMascotFlight({ stageRoot, anchorEl, onPlacement });
}
