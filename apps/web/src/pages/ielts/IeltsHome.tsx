/* IELTS dashboard: target, estimates per skill, overall progress, trend, this week's plan, coach tip and recent activity.
   Every number comes from the student's own setup and attempts; nothing is invented. */
import { Link, Navigate } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Circle, ClipboardList, Flame, Headphones, Mic, PenLine, Settings2, Sparkles, Target, TrendingUp } from "lucide-react";
import { anyBand, fmtBand, IELTS_SETS, IELTS_SPEAKING, IELTS_WRITING, ieltsState, overallEstimate, saveIeltsSetup, weekStart, type IeltsModule, type IeltsSkill } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { EmptyState, Mascot, Note, StatCard } from "@/components/common";
import { Bar } from "@/components/kit";
import { LineChart } from "@/components/charts";
import { IeltsHero } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const daysTo = (d: string) => Math.ceil((new Date(d + "T00:00:00").getTime() - Date.now()) / 864e5);
const ICON: Record<IeltsSkill, JSX.Element> = { listening: <Headphones />, reading: <BookOpen />, writing: <PenLine />, speaking: <Mic /> };
const GO: Record<IeltsSkill, string> = { listening: "/ielts/practice?skill=listening", reading: "/ielts/practice?skill=reading", writing: "/ielts/writing", speaking: "/ielts/speaking" };
const SK: IeltsSkill[] = ["listening", "reading", "writing", "speaking"];

