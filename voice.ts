import type { Model, KaldiRecognizer } from "vosk-browser";

type Recognition = {
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: (e: { results: { transcript: string }[][] }) => void;
  onerror: (e: { error: string }) => void;
  onend: () => void;
};
const native = window as Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};
export type Session = { stop(): void; abort(): void };
let loading: Promise<Model> | undefined;
function english() {
  loading ??= import("vosk-browser")
    .then(({ createModel }) =>
      createModel(new URL("voice-en-in.tar.gz", document.baseURI).href, -1),
    )
    .catch((error) => {
      loading = undefined;
      throw error;
    });
  return loading;
}
const silence = "I couldn’t hear a question. Tap the mic and try again.";
const blocked =
  "Microphone access is blocked. Open the site in its own tab and allow microphone access.";
const missing =
  "No microphone is available. Check your input device and try again.";
export function startVoice(
  te: boolean,
  report: (x: string) => void,
  done: (text: string, message: string) => void,
): Session {
  let closed = false,
    stopping = false,
    partial = "",
    timer = 0;
  let stream: MediaStream | undefined,
    context: AudioContext | undefined,
    processor: ScriptProcessorNode | undefined,
    rec: KaldiRecognizer | undefined,
    input: Recognition | undefined;
  const release = () => {
    stream?.getTracks().forEach((track) => track.stop());
    processor?.disconnect();
    if (processor) processor.onaudioprocess = null;
    if (context && context.state !== "closed") void context.close();
    context = undefined;
  };
  function finish(text = "", message = silence, cancel = false) {
    if (closed) return;
    closed = true;
    window.clearTimeout(timer);
    release();
    rec?.remove();
    input?.abort();
    if (!cancel) done(text.trim(), message);
  }
  function stop() {
    if (closed || stopping) return;
    stopping = true;
    window.clearTimeout(timer);
    if (!processor && !input) return finish("", "Voice input cancelled.");
    report("Finishing…");
    timer = window.setTimeout(() => finish(partial), 5000);
    if (input) input.stop();
    else {
      release();
      rec?.retrieveFinalResult();
    }
  }
  function ready() {
    window.clearTimeout(timer);
    timer = window.setTimeout(stop, 20000);
    report("Listening… Tap the mic again to finish.");
  }
  function browserInput() {
    const Input = native.SpeechRecognition || native.webkitSpeechRecognition;
    if (!Input)
      return finish(
        "",
        "Speech recognition is unavailable here. Use the hosted site in Chrome or type below.",
      );
    try {
      input = new Input();
      input.lang = te ? "te-IN" : "en-IN";
      input.onresult = (e) => finish(e.results[0][0].transcript);
      input.onerror = ({ error }) =>
        finish(
          "",
          (
            {
              "no-speech": silence,
              "not-allowed": blocked,
              "audio-capture": missing,
              network:
                "The browser’s speech service is offline. Retry with a connection or type below.",
              "language-not-supported":
                "This browser doesn’t support that speech language.",
            } as Record<string, string>
          )[error] ||
            "The browser’s speech service is unavailable. Please retry or type below.",
        );
      input.onend = () => finish();
      input.start();
      ready();
    } catch {
      finish("", missing);
    }
  }
  async function local() {
    report("Preparing English voice input… First use downloads 36 MB.");
    timer = window.setTimeout(
      () => finish("", "The voice model took too long to load. Try again."),
      90000,
    );
    try {
      context = new AudioContext({ sampleRate: 16000 });
      await context.resume();
      const model = await english();
      if (closed) return;
      rec = new model.KaldiRecognizer(context.sampleRate);
      rec.on("partialresult", (m) => {
        if (
          !closed &&
          !stopping &&
          m.event === "partialresult" &&
          m.result.partial
        ) {
          partial = m.result.partial;
          report("Listening… " + partial);
        }
      });
      rec.on("result", (m) => {
        if (m.event === "result" && (stopping || m.result.text.trim()))
          finish(m.result.text || partial);
      });
      rec.on("error", () =>
        finish("", "Speech recognition failed. Please try again."),
      );
    } catch {
      if (closed) return;
      release();
      browserInput();
      return;
    }
    try {
      report("Waiting for microphone access…");
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          noiseSuppression: true,
          echoCancellation: true,
        },
      });
      if (closed) {
        release();
        return;
      }
      processor = context.createScriptProcessor(4096, 1, 1);
      processor.onaudioprocess = (e) => {
        if (!closed && !stopping) rec?.acceptWaveform(e.inputBuffer);
      };
      context.createMediaStreamSource(stream).connect(processor);
      processor.connect(context.destination);
      ready();
    } catch (error) {
      finish(
        "",
        error instanceof DOMException && error.name === "NotAllowedError"
          ? blocked
          : missing,
      );
    }
  }
  if (
    !te &&
    location.protocol !== "file:" &&
    navigator.mediaDevices &&
    window.AudioContext
  )
    void local();
  else
    window.setTimeout(() => {
      if (!closed) browserInput();
    }, 0);
  return { stop, abort: () => finish("", "", true) };
}
