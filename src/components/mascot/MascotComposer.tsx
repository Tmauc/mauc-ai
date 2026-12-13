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

function MicIcon({ active }: { readonly active: boolean }) {
  return active ? (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <rect x="2.5" y="2.5" width="7" height="7" rx="1.5" />
    </svg>
  ) : (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </svg>
  );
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
  const canSend = !loading && input.trim().length > 0;
  const listening = voice.phase === "listening";
  const showVoiceStatus =
    voice.phase === "listening" ||
    voice.phase === "loading" ||
    voice.phase === "transcribing" ||
    voice.phase === "error";

  return (
    <div className="mt-2.5">
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-1 rounded-full border border-[var(--lab-line)] bg-[var(--lab-bg)]/80 p-1 transition-colors focus-within:border-[var(--lab-ink)] focus-within:bg-[var(--lab-surface)]"
      >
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
          className="h-7 min-w-0 flex-1 bg-transparent px-2 text-xs text-[var(--lab-ink)] placeholder:text-[var(--lab-muted)] focus:outline-none"
        />
        {voice.supported ? (
          <button
            type="button"
            onClick={onToggleVoice}
            aria-pressed={listening}
            aria-label={voiceLabel}
            title={voiceLabel}
            className={`inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors ${
              listening
                ? "bg-red-600 text-white"
                : "text-[var(--lab-muted)] hover:bg-[var(--lab-line)]/50 hover:text-[var(--lab-ink)]"
            }`}
          >
            <MicIcon active={listening} />
          </button>
        ) : null}
        <button
          type="submit"
          disabled={!canSend}
          aria-label={t(messages, "mascot.send")}
          className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--lab-ink)] text-[var(--lab-surface)] transition-opacity disabled:cursor-default disabled:opacity-25"
        >
          <SendIcon />
        </button>
      </form>
      {showVoiceStatus ? (
        <p className="mt-1 px-1 font-mono text-[10px] text-[var(--lab-muted)]">
          {voice.phase === "error" ? t(messages, "mascot.voiceError") : voiceLabel}
        </p>
      ) : null}
    </div>
  );
}
