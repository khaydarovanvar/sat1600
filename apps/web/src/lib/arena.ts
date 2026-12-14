/* Battle Arena between real students: the server picks questions, keeps the answers until you
 * finish, marks everything, moves ratings and gives XP. */
import type { Question } from "@sat1600/shared";
import { sb } from "./cloud";
import { cErrCode, type CCard } from "./connect";

async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw new Error(cErrCode(error.message));
  return data as T;
}

export type ArenaProgram = "sat" | "english";
export type ArenaSub = "math" | "rw" | "mixed" | "vocab";
export type ArenaFmt = "quick" | "standard" | "ranked";
export type ArenaStatus = "waiting" | "invited" | "active" | "done" | "cancelled" | "declined";
export interface ArenaCard extends CCard { rating: number }
export interface ArenaQ { k: number; sub: string; stem: string; passage: string | null; choices: string[]; steps?: string[]; answer?: number; mine?: number | null }
export interface ArenaBegin { id: string; program: ArenaProgram; sub: ArenaSub; fmt: ArenaFmt; ranked: boolean; minutes: number; started_at: string; now: string; questions: ArenaQ[]; opponent: ArenaCard | null; invitee: ArenaCard | null }
export interface ArenaGet {
  id: string; mode: "match" | "friend"; program: ArenaProgram; sub: ArenaSub; fmt: ArenaFmt; ranked: boolean; status: ArenaStatus; n: number; minutes: number;
  created_at: string; done_at: string | null; creator: boolean; result: "win" | "loss" | "draw" | null;
  me: { started: boolean; finished: boolean; correct: number | null; ms: number | null; rating_before: number | null; rating_after: number | null; xp: number | null } | null;
  opponent: ArenaCard | null; opp: { started: boolean; finished: boolean; correct: number | null; ms: number | null } | null; review: ArenaQ[] | null;
}
export interface ArenaItem {
  id: string; mode: "match" | "friend"; program: ArenaProgram; sub: ArenaSub; fmt: ArenaFmt; ranked: boolean; status: ArenaStatus; n: number; at: string;
  creator: boolean; opponent: ArenaCard | null; started: boolean; finished: boolean; you: number | null; them: number | null; dr: number | null; result: "win" | "loss" | "draw" | null;
}
export interface ArenaMe { rating: number; played: number; wins: number; losses: number; draws: number }

export const arenaStart = (mode: "match" | "friend", program: ArenaProgram, sub: ArenaSub, fmt: ArenaFmt, friend?: string) =>
  rpc<{ id: string; status: ArenaStatus }>("arena_start", { p_mode: mode, p_program: program, p_sub: sub, p_fmt: fmt, p_friend: friend ?? null });
export const arenaRespond = (id: string, accept: boolean) => rpc<"active" | "declined">("arena_respond", { p_id: id, p_accept: accept });
export const arenaCancel = (id: string) => rpc<void>("arena_cancel", { p_id: id });
export const arenaBegin = (id: string) => rpc<ArenaBegin>("arena_begin", { p_id: id });
export const arenaSubmit = (id: string, answers: Record<string, number>) => rpc<{ correct: number; ms: number }>("arena_submit", { p_id: id, p_answers: answers });
export const arenaGet = (id: string) => rpc<ArenaGet>("arena_get", { p_id: id });
export const arenaList = () => rpc<ArenaItem[]>("arena_list");
export const arenaMe = () => rpc<ArenaMe | null>("arena_me").then((r) => r || { rating: 1000, played: 0, wins: 0, losses: 0, draws: 0 });

/** Server questions in the shape the shared question screens use ("k3" ids, never the bank ids). */
export function toQuestions(qs: ArenaQ[]): Record<string, Question> {
  const out: Record<string, Question> = {};
  for (const q of qs) out["k" + q.k] = {
    id: "k" + q.k, sub: q.sub === "math" ? "math" : "rw", domain: "", skill: "", difficulty: "m",
    stem: q.stem, passage: q.passage || undefined, choices: q.choices, answer: q.answer ?? -1, steps: q.steps || [],
  } as Question;
  return out;
}
export const subOf = (program: ArenaProgram, sub: ArenaSub) => (program === "english" ? "vocab" : sub);

/** Error codes the arena raises, mapped to arena messages first, then the general Connect ones. */
export const ARENA_ERR = new Set(["limit", "no_questions", "not_friends", "blocked", "not_found", "closed", "bad_filter"]);
