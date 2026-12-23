import { env, pipeline } from "@huggingface/transformers";

env.allowLocalModels = false;
env.useBrowserCache = true;

interface TranscribeMessage {
  readonly type: "transcribe";
  readonly audio: Float32Array;
  readonly whisperName: string;
}

interface AsrResult {
  readonly text?: string;
}

type AsrCallable = (
  audio: Float32Array,
  options: Record<string, unknown>,
) => Promise<AsrResult | AsrResult[]>;

let transcriberPromise: Promise<AsrCallable> | null = null;

async function getTranscriber(): Promise<AsrCallable> {
  transcriberPromise ??= (async () => {
    // The API may be there without any usable GPU: only an adapter tells.
    const { gpu } = navigator as {
      readonly gpu?: { readonly requestAdapter: () => Promise<unknown> };
    };
    const hasWebGpu = Boolean(await gpu?.requestAdapter().catch(() => null));
    const loaded = await pipeline("automatic-speech-recognition", "onnx-community/whisper-tiny", {
      device: hasWebGpu ? "webgpu" : "wasm",
      dtype: { encoder_model: "fp32", decoder_model_merged: "q4" },
      progress_callback: (info: { readonly status?: string; readonly progress?: number }) => {
        if (info.status === "progress" && typeof info.progress === "number") {
          self.postMessage({ type: "progress", progress: Math.round(info.progress) });
        }
      },
    });
    const invoke: AsrCallable = (audio, options) =>
      (
        loaded as (
          input: Float32Array,
          opts: Record<string, unknown>,
        ) => Promise<AsrResult | AsrResult[]>
      )(audio, options);
    return invoke;
  })();
  return transcriberPromise;
}

self.addEventListener("message", (event: MessageEvent<Partial<TranscribeMessage>>) => {
  if (event.data.type !== "transcribe" || !event.data.audio || !event.data.whisperName) return;
  const { audio, whisperName } = event.data;
  void (async () => {
    try {
      const asr = await getTranscriber();
      const output = await asr(audio, {
        language: whisperName,
        task: "transcribe",
        chunk_length_s: 20,
      });
      const text = Array.isArray(output) ? (output[0]?.text ?? "") : (output.text ?? "");
      self.postMessage({ type: "result", text: text.trim() });
    } catch (err) {
      self.postMessage({
        type: "error",
        message: err instanceof Error ? err.message : "Transcription error",
      });
    }
  })();
});
