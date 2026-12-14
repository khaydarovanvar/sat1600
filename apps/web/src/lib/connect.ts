/* SAT1600 Connect client: thin wrappers around the connect_* database functions.
   Everything here requires a signed-in account; the database enforces every rule again. */
import { sb } from "./cloud";

export interface CCard {
  id: string; username: string | null; name: string | null; avatar: string | null;
  interests: string[]; since?: string; rel?: Rel; at?: string;
}
export type Rel = "none" | "out" | "in" | "friends";
export interface CMe extends CCard {
  friend_code: string | null; bio: string | null; discoverable: boolean;
  privacy: { requests?: "everyone" | "nobody"; profile?: "everyone" | "friends" };
  friends: number; incoming: number;
}
export interface CProfile extends CCard { bio?: string | null; limited?: boolean; blocked_by_me?: boolean }
export interface CFriends { friends: CCard[]; incoming: CCard[]; outgoing: CCard[] }
export interface CReportRow { id: string; kind: string; reason: string; status: string; at: string; target: string | null }

async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw new Error(cErrCode(error.message));
  return data as T;
}
/* Supabase prefixes our raised errors; keep only the code word. */
export function cErrCode(msg: string) {
  const m = /(username_bad|username_taken|username_reserved|privacy_bad|signin|self|not_found|not_friends|not_allowed|bad_message|bad_role|blocked|closed|exists|limit|full|nofail|no_questions|bad_filter|forbidden|restricted|reason|bad_days|bad_status)/.exec(msg || "");
  return m ? m[1] : "error";
}

export const cMe = () => rpc<CMe | null>("connect_me");
export const cSetup = (p: { username?: string; avatar?: string; bio?: string; interests?: string[]; discoverable?: boolean; privacy?: CMe["privacy"] }) =>
  rpc<CMe>("connect_setup", {
    p_username: p.username ?? null, p_avatar: p.avatar ?? null, p_bio: p.bio ?? null,
    p_interests: p.interests ?? null, p_discoverable: p.discoverable ?? null, p_privacy: p.privacy ?? null,
  });
export const cSearch = (q: string) => rpc<CCard[]>("connect_search", { q });
export const cProfile = (id: string) => rpc<CProfile | null>("connect_profile", { p_id: id });
export const cRequest = (id: string) => rpc<"sent" | "friends">("connect_request", { p_id: id });
export const cRespond = (id: string, accept: boolean) => rpc<void>("connect_respond", { p_id: id, p_accept: accept });
export const cCancel = (id: string) => rpc<void>("connect_cancel", { p_id: id });
export const cUnfriend = (id: string) => rpc<void>("connect_unfriend", { p_id: id });
export const cFriends = () => rpc<CFriends>("connect_friends");
export const cBlock = (id: string, on: boolean) => rpc<void>("connect_block", { p_id: id, p_on: on });
export const cBlocked = () => rpc<CCard[]>("connect_blocked");
export const cReport = (target: string, kind: "user" | "message" | "group", reason: string, detail?: string, context?: string) =>
  rpc<void>("connect_report", { p_target: target, p_kind: kind, p_reason: reason, p_detail: detail ?? null, p_context: context ?? null });
export const cMyReports = () => rpc<CReportRow[]>("connect_my_reports");

/* Avatar presets: a small set of friendly looks, no photo uploads. */
export const AVATARS = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "a11", "a12"] as const;
export const AVATAR_LOOK: Record<string, { e: string; bg: string }> = {
  a1: { e: "🐧", bg: "bg-deep" }, a2: { e: "🚀", bg: "bg-green-700" }, a3: { e: "📚", bg: "bg-emerald-600" },
  a4: { e: "🎯", bg: "bg-teal-700" }, a5: { e: "⭐", bg: "bg-amber-500" }, a6: { e: "🔥", bg: "bg-orange-600" },
  a7: { e: "🦉", bg: "bg-sky-700" }, a8: { e: "🏆", bg: "bg-yellow-600" }, a9: { e: "🎓", bg: "bg-indigo-600" },
  a10: { e: "💡", bg: "bg-lime-600" }, a11: { e: "🌟", bg: "bg-purple-600" }, a12: { e: "🧠", bg: "bg-rose-600" },
};
export const INTEREST_TAGS = ["sat", "sat-math", "sat-rw", "ielts", "english", "vocabulary", "grammar", "speaking", "writing", "study-groups", "battles", "competitions"] as const;
