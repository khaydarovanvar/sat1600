/* SAT1600 Connect chat + study groups client. Thin wrappers over the cv_* / grp_* /
   cn_* database functions, plus a realtime subscription helper with poll fallback. */
import { useCallback, useEffect, useRef, useState } from "react";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { sb } from "./cloud";
import { cErrCode } from "./connect";

async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw new Error(cErrCode(error.message));
  return data as T;
}

export interface ChatPeer { id: string; username: string | null; name: string | null; avatar: string | null; interests?: string[] }
export interface ChatGroupInfo { id: string; name: string; emoji: string; program: string; members: number }
export interface InboxRow {
  id: string; kind: "dm" | "group"; muted: boolean; unread: number;
  last: { body: string; deleted: boolean; mine: boolean; sender: string | null; at: string } | null;
  peer?: ChatPeer | null; group?: ChatGroupInfo | null;
}
export interface ChatMsg {
  id: number; body: string; deleted: boolean; at: string; mine: boolean;
  sender: ChatPeer | null; reacts: { e: string; me: boolean }[];
  /** Set only on messages still being sent from this device. */
  pending?: boolean;
  /** Computed on screen: a message of mine the other side has read. */
  read?: boolean;
}
export interface ChatPage { items: ChatMsg[]; others_read: string | null; muted: boolean }

export const REACTIONS = ["👍", "❤️", "🎉", "😂", "🔥", "🤔"] as const;

export const cvOpenDm = (id: string) => rpc<string>("cv_open_dm", { p_id: id });
export const cvList = () => rpc<InboxRow[]>("cv_list");
export const cvMessages = (conv: string, before?: number) => rpc<ChatPage>("cv_messages", { p_conv: conv, p_before: before ?? null });
export const cvSend = (conv: string, body: string) => rpc<{ id: number; at: string }>("cv_send", { p_conv: conv, p_body: body });
export const cvReact = (msg: number, emoji: string | null) => rpc<void>("cv_react", { p_msg: msg, p_emoji: emoji });
export const cvDelete = (msg: number) => rpc<void>("cv_delete", { p_msg: msg });
export const cvRead = (conv: string) => rpc<void>("cv_read", { p_conv: conv });
export const cvMute = (conv: string, on: boolean) => rpc<void>("cv_mute", { p_conv: conv, p_on: on });

export interface GroupCard {
  id: string; name: string; description: string; program: string; level: string | null;
  privacy: "public" | "private"; emoji: string; goal: string | null; max: number; members: number;
  status: "member" | "pending" | "invited" | null; role: "owner" | "admin" | "moderator" | "member" | null;
}
export interface GroupFull extends GroupCard {
  pinned: string | null; owner: string; created: string; conversation: string | null;
  people?: (ChatPeer & { role: string })[] | null; requests?: ChatPeer[] | null;
}
export interface GroupMine { mine: GroupCard[]; invited: GroupCard[]; pending: GroupCard[] }

export const grpCreate = (p: { name: string; description: string; program: string; level: string; privacy: string; max: number; emoji: string; goal: string }) =>
  rpc<string>("grp_create", {
    p_name: p.name, p_description: p.description, p_program: p.program, p_level: p.level,
    p_privacy: p.privacy, p_max_members: p.max, p_emoji: p.emoji, p_goal: p.goal,
  });
export const grpList = (q = "", program = "") => rpc<GroupCard[]>("grp_list", { q, p_program: program });
export const grpMine = () => rpc<GroupMine>("grp_mine");
export const grpGet = (id: string) => rpc<GroupFull>("grp_get", { p_id: id });
export const grpJoin = (id: string) => rpc<"member" | "pending">("grp_join", { p_id: id });
export const grpRespond = (id: string, accept: boolean) => rpc<void>("grp_respond", { p_id: id, p_accept: accept });
export const grpApprove = (id: string, user: string, ok: boolean) => rpc<void>("grp_approve", { p_id: id, p_user: user, p_ok: ok });
export const grpInvite = (id: string, user: string) => rpc<void>("grp_invite", { p_id: id, p_user: user });
export const grpLeave = (id: string) => rpc<void>("grp_leave", { p_id: id });
export const grpKick = (id: string, user: string) => rpc<void>("grp_kick", { p_id: id, p_user: user });
export const grpRole = (id: string, user: string, role: string) => rpc<void>("grp_role", { p_id: id, p_user: user, p_role: role });
export const grpUpdate = (id: string, p: Partial<{ name: string; description: string; goal: string; pinned: string; privacy: string; max: number; emoji: string; level: string }>) =>
  rpc<void>("grp_update", {
    p_id: id, p_name: p.name ?? null, p_description: p.description ?? null, p_goal: p.goal ?? null,
    p_pinned: p.pinned ?? null, p_privacy: p.privacy ?? null, p_max_members: p.max ?? null,
    p_emoji: p.emoji ?? null, p_level: p.level ?? null,
  });

