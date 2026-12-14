/* G-03 Battle Arena. 1v1 battles are playable now against a practice opponent matched to your rating;
 * live matchmaking, friend invites and team battles need accounts and a server. */
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  BookOpen, Calculator as CalcIcon, Check, CheckCircle2, Copy, Info, Layers, Loader2, RefreshCw, Shield, ShieldCheck,
  Languages, Swords, Target, Timer, Trophy, User, UserPlus, Users, XCircle, Zap,
} from "lucide-react";
import {
  BANK, battleStats, battles, FORMATS, FRIENDS, inviteCode, LEAGUES, levelInfo, rating, SKILL, TEAMS, xpSum, xpEvents,
  type BattleFmt,
} from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { arenaMe, arenaStart, type ArenaMe } from "@/lib/arena";
import { LiveBattles, LiveFriends, LiveHistory, subLabel, useArenaList } from "./ArenaLive";
import { arnErr } from "./ArenaResult";
import { GameHero, GMascot, HeroStat, LeagueShield, MoreWays, PeerAvatar, SampleTag, SectionHead, useLeague, useNum } from "@/components/game";

type Mode = "1v1" | "team" | "friend";
type Sub = "math" | "rw" | "mixed" | "vocab";

function Pick<T extends string>({ value, v, onPick, children, className }: { value: T; v: T; onPick: (v: T) => void; children: React.ReactNode; className?: string }) {
  const on = value === v;
  return (
    <button type="button" role="radio" aria-checked={on} onClick={() => onPick(v)}
      className={cn("relative min-w-0 rounded-2xl border-2 bg-surface p-5 text-left shadow-card transition-colors", on ? "border-green bg-[linear-gradient(180deg,rgb(var(--c-mint)),rgb(var(--c-surface)))]" : "border-line hover:border-green/50", className)}>
      {on && <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full bg-green text-white"><Check className="size-4" aria-hidden /></span>}
      {children}
    </button>
  );
}

export default function Battle() {
  const { t, date } = useT();
  useTitle(t("arn_t"));
  const E = useEngine(), num = useNum(), lg = useLeague(), nav = useNavigate(), loc = useLocation();
  const [mode, setMode] = useState<Mode>("1v1");
  const [fmt, setFmt] = useState<BattleFmt>("quick");
  const [sub, setSub] = useState<Sub>("math");
  const [pref, setPref] = useState({ similar: true, diff: true });
  const [mm, setMm] = useState<"idle" | "search" | "found">("idle");
  const [opp, setOpp] = useState(0);
  const [all, setAll] = useState(false);
  const [invite, setInvite] = useState<string | null>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { if (loc.hash) document.getElementById(loc.hash.slice(1))?.scrollIntoView(); }, [loc.hash]);

  /* Signed-in students battle real students; the server marks answers and keeps ratings. */
  const cloud = useCloud(), uid = cloud.session?.user.id;
  const live = cloudOn && !!uid && !isSample();
  const [am, setAm] = useState<ArenaMe | null>(null);
  const [starting, setStarting] = useState(false);
  useEffect(() => { if (live) arenaMe().then(setAm).catch(() => setAm(null)); }, [live]);
  const arena = useArenaList(live);
  const lst = battleStats(E);
  const st = live ? { n: am?.played ?? 0, w: am?.wins ?? 0, l: am?.losses ?? 0, rate: am && am.played ? am.wins / am.played : null } : lst;
  const r = live ? am?.rating ?? 1000 : rating(E), L = lg(r), list = battles(E);
  const program = sub === "vocab" ? "english" as const : "sat" as const;
  const xp = xpSum(xpEvents(E)), lv = levelInfo(xp).level, name = E.user().name || t("gm_you");
  const code = inviteCode(E);
  const sample = E.isSample();
  const last = list.find((b) => b.items.length);

  const find = () => {
    if (live) {
      setStarting(true);
      arenaStart("match", program, sub, fmt).then((x) => nav(`/battle/live/${x.id}`)).catch((e) => { arnErr(t, e); setStarting(false); });
      return;
    }
    if (sub === "vocab") setSub("math");
    setMm("search");
    timer.current = window.setTimeout(() => { setOpp(Math.max(400, r + (pref.similar ? Math.round((Math.random() - 0.5) * 120) : Math.round((Math.random() - 0.5) * 500)))); setMm("found"); }, 1400);
  };
  const leave = () => { window.clearTimeout(timer.current); setMm("idle"); };
  const play = (o = opp || r) => nav(`/battle/play?fmt=${fmt}&sub=${sub}&r=${o}`);
  const copy = async (txt: string) => { try { await navigator.clipboard.writeText(txt); toast.success(t("arn_copied")); } catch { toast.error(t("arn_copy_fail")); } };

  /* Breakdown of the latest battle that has questions */
  let brk: null | { c: number; w: number; acc: number; time: number; best?: string; weak?: string } = null;
  if (last) {
    const by: Record<string, { n: number; c: number }> = {};
    let c = 0;
    for (const id of last.items) { const q = BANK[id]; const ok = last.ans[id] === q.answer; if (ok) c++; const s = (by[q.skill] ||= { n: 0, c: 0 }); s.n++; if (ok) s.c++; }
    const sk = Object.entries(by).map(([k, v]) => ({ k, a: v.c / v.n, n: v.n }));
    const best = [...sk].sort((a, b) => b.a - a.a || b.n - a.n)[0], weak = [...sk].sort((a, b) => a.a - b.a || b.n - a.n)[0];
    brk = { c, w: last.items.length - c, acc: c / last.items.length, time: last.dur, best: best && best.a > 0 ? SKILL[best.k]?.name : undefined, weak: weak && weak.a < 1 ? SKILL[weak.k]?.name : undefined };
  }
  const subName = (s: string) => subLabel(t, "sat", s);
  const res = (b: { you: number; them: number }) => (b.you > b.them ? "win" : b.you < b.them ? "loss" : "draw");

  return (
    <div className="grid gap-7 [&>*]:min-w-0">
      <GameHero title={t("arn_t")} sub={t("arn_sub")} desc={t("arn_desc")} mascot="hero"
        stats={<>
          <HeroStat icon={<Zap />} label={t("arn_rating")} value={num(r)} sub={t("arn_bp")} />
          <HeroStat icon={<Trophy />} gold label={t("arn_wins")} value={num(st.w)} />
          <HeroStat icon={<Shield />} label={t("arn_league")} value={L.name} />
        </>} />

      <div className="flex items-start gap-2.5 rounded-xl border border-mint-2 bg-mint px-4 py-3 text-sm">
        <Info className="mt-0.5 size-4 shrink-0 text-green-ink" aria-hidden /><span>{t(live ? "arn_note_live" : "arn_note")}</span>
      </div>

      {live && <LiveBattles list={arena.list} reload={arena.reload} />}

      {/* Modes */}
      <section className="grid gap-4">
        <SectionHead title={t("arn_mode_t")} />
        <div role="radiogroup" aria-label={t("arn_mode_t")} className="grid gap-4 md:grid-cols-3">
          {([["1v1", <Swords />], ["team", <Users />], ["friend", <UserPlus />]] as [Mode, JSX.Element][]).map(([m, icon]) => (
            <Pick key={m} value={mode} v={m} onPick={(v) => { setMode(v); leave(); if (v === "friend") document.getElementById("friends")?.scrollIntoView({ behavior: "smooth" }); }}>
              <span className="grid size-12 place-items-center rounded-2xl bg-deep text-white [&_svg]:size-6">{icon}</span>
              <b className="mt-3 block font-display text-lg">{t("arn_m_" + m)}</b>
              <p className="mt-1 text-sm text-ink-2">{t("arn_m_" + m + "_d")}</p>
              <ul className="mt-3 grid gap-1.5 text-sm">{[1, 2, 3].map((k) => <li key={k} className="flex items-center gap-2"><CheckCircle2 className="size-4 shrink-0 text-green-ink" aria-hidden />{t(`arn_m_${m}_f${k}`)}</li>)}</ul>
              <span className={cn("mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl text-sm font-bold", mode === m ? "bg-green text-white" : "border border-line-2 text-ink")}>{t("arn_m_" + m + "_b")}</span>
              {m !== "1v1" && !(live && m === "friend") && <span className="mt-2 block text-center text-xs text-ink-2">{t("arn_needs_acc")}</span>}
            </Pick>
          ))}
        </div>
      </section>

      {/* Matchmaking */}
      <section className="grid gap-4">
        <SectionHead title={t("arn_find_t")} />
        <Card className="overflow-hidden p-0">
          <div className="relative grid items-center gap-4 bg-[linear-gradient(120deg,#06452F,#0B6B43)] p-6 text-white sm:grid-cols-[1fr_auto_1fr] sm:p-8">
            <div className="flex items-center gap-4">
              <PeerAvatar name={name} hue={150} you size={72} className="ring-4 ring-white/30" />
              <div className="min-w-0">
                <b className="block truncate font-display text-xl">{name}</b>
                <span className="block text-sm text-white/80">{t("ldr_level_n", { n: lv })}</span>
                <span className="block text-sm font-bold text-[#F4CE62]">{num(r)} {t("arn_bp_short")} · {L.name}</span>
              </div>
            </div>
            <div className="relative mx-auto grid size-24 place-items-center rounded-full bg-[radial-gradient(circle,#F4CE62_0%,#C58B12_60%,transparent_72%)] font-display text-4xl font-black italic text-white drop-shadow-[0_0_18px_rgba(244,206,98,.65)]" aria-hidden>VS</div>
            <div className="flex items-center justify-end gap-4 text-right max-sm:justify-start max-sm:text-left">
              <div className="min-w-0 sm:order-1 max-sm:order-2">
                <b className="block font-display text-xl">{mm === "found" && !live ? t("arn_bot") : t("arn_opponent")}</b>
                <span className="block text-sm text-white/80">{mm === "found" ? num(opp) + " " + t("arn_bp_short") + " · " + lg(opp).name : t("arn_similar")}</span>
                <span className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-bold" aria-live="polite">
                  {starting ? <><Loader2 className="size-4 animate-spin" aria-hidden />{t("arn_searching")}</> : mm === "search" ? <><Loader2 className="size-4 animate-spin" aria-hidden />{t("arn_searching")}</> : mm === "found" ? <><CheckCircle2 className="size-4 text-[#8FE0B0]" aria-hidden />{t("arn_found")}</> : t("arn_idle")}
                </span>
              </div>
              <span className={cn("grid size-[72px] shrink-0 place-items-center rounded-full border-2 border-dashed border-white/40 bg-white/10 sm:order-2 max-sm:order-1", mm === "found" && "border-solid border-[#F4CE62] bg-white/20")}>
                {mm === "found" ? <ShieldCheck className="size-8 text-[#F4CE62]" aria-hidden /> : <User className="size-8 text-white/60" aria-hidden />}
              </span>
            </div>
          </div>
          <div className="grid gap-4 p-5 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="flex items-center justify-between gap-3 rounded-xl border border-line p-3 text-sm"><span>{t("arn_p_similar")}</span><Switch checked={pref.similar} onCheckedChange={(v) => setPref({ ...pref, similar: v })} /></label>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-line p-3 text-sm"><span>{t("arn_p_sub")}</span>
                <select value={sub} onChange={(e) => setSub(e.target.value as Sub)} className="h-8 rounded-lg border border-line-2 bg-surface px-2 text-sm">
                  {((live ? ["math", "rw", "mixed", "vocab"] : ["math", "rw", "mixed"]) as Sub[]).map((s) => <option key={s} value={s}>{subName(s)}</option>)}
                </select></label>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-line p-3 text-sm"><span>{t("arn_p_diff")}</span><Switch checked={pref.diff} onCheckedChange={(v) => setPref({ ...pref, diff: v })} /></label>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {mode === "team" ? <p className="text-sm text-ink-2">{t("arn_team_off")}</p>
                : mm === "found" ? <><Button size="lg" onClick={() => play()}><Swords />{t("arn_start", { n: FORMATS[fmt].q })}</Button><Button variant="outline" size="lg" onClick={leave}>{t("arn_cancel")}</Button></>
                : mm === "search" ? <Button variant="outline" size="lg" onClick={leave}><XCircle />{t("arn_leave_q")}</Button>
                : <Button size="lg" onClick={find} disabled={starting}>{starting ? <Loader2 className="animate-spin" /> : <Swords />}{t("arn_find")}</Button>}
              <Button variant="outline" size="lg" onClick={() => document.getElementById("friends")?.scrollIntoView({ behavior: "smooth" })}><UserPlus />{t("arn_challenge_friend")}</Button>
            </div>
            <p className="text-sm text-ink-2">{t("arn_optional")} {t(live ? "arn_live_mm_note" : "arn_bot_note")}</p>
          </div>
        </Card>
      </section>

      {/* Duration + subject */}
      <section className="grid gap-4">
        <SectionHead title={t("arn_dur_t")} />
        <div role="radiogroup" aria-label={t("arn_dur_t")} className="grid gap-4 md:grid-cols-3">
          {(["quick", "standard", "ranked"] as BattleFmt[]).map((f) => (
            <Pick key={f} value={fmt} v={f} onPick={setFmt}>
              <span className={cn("grid size-11 place-items-center rounded-xl [&_svg]:size-5", f === "ranked" ? "bg-gold-bg text-gold-ink" : "bg-mint text-green-ink")}>{f === "quick" ? <Zap /> : f === "standard" ? <Timer /> : <Trophy />}</span>
              <b className="mt-3 block font-display text-lg">{t("arn_f_" + f)}</b>
              <p className="mt-1 text-sm font-semibold">{t("arn_f_meta", { q: FORMATS[f].q, m: FORMATS[f].min })}</p>
              <p className="mt-1 text-sm text-ink-2">{t("arn_f_" + f + "_d")}</p>
            </Pick>
          ))}
        </div>
        <SectionHead title={t("arn_sub_t")} />
        <div role="radiogroup" aria-label={t("arn_sub_t")} className={cn("grid gap-4 md:grid-cols-3", live && "md:grid-cols-2 xl:grid-cols-4")}>
          {([["math", <CalcIcon />], ["rw", <BookOpen />], ["mixed", <Layers />], ...(live ? [["vocab", <Languages />]] : [])] as [Sub, JSX.Element][]).map(([s, icon]) => (
            <Pick key={s} value={sub} v={s} onPick={setSub}>
              <span className={cn("grid size-11 place-items-center rounded-xl [&_svg]:size-5", s === "rw" ? "bg-purple-bg text-purple" : "bg-mint text-green-ink")}>{icon}</span>
              <b className="mt-3 block font-display text-lg">{subName(s)}</b>
              <p className="mt-1 text-sm text-ink-2">{t("arn_s_" + s + "_d")}</p>
            </Pick>
          ))}
        </div>
      </section>

      {/* Friends */}
      {live ? <LiveFriends program={program} sub={sub} fmt={fmt} onSent={arena.reload} /> : <section className="grid gap-4">
        <SectionHead id="friends" title={t("arn_friends_t")} right={<SampleTag />} />
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px] [&>*]:min-w-0">
          <Card className="p-5">
            <ul className="grid gap-3 sm:grid-cols-2">
              {FRIENDS.map((f, k) => (
                <li key={f.name} className="flex items-center gap-3 rounded-xl border border-line p-3">
                  <PeerAvatar name={f.name} hue={40 + k * 70} size={44} />
                  <div className="min-w-0 flex-1"><b className="block truncate">{f.name}</b><span className="text-xs text-ink-2">{t("ldr_level_n", { n: f.level })}</span></div>
                  <Button size="sm" variant="outline" onClick={() => setInvite(f.name)}><UserPlus />{t("arn_invite")}</Button>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="bg-[linear-gradient(180deg,rgb(var(--c-mint)),rgb(var(--c-surface)))] p-5">
            <b className="font-display text-lg">{t("arn_private_t")}</b>
            <p className="mt-1 text-sm text-ink-2">{t("arn_private_d")}</p>
            <div className="mt-3 flex items-center gap-2 rounded-xl border-2 border-dashed border-green/50 bg-surface p-3">
              <code className="flex-1 font-display text-lg font-extrabold tracking-wide text-deep-ink">{code}</code>
              <Button size="icon-sm" variant="ghost" aria-label={t("arn_copy")} onClick={() => copy(code)}><Copy /></Button>
              <Button size="icon-sm" variant="ghost" aria-label={t("arn_new_code")} onClick={() => inviteCode(E, true)}><RefreshCw /></Button>
            </div>
            <p className="mt-2 text-xs text-ink-2">{t("arn_private_note")}</p>
          </Card>
        </div>
      </section>}

      {/* Teams */}
      <section className="grid gap-4">
        <SectionHead id="teams" title={t("arn_teams_t")} right={<SampleTag />} />
        <div className="grid gap-4 lg:grid-cols-3">
          {TEAMS.map((tm, k) => (
            <Card key={tm.id} className="p-5">
              <div className="flex items-center gap-3">
                <span className={cn("grid size-14 place-items-center rounded-2xl text-white [&_svg]:size-7", k ? "bg-[linear-gradient(135deg,#F4CE62,#C58B12)]" : "bg-[linear-gradient(135deg,#3BC57B,#06452F)]")}><Shield /></span>
                <div className="min-w-0"><b className="block font-display text-lg">{tm.name}</b><span className="text-sm text-ink-2">{t("arn_players", { n: tm.players })}</span></div>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-canvas p-2.5"><dt className="text-xs text-ink-2">{t("arn_team_rating")}</dt><dd className="font-display text-lg font-extrabold">{num(tm.rating)}</dd></div>
                <div className="rounded-xl bg-canvas p-2.5"><dt className="text-xs text-ink-2">{t("arn_form")}</dt>
                  <dd className="mt-1 flex gap-1">{tm.form.map((w, i) => <span key={i} className={cn("grid size-5 place-items-center rounded text-[10px] font-bold text-white", w ? "bg-green" : "bg-err")}>{w ? "W" : "L"}</span>)}</dd></div>
              </dl>
            </Card>
          ))}
          <Card className="p-5">
            <b className="font-display text-lg">{t("arn_your_team")}</b>
            {sample ? (
              <dl className="mt-3 grid gap-2 text-sm">
                {[["arn_tp_points", "1,240"], ["arn_tp_level", "7"], ["arn_tp_league", lg(2310).name], ["arn_tp_next", t("arn_tp_next_v", { n: "260" })]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-2 border-b border-line/70 pb-2 last:border-0"><dt className="text-ink-2">{t(k)}</dt><dd className="font-bold">{v}</dd></div>
                ))}
              </dl>
            ) : <p className="mt-2 text-sm text-ink-2">{t("arn_no_team")}</p>}
          </Card>
        </div>
      </section>

      {/* Performance + league */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px] [&>*]:min-w-0">
        <section className="grid content-start gap-4">
          <SectionHead title={t("arn_perf_t")} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[[t("arn_wins"), num(st.w), Trophy, "text-green-ink"], [t("arn_losses"), num(st.l), XCircle, "text-err"], [t("arn_winrate"), st.rate == null ? "–" : Math.round(st.rate * 100) + "%", Target, "text-green-ink"], [t("arn_total"), num(st.n), Swords, "text-deep-ink"]].map(([l, v, I, c]) => {
              const Icon = I as typeof Trophy;
              return <Card key={l as string} className="p-4"><div className="flex items-center gap-2 text-[13px] font-semibold text-ink-2"><Icon className={cn("size-4", c as string)} aria-hidden />{l as string}</div><div className="mt-1 font-display text-[28px] font-extrabold">{v as string}</div></Card>;
            })}
          </div>
          <Card className="p-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div><span className="text-sm text-ink-2">{t("arn_cur_rating")}</span><b className="block font-display text-2xl">{num(r)} {t("arn_bp_short")}</b></div>
              {L.nextAt && <div className="text-right"><span className="text-sm text-ink-2">{t("arn_next_target", { l: t("arn_lg_" + L.next) })}</span><b className="block font-display text-2xl">{num(L.nextAt)}</b></div>}
            </div>
            {L.nextAt && (() => { const lo = LEAGUES[L.i].min, p = (r - lo) / (L.nextAt - lo); return (
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-track" role="progressbar" aria-valuemin={lo} aria-valuemax={L.nextAt} aria-valuenow={r} aria-label={t("arn_cur_rating")}>
                <div className="h-full rounded-full bg-[linear-gradient(90deg,#078443,#E5A927)]" style={{ width: `${Math.round(p * 100)}%` }} />
              </div>); })()}
            <p className="mt-2 text-xs text-ink-2">{t("arn_ranked_only")}</p>
          </Card>
        </section>
        <section className="grid content-start gap-4">
          <SectionHead title={t("arn_league_t")} />
          <Card className="grid justify-items-center p-5 text-center">
            <LeagueShield id={L.id} div={L.div} size={110} />
            <b className="mt-2 font-display text-xl">{L.name}</b>
            <ol className="mt-4 flex flex-wrap items-center justify-center gap-1 text-xs font-bold" aria-label={t("arn_league_t")}>
              {LEAGUES.map((x, k) => (
                <li key={x.id} className="flex items-center gap-1">
                  <span aria-current={k === L.i ? "true" : undefined} className={cn("rounded-full px-2.5 py-1", k === L.i ? "bg-green text-white" : k < L.i ? "bg-mint text-deep-ink" : "bg-chip text-ink-2")}>{t("arn_lg_" + x.id)}</span>
                  {k < LEAGUES.length - 1 && <span className="text-ink-2" aria-hidden>→</span>}
                </li>
              ))}
            </ol>
            {L.next && <p className="mt-3 text-sm"><b>{t("arn_pts_needed", { l: t("arn_lg_" + L.next) })}</b> {num(L.toNext)} {t("arn_bp_short")}</p>}
          </Card>
        </section>
      </div>

      {/* History */}
      {live ? <LiveHistory list={arena.list} /> : <section className="grid gap-4">
        <SectionHead title={t("arn_recent_t")} right={sample ? <SampleTag /> : undefined} />
        <Card className="overflow-hidden">
          {!list.length ? <p className="p-6 text-center text-sm text-ink-2">{t("arn_no_battles")}</p> : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead><tr className="border-b border-line bg-canvas text-left text-xs font-bold uppercase tracking-wide text-ink-2">
                  <th className="px-5 py-2.5">{t("arn_c_opp")}</th><th className="py-2.5">{t("arn_c_sub")}</th><th className="py-2.5">{t("arn_c_res")}</th>
                  <th className="py-2.5">{t("arn_c_score")}</th><th className="py-2.5 text-right">{t("arn_c_dr")}</th><th className="px-5 py-2.5 text-right">{t("arn_c_date")}</th>
                </tr></thead>
                <tbody>
                  {list.slice(0, all ? 50 : 4).map((b) => {
                    const rs = res(b);
                    return (
                      <tr key={b.id} className="border-b border-line/70 last:border-0">
                        <td className="px-5 py-3"><span className="flex items-center gap-2.5"><PeerAvatar name={b.bot ? "Bot" : b.opp} hue={b.opp.length * 37} size={30} />
                          {b.items.length ? <Link to={`/battle/result?id=${b.id}`} className="font-bold text-ink">{b.bot ? t("arn_bot") : b.opp}</Link> : <b>{b.bot ? t("arn_bot") : b.opp}</b>}</span></td>
                        <td className="py-3">{subName(b.sub)}</td>
                        <td className="py-3"><span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", rs === "win" ? "bg-mint text-green-ink" : rs === "loss" ? "bg-err-bg text-err" : "bg-chip text-ink-2")}>{t("arn_r_" + rs)}</span></td>
                        <td className="py-3 font-semibold tabular-nums">{b.you}–{b.them}</td>
                        <td className={cn("py-3 text-right font-bold tabular-nums", b.dr > 0 ? "text-green-ink" : b.dr < 0 ? "text-err" : "text-ink-2")}>{b.ranked ? (b.dr > 0 ? "+" : "") + b.dr + " " + t("arn_bp_short") : t("arn_unranked")}</td>
                        <td className="px-5 py-3 text-right text-ink-2">{date(b.at, { month: "short", day: "numeric" })}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          {list.length > 4 && <div className="border-t border-line p-3 text-center"><Button variant="ghost" size="sm" onClick={() => setAll(!all)}>{t(all ? "gm_less" : "arn_view_all")}</Button></div>}
        </Card>
      </section>}

      {/* Learn from every battle */}
      {!live && <section className="grid gap-4">
        <SectionHead title={t("arn_learn_t")} />
        <Card className="relative min-h-[150px] overflow-hidden p-5 sm:pr-48">
          {brk && last ? (
            <>
              <p className="text-sm text-ink-2">{t("arn_learn_from", { o: last.bot ? t("arn_bot") : last.opp, d: date(last.at, { month: "short", day: "numeric" }) })}</p>
              <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
                {[[t("correct"), String(brk.c), "text-green-ink"], [t("incorrect"), String(brk.w), "text-err"], [t("arn_acc"), Math.round(brk.acc * 100) + "%", ""],
                  [t("arn_time"), Math.floor(brk.time / 60) + ":" + String(brk.time % 60).padStart(2, "0"), ""], [t("arn_strong"), brk.best || "–", ""], [t("arn_weak"), brk.weak || t("arn_no_weak"), ""]].map(([l, v, c]) => (
                  <div key={l} className="min-w-0 rounded-xl bg-canvas p-3"><div className="text-[11px] font-semibold text-ink-2">{l}</div><div className={cn("truncate font-display font-extrabold", c)} title={v}>{v}</div></div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild><Link to={`/battle/result?id=${last.id}`}><CheckCircle2 />{t("arn_review")}</Link></Button>
                <Button variant="outline" onClick={() => nav(`/battle/play?fmt=${last.fmt}&sub=${last.sub}&r=${r}`)}><RefreshCw />{t("arn_again")}</Button>
              </div>
            </>
          ) : <p className="text-sm text-ink-2">{t("arn_learn_empty")}</p>}
          <GMascot name="victory" className="absolute bottom-0 right-3 h-28 w-auto max-sm:hidden sm:h-32" />
        </Card>
      </section>}

      <MoreWays />
      <Dialog open={!!invite} onOpenChange={(o) => !o && setInvite(null)}>
        <DialogContent>
          <DialogTitle>{t("arn_inv_t", { n: invite || "" })}</DialogTitle>
          <DialogDescription>{t("arn_inv_d")}</DialogDescription>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-canvas p-3"><code className="flex-1 font-display font-extrabold">{code}</code><Button size="sm" variant="outline" onClick={() => copy(code)}><Copy />{t("arn_copy")}</Button></div>
          <DialogFooter><Button onClick={() => setInvite(null)}>{t("close")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
