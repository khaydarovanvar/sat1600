/* Smart English audio. Plays pre-generated MP3 clips from Supabase Storage when they exist
   (recorded once with ElevenLabs by the tts Edge Function), and falls back to the browser's
   own voice otherwise. Clip paths are deterministic - sha256("v1|voice|speed|text") - and the
   Edge Function writes the same paths, so playing audio never calls ElevenLabs. */
import type { Voice } from "@sat1600/shared";
import { canSpeak, playLines, type Line } from "./speech";

const SB = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || "";
const BASE = SB ? SB.replace(/\/$/, "") + "/storage/v1/object/public/english-audio/" : "";
const have = new Map<string, boolean>();
const SLOW_RATE = 0.65;

/* Three recorded voices exist: f (female), m (male) and n (narrator). The extra lesson
   voices f2/m2 both map to the narrator, so clips are shared. */
export const voiceKey = (v: Voice): "f" | "m" | "n" => (v === "f" || v === "m" ? v : "n");

export async function clipUrl(text: string, voice: Voice, slow = false): Promise<string | null> {
  if (!BASE || typeof crypto === "undefined" || !crypto.subtle) return null;
  try {
    const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`v1|${voiceKey(voice)}|${slow ? "s" : "n"}|${text.trim()}`));
    return BASE + [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("") + ".mp3";
  } catch { return null; }
}
async function recorded(url: string | null): Promise<boolean> {
  if (!url) return false;
  const k = have.get(url);
  if (k !== undefined) return k;
  try { const r = await fetch(url, { method: "HEAD" }); have.set(url, r.ok); return r.ok; } catch { have.set(url, false); return false; }
}

/** True if any audio can play on this device: recorded clips or the browser voice. */
export const canAudio = () => !!BASE || canSpeak();

let el: HTMLAudioElement | null = null;
let browserCtl: ReturnType<typeof playLines> | null = null;
export function stopAudio() {
  if (el) { el.onended = el.onerror = null; el.pause(); el = null; }
  browserCtl?.stop(); browserCtl = null;
}

type SeqOpts = { slow?: boolean; from?: number; onLine?: (i: number) => void; onEnd?: () => void; onError?: () => void };
/** Plays lines in order: each line's recorded clip when it exists, the browser voice otherwise. */
export function playSeq(lines: Line[], o: SeqOpts = {}) {
  let stopped = false;
  stopAudio();
  const done = () => { if (!stopped) { stopped = true; o.onEnd?.(); } };
  const fail = () => { if (!stopped) { stopped = true; o.onError?.(); } };
  (async () => {
    for (let i = o.from || 0; i < lines.length; i++) {
      if (stopped) return;
      const L = lines[i];
      o.onLine?.(i);
      const url = await clipUrl(L.text, L.voice, o.slow);
      if (stopped) return;
      if (await recorded(url)) {
        if (stopped) return;
        const ok = await new Promise<boolean>((res) => {
          el = new Audio(url!);
          el.onended = () => res(true);
          el.onerror = () => res(false);
          el.play().catch(() => res(false));
        });
        el = null;
        if (!ok && !canSpeak()) { fail(); return; }
        if (ok) { await new Promise((r) => setTimeout(r, 350)); continue; }
      }
      // Browser fallback for this line.
      if (!canSpeak()) { fail(); return; }
      const end = await new Promise<boolean>((res) => {
        browserCtl = playLines([L], { rate: o.slow ? SLOW_RATE : 0.9, onLine: () => {}, onEnd: () => res(true), onError: () => res(false) });
      });
      browserCtl = null;
      if (!end) { fail(); return; }
    }
    done();
  })();
  return { stop() { stopped = true; stopAudio(); } };
}

/** Says one English text aloud. Returns a stop handle; onEnd always fires once. */
export function say(text: string, o: { voice?: Voice; slow?: boolean; onEnd?: () => void } = {}) {
  return playSeq([{ voice: o.voice || "f", text }], { slow: o.slow, onEnd: o.onEnd, onError: o.onEnd });
}
