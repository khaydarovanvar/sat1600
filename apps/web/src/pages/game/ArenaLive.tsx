/* Battle Arena pieces that only show for signed-in students: their real battles (invites, waiting,
 * in progress, finished), challenging real friends, and battle history from the server. */
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, Clock, Hourglass, Loader2, Play, Swords, UserPlus, X } from "lucide-react";
import { useT } from "@/lib/hooks";
import { cFriends, type CCard } from "@/lib/connect";
import { arenaCancel, arenaList, arenaRespond, arenaStart, type ArenaFmt, type ArenaItem, type ArenaProgram, type ArenaSub } from "@/lib/arena";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CAvatar } from "@/components/connect/ui";
import { SectionHead } from "@/components/game";
import { arnErr } from "./ArenaResult";

export const subLabel = (t: (k: string) => string, program: ArenaProgram, s: string) =>
  program === "english" || s === "vocab" ? t("arn_sub_vocab") : t(s === "math" ? "arn_sub_math" : s === "rw" ? "rw_long" : "arn_sub_mixed");

/** Loads the student's battles; reloads every 30 s while the tab is visible. */
export function useArenaList(on = true) {
  const [list, setList] = useState<ArenaItem[] | null | "err">(null);
  const load = useCallback(() => { if (on) arenaList().then(setList).catch(() => setList((l) => (l && l !== "err" ? l : "err"))); }, [on]);
  useEffect(() => {
    if (!on) return;
    load();
    const iv = window.setInterval(() => { if (document.visibilityState === "visible") load(); }, 30000);
    return () => window.clearInterval(iv);
  }, [load, on]);
  return { list, reload: load };
}

function Row({ b, onChanged }: { b: ArenaItem; onChanged: () => void }) {
  const { t, date } = useT();
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const run = async (f: () => Promise<unknown>, after?: () => void) => {
    setBusy(true);
    try { await f(); after?.(); onChanged(); } catch (e) { arnErr(t, e); } finally { setBusy(false); }
  };
  const invitedMe = b.status === "invited" && !b.creator;
  const who = b.opponent;
  let state: string, action: JSX.Element | null = null;
  if (invitedMe) {
    state = t("arn_st_invited_me");
    action = <>
      <Button size="sm" disabled={busy} onClick={() => run(() => arenaRespond(b.id, true), () => nav(`/battle/live/${b.id}`))}><Check />{t("arn_accept")}</Button>
      <Button size="sm" variant="outline" disabled={busy} onClick={() => run(() => arenaRespond(b.id, false))}><X />{t("arn_decline")}</Button>
    </>;
  } else if (!b.finished && (b.status === "waiting" || b.status === "invited" || b.status === "active")) {
    state = b.status === "waiting" ? t("arn_st_waiting") : b.status === "invited" ? t("arn_st_invited") : b.started ? t("arn_st_playing") : t("arn_st_ready");
    action = <>
      <Button size="sm" asChild><Link to={`/battle/live/${b.id}`}><Play />{t(b.started ? "arn_continue" : "arn_play")}</Link></Button>
      {b.creator && (b.status === "waiting" || b.status === "invited") && !b.started &&
        <Button size="sm" variant="outline" disabled={busy} onClick={() => run(() => arenaCancel(b.id))}><X />{t("arn_cancel")}</Button>}
    </>;
  } else if (b.status === "done") {
    state = t("arn_r_" + (b.result || "draw"));
    action = <Button size="sm" variant="outline" asChild><Link to={`/battle/live/${b.id}/result`}>{t("arn_view_res")}</Link></Button>;
  } else {
    state = t("arn_st_wait_opp");
    action = <Button size="sm" variant="outline" asChild><Link to={`/battle/live/${b.id}/result`}><Hourglass />{t("arn_view_res")}</Link></Button>;
  }
  return (
    <li className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3">
      {who ? <CAvatar card={who} size={40} /> : <span className="grid size-10 place-items-center rounded-full border-2 border-dashed border-line-2 text-ink-2"><Clock className="size-4" aria-hidden /></span>}
      <div className="min-w-0 flex-1">
        <b className="block truncate">{who ? who.name || "@" + who.username : t("arn_live_waiting")}</b>
        <span className="block text-xs text-ink-2">{subLabel(t, b.program, b.sub)} · {t("arn_f_" + b.fmt)} · {b.ranked ? t("arn_ranked") : t("arn_unranked")} · {date(b.at, { month: "short", day: "numeric" })}</span>
      </div>
      <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold",
        b.status === "done" ? (b.result === "win" ? "bg-mint text-green-ink" : b.result === "loss" ? "bg-err-bg text-err" : "bg-chip text-ink-2") : invitedMe ? "bg-gold-bg text-gold-ink" : "bg-chip text-ink-2")}>{state}</span>
      <div className="flex gap-2">{action}</div>
    </li>
  );
}

/** "Your battles": everything not finished yet, plus the last few results. */
export function LiveBattles({ list, reload }: { list: ArenaItem[] | null | "err"; reload: () => void }) {
  const { t } = useT();
  const open = list && list !== "err" ? list.filter((b) => b.status !== "done" || !b.finished) : [];
  const recent = list && list !== "err" ? list.filter((b) => b.status === "done" && b.finished).slice(0, 3) : [];
  return (
    <section className="grid gap-4">
      <SectionHead id="live" title={t("arn_yours_t")} />
      <Card className="p-5">
        {list === null ? <div className="grid place-items-center py-6"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
          : list === "err" ? <p className="text-sm text-ink-2">{t("arn_list_err")} <Button size="sm" variant="ghost" onClick={reload}>{t("retry_t")}</Button></p>
          : !open.length && !recent.length ? <p className="text-sm text-ink-2">{t("arn_yours_empty")}</p>
          : <ul className="grid gap-2.5">{[...open, ...recent].map((b) => <Row key={b.id} b={b} onChanged={reload} />)}</ul>}
      </Card>
    </section>
  );
}

