import type { SyntheticEvent } from "react";
import { t } from "../../i18n/translator";
import type { MessageDict } from "../../i18n/types";
import type { VoiceSnapshot } from "../../lib/voice/voiceController";

interface MascotComposerProps {
  readonly messages: MessageDict;
  readonly input: string;
  readonly loading: boolean;
  readonly voice: VoiceSnapshot;
  readonly onInputChange: (val: string) => void;
  readonly onToggleVoice: () => void;
  readonly onSubmit: (ev: SyntheticEvent) => void;
}

function getVoiceLabel(messages: MessageDict, voice: VoiceSnapshot): string {
  if (voice.phase === "listening") return t(messages, "mascot.voiceStop");
  if (voice.phase === "loading")
    return t(messages, "mascot.voiceLoading", { progress: voice.progress });
  if (voice.phase === "transcribing") return t(messages, "mascot.voiceTranscribing");
  return t(messages, "mascot.voiceStart");
}

export function MascotComposer({
  messages,
  input,
  loading,
  voice,
  onInputChange,
  onToggleVoice,
  onSubmit,
}: MascotComposerProps) {
  const voiceLabel = getVoiceLabel(messages, voice);

  return (
    <div className="mt-3">
      <form onSubmit={onSubmit} className="flex items-center gap-1.5">
        <label htmlFor="neko-prompt-input" className="sr-only">
          {t(messages, "mascot.inputLabel")}
        </label>
        <input
          id="neko-prompt-input"
          type="text"
          value={input}
          maxLength={220}
          onChange={(ev) => {
            onInputChange(ev.target.value);
          }}
          placeholder={t(messages, "mascot.inputPlaceholder")}
          className="min-h-10 flex-1 rounded-lg border border-[var(--lab-line-strong)] bg-[var(--lab-surface)] px-3 text-xs text-[var(--lab-ink)] placeholder:text-[var(--lab-muted)]"
        />
        {voice.supported ? (
          <button
            type="button"
            onClick={onToggleVoice}
            aria-pressed={voice.phase === "listening"}
            aria-label={voiceLabel}
            title={voiceLabel}
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-xs transition-colors ${
              voice.phase === "listening"
                ? "border-red-600 bg-red-600 text-white"
                : "border-[var(--lab-line-strong)] bg-[var(--lab-bg)] text-[var(--lab-ink)]"
            }`}
          >
            {voice.phase === "listening" ? "■" : "🎙"}
          </button>
        ) : null}
        <button
          type="submit"
          disabled={loading || input.trim().length === 0}
          className="inline-flex h-10 shrink-0 items-center rounded-lg bg-[var(--lab-ink)] px-3 font-mono text-xs font-medium text-[var(--lab-surface)] disabled:opacity-40"
        >
          {t(messages, "mascot.send")}
        </button>
      </form>
      <p className="mt-1.5 font-mono text-[10px] text-[var(--lab-muted)]">
        {voice.phase === "error"
          ? t(messages, "mascot.voiceError")
          : t(messages, "mascot.voiceLocalNote")}
      </p>
    </div>
  );
}
