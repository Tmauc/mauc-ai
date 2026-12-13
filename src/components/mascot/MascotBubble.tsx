import type { SyntheticEvent } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import type { AgentTraceSpan } from "../../lib/agent/schema";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import type { VoiceSnapshot } from "../../lib/voice/voiceController";
import { MascotComposer } from "./MascotComposer";

interface MascotBubbleProps {
  readonly messages: MessageDict;
  readonly projects: readonly ProjectItem[];
  readonly reply: string;
  readonly suggestedProjectId: string | null;
  readonly trace: {
    readonly provider: string;
    readonly totalMs: number;
    readonly spans: readonly AgentTraceSpan[];
  } | null;
  readonly showTrace: boolean;
  readonly onToggleTrace: () => void;
  readonly input: string;
  readonly onInputChange: (val: string) => void;
  readonly loading: boolean;
  readonly voice: VoiceSnapshot;
  readonly onToggleVoice: () => void;
  readonly onSubmit: (ev: SyntheticEvent) => void;
  readonly onQuickPrompt: (prompt: string) => void;
  readonly onOpenProject: (id: string) => void;
  readonly onMinimize: () => void;
}

export function MascotBubble(props: MascotBubbleProps) {
  const { messages, projects, suggestedProjectId, trace, showTrace, loading, reply } = props;
  const suggested = suggestedProjectId
    ? projects.find((p) => p.id === suggestedProjectId)
    : undefined;
  const chips = [
    t(messages, "mascot.chip.projects"),
    t(messages, "mascot.chip.ai"),
    t(messages, "mascot.chip.security"),
    t(messages, "mascot.chip.about"),
  ];

  return (
    <div className="w-full max-w-[360px] rounded-2xl border border-[var(--lab-line-strong)] bg-[var(--lab-surface)]/95 p-4 shadow-[0_14px_40px_rgba(17,17,16,0.14)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--lab-line)] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold text-[var(--lab-ink)]">
            {t(messages, "mascot.name")}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {trace ? (
            <button
              type="button"
              onClick={props.onToggleTrace}
              aria-pressed={showTrace}
              className="min-h-8 rounded-md border border-[var(--lab-line)] px-2 font-mono text-[11px] text-[var(--lab-muted)] hover:text-[var(--lab-ink)]"
            >
              {t(messages, "mascot.traceToggle")} · {trace.totalMs}ms
            </button>
          ) : null}
          <button
            type="button"
            onClick={props.onMinimize}
            aria-label={t(messages, "mascot.closeChat")}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-xs text-[var(--lab-muted)] hover:bg-[var(--lab-bg)]"
          >
            –
          </button>
        </div>
      </div>

      <div
        aria-live="polite"
        className="mt-3 min-h-[44px] text-xs leading-relaxed text-[var(--lab-ink)]"
      >
        {loading ? (
          <span className="font-mono text-[var(--lab-muted)]">
            {t(messages, "mascot.thinking")}
          </span>
        ) : (
          <p>{reply}</p>
        )}
        {suggested && !loading ? (
          <button
            type="button"
            onClick={() => {
              props.onOpenProject(suggested.id);
            }}
            className="mt-2 inline-flex min-h-8 items-center rounded-md border border-[var(--lab-ink)] bg-[var(--lab-ink)] px-2.5 font-mono text-[11px] text-[var(--lab-surface)]"
          >
            {t(messages, "mascot.openProject", { title: suggested.title })} →
          </button>
        ) : null}
      </div>

      {showTrace && trace ? (
        <div className="mt-2 rounded-lg bg-[var(--lab-dark-bg)] p-2 font-mono text-[10px] text-[var(--lab-dark-muted)]">
          <div>provider: {trace.provider}</div>
          {trace.spans.map((s) => (
            <div key={s.stage}>
              • {s.stage}: {s.durationMs}ms
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-3 flex flex-wrap gap-1.5">
        {chips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              props.onQuickPrompt(chip);
            }}
            className="min-h-8 rounded-full border border-[var(--lab-line)] bg-[var(--lab-bg)] px-2.5 text-[11px] text-[var(--lab-ink)] hover:border-[var(--lab-line-strong)]"
          >
            {chip}
          </button>
        ))}
      </div>

      <MascotComposer
        messages={messages}
        input={props.input}
        loading={loading}
        voice={props.voice}
        onInputChange={props.onInputChange}
        onToggleVoice={props.onToggleVoice}
        onSubmit={props.onSubmit}
      />
    </div>
  );
}