/** Challenge a real friend with the format and subject chosen above. */
export function LiveFriends({ program, sub, fmt, onSent }: { program: ArenaProgram; sub: ArenaSub; fmt: ArenaFmt; onSent: () => void }) {
  const { t } = useT();
  const nav = useNavigate();
  const [fr, setFr] = useState<CCard[] | null | "err">(null);
  const [busy, setBusy] = useState<string | null>(null);
  useEffect(() => { cFriends().then((x) => setFr(x.friends)).catch(() => setFr("err")); }, []);
  const challenge = async (f: CCard) => {
    setBusy(f.id);
    try {
      const r = await arenaStart("friend", program, sub, fmt === "ranked" ? "standard" : fmt, f.id);
      onSent();
      nav(`/battle/live/${r.id}`);
    } catch (e) { arnErr(t, e); } finally { setBusy(null); }
  };
  return (
    <section className="grid gap-4">
      <SectionHead id="friends" title={t("arn_friends_t")} />
      <Card className="p-5">
        <p className="mb-3 text-sm text-ink-2">{t("arn_fr_live_d", { s: subLabel(t, program, sub), f: t("arn_f_" + (fmt === "ranked" ? "standard" : fmt)) })}</p>
        {fr === null ? <div className="grid place-items-center py-6"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
          : fr === "err" ? <p className="text-sm text-ink-2">{t("arn_list_err")}</p>
          : !fr.length ? <p className="text-sm text-ink-2">{t("arn_fr_none")} <Link to="/connect/discover" className="font-bold text-green-ink">{t("arn_fr_find")}</Link></p>
          : <ul className="grid gap-3 sm:grid-cols-2">
              {fr.map((f) => (
                <li key={f.id} className="flex items-center gap-3 rounded-xl border border-line p-3">
                  <CAvatar card={f} size={44} />
                  <div className="min-w-0 flex-1"><b className="block truncate">{f.name || "@" + f.username}</b><span className="block truncate text-xs text-ink-2">@{f.username}</span></div>
                  <Button size="sm" variant="outline" disabled={busy === f.id} onClick={() => challenge(f)}>{busy === f.id ? <Loader2 className="animate-spin" /> : <Swords />}{t("arn_challenge")}</Button>
                </li>
              ))}
            </ul>}
        <p className="mt-3 text-xs text-ink-2">{t("arn_fr_live_note")}</p>
      </Card>
    </section>
  );
}

/** Finished battles from the server, in the same table style as before. */
export function LiveHistory({ list }: { list: ArenaItem[] | null | "err" }) {
  const { t, date } = useT();
  const [all, setAll] = useState(false);
  const done = list && list !== "err" ? list.filter((b) => b.status === "done") : [];
  return (
    <section className="grid gap-4">
      <SectionHead title={t("arn_recent_t")} />
      <Card className="overflow-hidden">
        {!done.length ? <p className="p-6 text-center text-sm text-ink-2">{t("arn_no_battles")}</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead><tr className="border-b border-line bg-canvas text-left text-xs font-bold uppercase tracking-wide text-ink-2">
                <th className="px-5 py-2.5">{t("arn_c_opp")}</th><th className="py-2.5">{t("arn_c_sub")}</th><th className="py-2.5">{t("arn_c_res")}</th>
                <th className="py-2.5">{t("arn_c_score")}</th><th className="py-2.5 text-right">{t("arn_c_dr")}</th><th className="px-5 py-2.5 text-right">{t("arn_c_date")}</th>
              </tr></thead>
              <tbody>
                {done.slice(0, all ? 40 : 4).map((b) => (
                  <tr key={b.id} className="border-b border-line/70 last:border-0">
                    <td className="px-5 py-3"><span className="flex items-center gap-2.5">{b.opponent && <CAvatar card={b.opponent} size={30} />}
                      <Link to={`/battle/live/${b.id}/result`} className="font-bold text-ink">{b.opponent ? b.opponent.name || "@" + b.opponent.username : "–"}</Link></span></td>
                    <td className="py-3">{subLabel(t, b.program, b.sub)}</td>
                    <td className="py-3"><span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", b.result === "win" ? "bg-mint text-green-ink" : b.result === "loss" ? "bg-err-bg text-err" : "bg-chip text-ink-2")}>{t("arn_r_" + (b.result || "draw"))}</span></td>
                    <td className="py-3 font-semibold tabular-nums">{b.you ?? 0}–{b.them ?? 0}</td>
                    <td className={cn("py-3 text-right font-bold tabular-nums", (b.dr || 0) > 0 ? "text-green-ink" : (b.dr || 0) < 0 ? "text-err" : "text-ink-2")}>{b.ranked ? ((b.dr || 0) > 0 ? "+" : "") + (b.dr || 0) + " " + t("arn_bp_short") : t("arn_unranked")}</td>
                    <td className="px-5 py-3 text-right text-ink-2">{date(b.at, { month: "short", day: "numeric" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {done.length > 4 && <div className="border-t border-line p-3 text-center"><Button variant="ghost" size="sm" onClick={() => setAll(!all)}>{t(all ? "gm_less" : "arn_view_all")}</Button></div>}
      </Card>
    </section>
  );
}
