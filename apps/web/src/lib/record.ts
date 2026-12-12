/* Microphone recording for IELTS Speaking, with a live transcript where the browser can make one.
   Audio stays in this tab only: it is never uploaded or saved. */

export const canRecord = () => typeof window !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof window.MediaRecorder !== "undefined";
type SR = { lang: string; continuous: boolean; interimResults: boolean; start(): void; stop(): void; abort(): void; onresult: ((e: any) => void) | null; onerror: ((e: any) => void) | null; onend: (() => void) | null };
const SRClass = () => (typeof window === "undefined" ? undefined : ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)) as (new () => SR) | undefined;
export const canTranscribe = () => !!SRClass();

export interface Recording { stop(): void; cancel(): void }

/** Starts recording. onText gets the transcript so far; onDone gets the audio once stopped. */
export async function startRecording(o: { onText: (s: string) => void; onDone: (url: string | null, secs: number) => void; onError: (e: "denied" | "failed") => void }): Promise<Recording | null> {
  let stream: MediaStream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (e: any) { o.onError(e?.name === "NotAllowedError" || e?.name === "SecurityError" ? "denied" : "failed"); return null; }
  const chunks: Blob[] = [], t0 = Date.now();
  let cancelled = false, finals = "", sr: SR | null = null, live = true;
  const rec = new MediaRecorder(stream);
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.onstop = () => {
    stream.getTracks().forEach((t) => t.stop());
    if (cancelled) return;
    o.onDone(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" })) : null, Math.round((Date.now() - t0) / 1000));
  };
  rec.start(500);
  const C = SRClass();
  if (C) {
    try {
      sr = new C(); sr.lang = "en-GB"; sr.continuous = true; sr.interimResults = true;
      sr.onresult = (e: any) => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) finals += r[0].transcript.trim() + " "; else interim += r[0].transcript;
        }
        o.onText((finals + interim).trim());
      };
      sr.onerror = () => { sr = null; };
      // Some browsers end recognition after a pause: start it again while still recording.
      sr.onend = () => { if (live && sr) { try { sr.start(); } catch { sr = null; } } };
      sr.start();
    } catch { sr = null; }
  }
  const end = (cancel: boolean) => {
    live = false; cancelled = cancel;
    try { sr?.stop(); } catch { /* already stopped */ }
    if (rec.state !== "inactive") rec.stop(); else stream.getTracks().forEach((t) => t.stop());
  };
  return { stop: () => end(false), cancel: () => end(true) };
}
