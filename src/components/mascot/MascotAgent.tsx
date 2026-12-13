import { useStore } from "@nanostores/react";
import { useCallback, useState, useSyncExternalStore, type SyntheticEvent } from "react";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import {
  getVoiceSnapshot,
  startLocalVoice,
  stopLocalVoice,
  subscribeVoice,
} from "../../lib/voice/voiceController";
import {
  $aboutOpen,
  $activeProjectId,
  $mascotChatOpen,
  openProjectDrawer,
  setMascotMood,
} from "../../stores/labStore";
import {
  bindVoiceShortcut,
  createInitialChatState,
  runChatTurn,
  type ChatState,
} from "./agentClient";
import { MascotBubble } from "./MascotBubble";
import { attachMascotFlight, type MascotPlacement } from "./mascotFlight";
import { MascotTriggerButton } from "./MascotSlot";
import { getPersistentMascotStage } from "./mascotTargets";

interface MascotAgentProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly projects: readonly ProjectItem[];
}

export function MascotAgent({ locale, messages, projects }: MascotAgentProps) {
  const chatOpen = useStore($mascotChatOpen);
  const activeProjectId = useStore($activeProjectId);
  const aboutOpen = useStore($aboutOpen);
  const drawerOpen = activeProjectId !== null || aboutOpen;
  const voice = useSyncExternalStore(subscribeVoice, getVoiceSnapshot, getVoiceSnapshot);

  const [placement, setPlacement] = useState<MascotPlacement>({ h: "right", v: "above" });
  const [input, setInput] = useState("");
  const [showTrace, setShowTrace] = useState(false);
  const [chat, setChat] = useState<ChatState>(() => createInitialChatState(messages));

  const sendMessage = async (text: string): Promise<void> => {
    const clean = text.trim();
    if (!clean || chat.loading) return;
    $mascotChatOpen.set(true);
    setChat((prev) => ({ ...prev, loading: true }));
    setInput("");
    const next = await runChatTurn({
      message: clean,
      locale,
      messages,
      activeProject: activeProjectId,
      prev: chat,
    });
    setChat(next);
  };

  const handleToggleVoice = (): void => {
    if (voice.phase === "listening") stopLocalVoice();
    else {
      $mascotChatOpen.set(true);
      void startLocalVoice(locale, (text) => void sendMessage(text));
    }
  };

  const toggleChat = (): void => {
    $mascotChatOpen.set(!chatOpen);
    setMascotMood("tap");
  };

  return (
    <aside
      aria-label={t(messages, "a11y.nekoRegion")}
      ref={useCallback((anchorEl: HTMLElement | null) => {
        const stageRoot = getPersistentMascotStage();
        if (!anchorEl || !stageRoot) return;
        return attachMascotFlight({ stageRoot, anchorEl, onPlacement: setPlacement });
      }, [])}
      className={`fixed right-3 bottom-3 z-30 transition-opacity duration-200 lg:top-0 lg:right-auto lg:bottom-auto lg:left-0 lg:will-change-transform ${
        drawerOpen ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span
        className="sr-only"
        ref={(el) => (el ? bindVoiceShortcut(handleToggleVoice) : undefined)}
      />
      {chatOpen && !drawerOpen ? (
        <div
          className={`lab-bubble-in absolute w-[min(296px,calc(100vw-24px))] ${
            placement.h === "left" ? "left-0" : "right-0"
          } ${placement.v === "below" ? "top-[122px]" : "bottom-[118px]"}`}
        >
          <MascotBubble
            locale={locale}
            messages={messages}
            projects={projects}
            reply={chat.reply}
            hasInteracted={chat.history.length > 0}
            suggestedProjectId={chat.suggestedId}
            trace={chat.trace}
            showTrace={showTrace}
            onToggleTrace={() => {
              setShowTrace((v) => !v);
            }}
            input={input}
            onInputChange={setInput}
            loading={chat.loading}
            voice={voice}
            onToggleVoice={handleToggleVoice}
            onSubmit={(ev: SyntheticEvent) => {
              ev.preventDefault();
              void sendMessage(input);
            }}
            onQuickPrompt={(prompt) => {
              void sendMessage(prompt);
            }}
            onOpenProject={openProjectDrawer}
            onMinimize={() => {
              $mascotChatOpen.set(false);
            }}
          />
        </div>
      ) : null}

      <MascotTriggerButton
        ariaLabel={chatOpen ? t(messages, "mascot.closeChat") : t(messages, "mascot.openChat")}
        expanded={chatOpen}
        hiddenTab={drawerOpen}
        messages={messages}
        nudgeActive={!chatOpen && !drawerOpen}
        onClick={toggleChat}
      />
    </aside>
  );
}
