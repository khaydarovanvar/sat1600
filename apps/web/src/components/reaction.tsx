/* Mascot reaction system: one place that maps a learning moment to a penguin pose,
 * a short message and an animation. Used by practice feedback, the AI tutor panel
 * and session results. It never decides whether an answer is right — callers pass
 * the result they already have from the engine or the server. */
import { useEffect, useMemo, useRef, useState } from "react";
import { useT } from "@/lib/hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/** Penguin cut-out from the reaction sheet. */
export function RMascot({ name, className, style, w = 300, h = 320 }: { name: string; className?: string; style?: React.CSSProperties; w?: number; h?: number }) {
  const [bad, setBad] = useState(false);
  if (bad) return null; // a missing file must never break the feedback card
  return <img src={`./assets/r/r-${name}.webp`} alt="" width={w} height={h} loading="lazy" decoding="async" onError={() => setBad(true)} style={style}
    className={cn("pointer-events-none select-none object-contain", className)} />;
}

/** Tool icon from the practice icon sheet. */
export function TIcon({ name, className, size = 22 }: { name: string; className?: string; size?: number }) {
  const [bad, setBad] = useState(false);
  if (bad) return null;
  return <img src={`./assets/i/i-${name}.webp`} alt="" width={size} height={size} loading="lazy" decoding="async" onError={() => setBad(true)}
    className={cn("pointer-events-none select-none object-contain", className)} style={{ width: size, height: size }} />;
}

export type RState = "correct" | "incorrect" | "streak" | "hint" | "explain" | "done" | "thinking" | "idle";

/** Poses and message keys per state. Several entries rotate so the same reaction
 * does not appear on every question. */
const MAP: Record<RState, { pose: string[]; msg: string[]; tone: "ok" | "bad" | "gold" | "calm" }> = {
  correct: { pose: ["medal", "check", "target", "progress", "calc", "hero"], msg: ["rx_ok1", "rx_ok2", "rx_ok3", "rx_ok4", "rx_ok5", "rx_ok6"], tone: "ok" },
  incorrect: { pose: ["think", "study", "idea", "write", "read", "listen"], msg: ["rx_bad1", "rx_bad2", "rx_bad3", "rx_bad4", "rx_bad5", "rx_bad6"], tone: "bad" },
  streak: { pose: ["medal", "progress", "hero"], msg: ["rx_s3", "rx_s5", "rx_s10"], tone: "gold" },
  hint: { pose: ["idea"], msg: ["rx_hint"], tone: "calm" },
  explain: { pose: ["ai"], msg: ["rx_explain"], tone: "calm" },
  done: { pose: ["medal", "hero", "progress"], msg: ["rx_done1", "rx_done2", "rx_done3"], tone: "gold" },
  thinking: { pose: ["think"], msg: ["rx_think"], tone: "calm" },
  idle: { pose: ["read"], msg: [""], tone: "calm" },
};

const TONE: Record<string, string> = {
  ok: "border-mint-2 bg-mint", bad: "border-err-line bg-err-bg",
  gold: "border-gold/40 bg-gold/10", calm: "border-line bg-canvas",
};

/** Stable index into a rotation list, so one question always shows one reaction. */
const pick = (list: string[], seed: number) => list[Math.abs(seed) % list.length];

/** Which streak message a run of correct answers has earned, or 0 for none. */
export const streakStep = (n: number) => (n >= 10 && n % 10 === 0 ? 10 : n === 5 ? 5 : n === 3 ? 3 : 0);

export function Confetti({ n = 16 }: { n?: number }) {
  const reduced = useReducedMotion();
  const bits = useMemo(() => Array.from({ length: n }, (_, i) => ({
    dx: `${Math.round(Math.sin(i * 2.4) * 70)}px`, rot: `${Math.round(Math.sin(i * 5.1) * 300)}deg`,
    left: `${6 + ((i * 97) % 88)}%`, delay: `${(i % 6) * 55}ms`,
    bg: ["#078443", "#E5A927", "#0B6B43", "#2563EB"][i % 4],
  })), [n]);
  if (reduced) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 block h-full overflow-hidden">
      {bits.map((b, i) => <span key={i} className="rx-bit" style={{ left: b.left, background: b.bg, animationDelay: b.delay, ["--dx" as string]: b.dx, ["--rot" as string]: b.rot }} />)}
    </span>
  );
}

/**
 * Compact reaction card: a penguin, a short message and (for a win) confetti.
 * `seed` keeps the pose stable for one question; `streak` shows the streak line.
 */
export function MascotReaction({ state, seed = 0, streak = 0, note, className, size = 78 }: {
  state: RState; seed?: number; streak?: number; note?: string; className?: string; size?: number;
}) {
  const { t } = useT();
  const reduced = useReducedMotion();
  const step = state === "correct" ? streakStep(streak) : 0;
  const st: RState = step ? "streak" : state;
  const m = MAP[st];
  const pose = st === "streak" ? (step === 10 ? "hero" : step === 5 ? "progress" : "medal") : pick(m.pose, seed);
  const msgKey = st === "streak" ? (step === 10 ? "rx_s10" : step === 5 ? "rx_s5" : "rx_s3") : pick(m.msg, seed);
  const party = st === "correct" || st === "streak" || st === "done";
  if (st === "idle") return null;
  return (
    <div role="status" className={cn("relative flex items-center gap-3 overflow-hidden rounded-2xl border px-3.5 py-3", TONE[m.tone], !reduced && "rx-card", className)}>
      {party && !reduced && <Confetti n={st === "streak" || st === "done" ? 22 : 14} />}
      <RMascot name={pose} w={size * 2} h={size * 2} style={{ height: size }} className={cn("relative w-auto shrink-0", !reduced && (st === "incorrect" ? "rx-shake" : "rx-pop"))} />
      <div className="relative min-w-0">
        <b className={cn("block text-[15px] leading-snug", m.tone === "bad" ? "text-err" : m.tone === "gold" ? "text-gold-ink" : "text-green-ink")}>{t(msgKey, { n: streak })}</b>
        {note && <span className="mt-0.5 block text-sm text-ink-2">{note}</span>}
      </div>
    </div>
  );
}

/* Streak across separate Question Bank pages. Each question is its own page load,
 * so the run of correct answers lives in the browser, not in React state.
 * It is a display counter only: nothing here awards XP or decides correctness. */
const SK = "sat1600.rxstreak";
export const readStreak = (): number => { try { return Math.max(0, +(localStorage.getItem(SK) ?? 0) || 0); } catch { return 0; } };
export function bumpStreak(ok: boolean): number {
  const n = ok ? readStreak() + 1 : 0;
  try { localStorage.setItem(SK, String(n)); } catch { /* private window: the streak just does not carry over */ }
  return n;
}
