import { LOCALE_CONFIGS } from "../../i18n/registry";
import type { Locale } from "../../i18n/types";

export type VoicePhase = "idle" | "loading" | "listening" | "transcribing" | "error";

export interface VoiceSnapshot {
  readonly phase: VoicePhase;
  readonly progress: number;
  readonly level: number;
  readonly supported: boolean;
}

const TARGET_SAMPLE_RATE = 16_000;
const listeners = new Set<() => void>();

function checkMicSupport(): boolean {
  return (
    typeof navigator !== "undefined" &&
    typeof MediaRecorder !== "undefined" &&
    typeof navigator.mediaDevices === "object"
  );
}

let snapshot: VoiceSnapshot = {
  phase: "idle",
  progress: 0,
  level: 0,
  supported: checkMicSupport(),
};

let worker: Worker | null = null;
let mediaStream: MediaStream | null = null;
let recorder: MediaRecorder | null = null;
let recordedChunks: Blob[] = [];
let activeLocale: Locale = "en";
let transcriptHandler: ((text: string) => void) | null = null;

function emit(patch: Partial<VoiceSnapshot>): void {
  snapshot = { ...snapshot, ...patch };
  for (const listener of listeners) listener();
}

function downsample(samples: Float32Array, fromRate: number): Float32Array {
  if (fromRate === TARGET_SAMPLE_RATE) return samples;
  const ratio = fromRate / TARGET_SAMPLE_RATE;
  const outLength = Math.floor(samples.length / ratio);
  const out = new Float32Array(outLength);
  for (let i = 0; i < outLength; i++) {
    out[i] = samples[Math.floor(i * ratio)] ?? 0;
  }
  return out;
}

function ensureWorker(): Worker {
  if (worker) return worker;
  worker = new Worker(new URL("./whisper.worker.ts", import.meta.url), { type: "module" });
  worker.addEventListener(
    "message",
    (event: MessageEvent<{ type: string; progress?: number; text?: string }>) => {
      const data = event.data;
      if (data.type === "progress" && typeof data.progress === "number") {
        emit({ phase: "loading", progress: data.progress });
      } else if (data.type === "result") {
        emit({ phase: "idle", level: 0 });
        const text = (data.text ?? "").trim();
        if (text.length > 0 && transcriptHandler) transcriptHandler(text);
      } else if (data.type === "error") {
        emit({ phase: "error", level: 0 });
      }
    },
  );
  return worker;
}

function releaseMedia(): void {
  mediaStream?.getTracks().forEach((track) => {
    track.stop();
  });
  mediaStream = null;
  recorder = null;
}

async function decodeAndTranscribe(blob: Blob): Promise<void> {
  try {
    emit({ phase: "transcribing", level: 0 });
    const ctx = new AudioContext();
    const arrayBuffer = await blob.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arrayBuffer);
    const channelData = decoded.getChannelData(0);
    const audio16k = downsample(channelData, decoded.sampleRate);
    await ctx.close();
    ensureWorker().postMessage({
      type: "transcribe",
      audio: audio16k,
      whisperName: LOCALE_CONFIGS[activeLocale].whisperName,
    });
  } catch {
    emit({ phase: "error", level: 0 });
  }
}

export function subscribeVoice(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getVoiceSnapshot(): VoiceSnapshot {
  return snapshot;
}

export async function startLocalVoice(
  locale: Locale,
  onTranscript: (text: string) => void,
): Promise<void> {
  if (snapshot.phase === "listening" || snapshot.phase === "transcribing") return;
  activeLocale = locale;
  transcriptHandler = onTranscript;
  recordedChunks = [];
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recorder = new MediaRecorder(mediaStream);
    recorder.ondataavailable = (ev) => {
      if (ev.data.size > 0) recordedChunks.push(ev.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: recorder?.mimeType ?? "audio/webm" });
      recordedChunks = [];
      releaseMedia();
      if (blob.size < 1024) {
        emit({ phase: "idle", level: 0 });
        return;
      }
      void decodeAndTranscribe(blob);
    };
    recorder.start();
    emit({ phase: "listening", level: 0.6 });
  } catch {
    releaseMedia();
    emit({ phase: "error", level: 0 });
  }
}

export function stopLocalVoice(): void {
  if (recorder && recorder.state !== "inactive") {
    recorder.stop();
  } else {
    releaseMedia();
    emit({ phase: "idle", level: 0 });
  }
}
