import { useStore } from "@nanostores/react";
import { useState, useSyncExternalStore, type SyntheticEvent } from "react";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import type { AgentResponse, HistoryTurn } from "../../lib/agent/schema";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import {
  getVoiceSnapshot,
  startLocalVoice,
  stopLocalVoice,
  subscribeVoice,
} from "../../lib/voice/voiceController";
import {
  $activeProjectId,
  $mascotChatOpen,
  openProjectDrawer,
  setMascotMood,
} from "../../stores/labStore";
import { applyAgentAction, bindVoiceShortcut, postAgentPrompt } from "./agentClient";
import { MascotBubble } from "./MascotBubble";
import { MascotSlot } from "./MascotSlot";

interface MascotAgentProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly projects: readonly ProjectItem[];
}

export function MascotAgent({ locale, messages, projects }: MascotAgentProps) {
  const chatOpen = useStore($mascotChatOpen);
  const activeProjectId = useStore($activeProjectId);
  const voice = useSyncExternalStore(subscribeVoice, getVoiceSnapshot, getVoiceSnapshot);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState(() => t(messages, "mascot.greeting"));
  const [suggestedId, setSuggestedId] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryTurn[]>([]);
  const [trace, setTrace] = useState<AgentResponse["trace"] | null>(null);
  const [showTrace, setShowTrace] = useState(false);

  const sendMessage = async (text: string): Promise<void> => {
    const clean = text.trim();
    if (!clean || loading) return;
    $mascotChatOpen.set(true);
    setLoading(true);
    setInput("");
    try {
      const res = await postAgentPrompt({
        message: clean,
        locale,
        activeProject: activeProjectId,
        history,
      });
      if (!res.ok) {
        setReply(
          res.status === 429
            ? "Easy there — give Neko a quick breath."
            : t(messages, "mascot.greeting"),
        );
        setMascotMood("surprise");
        return;
      }
      setReply(res.data.reply);
      setSuggestedId(res.data.suggestedProjectId);
      setTrace(res.data.trace);
      setMascotMood(res.data.mood);
      setHistory((prev) => [
        ...prev.slice(-2),
        { role: "user", content: clean },
        { role: "assistant", content: res.data.reply },
      ]);
      applyAgentAction(res.data);
    } catch {
      setMascotMood("surprise");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleVoice = (): void => {
    if (voice.phase === "listening") {
      stopLocalVoice();
    } else {
      $mascotChatOpen.set(true);
      void startLocalVoice(locale, (transcript) => {
        void sendMessage(transcript);
      });
    }
  };

  return (
    <aside
      aria-label={t(messages, "a11y.nekoRegion")}
      ref={(el) => (el ? bindVoiceShortcut(handleToggleVoice) : undefined)}
      className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
    >
      {chatOpen ? (
        <MascotBubble
          messages={messages}
          projects={projects}
          reply={reply}
          suggestedProjectId={suggestedId}
          trace={trace}
          showTrace={showTrace}
          onToggleTrace={() => {
            setShowTrace((v) => !v);
          }}
          input={input}
          onInputChange={setInput}
          loading={loading}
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
      ) : null}

      <button
        type="button"
        onClick={() => {
          $mascotChatOpen.set(!chatOpen);
          setMascotMood("tap");
        }}
        aria-expanded={chatOpen}
        aria-label={chatOpen ? t(messages, "mascot.closeChat") : t(messages, "mascot.openChat")}
        className="group flex items-center gap-2 rounded-full border border-[var(--lab-line-strong)] bg-[var(--lab-surface)]/95 pr-3.5 pl-1.5 shadow-lg backdrop-blur-sm transition-transform hover:scale-[1.02]"
      >
        <MascotSlot size={56} facing="left" />
        <span className="font-mono text-xs font-medium text-[var(--lab-ink)]">
          {chatOpen ? t(messages, "mascot.name") : t(messages, "mascot.openChat")}
        </span>
      </button>
    </aside>
  );
}
