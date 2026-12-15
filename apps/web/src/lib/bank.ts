/* Question Bank practice from the server question bank (0013). Answers and explanations come back
 * only after the student answers a question. */
import { sb } from "./cloud";
import type { Ans, BankQ, Checked, Diff } from "./mocks";

const CODES = /(signin|not_found|locked|bad_answer|limit|bad_id)/;
export const bankErr = (e: unknown) => (e instanceof Error ? e.message : "error");
async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.rpc(fn, args);
  if (error) {
    const m = CODES.exec(error.message || "");
    throw new Error(m ? m[1] : /fetch|network/i.test(error.message || "") ? "network" : "error");
  }
  return data as T;
}

export type Sec = "math" | "rw";
export type QStatus = "new" | "right" | "wrong";
export interface Topic { section: Sec; domain: string; skill: string; n: number; easy: number; medium: number; hard: number; done: number; right: number }
export interface BankFilter { section?: Sec; domain?: string; skill?: string; difficulty?: Diff | ""; status?: QStatus | ""; q?: string; hide?: boolean; limit?: number; offset?: number }
export interface BankItem { id: string; section: Sec; domain: string; skill: string; difficulty: Diff | null; qtype: "mc" | "spr"; preview: string; figure: boolean; status: QStatus }
export interface PracticeQ extends BankQ {
  domain: string; skill: string; difficulty: Diff | null;
  mine: { answer: Ans; correct: boolean; tries: number } | null;
}

export const bankTopics = (hide: boolean) => rpc<{ topics: Topic[]; inTests: number }>("bank_topics", { p_hide: hide });
export const bankBrowse = (f: BankFilter) => rpc<{ total: number; rows: BankItem[] }>("bank_browse", { p: f });
export const bankPick = (f: BankFilter, n: number) => rpc<string[]>("bank_pick", { p: f, p_n: n });
export const bankQuestion = (id: string) => rpc<PracticeQ>("bank_question", { p_id: id });
export const bankAnswer = (id: string, a: Ans) => rpc<Checked>("bank_answer", { p_id: id, p_answer: a });
export const bankReveal = (id: string) => rpc<Omit<Checked, "correct">>("bank_reveal", { p_id: id });

/** Domain names as stored in the bank, mapped to the app's translated domain labels. */
const DOMAIN_KEY: Record<string, string> = {
  "Algebra": "d_alg", "Advanced Math": "d_adv", "Problem-Solving and Data Analysis": "d_psda", "Geometry and Trigonometry": "d_geo",
  "Information and Ideas": "d_ii", "Craft and Structure": "d_cs", "Expression of Ideas": "d_eoi", "Standard English Conventions": "d_sec",
};
export const domainLabel = (t: (k: string) => string, d: string) => (DOMAIN_KEY[d] ? t(DOMAIN_KEY[d]) : d || t("mk_other"));

/** The list a student is working through, so Previous / Next follow it. Kept for this browser tab only. */
export interface BankSet { ids: string[]; label: string; back: string }
const SET_KEY = "sat1600.bankset";
export const saveSet = (s: BankSet) => { try { sessionStorage.setItem(SET_KEY, JSON.stringify(s)); } catch { /* ignore */ } };
export const loadSet = (): BankSet | null => { try { return JSON.parse(sessionStorage.getItem(SET_KEY) || "null"); } catch { return null; } };

/* How many questions in a row the student has just got right, for the mascot's streak celebration.
 * It is only ever a display counter: XP and progress come from the attempts the server records. */
const STREAK_KEY = "sat1600.bankstreak";
export const bankStreak = (): number => { try { return Math.max(0, Number(sessionStorage.getItem(STREAK_KEY)) || 0); } catch { return 0; } };
/** Counts a freshly checked answer and returns the new streak. */
export function bumpStreak(correct: boolean): number {
  const n = correct ? bankStreak() + 1 : 0;
  try { sessionStorage.setItem(STREAK_KEY, String(n)); } catch { /* ignore */ }
  return n;
}

/* What the student got right in the set they are working through, so the end of a set can be
 * celebrated. These are the server's own verdicts, kept per question id so answering the same
 * question twice cannot count twice. Progress, XP and mistakes all still come from the server. */
const TALLY_KEY = "sat1600.banktally";
export type BankTally = Record<string, boolean>;
export const bankTally = (): BankTally => { try { return JSON.parse(sessionStorage.getItem(TALLY_KEY) || "{}") as BankTally; } catch { return {}; } };
export function noteResult(id: string, correct: boolean): BankTally {
  const all = { ...bankTally(), [id]: correct };
  try { sessionStorage.setItem(TALLY_KEY, JSON.stringify(all)); } catch { /* ignore */ }
  return all;
}
/** Right and answered counts for one set of question ids. */
export function tallyOf(ids: string[], all: BankTally = bankTally()) {
  const done = ids.filter((x) => x in all);
  return { right: done.filter((x) => all[x]).length, done: done.length, total: ids.length };
}
/** Forgets the set tally and streak — used when a new set starts. */
export function resetTally() {
  try { sessionStorage.removeItem(TALLY_KEY); sessionStorage.removeItem(STREAK_KEY); } catch { /* ignore */ }
}
