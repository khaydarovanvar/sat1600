/* Listening audio with the browser's own text-to-speech, until recorded audio is uploaded.
   Each line gets a voice per speaker; if speech never starts (no voices on this device), onError fires. */
export type Line = { voice: "f" | "m" | "f2" | "m2"; text: string };
export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance !== "undefined";

function pickVoices() {
  const all = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
  const gb = all.filter((v) => /en[-_]GB/i.test(v.lang)), pool = gb.length >= 2 ? gb : all;
  const fem = pool.filter((v) => /female|woman|samantha|serena|karen|moira|fiona|tessa|victoria|zira|hazel|susan|libby|sonia|kate|martha|emma|amy/i.test(v.name));
  const mal = pool.filter((v) => /\bmale\b|daniel|george|ryan|arthur|oliver|david|mark|alex|fred|thomas|brian|guy|james/i.test(v.name) && !fem.includes(v));
  const f = fem[0] || pool[0], m = mal[0] || pool.find((v) => v !== f) || pool[0];
  return { f, m, f2: fem[1] || f, m2: mal[1] || m };
}

export function playLines(lines: Line[], o: { rate: number; from?: number; onLine: (i: number) => void; onEnd: () => void; onError: () => void }) {
  const ss = window.speechSynthesis;
  let i = o.from || 0, stopped = false, started = false;
  const vs = pickVoices();
  const same = vs.f === vs.m;
  const next = () => {
    if (stopped) return;
    if (i >= lines.length) { o.onEnd(); return; }
    o.onLine(i);
    const L = lines[i], u = new SpeechSynthesisUtterance(L.text);
    u.lang = "en-GB"; u.rate = o.rate;
    const v = vs[L.voice]; if (v) u.voice = v;
    if (same) u.pitch = L.voice.startsWith("f") ? 1.15 : 0.85; // one voice only: tell speakers apart by pitch
    u.onstart = () => { started = true; };
    u.onend = () => { if (stopped) return; i++; setTimeout(next, 350); };
    u.onerror = (e) => { if (!stopped && e.error !== "interrupted" && e.error !== "canceled") { stopped = true; o.onError(); } };
    ss.speak(u);
  };
  ss.cancel();
  const dog = setTimeout(() => { if (!started && !stopped) { stopped = true; ss.cancel(); o.onError(); } }, 5000);
  next();
  return {
    stop() { stopped = true; clearTimeout(dog); ss.cancel(); },
    pause() { ss.pause(); },
    resume() { ss.resume(); },
    at: () => i,
  };
}

/** Reads one English sentence aloud (target-language audio). Returns false if this device has no speech. */
export function sayEn(text: string, o: { rate?: number; onEnd?: () => void } = {}) {
  if (!canSpeak()) return false;
  const ss = window.speechSynthesis;
  ss.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB"; u.rate = o.rate ?? 0.9;
  const v = pickVoices().f; if (v) u.voice = v;
  u.onend = () => o.onEnd?.(); u.onerror = () => o.onEnd?.();
  ss.speak(u);
  return true;
}