export default function IeltsHome() {
  const { t, date } = useT();
  useTitle(t("ie_home_t"));
  const E = useEngine();
  const st = ieltsState(E), s = st.setup;
  if (!s.done) return <Navigate to="/ielts/setup" replace />;
  const module = (s.module || "academic") as IeltsModule;
  const bands = Object.fromEntries(SK.map((k) => [k, anyBand(E, k)])) as Record<IeltsSkill, number | null>;
  const overall = overallEstimate(E);
  const known = SK.filter((k) => bands[k] != null);
  const partial = known.length ? Math.round((known.reduce((n, k) => n + bands[k]!, 0) / known.length) * 2) / 2 : null;
  const left = s.examDate ? daysTo(s.examDate) : null;

  // This week's plan: real counts since Monday.
  const ws = weekStart().getTime();
  const wk = {
    listening: st.att.filter((a) => a.skill === "listening" && a.at >= ws).length,
    reading: st.att.filter((a) => a.skill === "reading" && a.at >= ws).length,
    writing: (st.w || []).filter((a) => a.at >= ws).length,
    speaking: (st.sp || []).filter((a) => a.at >= ws).length,
  };
  const plan = [
    { k: "listening" as const, need: 2 }, { k: "reading" as const, need: 2 }, { k: "writing" as const, need: 1 }, { k: "speaking" as const, need: 1 },
  ].map((p) => ({ ...p, have: Math.min(p.need, wk[p.k]) }));
  const planDone = plan.filter((p) => p.have >= p.need).length;

  // Trend: every scored attempt, oldest first.
  const trend = [
    ...st.att.map((a) => ({ at: a.at, b: a.band })),
    ...(st.w || []).filter((a) => a.fb).map((a) => ({ at: a.at, b: a.fb!.overall })),
    ...(st.sp || []).filter((a) => a.fb).map((a) => ({ at: a.at, b: a.fb!.overall })),
  ].sort((x, y) => x.at - y.at).slice(-10);

  // Coach tip (rule-based): the skill with no estimate yet, or the lowest band.
  const weakest = SK.find((k) => bands[k] == null) || [...SK].sort((a, b) => bands[a]! - bands[b]!)[0];

  const recent = [
    ...st.att.map((a) => ({ at: a.at, k: a.skill as IeltsSkill, title: IELTS_SETS[a.set]?.title || a.set, res: `${a.correct}/${a.total}` })),
    ...(st.w || []).map((a) => ({ at: a.at, k: "writing" as IeltsSkill, title: IELTS_WRITING.find((w) => w.id === a.prompt)?.title || a.prompt, res: a.fb ? `${t("ie_band")} ${fmtBand(a.fb.overall)}` : t("ie_words_n", { n: a.words }) })),
    ...(st.sp || []).map((a) => ({ at: a.at, k: "speaking" as IeltsSkill, title: IELTS_SPEAKING.find((c) => c.id === a.card)?.title || a.card, res: a.fb ? `${t("ie_band")} ${fmtBand(a.fb.overall)}` : "–" })),
  ].sort((x, y) => y.at - x.at).slice(0, 6);

  return (
    <div className="grid gap-5">
      <IeltsHero kicker={t("ie_kicker")} title={t("ie_hero_t")} sub={t("ie_hero_s")} mascot="ie-hero">
        <Button variant="secondary" asChild><Link to="/ielts/practice">{t("ie_pc_t")}<ArrowRight /></Link></Button>
        <Button variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white" asChild><Link to="/ielts/setup"><Settings2 />{t("ie_edit_setup")}</Link></Button>
      </IeltsHero>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={<Target />} label={t("ie_target")} value={fmtBand(s.target)} sub={s.current != null ? t("ie_from", { b: fmtBand(s.current) }) : t("ie_mod_" + module)} tone="dark" />
        <StatCard icon={<TrendingUp />} label={t("ie_est_now")} value={fmtBand(overall ?? partial)} sub={overall != null ? t("ie_est_overall") : known.length ? t("ie_est_partial", { n: known.length }) : t("ie_no_est")} />
        <StatCard icon={<Flame />} label={t("ie_streak")} value={t("ie_days_n", { n: E.streak() })} sub={t("ie_streak_d")} />
        <StatCard icon={<CalendarDays />} label={t("ie_test_date")} value={left == null ? "–" : left <= 0 ? t("ie_today") : t("ie_days", { n: left })} sub={s.examDate ? date(s.examDate + "T00:00:00") : t("ie_no_date")} tone="warm" />
      </div>

      <div role="radiogroup" aria-label={t("ie_mod_q")} className="grid grid-cols-2 gap-2">
        {(["academic", "general"] as const).map((m) => (
          <button key={m} role="radio" aria-checked={module === m} onClick={() => saveIeltsSetup(E, { module: m })}
            className={cn("rounded-xl border px-3 py-2.5 font-bold", module === m ? "border-green bg-green text-white" : "border-line bg-surface hover:border-green")}>{t("ie_mod_" + m)}</button>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section aria-labelledby="ie-skills"><h2 id="ie-skills" className="mb-3 text-lg font-bold">{t("ie_skills")}</h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {SK.map((k) => (
              <Card key={k} className="flex flex-col items-center p-4 text-center">
                <span className="text-green-ink [&_svg]:size-8">{ICON[k]}</span>
                <b className="mt-2">{t("ie_sk_" + k)}</b>
                <span className="text-sm text-ink-2">{t("ie_band")} <b className="text-ink">{fmtBand(bands[k])}</b></span>
                <Bar value={bands[k] == null ? 0 : bands[k]! / 9} className="mt-2 w-full" />
                <Button size="sm" asChild className="mt-3 w-full"><Link to={GO[k]}>{bands[k] == null ? t("ie_start") : t("ie_continue")}<ArrowRight /></Link></Button>
              </Card>
            ))}
          </div>
        </section>
        <Card>
          <CardHeader><CardTitle>{t("ie_overall_t")}</CardTitle></CardHeader>
          <CardContent className="flex items-center gap-4">
            <BandRing band={overall} target={s.target ?? null} label={t("ie_overall_t")} unit={t("ie_band")} />
            <div className="text-sm">
              <p>{t("ie_target")}: <b className="text-warn-ink">{fmtBand(s.target)}</b></p>
              <p className="mt-1 text-ink-2">{overall != null ? t("ie_overall_d") : t("ie_overall_wait2", { n: 4 - known.length })}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="flex items-center justify-between gap-2">{t("ie_week_t")}<Badge variant="muted">{planDone}/4</Badge></CardTitle></CardHeader>
          <CardContent>
            <ul className="grid gap-2">
              {plan.map((p) => (
                <li key={p.k} className="flex items-center gap-2 text-sm">
                  {p.have >= p.need ? <CheckCircle2 className="size-5 text-green-ink" aria-label={t("ie_done")} /> : <Circle className="size-5 text-line-2" aria-label={t("ie_todo")} />}
                  <Link to={GO[p.k]} className="flex-1 hover:underline">{t("ie_week_" + p.k, { n: p.need })}</Link>
                  <span className="text-ink-2">{p.have}/{p.need}</span>
                </li>
              ))}
            </ul>
            <Bar value={planDone / 4} className="mt-3" />
            <p className="mt-2 text-xs text-ink-2">{t("ie_week_d")}</p>
            <Link to="/ielts/plan" className="mt-2 inline-block text-sm font-semibold text-green-ink hover:underline">{t("ie_pl_open")}</Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>{t("ie_trend_t")}</CardTitle></CardHeader>
          <CardContent>
            {trend.length < 2 ? <EmptyState icon={<TrendingUp />} title={t("ie_trend_none")} desc={t("ie_trend_none_d")} />
              : <LineChart points={trend.map((x) => ({ v: x.b, l: date(x.at).replace(/,? \d{4}$/, "") }))} lo={0} hi={9} label={t("ie_trend_t")} height={180} width={420} />}
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden">
          <CardHeader><CardTitle>{t("ie_mock_t")}</CardTitle></CardHeader>
          <CardContent className="grid gap-2 text-sm">
            <p>{t("ie_mock_d")}</p>
            <ul className="grid gap-1 text-ink-2">
              <li>{t("ie_sk_listening")} · 30 min · 40</li><li>{t("ie_sk_reading")} · 60 min · 40</li><li>{t("ie_sk_writing")} · 60 min · 2</li><li>{t("ie_sk_speaking")} · 11–14 min</li>
            </ul>
            <Button size="sm" className="w-fit" asChild><Link to="/ielts/mock">{t("ie_mk_start_cta")}<ArrowRight /></Link></Button>
            <Mascot name="ie-mock" className="absolute -bottom-3 right-1 h-[110px] w-auto opacity-90 max-sm:hidden" />
          </CardContent>
        </Card>
      </div>

      <Card className="flex flex-wrap items-center gap-4 border-green bg-mint/40 p-4">
        <Mascot name="ie-thumbs" className="h-[84px] w-auto" />
        <div className="min-w-0 flex-1"><b className="flex items-center gap-1.5 text-[17px]"><Sparkles className="size-5 text-green-ink" />{t("ie_coach_t")}</b>
          <p className="text-sm text-ink-2">{bands[weakest] == null ? t("ie_coach_none", { s: t("ie_sk_" + weakest) }) : t("ie_coach_low", { s: t("ie_sk_" + weakest), b: fmtBand(bands[weakest]) })}</p>
          <p className="text-xs text-ink-2">{t("ie_coach_rule")}</p></div>
        <div className="flex flex-wrap gap-2"><Button variant="outline" asChild><Link to="/ielts/tutor">{t("ie_nav_ai")}</Link></Button><Button asChild><Link to={GO[weakest]}>{t("ie_coach_go", { s: t("ie_sk_" + weakest) })}<ArrowRight /></Link></Button></div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>{t("ie_recent")}</CardTitle></CardHeader>
          <CardContent>
            {!recent.length ? <EmptyState icon={<Headphones />} title={t("ie_recent_none")} desc={t("ie_recent_none_d")} /> : (
              <ul className="divide-y divide-line">
                {recent.map((r, i) => (
                  <li key={i} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm">
                    <span className="text-green-ink [&_svg]:size-4">{ICON[r.k]}</span>
                    <span className="min-w-0 flex-1"><b>{t("ie_sk_" + r.k)}</b> · {r.title}</span>
                    <b>{r.res}</b><span className="text-xs text-ink-2">{date(r.at)}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>{t("ie_quick")}</CardTitle></CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2">
            {[
              { to: "/ielts/practice", icon: <Target />, k: "ie_pc_t", d: "ie_q_pc" },
              { to: "/ielts/writing", icon: <PenLine />, k: "ie_ws_t", d: "ie_q_ws" },
              { to: "/ielts/speaking", icon: <Mic />, k: "ie_sp_t", d: "ie_q_sp" },
              { to: "/ielts/hub", icon: <BookOpen />, k: "ie_nav_hub", d: "ie_q_hub" },
              { to: "/ielts/mock", icon: <ClipboardList />, k: "ie_nav_mock", d: "ie_q_mock" },
              { to: "/ielts/analytics", icon: <TrendingUp />, k: "ie_nav_analytics", d: "ie_q_an" },
              { to: "/vocabulary", icon: <ClipboardList />, k: "nav_vocab", d: "ie_q_voc" },
            ].map((x) => (
              <Link key={x.to} to={x.to} className="flex items-start gap-3 rounded-xl border border-line p-3 hover:border-green">
                <span className="text-green-ink [&_svg]:size-6">{x.icon}</span>
                <span><b className="block text-sm">{t(x.k)}</b><span className="text-xs text-ink-2">{t(x.d)}</span></span>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
      <Note>{t("ie_sample_note")}</Note>
    </div>
  );
}

/** Overall band in the middle; the ring fills toward the target band. */
function BandRing({ band, target, label, unit }: { band: number | null; target: number | null; label: string; unit: string }) {
  const r = 15.9, len = band != null && target ? Math.min(100, (band / target) * 100) : 0;
  return (
    <div className="relative size-[110px] shrink-0" role="img" aria-label={`${label}: ${fmtBand(band)}`}>
      <svg viewBox="0 0 42 42" className="size-full -rotate-90" aria-hidden="true">
        <circle cx={21} cy={21} r={r} fill="none" stroke="#E4ECE7" strokeWidth={4} />
        <circle cx={21} cy={21} r={r} fill="none" stroke="#078443" strokeWidth={4} strokeLinecap="round" strokeDasharray={`${len} ${100 - len}`} />
      </svg>
      <span className="absolute inset-0 grid place-content-center text-center"><b className="text-[26px] leading-none">{fmtBand(band)}</b><span className="text-xs text-ink-2">{unit}</span></span>
    </div>
  );
}
