/* What a signed-in student reports to the server for leaderboards. The server, not the app,
 * decides the XP for each item, counts each one once and caps XP per day. Battles and
 * competitions are left out here: they will be scored on the server. Sample data never counts. */
import { lcXpItems } from "./lc";
import type { Engine } from "./engine";
import { LES, SKILL, dkey } from "./engine";
import { BANK } from "./content/questions";
import { ieltsState } from "./ielts";
import { enState } from "./english";

export interface XpItem { kind: string; at: number; id?: string; sub?: string; ok?: boolean; n?: number; correct?: number; total?: number; right?: number }

const safe = (s: string) => s.replace(/[^A-Za-z0-9_.:-]/g, "-").slice(0, 60);

export function xpReport(E: Engine): XpItem[] {
  const out: XpItem[] = [], seen = new Set<string>();
  for (const a of E.allAttempts()) {
    const q = BANK[a.qid]; if (!q) continue;
    const k = a.qid + dkey(a.at); if (seen.has(k)) continue; seen.add(k);
    out.push({ kind: "q", id: safe(a.qid), sub: q.sub, ok: a.ok, at: a.at });
  }
  for (const m of E.get<{ at: number; id?: string }[]>("mocks", [])) out.push({ kind: "mock", id: safe(m.id || String(m.at)), at: m.at });
  const les = E.get<Record<string, { done: boolean; at?: number }>>("les", {});
  for (const id in les) if (les[id].done && les[id].at) out.push({ kind: "lesson", id: safe(id), sub: SKILL[LES[id]?.skill]?.sub, at: les[id].at! });
  for (const i of lcXpItems(E)) out.push({ ...i, id: safe(i.id) });
  const vr = E.get<Record<string, number>>("vrev", {});
  const today = dkey(Date.now()); // today's count is still growing: report it tomorrow
  for (const d in vr) if (vr[d] > 0 && d !== today) out.push({ kind: "vocab", n: vr[d], at: new Date(d + "T12:00:00").getTime() });

  const I = ieltsState(E);
  for (const a of I.att) out.push({ kind: "iset", id: safe(a.id), correct: a.correct, total: a.total, at: a.at });
  for (const w of I.w || []) out.push({ kind: "iwrite", id: safe(w.id), at: w.at });
  for (const s of I.sp || []) out.push({ kind: "ispeak", id: safe(s.id), at: s.at });
  for (const m of I.mocks || []) out.push({ kind: "imock", id: safe(m.id), at: m.at });

  const En = enState(E);
  for (const id in En.les) { const r = En.les[id]; if (r.done) out.push({ kind: "eles", id: safe(id), at: r.done }); }
  for (const id in En.gram || {}) { const g = En.gram![id]; if (g.right > 0 && g.at) out.push({ kind: "egram", id: safe(id), right: Math.min(g.right, 20), at: g.at }); }
  return out.sort((a, b) => a.at - b.at);
}

/** Weekly leagues on the leaderboard, by XP earned in the last 7 days. */
export const XP_LEAGUES = [
  { id: "bronze", min: 0 }, { id: "silver", min: 500 }, { id: "gold", min: 1500 },
  { id: "diamond", min: 3000 }, { id: "master", min: 6000 },
] as const;
export function xpLeague(week: number) {
  let i = 0; for (let k = 0; k < XP_LEAGUES.length; k++) if (week >= XP_LEAGUES[k].min) i = k;
  const next = XP_LEAGUES[i + 1];
  return { i, id: XP_LEAGUES[i].id, next: next?.id ?? null, toNext: next ? next.min - week : 0, pct: next ? (week - XP_LEAGUES[i].min) / (next.min - XP_LEAGUES[i].min) : 1 };
}
