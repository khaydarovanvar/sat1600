/* Real leaderboards: report learning activity to the server (which counts the XP),
 * then read rankings back. Only for signed-in students; sample data is never sent. */
import { xpReport, type Engine } from "@sat1600/shared";
import { isSample, sb } from "./cloud";
import { cErrCode } from "./connect";

async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  if (!sb) throw new Error("off");
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw new Error(cErrCode(error.message));
  return data as T;
}

export interface LbRow { rank: number; id: string; username: string | null; name: string | null; avatar: string | null; xp: number; total: number; acc: number | null; change: number; you: boolean }
export interface LbBoard { rows: LbRow[]; me: LbRow | null; count: number }
export interface LbMe { total: number; week: number; sat: number; ielts: number; english: number; listed: boolean }
export type LbScope = "global" | "friends";
export type LbProgram = "all" | "sat" | "ielts" | "english";

export const lbBoard = (o: { scope: LbScope; program: LbProgram; sub: "math" | "rw" | null; period: string }) =>
  rpc<LbBoard>("lb_board", { p_scope: o.scope, p_program: o.program, p_sub: o.sub, p_period: o.period, p_limit: 60 });
export const lbMe = () => rpc<LbMe | null>("lb_me").then((r) => r || { total: 0, week: 0, sat: 0, ielts: 0, english: 0, listed: false });

const SENT = "sat1600_xp_sent";
let running: Promise<void> | null = null;
/** Sends only what changed since the last report on this device; the server ignores repeats anyway. */
export function syncXp(E: Engine, userId: string): Promise<void> {
  if (!sb || isSample()) return Promise.resolve();
  if (running) return running;
  running = (async () => {
    const items = xpReport(E);
    let sent: { u: string; sig: string[] } = { u: "", sig: [] };
    try { sent = JSON.parse(localStorage.getItem(SENT) || "") ; } catch { /* first run */ }
    const sig = (i: (typeof items)[number]) => `${i.kind}|${i.id ?? ""}|${i.at}|${i.n ?? ""}|${i.right ?? ""}`;
    const done = new Set(sent.u === userId ? sent.sig : []);
    const todo = items.filter((i) => !done.has(sig(i)));
    for (let k = 0; k < todo.length; k += 400) {
      await rpc("xp_sync", { p_items: todo.slice(k, k + 400) });
      todo.slice(k, k + 400).forEach((i) => done.add(sig(i)));
      try { localStorage.setItem(SENT, JSON.stringify({ u: userId, sig: [...done].slice(-5000) })); } catch { /* storage full: harmless */ }
    }
  })().finally(() => { running = null; });
  return running;
}
