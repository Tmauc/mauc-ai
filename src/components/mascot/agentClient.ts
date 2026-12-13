import type { Locale } from "../../i18n/types";
import type { AgentResponse, HistoryTurn } from "../../lib/agent/schema";
import { openAboutDrawer, openProjectDrawer, triggerCanvasReset } from "../../stores/labStore";

export async function postAgentPrompt(input: {
  readonly message: string;
  readonly locale: Locale;
  readonly activeProject: string | null;
  readonly history: readonly HistoryTurn[];
}): Promise<
  | { readonly ok: true; readonly data: AgentResponse }
  | { readonly ok: false; readonly status: number }
> {
  const res = await fetch("/api/agent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: input.message,
      locale: input.locale,
      ...(input.activeProject ? { activeProject: input.activeProject } : {}),
      history: input.history.slice(-4),
    }),
  });
  if (!res.ok) return { ok: false, status: res.status };
  const data = (await res.json()) as AgentResponse;
  return { ok: true, data };
}

export function bindVoiceShortcut(onTrigger: () => void): () => void {
  const onKey = (ev: KeyboardEvent): void => {
    if (ev.altKey && ev.shiftKey && ev.code === "KeyV") {
      ev.preventDefault();
      onTrigger();
    }
  };
  window.addEventListener("keydown", onKey);
  return () => {
    window.removeEventListener("keydown", onKey);
  };
}

export function applyAgentAction(data: AgentResponse): void {
  if (data.action === "open_project" && data.targetProjectId) {
    openProjectDrawer(data.targetProjectId);
  } else if (data.action === "open_about") {
    openAboutDrawer();
  } else if (data.action === "reset_canvas") {
    triggerCanvasReset();
  }
}
