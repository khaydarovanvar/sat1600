/* The penguin's face in the app: one picture, one line, one short animation.
 *
 * Nothing here decides whether an answer is right. Callers pass the state the server check gave
 * them, and these components only show it. Every pose and message comes from lib/mascot.
 */
import { memo, useEffect, useRef, useState } from "react";
import { useT } from "@/lib/hooks";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { FALLBACK, finishReaction, pickReaction, poseSrc, type MascotSection, type MascotState, type Mood, type Pose, type Reaction } from "@/lib/mascot";
import { cn } from "@/lib/utils";

/** Card colours per mood, matching the SAT1600 palette. */
const MOOD: Record<Mood, string> = {
  good: "border-mint-2 bg-mint",
  gold: "border-gold/35 bg-gold-bg",
  soft: "border-err-line bg-err-bg",
  calm: "border-line bg-chip",
};
const MOOD_TEXT: Record<Mood, string> = { good: "text-green-ink", gold: "text-gold-ink", soft: "text-err", calm: "text-ink" };

const SIZE = { sm: "size-12", md: "size-16", lg: "size-24", xl: "size-32" } as const;
type Size = keyof typeof SIZE;

/**
 * One mascot picture. Falls back to the resting pose if a file is missing, and renders nothing at
 * all if even that fails, so a missing asset can never break a question.
 */
export const MascotImg = memo(function MascotImg(
  { pose, size = "md", className, animate, eager }:
  { pose: Pose; size?: Size; className?: string; animate?: "pop" | "tilt" | false; eager?: boolean },
) {
  const [src, setSrc] = useState(() => poseSrc(pose));
  const [gone, setGone] = useState(false);
  useEffect(() => { setSrc(poseSrc(pose)); setGone(false); }, [pose]);
  if (gone) return null;
  return (
    <img
      src={src} alt="" aria-hidden width={128} height={128}
      loading={eager ? "eager" : "lazy"} decoding="async" draggable={false}
      onError={() => (src === poseSrc(FALLBACK) ? setGone(true) : setSrc(poseSrc(FALLBACK)))}
      className={cn("select-none object-contain drop-shadow-sm", SIZE[size],
        animate === "pop" && "animate-ms-pop", animate === "tilt" && "animate-ms-tilt", className)}
    />
  );
});

/** Star and confetti burst. Purely decorative, and never drawn when motion is reduced. */
function Party({ n = 14 }: { n?: number }) {
  const bits = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + (i % 3) * 0.4;      // spread evenly, nudged so it looks tossed
    const far = 42 + ((i * 37) % 46);
    return {
      "--dx": `${Math.round(Math.cos(a) * far)}px`,
      "--dy": `${Math.round(Math.sin(a) * far - 26)}px`,
      "--rot": `${(i % 2 ? 1 : -1) * (120 + ((i * 53) % 180))}deg`,
      animationDelay: `${(i % 5) * 45}ms`,
      background: ["rgb(var(--c-gold))", "rgb(var(--c-green-ink))", "rgb(var(--c-purple))", "rgb(var(--c-gold))"][i % 4],
      borderRadius: i % 3 === 0 ? "9999px" : "2px",
    } as React.CSSProperties;
  });
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-0">
      {bits.map((s, i) => <span key={i} style={s} className="absolute size-1.5 animate-ms-conf" />)}
    </span>
  );
}

export interface MascotReactionProps {
  state: MascotState;
  /** Correct answers in a row, including this one. Drives the 3 / 5 / 10 celebrations. */
  streak?: number;
  section?: MascotSection;
  /** Changes when a new reaction should play. Same token = same card, no repeat animation. */
  token?: string | number;
  /** Shows the reaction without particles — for an answer the student checked earlier. */
  quiet?: boolean;
  size?: Size;
  /** Extra line under the mascot's message, e.g. the explanation link. */
  children?: React.ReactNode;
  className?: string;
}

/**
 * The compact feedback card: mascot, message, and whatever the page wants underneath. It plays its
 * entrance once per `token`, so checking an answer twice in a row cannot double-fire the animation.
 */
export function MascotReaction({ state, streak = 0, section, token, quiet, size = "md", children, className }: MascotReactionProps) {
  const { t } = useT();
  const reduced = useReducedMotion();
  // One reaction per token: picked on the first render for that token and then held steady.
  const held = useRef<{ key: string; r: Reaction } | null>(null);
  const key = `${state}:${streak}:${token ?? ""}`;
  if (held.current?.key !== key) held.current = { key, r: pickReaction(state, { streak, section }) };
  const r = held.current.r;
  const party = r.party && !reduced && !quiet;

  return (
    <div key={key} role="status"
      className={cn("relative flex items-start gap-3 rounded-2xl border px-4 py-3", MOOD[r.mood], !reduced && "animate-ms-in", className)}>
      <div className="relative shrink-0">
        {party && <Party />}
        <MascotImg pose={r.pose} size={size} animate={reduced ? false : party ? "pop" : "tilt"} />
      </div>
      <div className="min-w-0 flex-1 pt-1">
        {r.msg && <p className={cn("font-display font-extrabold", MOOD_TEXT[r.mood])}>{t(r.msg)}</p>}
        {children}
      </div>
    </div>
  );
}

/**
 * The bigger celebration for a finished session. The caller passes the counts it already has — this
 * never recounts answers, awards XP or writes progress.
 */
export function SessionCelebration(
  { right, total, children, className }: { right: number; total: number; children?: React.ReactNode; className?: string },
) {
  const { t } = useT();
  const reduced = useReducedMotion();
  const acc = total > 0 ? right / total : 0;
  const r = finishReaction(acc);
  return (
    <div className={cn("relative flex flex-col items-center gap-3 rounded-2xl border px-5 py-6 text-center", MOOD[r.mood], !reduced && "animate-ms-in", className)}>
      <div className="relative">
        {r.party && !reduced && <Party n={18} />}
        <MascotImg pose={r.pose} size="xl" eager animate={reduced ? false : "pop"} />
      </div>
      <p className={cn("font-display text-lg font-extrabold", MOOD_TEXT[r.mood])}>{t(r.msg)}</p>
      <p className="text-sm text-ink-2">{t("ms_score", { right, total, pct: Math.round(acc * 100) })}</p>
      {children}
    </div>
  );
}
