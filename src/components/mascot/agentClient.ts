import type { Locale, MessageDict } from "../../i18n/types";
import { t } from "../../i18n/translator";
import type { AgentResponse, HistoryTurn } from "../../lib/agent/schema";
import {
  $aboutOpen,
  $activeProjectId,
  openAboutDrawer,
  openProjectDrawer,
  setMascotMood,
  triggerCanvasReset,
} from "../../stores/labStore";
import { stopLocalVoice } from "../../lib/voice/voiceController";

export interface ChatState {
  readonly reply: string;
  readonly suggestedId: string | null;
  readonly history: readonly HistoryTurn[];
  readonly trace: AgentResponse["trace"] | null;
  readonly loading: boolean;
}

export type ShortcutChipId = "projects" | "ai" | "security";

const SHORTCUT_PROMPTS: Record<Locale, Record<ShortcutChipId, string>> = {
  en: {
    projects: "Which projects are on the desk?",
    ai: "Tell me about Thomas's AI projects.",
    security: "Tell me about Thomas's security tools.",
  },
  fr: {
    projects: "Quels projets sont sur le plateau ?",
    ai: "Parle-moi des projets IA de Thomas.",
    security: "Parle-moi des outils sécurité de Thomas.",
  },
  es: {
    projects: "¿Qué proyectos hay en la mesa?",
    ai: "Cuéntame sobre los proyectos de IA de Thomas.",
    security: "Cuéntame sobre las herramientas de seguridad de Thomas.",
  },
  ja: {
    projects: "作業台にはどんなプロジェクトがありますか？",
    ai: "ThomasのAIプロジェクトを教えてください。",
    security: "Thomasのセキュリティツールを教えてください。",
  },
};

export function getShortcutPrompt(locale: Locale, id: ShortcutChipId): string {
  return SHORTCUT_PROMPTS[locale][id];
}

export function createInitialChatState(messages: MessageDict): ChatState {
  return {
    reply: t(messages, "mascot.greeting"),
    suggestedId: null,
    history: [],
    trace: null,
    loading: false,
  };
}

export function bindVoiceShortcut(onTrigger: () => void): () => void {
  const onKey = (ev: KeyboardEvent): void => {
    if (ev.altKey && ev.shiftKey && ev.code === "KeyV") {
      ev.preventDefault();
      onTrigger();
    }
  };
  window.addEventListener("keydown", onKey);
  const unsubProj = $activeProjectId.listen((id) => {
    if (id !== null) stopLocalVoice();
  });
  const unsubAbout = $aboutOpen.listen((open) => {
    if (open) stopLocalVoice();
  });
  return () => {
    window.removeEventListener("keydown", onKey);
    unsubProj();
    unsubAbout();
    stopLocalVoice();
  };
}

const RATE_LIMIT_MSG: Record<Locale, string> = {
  en: "Easy there, give Neko a second to catch its breath.",
  fr: "Doucement, laisse une petite seconde à Neko pour souffler.",
  es: "Despacio, dale un segundo a Neko para respirar.",
  ja: "ちょっと待って、Nekoに一息つかせてね。",
};

const ERROR_MSG: Record<Locale, string> = {
  en: "Neko tripped on a cable. Try asking again in a second.",
  fr: "Neko s'est pris les pattes dans un câble. Réessaie dans une seconde.",
  es: "Neko tropezó con un cable. Inténtalo de nuevo en un segundo.",
  ja: "Nekoがケーブルに引っかかりました。少ししてからもう一度どうぞ。",
};

export async function runChatTurn(input: {
  readonly message: string;
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly activeProject: string | null;
  readonly prev: ChatState;
}): Promise<ChatState> {
  try {
    const res = await fetch("/api/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: input.message,
        locale: input.locale,
        ...(input.activeProject ? { activeProject: input.activeProject } : {}),
        history: input.prev.history.slice(-4),
      }),
    });
    if (!res.ok) {
      const msg = res.status === 429 ? RATE_LIMIT_MSG[input.locale] : ERROR_MSG[input.locale];
      setMascotMood("surprise");
      return { ...input.prev, reply: msg, suggestedId: null, loading: false };
    }
    const data = (await res.json()) as AgentResponse;
    setMascotMood(data.mood);
    if (data.action === "open_project" && data.targetProjectId) {
      openProjectDrawer(data.targetProjectId);
    } else if (data.action === "open_about") {
      openAboutDrawer();
    } else if (data.action === "reset_canvas") {
      triggerCanvasReset();
    }
    return {
      reply: data.reply,
      suggestedId: data.suggestedProjectId,
      trace: data.trace,
      loading: false,
      history: [
        ...input.prev.history.slice(-2),
        { role: "user", content: input.message },
        { role: "assistant", content: data.reply },
      ],
    };
  } catch {
    setMascotMood("surprise");
    return { ...input.prev, reply: ERROR_MSG[input.locale], suggestedId: null, loading: false };
  }
}
