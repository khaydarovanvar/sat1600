/* G-01 Leaderboard. Your XP, level, accuracy and achievements come from your own learning;
 * the other students are labelled samples until accounts exist. */
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUp, BarChart3, BookOpen, Calculator as CalcIcon, CheckCircle2, Crown, Gem, Info, Layers, Lock, Map, Medal, Star, Swords, Trophy, Zap } from "lucide-react";
import { achievements, board, COUNTRIES, DAY, dkey, levelInfo, levelOf, xpLeague, xpSum, yourStats, type Period, type Row, type Scope } from "@sat1600/shared";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { lbBoard, lbMe, syncXp, type LbBoard, type LbMe, type LbProgram, type LbRow } from "@/lib/xp";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart } from "@/components/charts";
import { AchvIcon, GameHero, GMascot, HeroStat, LeagueShield, PeerAvatar, Pills, SampleTag, SectionHead, useNum } from "@/components/game";

const MEDAL = { 1: ["#F7D774", "#C58B12"], 2: ["#E3E8EC", "#8C979F"], 3: ["#E7B48A", "#9A5E31"] } as Record<number, [string, string]>;

function Change({ n }: { n: number }) {
  const { t } = useT();
  if (!n) return <span className="text-ink-2">0</span>;
  return (
    <span className={cn("inline-flex items-center gap-0.5 font-bold tabular-nums", n > 0 ? "text-green-ink" : "text-err")}>
      {n > 0 ? <ArrowUp className="size-3.5" aria-hidden /> : <ArrowDown className="size-3.5" aria-hidden />}
      <span className="sr-only">{t(n > 0 ? "ldr_up" : "ldr_down")}</span>{n > 0 ? "+" + n : n}
    </span>
  );
}

const hueOf = (id: string) => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const toRow = (r: LbRow, fallback: string): Row => ({
  id: r.id, name: r.name || (r.username ? "@" + r.username : fallback), you: r.you, level: levelOf(r.total),
  xp: r.xp, acc: r.acc, change: r.change, hue: hueOf(r.id), total: r.total,
});

