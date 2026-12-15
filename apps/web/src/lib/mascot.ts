/* The SAT1600 penguin's reactions, in one place.
 *
 * Every mascot picture, message and mood used anywhere in the app is chosen here, so no component
 * builds its own image path. A reaction is picked, never computed from an answer key: callers pass
 * the state the trusted server check already gave them.
 */

/** Poses cut from the SAT1600 mascot sheet. The file name is the pose. */
export type Pose =
  | "idle" | "thinking" | "celebrate" | "hero" | "progress" | "idea" | "studying"
  | "reading" | "writing" | "calculator" | "checklist" | "complete" | "listening" | "ai" | "target";

export const POSES: Pose[] = ["idle", "thinking", "celebrate", "hero", "progress", "idea", "studying",
  "reading", "writing", "calculator", "checklist", "complete", "listening", "ai", "target"];

/** What the student just did. One state per moment the mascot may speak. */
export type MascotState =
  | "idle" | "thinking" | "correct" | "incorrect" | "celebrating" | "streak"
  | "encouragement" | "hint" | "explaining" | "completed" | "progress";

/** Which half of the test the question belongs to, when it should colour the pose. */
export type MascotSection = "math" | "rw" | undefined;

/** How the card feels: sets its colours. */
export type Mood = "good" | "soft" | "gold" | "calm";

export interface Reaction {
  pose: Pose;
  /** i18n key of the line the mascot says. Empty for a silent pose. */
  msg: string;
  mood: Mood;
  /** Celebrate with particles. Only ever true for a confirmed success. */
  party: boolean;
}

const src = (p: Pose) => `./assets/mascot/${p}.webp`;
/** URL of a pose, for <img src>. */
export const poseSrc = src;
/** Pose shown when a picture fails to load. */
export const FALLBACK: Pose = "idle";

type Option = { pose: Pose; msg: string };

/* Pools the mascot rotates through, so the same reaction does not come up twice running.
 * Pairs follow the agreed voice: celebrate real success, meet mistakes with help, never shame. */
const CORRECT: Option[] = [
  { pose: "celebrate", msg: "ms_c1" },
  { pose: "target", msg: "ms_c2" },
  { pose: "progress", msg: "ms_c3" },
  { pose: "checklist", msg: "ms_c4" },
  { pose: "celebrate", msg: "ms_c5" },
  { pose: "hero", msg: "ms_c6" },
];

const INCORRECT: Option[] = [
  { pose: "thinking", msg: "ms_w1" },
  { pose: "studying", msg: "ms_w2" },
  { pose: "writing", msg: "ms_w3" },
  { pose: "progress", msg: "ms_w4" },
  { pose: "reading", msg: "ms_w5" },
  { pose: "idea", msg: "ms_w6" },
];

const ENCOURAGE: Option[] = [
  { pose: "progress", msg: "ms_e1" },
  { pose: "hero", msg: "ms_e2" },
  { pose: "studying", msg: "ms_e3" },
];

/** Streak sizes that earn a bigger celebration, largest first. */
export const STREAKS = [
  { at: 10, pose: "hero" as Pose, msg: "ms_s10" },
  { at: 5, pose: "celebrate" as Pose, msg: "ms_s5" },
  { at: 3, pose: "target" as Pose, msg: "ms_s3" },
];

/** The streak milestone a run of correct answers has just reached, or null between milestones. */
export const streakHit = (streak: number) => STREAKS.find((s) => s.at === streak) ?? null;

/* One rotating cursor per pool, so a student sees variety within a session. */
const turn: Record<string, number> = {};
const rotate = (key: string, pool: Option[], seed?: number): Option =>
  pool[(seed ?? (turn[key] = (turn[key] ?? -1) + 1)) % pool.length];

/** A pose for the section being practised, used for the quiet states. */
const sectionPose = (section: MascotSection, fallback: Pose): Pose =>
  section === "math" ? "calculator" : section === "rw" ? "reading" : fallback;

export interface PickOptions {
  /** Correct answers in a row, after this one. Only read for "correct". */
  streak?: number;
  section?: MascotSection;
  /** Fixes the choice instead of rotating — for tests, and to keep one card steady while it is open. */
  seed?: number;
}

/**
 * The mascot's reaction to a moment. Pure: the same state and seed always give the same reaction.
 * `streak` turns a correct answer into a bigger celebration at 3, 5 and 10.
 */
export function pickReaction(state: MascotState, o: PickOptions = {}): Reaction {
  const { streak = 0, section, seed } = o;
  switch (state) {
    case "correct": {
      const hit = streakHit(streak);
      if (hit) return { pose: hit.pose, msg: hit.msg, mood: "gold", party: true };
      const c = rotate("correct", CORRECT, seed);
      return { ...c, mood: "good", party: true };
    }
    case "streak": {
      const hit = streakHit(streak) ?? STREAKS[STREAKS.length - 1];
      return { pose: hit.pose, msg: hit.msg, mood: "gold", party: true };
    }
    case "incorrect": {
      const c = rotate("incorrect", INCORRECT, seed);
      return { ...c, mood: "soft", party: false };
    }
    case "encouragement": {
      const c = rotate("encourage", ENCOURAGE, seed);
      return { ...c, mood: "calm", party: false };
    }
    case "hint": return { pose: "idea", msg: "ms_hint", mood: "gold", party: false };
    case "explaining": return { pose: "ai", msg: "ms_explain", mood: "calm", party: false };
    case "thinking": return { pose: "thinking", msg: "ms_thinking", mood: "calm", party: false };
    case "completed": return { pose: "complete", msg: "ms_done", mood: "gold", party: true };
    case "celebrating": return { pose: "celebrate", msg: "ms_celebrate", mood: "gold", party: true };
    case "progress": return { pose: "progress", msg: "ms_progress", mood: "calm", party: false };
    case "idle":
    default: return { pose: sectionPose(section, "idle"), msg: "", mood: "calm", party: false };
  }
}

/** The pose for a finished session, by how much the student got right (0–1). */
export function finishReaction(accuracy: number): Reaction {
  if (accuracy >= 0.9) return { pose: "hero", msg: "ms_fin_great", mood: "gold", party: true };
  if (accuracy >= 0.7) return { pose: "celebrate", msg: "ms_fin_good", mood: "gold", party: true };
  if (accuracy >= 0.5) return { pose: "progress", msg: "ms_fin_ok", mood: "good", party: false };
  return { pose: "studying", msg: "ms_fin_keep", mood: "calm", party: false };
}