export interface CNotice {
  id: number; kind: "freq" | "facc" | "ginv" | "greq" | "gacc" | "binv" | "bdone"; at: string; read: boolean; ref: string | null;
  actor: ChatPeer | null; group: { id: string; name: string; emoji: string } | null;
}
export const cnList = () => rpc<CNotice[]>("cn_list");
export const cnRead = (ids?: number[]) => rpc<void>("cn_read", { p_ids: ids ?? null });

/* ---------- Realtime with poll fallback ---------- */

/** Refetch something whenever a table changes (RLS limits events to my rows),
    with a poll fallback while realtime isn't connected. */
export function useLive(opts: { table: string; filter?: string; poll: number; enabled: boolean; onChange: () => void }) {
  const { table, filter, poll, enabled } = opts;
  const cb = useRef(opts.onChange); cb.current = opts.onChange;
  const [liveOn, setLiveOn] = useState(false);
  useEffect(() => {
    if (!enabled || !sb) return;
    let ch: RealtimeChannel | null = null; let on = true;
    try {
      ch = sb.channel(`live:${table}:${filter || "all"}:${Math.random().toString(36).slice(2)}`)
        .on("postgres_changes", { event: "*", schema: "public", table, ...(filter ? { filter } : {}) }, () => cb.current())
        .subscribe((s) => { if (on) setLiveOn(s === "SUBSCRIBED"); });
    } catch { /* realtime unavailable: polling covers it */ }
    return () => { on = false; setLiveOn(false); try { if (ch) void sb?.removeChannel(ch); } catch { /* ignore */ } };
  }, [table, filter, enabled]);
  useEffect(() => {
    if (!enabled || liveOn || poll <= 0) return;
    const t = window.setInterval(() => { if (document.visibilityState === "visible") cb.current(); }, poll);
    return () => window.clearInterval(t);
  }, [enabled, liveOn, poll]);
  useEffect(() => {
    if (!enabled) return;
    const f = () => cb.current();
    window.addEventListener("focus", f);
    return () => window.removeEventListener("focus", f);
  }, [enabled]);
  return liveOn;
}

/* ---------- Shared unread state for the sidebar and bell ---------- */

type CnState = { notices: CNotice[]; unreadNotices: number; unreadMsgs: number };
const cnState: CnState = { notices: [], unreadNotices: 0, unreadMsgs: 0 };
const cnSubs = new Set<() => void>();
let cnTimer = 0;
async function cnFetch() {
  if (!sb) return;
  try {
    const [ns, inbox] = await Promise.all([cnList(), cvList()]);
    if (!Array.isArray(ns) || !Array.isArray(inbox)) return; // an odd answer must not break the whole shell
    cnState.notices = ns;
    cnState.unreadNotices = ns.filter((n) => !n.read).length;
    cnState.unreadMsgs = inbox.reduce((s, r) => s + (r.muted ? 0 : r.unread), 0);
    for (const f of cnSubs) f();
  } catch { /* signed out or offline: leave as is */ }
}
/** Ask for a refresh soon (coalesced). */
export function cnPoke() {
  if (cnTimer) return;
  cnTimer = window.setTimeout(() => { cnTimer = 0; void cnFetch(); }, 400);
}
/** Live unread counts + notices for the signed-in student. */
export function useConnectInbox(enabled: boolean) {
  const [, setN] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const f = () => setN((x) => x + 1);
    cnSubs.add(f);
    void cnFetch();
    return () => { cnSubs.delete(f); };
  }, [enabled]);
  useLive({ table: "connect_notices", poll: 60000, enabled, onChange: cnPoke });
  useLive({ table: "messages", poll: 45000, enabled, onChange: cnPoke });
  const refresh = useCallback(() => { void cnFetch(); }, []);
  return { ...cnState, refresh };
}