export default function Leaderboard() {
  const { t, date, lang } = useT();
  useTitle(t("ldr_t"));
  const E = useEngine(), num = useNum(), loc = useLocation();
  const [scope, setScope] = useState<Scope>("global");
  const [sub, setSub] = useState<"all" | "math" | "rw">("all");
  const [period, setPeriod] = useState<Period>("week");
  const [more, setMore] = useState(false);
  const country = E.get<string>("gm_country", "Uzbekistan");
  useEffect(() => { if (loc.hash) document.getElementById(loc.hash.slice(1))?.scrollIntoView(); }, [loc.hash]);

  /* Real students when signed in (sample data keeps the sample board). */
  const cloud = useCloud(), uid = cloud.session?.user.id;
  const live = cloudOn && !!uid && !isSample();
  const [program, setProgram] = useState<LbProgram>("all");
  const [lb, setLb] = useState<LbBoard | null | "err">(null);
  const [lbHero, setLbHero] = useState<LbBoard | null>(null);
  const [lm, setLm] = useState<LbMe | null>(null);
  const [synced, setSynced] = useState(false);
  const [tries, setTries] = useState(0);
  useEffect(() => {
    if (!live || !uid) return;
    let off = false;
    syncXp(E, uid).catch(() => null).finally(() => {
      if (off) return; setSynced(true);
      lbMe().then((m) => { if (!off) setLm(m); }).catch(() => null);
      lbBoard({ scope: "global", program: "all", sub: null, period: "all" }).then((b) => { if (!off) setLbHero(b); }).catch(() => null);
    });
    return () => { off = true; };
  }, [live, uid, tries]); // eslint-disable-line react-hooks/exhaustive-deps
  const liveScope = scope === "friends" ? "friends" : "global";
  const liveSub = program === "sat" && sub !== "all" ? sub : null;
  useEffect(() => {
    if (!live || !synced) return;
    let off = false; setLb(null);
    lbBoard({ scope: liveScope, program, sub: liveSub, period }).then((b) => { if (!off) setLb(b); }).catch(() => { if (!off) setLb("err"); });
    return () => { off = true; };
  }, [live, synced, liveScope, program, liveSub, period, tries]);

  const me = yourStats(E), lv = levelInfo(me.total), name = E.user().name || t("gm_you");
  const all = useMemo(() => board(E, { scope: "global", sub: "all", period: "all", country }), [E, me.total, country]); // eslint-disable-line react-hooks/exhaustive-deps
  const sampleRows = useMemo(() => board(E, { scope, sub, period, country }), [E, scope, sub, period, country, me.total]); // eslint-disable-line react-hooks/exhaustive-deps
  const student = t("student");
  const liveRows = live && lb && lb !== "err" ? lb.rows.map((r) => toRow(r, student)) : null;
  const liveMe = live && lb && lb !== "err" && lb.me ? toRow(lb.me, student) : null;
  const rows = live ? liveRows || [] : sampleRows;
  const sIdx = sampleRows.findIndex((r) => r.you);
  const myIdx = live ? (lb && lb !== "err" && lb.me ? lb.me.rank - 1 : 0) : sIdx;
  const mine: Row = live ? liveMe || { id: "you", name: "", you: true, level: lv.level, xp: 0, acc: null, change: 0, hue: 150, total: 0 } : sampleRows[sIdx];
  const myAllIdx = live ? (lbHero?.me ? lbHero.me.rank - 1 : 0) : all.findIndex((r) => r.you);
  const myAll = live ? { change: lbHero?.me?.change || 0 } : all[myAllIdx];
  const lg = xpLeague(lm?.week ?? 0);
  const label = (r: Row) => (r.you ? name : r.name);

  /* Weekly performance from your own record */
  const now = Date.now(), wk0 = now - 7 * DAY;
  const wkXp = xpSum(me.ev, { since: wk0 }), prevXp = xpSum(me.ev, { since: wk0 - 7 * DAY, until: wk0 });
  const wkAtt = me.at.filter((a) => a.at >= wk0), wkAcc = wkAtt.length ? wkAtt.filter((a) => a.ok).length / wkAtt.length : null;
  const mastered = Object.values(E.skillMastery(me.at)).filter((m) => m.mastered).length;
  const days = Array.from({ length: 7 }, (_, i) => { const d0 = new Date(now - (6 - i) * DAY); d0.setHours(0, 0, 0, 0); return d0.getTime(); });
  const perDay = days.map((d) => xpSum(me.ev, { since: d, until: d + DAY }));
  const dlab = days.map((d) => new Intl.DateTimeFormat(lang === "uz" ? "uz-Latn" : lang, { weekday: "short" }).format(d));
  const imp = prevXp ? Math.round(((wkXp - prevXp) / prevXp) * 100) : null;
  const ach = achievements(E);

  const xpHead = t("ldr_xp_" + period);
  const podium = rows.slice(0, 3);
  const list = rows.slice(3, more ? 60 : 13);

  return (
    <div className="grid gap-7 [&>*]:min-w-0">
      <GameHero title={t("ldr_t")} sub={t("ldr_sub")} desc={t("ldr_desc")} mascot="king"
        stats={<>
          <HeroStat icon={<Trophy />} gold label={t("ldr_your_rank")} value={live && !lbHero ? "–" : "#" + (myAllIdx + 1)} sub={myAll.change ? t("ldr_pos_week", { n: (myAll.change > 0 ? "+" : "") + myAll.change }) : t("ldr_pos_same")} />
          <HeroStat icon={<Zap />} label={t("ldr_total_xp")} value={live && lm ? num(lm.total) + " XP" : live ? "–" : num(me.total) + " XP"} />
          <HeroStat icon={<Star />} label={t("ldr_level")} value={live && !lm ? "–" : t("ldr_level_n", { n: live && lm ? levelOf(lm.total) : lv.level })} />
        </>} />

      <div className="flex items-start gap-2.5 rounded-xl border border-mint-2 bg-mint px-4 py-3 text-sm">
        <Info className="mt-0.5 size-4 shrink-0 text-green-ink" aria-hidden />
        <span>{t(live ? "ldr_note_live" : "ldr_note")}{live && lm && !lm.listed && <> <Link to="/connect" className="font-bold text-green-ink">{t("ldr_unlisted")}</Link></>}</span>
      </div>

      <Card className="grid gap-3 p-4 sm:p-5">
        <Pills label={t("ldr_f_scope")} value={live && scope !== "friends" ? "global" : scope} onChange={setScope}
          options={((live ? ["global", "friends"] : ["global", "country", "school", "class", "friends"]) as Scope[]).map((v) => ({ v, l: t("ldr_s_" + v) }))} />
        {live && <Pills label={t("ldr_f_prog")} value={program} onChange={setProgram}
          options={(["all", "sat", "ielts", "english"] as LbProgram[]).map((v) => ({ v, l: t("ldr_pg_" + v) }))} />}
        <div className="grid gap-3 lg:grid-cols-2">
          {(!live || program === "sat") && <Pills label={t("ldr_f_sub")} value={sub} onChange={setSub}
            options={[{ v: "all", l: t("ldr_overall"), icon: <Layers /> }, { v: "math", l: t("math"), icon: <CalcIcon /> }, { v: "rw", l: t("rw_long"), icon: <BookOpen /> }]} />}
          <Pills label={t("ldr_f_period")} value={period} onChange={setPeriod}
            options={(["week", "month", "year", "all"] as Period[]).map((v) => ({ v, l: t("ldr_p_" + v) }))} />
        </div>
        {!live && scope === "country" && (
          <label className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-ink-2">{t("ldr_country")}</span>
            <select value={country} onChange={(e) => E.set("gm_country", e.target.value)} className="h-9 rounded-lg border border-line-2 bg-surface px-2 text-sm">
              {COUNTRIES.map((c) => <option key={c} value={c}>{t("ldr_cn_" + c.toLowerCase())}</option>)}
            </select>
          </label>
        )}
        {!live && (scope === "school" || scope === "class" || scope === "friends") && <p className="text-xs text-ink-2">{t("ldr_scope_note_" + scope)}</p>}
      </Card>

      {/* Podium */}
      <section aria-label={t("ldr_podium")} className="relative overflow-hidden rounded-[22px] border border-line bg-[linear-gradient(180deg,rgb(var(--c-surface))_0%,rgb(var(--c-mint))_100%)] px-4 pb-0 pt-6 shadow-card">
        <div className="mb-2 flex items-center justify-between gap-2"><h2 className="font-display text-lg font-extrabold">{t("ldr_top3")}</h2>{!live && <SampleTag />}</div>
        {live && lb === null && <p className="pb-6 text-center text-sm text-ink-2" role="status">{t("loading")}</p>}
        {live && lb === "err" && <p className="pb-6 text-center text-sm text-ink-2" role="alert">{t("ldr_load_err")} <Button variant="link" className="h-auto p-0" onClick={() => setTries((n) => n + 1)}>{t("retry_t")}</Button></p>}
        {live && lb && lb !== "err" && rows.length < 2 && <p className="pb-4 text-center text-sm text-ink-2">{t(scope === "friends" ? "ldr_empty_friends" : "ldr_empty")}</p>}
        <div className="mx-auto grid max-w-3xl grid-cols-3 items-end gap-2 sm:gap-5">
          {[1, 0, 2].map((i) => {
            const r = podium[i]; if (!r) return <div key={i} />;
            const place = i + 1, [c1, c2] = MEDAL[place], h = place === 1 ? "h-36 sm:h-44" : place === 2 ? "h-28 sm:h-32" : "h-24 sm:h-28";
            return (
              <div key={r.id} className="flex min-w-0 flex-col items-center text-center">
                <div className="relative mb-2">
                  {place === 1 && <Crown className="absolute -top-6 left-1/2 size-7 -translate-x-1/2 fill-[#F4CE62] text-[#C58B12]" aria-hidden />}
                  <PeerAvatar name={label(r)} hue={r.hue} you={r.you} size={place === 1 ? 76 : 62} className="shadow-[0_6px_16px_rgba(6,69,47,.18)]" />
                  <span className="absolute -bottom-1.5 -right-1.5 grid size-7 place-items-center rounded-full text-xs font-extrabold text-white ring-2 ring-white" style={{ background: `linear-gradient(135deg,${c1},${c2})` }}>{place}</span>
                </div>
                <b className="max-w-full truncate text-sm sm:text-base">{label(r)}</b>
                <span className="text-xs text-ink-2">{t("ldr_level_n", { n: r.level })}</span>
                <span className="mb-2 font-display text-sm font-extrabold text-deep-ink tabular-nums sm:text-base">{num(r.xp)} XP</span>
                <div className={cn("relative grid w-full place-items-start justify-center rounded-t-2xl pt-3", h)} style={{ background: `linear-gradient(180deg,${c1},${c2})` }}>
                  {place === 1 ? <Trophy className="size-9 text-white drop-shadow" aria-hidden /> : <Medal className="size-8 text-white drop-shadow" aria-hidden />}
                  <span className="sr-only">{t("ldr_place_" + place)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ranking table + your position */}
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px] [&>*]:min-w-0">
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 p-5 pb-3">
            <h2 className="font-display text-lg font-extrabold">{t("ldr_rank_t_" + scope)}</h2>
            <span className="text-xs text-ink-2">{t("ldr_by", { x: xpHead })}</span>
          </div>
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead><tr className="border-y border-line bg-canvas text-left text-xs font-bold uppercase tracking-wide text-ink-2">
                <th className="px-5 py-2.5">{t("ldr_c_rank")}</th><th className="py-2.5">{t("ldr_c_student")}</th><th className="py-2.5 text-right">{t("ldr_c_level")}</th>
                <th className="py-2.5 text-right">{xpHead}</th><th className="py-2.5 text-right">{t("ldr_c_acc")}</th><th className="px-5 py-2.5 text-right">{t("ldr_c_change")}</th>
              </tr></thead>
              <tbody>
                {list.map((r, k) => (
                  <tr key={r.id} className={cn("border-b border-line/70 last:border-0", r.you && "bg-mint")}>
                    <td className="px-5 py-3 font-display font-extrabold tabular-nums">{k + 4}</td>
                    <td className="py-3"><span className="flex items-center gap-2.5"><PeerAvatar name={label(r)} hue={r.hue} you={r.you} size={32} /><b className="truncate">{label(r)}</b>{r.you && <span className="rounded-full bg-green px-2 py-0.5 text-[10px] font-bold text-white">{t("gm_you")}</span>}</span></td>
                    <td className="py-3 text-right tabular-nums">{r.level}</td>
                    <td className="py-3 text-right font-semibold tabular-nums">{num(r.xp)}</td>
                    <td className="py-3 text-right tabular-nums">{r.acc == null ? "–" : Math.round(r.acc * 100) + "%"}</td>
                    <td className="px-5 py-3 text-right"><Change n={r.change} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rows.length > 13 && <div className="border-t border-line p-3 text-center"><Button variant="ghost" size="sm" onClick={() => setMore(!more)}>{t(more ? "gm_less" : "gm_more")}</Button></div>}
        </Card>

        <div className="grid gap-4 xl:sticky xl:top-20">
          <Card className="border-2 border-green/60 bg-mint p-5">
            <div className="flex items-center justify-between"><h2 className="font-display text-lg font-extrabold">{t("ldr_your_pos")}</h2><Change n={mine.change} /></div>
            <div className="mt-4 flex items-center gap-3">
              <span className="font-display text-4xl font-extrabold text-deep-ink tabular-nums">{live && !liveMe ? "–" : "#" + (myIdx + 1)}</span>
              <PeerAvatar name={name} hue={150} you size={46} />
              <div className="min-w-0"><b className="block truncate">{t("gm_you")}</b><span className="text-sm text-ink-2">{t("ldr_level_n", { n: lv.level })}</span></div>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-surface p-2.5"><dt className="text-[11px] font-semibold text-ink-2">{xpHead}</dt><dd className="font-display font-extrabold tabular-nums">{num(mine.xp)}</dd></div>
              <div className="rounded-xl bg-surface p-2.5"><dt className="text-[11px] font-semibold text-ink-2">{t("ldr_c_acc")}</dt><dd className="font-display font-extrabold">{mine.acc == null ? "–" : Math.round(mine.acc * 100) + "%"}</dd></div>
              <div className="rounded-xl bg-surface p-2.5"><dt className="text-[11px] font-semibold text-ink-2">{t("ldr_c_change")}</dt><dd className="font-display font-extrabold"><Change n={mine.change} /></dd></div>
            </dl>
            {mine.xp === 0 && <p className="mt-3 text-xs text-ink-2">{t("ldr_zero")}</p>}
            {live && lb && lb !== "err" && <p className="mt-3 text-xs text-ink-2">{t("ldr_of", { n: num(lb.count) })}</p>}
          </Card>
          {live && lm && (
            <Card className="flex items-center gap-4 p-5">
              <LeagueShield id={lg.id} div={0} size={64} />
              <div className="min-w-0 flex-1">
                <span className="text-xs font-bold uppercase tracking-wide text-ink-2">{t("ldr_league_t")}</span>
                <b className="block font-display text-lg">{t("arn_lg_" + lg.id)}</b>
                <span className="text-xs text-ink-2">{lg.next ? t("ldr_lg_next", { n: num(lg.toNext), l: t("arn_lg_" + lg.next) }) : t("ldr_lg_top")}</span>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-track" role="progressbar" aria-label={t("ldr_league_t")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(lg.pct * 100)}><div className="h-full rounded-full bg-gold" style={{ width: `${Math.round(lg.pct * 100)}%` }} /></div>
              </div>
            </Card>
          )}
          <Card className="p-5 text-sm">
            <b className="flex items-center gap-2"><Zap className="size-4 text-gold" aria-hidden />{t("ldr_how_t")}</b>
            <ul className="mt-2 grid gap-1 text-ink-2">
              {(live ? ["q", "lesson", "mock", "ielts", "en", "battle"] : ["q", "lesson", "mock", "battle", "comp"]).map((k) => <li key={k}>{t("ldr_how_" + k)}</li>)}
            </ul>
            {live && <p className="mt-2 text-xs text-ink-2">{t("ldr_how_live")}</p>}
          </Card>
        </div>
      </div>

      {/* Your progress */}
      <section className="grid gap-4">
        <SectionHead title={t("ldr_prog_t")} />
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="relative overflow-hidden p-5">
            <h3 className="font-display text-[17px] font-bold">{t("ldr_lvl_t")}</h3>
            <div className="mt-3 flex items-center gap-4 pr-28 sm:pr-36">
              <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-deep font-display text-2xl font-extrabold text-white">{lv.level}</div>
              <div className="min-w-0">
                <div className="font-display text-xl font-extrabold tabular-nums">{num(me.total)} / {num(lv.to)} XP</div>
                <div className="text-sm text-ink-2">{t("ldr_lvl_left", { n: num(lv.need), l: lv.level + 1 })}</div>
              </div>
            </div>
            <div className="mt-4 pr-28 sm:pr-36">
              <div className="h-3 overflow-hidden rounded-full bg-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(lv.pct * 100)} aria-label={t("ldr_lvl_t")}>
                <div className="h-full rounded-full bg-[linear-gradient(90deg,#078443,#3BC57B)]" style={{ width: `${Math.round(lv.pct * 100)}%` }} />
              </div>
              <div className="mt-1.5 flex justify-between text-xs font-semibold text-ink-2"><span>{t("ldr_level_n", { n: lv.level })}</span><span className="flex items-center gap-1 text-green-ink"><Gem className="size-3.5" aria-hidden />{t("ldr_level_n", { n: lv.level + 1 })}</span></div>
            </div>
            <GMascot name="study" className="absolute bottom-0 right-2 h-32 w-auto sm:h-36" />
          </Card>
          <Card className="p-5">
            <div className="flex items-center justify-between gap-2"><h3 className="font-display text-[17px] font-bold">{t("ldr_week_t")}</h3><span className="text-xs text-ink-2">{date(days[0], { month: "short", day: "numeric" })} – {date(now, { month: "short", day: "numeric" })}</span></div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {[
                [t("ldr_w_xp"), num(wkXp)], [t("ldr_w_q"), num(wkAtt.length)], [t("ldr_w_acc"), wkAcc == null ? "–" : Math.round(wkAcc * 100) + "%"],
                [t("ldr_w_sk"), String(mastered)], [t("ldr_w_imp"), imp == null ? "–" : (imp > 0 ? "+" : "") + imp + "%"],
              ].map(([l, v]) => <div key={l} className="rounded-xl bg-canvas p-2.5"><div className="text-[11px] font-semibold leading-tight text-ink-2">{l}</div><div className="font-display text-lg font-extrabold tabular-nums">{v}</div></div>)}
            </div>
            <BarChart values={perDay} labels={dlab} label={t("ldr_w_chart")} height={130} width={460} />
          </Card>
        </div>
      </section>

      {/* Achievements */}
      <section className="grid gap-4">
        <SectionHead id="achievements" title={t("ldr_ach_t")} sub={t("ldr_ach_s")} />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ach.map((a) => (
            <Card key={a.id} className={cn("p-5", a.done && "border-warn-line bg-[linear-gradient(180deg,rgb(var(--c-gold-bg)),rgb(var(--c-surface)))]")}>
              <div className="flex items-start justify-between gap-2">
                <span className={cn("grid size-12 place-items-center rounded-2xl [&_svg]:size-6", a.done ? "bg-[linear-gradient(135deg,#F7D774,#C58B12)] text-white shadow-[0_6px_14px_rgba(197,139,18,.35)]" : "bg-chip text-ink-2")}><AchvIcon name={a.icon} /></span>
                <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-bold", a.done ? "bg-gold-bg text-gold-ink" : "bg-chip text-ink-2")}>
                  {a.done ? <span className="inline-flex items-center gap-1"><CheckCircle2 className="size-3.5" aria-hidden />{t("ldr_earned")}</span> : <span className="inline-flex items-center gap-1"><Lock className="size-3" aria-hidden />{a.unit === "%" ? `${a.have}% / ${a.goal}%` : `${a.have}/${a.goal}`}</span>}
                </span>
              </div>
              <b className="mt-3 block">{t("ldr_a_" + a.id)}</b>
              <p className="mt-1 text-sm text-ink-2">{t("ldr_a_" + a.id + "_d", { n: a.p ?? a.goal })}</p>
              {!a.done && <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-track"><div className="h-full rounded-full bg-gold" style={{ width: `${(a.have / a.goal) * 100}%` }} /></div>}
            </Card>
          ))}
        </div>
      </section>

      {/* More ways to improve */}
      <section className="grid gap-4">
        <SectionHead title={t("ldr_more_t")} />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {([["/competitions", <Trophy />, "comp"], ["/battle", <Swords />, "battle"], ["/analytics", <Map />, "skills"], ["/leaderboard#achievements", <Medal />, "achv"]] as const).map(([to, icon, k]) => (
            <Link key={k} to={to} className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-ink no-underline shadow-card hover:border-green/50">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint text-green-ink [&_svg]:size-5">{icon}</span>
              <span className="min-w-0 flex-1"><b className="block text-sm">{t("ldr_m_" + k)}</b><span className="text-xs text-ink-2">{t("ldr_m_" + k + "_d")}</span></span>
              <ArrowRight className="size-4 text-ink-2 group-hover:text-green-ink" aria-hidden />
            </Link>
          ))}
        </div>
      </section>
      <p className="flex items-center gap-1.5 text-xs text-ink-2"><BarChart3 className="size-3.5" aria-hidden />{t("ldr_foot", { d: date(dkey(now)) })}</p>
    </div>
  );
}
