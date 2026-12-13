import type { SyntheticEvent } from "react";
import { t } from "../../i18n/translator";
import type { Locale, MessageDict } from "../../i18n/types";
import type { AgentTraceSpan } from "../../lib/agent/schema";
import type { ProjectItem } from "../../lib/db/projectsRepo";
import type { VoiceSnapshot } from "../../lib/voice/voiceController";
import { getShortcutPrompt, type ShortcutChipId } from "./agentClient";
import { MascotComposer } from "./MascotComposer";
import { MascotBubbleTail } from "./MascotSlot";

interface MascotBubbleProps {
  readonly locale: Locale;
  readonly messages: MessageDict;
  readonly projects: readonly ProjectItem[];
  readonly reply: string;
  readonly hasInteracted: boolean;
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
  const { locale, messages, projects, suggestedProjectId, trace, showTrace, loading, reply } =
    props;
  const suggested = suggestedProjectId
    ? projects.find((p) => p.id === suggestedProjectId)
    : undefined;
  const chips: readonly { readonly id: ShortcutChipId; readonly label: string }[] = [
    { id: "projects", label: t(messages, "mascot.chip.projects") },
    { id: "ai", label: t(messages, "mascot.chip.ai") },
    { id: "security", label: t(messages, "mascot.chip.security") },
  ];

  return (
    <div
      data-neko-bubble="true"
      className="relative w-full rounded-[24px] rounded-br-[8px] border border-[var(--lab-line-strong)]/80 bg-[var(--lab-surface)] px-3.5 pt-3 pb-3 shadow-[0_14px_38px_rgba(17,17,16,0.11),0_2px_8px_rgba(17,17,16,0.05)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div
          aria-live="polite"
          className="min-w-0 flex-1 text-[12.5px] leading-[1.45] text-[var(--lab-ink)]"
        >
          {loading ? (
            <span className="font-mono text-[11px] text-[var(--lab-muted)]">
              {t(messages, "mascot.thinking")}
            </span>
          ) : (
            <p>{reply}</p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {trace ? (
            <button
              type="button"
              onClick={props.onToggleTrace}
              aria-pressed={showTrace}
              className="h-6 cursor-pointer rounded-md border border-[var(--lab-line)] px-1.5 font-mono text-[10px] text-[var(--lab-muted)] transition-colors hover:text-[var(--lab-ink)]"
            >
              {trace.totalMs}ms
            </button>
          ) : null}
          <button
            type="button"
            onClick={props.onMinimize}
            aria-label={t(messages, "mascot.closeChat")}
            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-[11px] text-[var(--lab-muted)] transition-colors hover:bg-[var(--lab-bg)] hover:text-[var(--lab-ink)]"
          >
            ✕
          </button>
        </div>
      </div>

      {suggested && !loading ? (
        <button
          type="button"
          onClick={() => {
            props.onOpenProject(suggested.id);
          }}
          className="mt-2 inline-flex h-7 cursor-pointer items-center rounded-lg bg-[var(--lab-ink)] px-2.5 font-mono text-[11px] text-[var(--lab-surface)] transition-opacity hover:opacity-90"
        >
          {t(messages, "mascot.openProject", { title: suggested.title })} →
        </button>
      ) : null}

      {showTrace && trace ? (
        <div className="mt-2 rounded-lg bg-[var(--lab-dark-bg)] px-2.5 py-2 font-mono text-[10px] text-[var(--lab-dark-muted)]">
          <div>provider: {trace.provider}</div>
          {trace.spans.map((s) => (
            <div key={s.stage}>
              • {s.stage}: {s.durationMs}ms
            </div>
          ))}
        </div>
      ) : null}

      {!props.hasInteracted ? (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => {
                props.onQuickPrompt(getShortcutPrompt(locale, chip.id));
              }}
              className="h-6 cursor-pointer rounded-full border border-[var(--lab-line)] bg-[var(--lab-bg)]/80 px-2.5 font-mono text-[10px] text-[var(--lab-muted)] transition-colors hover:border-[var(--lab-line-strong)] hover:text-[var(--lab-ink)]"
            >
              {chip.label}
            </button>
          ))}
        </div>
      ) : null}

      <MascotComposer
        messages={messages}
        input={props.input}
        loading={loading}
        voice={props.voice}
        onInputChange={props.onInputChange}
        onToggleVoice={props.onToggleVoice}
        onSubmit={props.onSubmit}
      />
      <MascotBubbleTail />
    </div>
  );
}
