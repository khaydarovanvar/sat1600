/* Builds the list of audio clips a lesson needs and sends them to the "tts" Edge Function
   (admin only). Students never use this file: they just play the saved MP3s via lib/audio.ts. */
import type { ELesson, Voice } from "@sat1600/shared";
import { sb, cloudState } from "@/lib/cloud";
import { voiceKey } from "@/lib/audio";

export type TtsItem = { text: string; voice: "f" | "m" | "n"; slow?: boolean; model: "flash" | "v3"; test?: string };

const vk = (v: Voice) => voiceKey(v);

/** Which lines get a real recorded voice.
    "listen": only what students must hear to do the task - dialogues, reading/listening texts
    and listen/dictation exercises. Words, examples and shadowing lines use the browser voice.
    "all": every line of the lesson. */
export type TtsMode = "listen" | "all";

/** Every line of a lesson that should have a recorded voice, de-duplicated. */
export function clipPlan(L: ELesson, mode: TtsMode = "listen"): TtsItem[] {
  const out: TtsItem[] = [];
  const seen = new Set<string>();
  const add = (text: string, voice: "f" | "m" | "n", model: "flash" | "v3", slow = false) => {
    const t = text.trim();
    if (!t) return;
    const k = `${voice}|${slow ? "s" : "n"}|${t}`;
    if (seen.has(k)) return;
    seen.add(k);
    out.push({ text: t, voice, model, slow: slow || undefined });
  };
  // Slow versions only where beginners need them (Pre-A1 to A2), or when recording everything.
  const slowToo = mode === "all" || ["prea1", "a1", "a2"].includes(L.level);
  const exAudio = (ex: { kind: string } & Record<string, unknown>) => {
    if (typeof ex.say === "string") { add(ex.say as string, "n", "flash"); if (slowToo) add(ex.say as string, "n", "flash", true); }
  };
  const all = mode === "all";
  for (const b of L.blocks) {
    if (b.t === "vocab" && all) for (const w of b.words) { add(w.w, "n", "flash"); add(w.w, "n", "flash", true); add(w.ex, "n", "flash"); }
    else if (b.t === "examples" && all) for (const e of b.items) add(e.en, "n", "flash");
    else if (b.t === "dialog") for (const l of b.lines) add(l.text, vk(l.voice), "v3");
    else if (b.t === "speak" && all) for (const l of b.lines) add(l.text, vk(l.voice), "v3");
    else if (b.t === "listen") for (const l of b.lines) { add(l.text, vk(l.voice), "v3"); if (slowToo) add(l.text, vk(l.voice), "flash", true); }
    else if (b.t === "reading") add(b.text.replace(/\n+/g, " "), "n", "v3");
    else if (b.t === "ex") exAudio(b.ex as never);
  }
  for (const q of L.quiz || []) exAudio(q as never);
  return out;
}

/** Characters and ElevenLabs credits (flash ≈ 0.5 credits per character, v3 ≈ 1). */
export function planCost(items: TtsItem[]) {
  const chars = items.reduce((s, i) => s + i.text.length, 0);
  const credits = Math.round(items.reduce((s, i) => s + i.text.length * (i.model === "flash" ? 0.5 : 1), 0));
  return { clips: items.length, chars, credits };
}

export type TtsResult = { items: { path: string; status: string; chars: number; note?: string }[]; made: number; chars: number; credits: number };

/** Sends items to the Edge Function in batches. onStep reports progress (sent, total). */
export async function recordClips(items: TtsItem[], o: { dry?: boolean; onStep?: (sent: number, total: number) => void } = {}): Promise<TtsResult | { error: string }> {
  if (!sb || !cloudState().session) return { error: "signin" };
  const all: TtsResult = { items: [], made: 0, chars: 0, credits: 0 };
  for (let i = 0; i < items.length; i += 25) {
    const batch = items.slice(i, i + 25);
    const { data, error } = await sb.functions.invoke<TtsResult>("tts", { body: { items: batch, dry: o.dry } });
    if (error || !data) return all.items.length ? all : { error: String(error?.message || "failed") };
    all.items.push(...data.items); all.made += data.made; all.chars += data.chars; all.credits += data.credits;
    o.onStep?.(Math.min(i + 25, items.length), items.length);
  }
  return all;
}
