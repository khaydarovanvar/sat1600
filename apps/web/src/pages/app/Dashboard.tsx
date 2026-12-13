/* W-S12 Student dashboard */
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Calendar, CircleCheck, ClipboardList, Crown, Flame, Layers, Play, Sparkles, Swords, Target, Trophy } from "lucide-react";
import { bySub, dkey, LES, LESSONS, pct, SKILL, type Subject } from "@sat1600/shared";
import { greetingKey, useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { IconBox, PageHeader, StatCard, SubjectIcon } from "@/components/common";
import { Bar, CheckList, Grid, TLink } from "@/components/kit";
import { BarChart } from "@/components/charts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
  const { t, l3, date, lang } = useT();
  useTitle(t("nav_home"));
  const E = useEngine();
  const u = E.user(), st = E.setup();
  const name = (u.name || t("student")).split(" ")[0];
  const atts = E.allAttempts(), le = E.latestEstimate(), sk = E.streak();
  const dl = st.examDate ? Math.round((new Date(st.examDate + "T00:00:00").getTime() - new Date(dkey(Date.now()) + "T00:00:00").getTime()) / 864e5) : null;

  const last = E.lastLesson(), lid = last || "a1-1", L = LES[lid], ls = E.lessonState(lid);
  const avail = LESSONS.filter((x) => x.skill === L.skill), skL = SKILL[L.skill];
  const sm = E.skillMastery(atts), bs = bySub(atts);
  const wk = E.weekMinutes(), tot = wk.reduce((x, d) => x + d.min, 0);
  const wlab = wk.map((d) => new Intl.DateTimeFormat(lang === "uz" ? "uz-Latn" : lang, { weekday: "short" }).format(d.d));

  const recs: [string, string][] = [];
  const tdy = E.planWeek().find((x) => x.date === dkey(Date.now()) && !x.done);
  if (!E.diagResult()) recs.push(["/diagnostic", t("rec_diag")]);
  if (tdy) recs.push(["/planner", t("rec_task", { x: tdy.sub === "both" ? t("mixed") : tdy.skill ? SKILL[tdy.skill].name : t(tdy.sub === "math" ? "math" : "rw_long") })]);
  const wm = E.weakSkills("math")[0], wr = E.weakSkills("rw")[0];
  if (wm) recs.push([`/practice?skill=${wm.id}`, t("rec_weak", { x: wm.name })]);
  if (wr && recs.length < 3) recs.push([`/practice?skill=${wr.id}`, t("rec_weak", { x: wr.name })]);
  const vd = E.vocabDue().length;
  if (vd && recs.length < 4) recs.push(["/flashcards", t("rec_vocab", { n: vd })]);
  if (recs.length < 3) recs.push(["/mock-tests", t("rec_mock")]);

  const prog = (s: Subject) => {
    const ids = Object.values(SKILL).filter((x) => x.sub === s), c = ids.filter((x) => sm[x.id].mastered).length, a = bs[s];
    return (
      <Card key={s} className="p-5">
        <div className="flex items-center gap-3"><IconBox size="sm" tone={s === "math" ? "green" : "purple"}><SubjectIcon sub={s} /></IconBox><b className="flex-1">{t(s === "math" ? "prog_math" : "prog_rw")}</b><b>{a ? pct(a.acc) : "–"}</b></div>
        <Bar className="mt-3" value={a?.acc} tone={s === "math" ? "green" : "purple"} />
        <p className="mt-2 text-xs text-ink-2">{t("skills_of", { c, n: ids.length })}{a ? " · " + t("acc_of", { p: pct(a.acc), c: a.c, n: a.n }) : ""}</p>
      </Card>
    );
  };
  const qa: [string, JSX.Element, string][] = [["/practice", <Target />, "qa_prac"], ["/mock-tests", <ClipboardList />, "qa_mock"], ["/practice?view=bank", <Layers />, "qa_bank"], ["/solution", <Sparkles />, "qa_ai"]];

  return (
    <>
      <PageHeader title={t(greetingKey(), { n: name })} sub={t("dash_s")} mascot="wave" />
      {!atts.length && !E.isSample() && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-mint-2 bg-mint px-4 py-3 text-sm">
          <span className="min-w-0 flex-1">{t("sample_hint")}</span>
          <Button size="sm" variant="outline" onClick={() => E.loadSample()}>{t("sample_load")}</Button>
        </div>
      )}
      <Grid cols={4}>
        <StatCard icon={<Target />} label={t("k_target")} value={st.target || "–"} sub={st.target ? undefined : <TLink to="/onboarding/target">{t("set_now")}</TLink>} />
        <StatCard icon={<BarChart3 />} label={t("k_latest")} value={le ? le.v : "–"} sub={le ? t("est_unoff") : t("no_test")} />
        <StatCard icon={<Calendar />} label={t("k_date")} value={<span className="text-[22px]">{st.examDate ? date(st.examDate + "T00:00:00") : t("not_set")}</span>}
          sub={dl != null && dl >= 0 ? t("days_left", { n: dl }) : <TLink to="/onboarding/exam-date">{t("set_now")}</TLink>} />
        <StatCard tone="warm" icon={<Flame />} label={t("k_streak")} value={sk === 1 ? t("streak_1") : t("streak_n", { n: sk })} sub={t("streak_s")} />
      </Grid>
      <Card className="flex flex-wrap items-center gap-4 p-5">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-green text-white [&_svg]:size-6"><Play fill="currentColor" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-lg font-bold">{t(last ? "cont_l" : "start_l")}</h2>
          <p className="font-semibold">{t("d_" + skL.dom)}: {skL.name}</p>
          <p className="text-sm text-ink-2">{l3(L.title)} · {t("lesson_of", { n: L.n, t: avail.length })} · ~{t("min_short", { n: Math.max(1, Math.ceil(((L.dur || 0) - ls.pos) / 60)) })}</p>
        </div>
        <Button asChild><Link to={`/lesson/${lid}`}>{t(ls.pos ? "resume" : "start_btn")}<ArrowRight /></Link></Button>
      </Card>
      <Grid cols={4}>
        {qa.map(([to, ic, k]) => (
          <Link key={k} to={to} className="flex min-w-0 flex-col gap-1 rounded-2xl border border-line bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:border-green hover:shadow-lift [&>svg]:mb-1 [&>svg]:size-6 [&>svg]:text-green-ink">
            {ic}<b>{t(k)}</b><small className="text-ink-2">{t(k + "_s")}</small>
          </Link>
        ))}
      </Grid>
      <Card className="flex flex-wrap items-center gap-3 p-4">
        <b className="mr-2 font-display">{t("gm_dash_t")}</b>
        {([["/leaderboard", <Crown />, "ldr_t"], ["/competitions", <Trophy />, "cmp_t"], ["/battle", <Swords />, "arn_t"]] as const).map(([to, ic, k]) => (
          <Link key={to} to={to} className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2 text-sm font-semibold text-ink no-underline hover:border-green hover:bg-mint [&_svg]:size-4 [&_svg]:text-gold">{ic}{t(k)}</Link>
        ))}
      </Card>
      <div className="grid min-w-0 gap-4 xl:grid-cols-[1fr_1.3fr_1fr]">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">{prog("math")}{prog("rw")}</div>
        <Card>
          <CardHeader className="flex-row items-start justify-between gap-3">
            <CardTitle><BarChart3 />{t("week_act")}</CardTitle>
            <div className="text-right"><b>{t("min_total", { n: tot })}</b><div className="text-xs text-ink-2">{t("this_week")}</div></div>
          </CardHeader>
          <CardContent><BarChart values={wk.map((d) => d.min)} labels={wlab} label={t("week_act")} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle><Sparkles />{t("rec_next")}</CardTitle></CardHeader>
          <CardContent>
            <CheckList items={recs.slice(0, 4).map(([to, x]) => ({ key: to + x, icon: <CircleCheck className="text-green-ink" />, body: <TLink to={to}>{x}</TLink> }))} />
            <p className="mt-4"><TLink to="/planner">{t("full_plan")} →</TLink></p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
