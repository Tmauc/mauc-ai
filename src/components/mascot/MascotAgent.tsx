import { useStore } from "@nanostores/react";
import { useCallback, useRef, useState, useSyncExternalStore, type SyntheticEvent } from "react";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import { getVoiceSnapshot, subscribeVoice } from "../../lib/voice/voiceController";
import {
  $aboutOpen,
  $activeProjectId,
  $mascotChatOpen,
  openProjectDrawer,
} from "../../stores/labStore";
import {
  bindVoiceShortcut,
  createInitialChatState,
  runChatTurn,
  type ChatState,
} from "./agentClient";
import { MascotBubble } from "./MascotBubble";
import {
  attachPersistentMascotFlight,
  toggleMascotChat,
  toggleMascotVoice,
} from "./mascotControls";
import type { MascotPlacement } from "./mascotFlight";
import { MascotTriggerButton } from "./MascotSlot";

interface MascotAgentProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly projects: readonly ProjectItem[];
}

export function MascotAgent({ locale, messages, projects }: MascotAgentProps) {
  // This island hydrates last: a direct project link has already moved the stores away from the served HTML.
  const chatOpen = useStore($mascotChatOpen, { ssr: "initial" });
  const activeProjectId = useStore($activeProjectId, { ssr: "initial" });
  const aboutOpen = useStore($aboutOpen, { ssr: "initial" });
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
    setChat(
      await runChatTurn({
        message: clean,
        locale,
        messages,
        activeProject: activeProjectId,
        prev: chat,
      }),
    );
  };
  const sendRef = useRef<(text: string) => void>(() => undefined);
  sendRef.current = (text) => void sendMessage(text);

  const handleToggleVoice = (): void => {
    toggleMascotVoice(voice.phase, locale, (text) => {
      sendRef.current(text);
    });
  };
  const toggleVoiceRef = useRef(handleToggleVoice);
  toggleVoiceRef.current = handleToggleVoice;
  const bindVoiceKey = useCallback(
    (el: HTMLSpanElement | null) =>
      el
        ? bindVoiceShortcut(() => {
            toggleVoiceRef.current();
          })
        : undefined,
    [],
  );
  const bindFlight = useCallback(
    (el: HTMLElement | null) => attachPersistentMascotFlight(el, setPlacement),
    [],
  );

  const bubblePos = `${placement.h === "left" ? "left-0" : "right-0"} ${
    placement.v === "below" ? "top-[122px]" : "bottom-[118px]"
  }`;

  return (
    <aside
      aria-label={t(messages, "a11y.nekoRegion")}
      ref={bindFlight}
      className={`fixed right-3 bottom-3 z-30 transition-opacity duration-200 lg:top-0 lg:right-auto lg:bottom-auto lg:left-0 lg:will-change-transform ${
        drawerOpen ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span className="sr-only" ref={bindVoiceKey} />
      {chatOpen && !drawerOpen ? (
        <div className={`lab-bubble-in absolute w-[min(296px,calc(100vw-24px))] ${bubblePos}`}>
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
            onQuickPrompt={(prompt) => void sendMessage(prompt)}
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
        onClick={() => {
          toggleMascotChat(chatOpen);
        }}
      />
    </aside>
  );
}
