/* English dashboard: level → target, course progress, XP, streak, skills, next lesson, this week's plan,
   words and grammar from finished lessons, recent activity and a rule-based tip. All numbers come from the student's own work. */
import { Link, Navigate } from "react-router-dom";
import { ArrowRight, Award, BookOpenText, CalendarDays, CheckCircle2, Circle, ClipboardCheck, Flame, GraduationCap, Languages, Lightbulb, Map as MapIcon, Sparkles, Star, Target, Trophy } from "lucide-react";
import { CEFR, CEFR_CODE, EN_LESSON, EN_LESSONS, EN_LEVEL, EN_PATH, EN_UNIT, GRAMMAR, enState, enXp, gramMastery, lessonsThisWeek, levelProgress, nextLesson, vocabStats, type ESkill } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { StatCard } from "@/components/common";
import { Bar } from "@/components/kit";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CefrBadge, EnHero, ExplainLangSelect, Flag, SKILL_ICON, XL_NAME, useXL } from "@/components/english/xl";

const SKILLS: ESkill[] = ["listening", "reading", "speaking", "writing"];

export default function EnHome() {
  const { t, date } = useT();
  useTitle(t("eng_home_t"));
  const E = useEngine();
  const x = useXL();
  const st = enState(E), su = st.setup;
  if (!su.done) return <Navigate to="/english/start" replace />;
  const level = su.level || "prea1", target = su.target || CEFR[Math.min(6, CEFR.indexOf(level) + 1)];
  const lp = levelProgress(E, level);
  const ready = EN_PATH.filter((p) => p.ready), doneAll = ready.filter((p) => st.les[p.id]?.done);
  const nxt = nextLesson(E), nl = nxt && EN_LESSON[nxt.id];
  const week = lessonsThisWeek(E), goal = su.days || 5;
  const xp = enXp(E);
  const done = EN_LESSONS.filter((l) => st.les[l.id]?.done);
  const vs = vocabStats(E);
  const topics = GRAMMAR.filter((g) => g.lesson), gDone = topics.filter((g) => gramMastery(E, g).tried);
  const skillPct = (k: ESkill) => { const all = EN_LESSONS.filter((l) => l.skills.includes(k)); return all.length ? { d: all.filter((l) => st.les[l.id]?.done).length, n: all.length } : null; };
  const place = st.place?.[st.place.length - 1];
  const recent = [
    ...Object.entries(st.les).filter(([id]) => EN_LESSON[id]).map(([id, r]) => ({ at: r.at, title: EN_LESSON[id].title, what: r.done ? t("eng_act_done", { s: r.score ? `${r.score[0]}/${r.score[1]}` : "" }) : t("eng_act_started"), to: "/english/lesson/" + id, icon: r.done ? <CheckCircle2 /> : <BookOpenText /> })),
    ...(st.place || []).map((p) => ({ at: p.at, title: t("eng_pl_t"), what: t("eng_act_place", { l: CEFR_CODE[p.level] }), to: "/english/placement", icon: <ClipboardCheck /> })),
  ].sort((a, b) => b.at - a.at).slice(0, 5);
  // Tip: rule-based, from the student's own progress.
  const tip = !place ? "eng_tip_place" : !done.length ? "eng_tip_first" : week < goal ? "eng_tip_week" : "eng_tip_ahead";
  const badges = [
    { k: "eng_b_first", on: done.length >= 1, icon: <Star /> },
    { k: "eng_b_place", on: !!place, icon: <ClipboardCheck /> },
    { k: "eng_b_three", on: done.length >= 3, icon: <Trophy /> },
    { k: "eng_b_streak", on: E.streak() >= 3, icon: <Flame /> },
  ];

  return (
    <div className="grid gap-5">
      <EnHero kicker={<><Sparkles className="size-3.5" />{t("eng_academy")}</>} title={t("eng_hero_t")} sub={t("eng_hero_s")} mascot="gradcap">
        {nl && <Button variant="secondary" asChild><Link to={"/english/lesson/" + nl.id}>{st.les[nl.id] ? t("eng_continue") : t("eng_start_lesson")}<ArrowRight /></Link></Button>}
        <Button variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white" asChild><Link to="/english/path"><MapIcon />{t("eng_nav_path")}</Link></Button>
      </EnHero>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-card">
        <Languages className="size-5 text-green-ink" aria-hidden />
        <p className="flex-1 text-sm"><b>{t("eng_xl")}:</b> <Flag xl={x.xl} className="mx-1 inline-block align-[-2px]" />{XL_NAME[x.xl]} — <span className="text-ink-2">{t("eng_xl_dash_note")}</span></p>
        <ExplainLangSelect forceAccount />
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={<GraduationCap />} label={t("eng_cur_level")} value={<span className="flex items-center gap-2">{CEFR_CODE[level]}<small className="text-sm font-semibold text-ink-2">{EN_LEVEL[level].name}</small></span>} sub={place ? t("eng_from_place", { d: date(place.at) }) : t("eng_self_level")} tone="dark" />
        <StatCard icon={<Target />} label={t("eng_target")} value={<span className="flex items-center gap-2">{CEFR_CODE[target]}<small className="text-sm font-semibold text-ink-2">{EN_LEVEL[target].name}</small></span>} sub={t("eng_target_sub", { n: su.days || 5, m: su.mins || 20 })} />
        <StatCard icon={<Flame />} label={t("eng_streak")} value={t("ie_days_n", { n: E.streak() })} sub={t("eng_xp_n", { n: xp.toLocaleString() })} tone="warm" />
        <StatCard icon={<BookOpenText />} label={t("eng_course_prog")} value={`${Math.round((doneAll.length / Math.max(1, ready.length)) * 100)}%`} sub={t("eng_lessons_of", { d: doneAll.length, n: ready.length })} />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-1"><CardHeader><CardTitle>{t("eng_skills_h")}</CardTitle></CardHeader><CardContent className="grid gap-3">
          {SKILLS.map((k) => { const v = skillPct(k); return (
            <div key={k} className="grid gap-1">
              <div className="flex items-center justify-between text-sm font-semibold"><span className="flex items-center gap-2 [&_svg]:size-4 [&_svg]:text-green-ink">{SKILL_ICON[k]}{t("eng_sk_" + k)}</span><span className="text-ink-2">{v ? t("eng_lessons_of", { d: v.d, n: v.n }) : t("eng_soon_short")}</span></div>
              <Bar value={v ? (v.d / v.n) * 100 : 0} />
            </div>
          ); })}
          {place && <p className="text-xs text-ink-2">{t("eng_skills_place", { l: Object.entries(place.bySkill).map(([k, v]) => `${t("eng_sk_" + k)} ${v![0]}/${v![1]}`).join(" · ") })}</p>}
        </CardContent></Card>

        <Card><CardHeader className="flex-row items-center justify-between"><CardTitle className="flex items-center gap-2"><CalendarDays className="size-5 text-green-ink" />{t("eng_week_h")}</CardTitle><span className="text-sm font-bold text-green-ink">{Math.min(week, goal)}/{goal}</span></CardHeader><CardContent className="grid gap-2">
          <Bar value={(Math.min(week, goal) / goal) * 100} />
          <ul className="grid gap-1.5 pt-1">
            {Array.from({ length: goal }, (_, i) => (
              <li key={i} className="flex items-center gap-2 text-sm">{i < week ? <CheckCircle2 className="size-4 text-green-ink" /> : <Circle className="size-4 text-ink-2" />}<span className={cn(i < week && "text-ink-2 line-through")}>{t("eng_week_item", { n: i + 1, m: su.mins || 20 })}</span></li>
            ))}
          </ul>
        </CardContent></Card>

        <Card className="overflow-hidden"><CardHeader><CardTitle>{t("eng_next_h")}</CardTitle></CardHeader><CardContent className="grid gap-3">
          {nl && nxt ? <>
            <div className="flex items-center gap-2"><CefrBadge level={nl.level} /><span className="text-xs font-semibold text-ink-2">{EN_UNIT[nl.unit]?.title}</span></div>
            <b lang="en" className="text-lg leading-snug">{nl.title}</b>
            <p lang={x.xl} className="text-sm text-ink-2">{x.x3(nl.goal)}</p>
            <div className="flex flex-wrap gap-1.5 text-xs text-ink-2"><span>{t("eng_min_n", { n: nl.mins })}</span>·<span>{nl.skills.map((s) => t("eng_sk_" + s)).join(", ")}</span></div>
            <Button asChild><Link to={"/english/lesson/" + nl.id}>{st.les[nl.id] ? t("eng_continue") : t("eng_start_lesson")}<ArrowRight /></Link></Button>
          </> : <p className="text-sm text-ink-2">{t("eng_all_done")}</p>}
        </CardContent></Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card><CardHeader><CardTitle>{t("eng_level_prog", { l: CEFR_CODE[level] })}</CardTitle></CardHeader><CardContent className="grid gap-2">
          <Bar value={lp.pct * 100} />
          <p className="text-sm text-ink-2">{t("eng_lp_sum", { d: lp.done, r: lp.ready, s: lp.slots })}</p>
          <Button variant="outline" asChild><Link to={"/english/level/" + level}>{t("eng_open_level")}</Link></Button>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>{t("eng_words_h")}</CardTitle></CardHeader><CardContent className="grid gap-2">
          <b className="text-3xl">{vs.known + vs.mastered}<span className="text-base font-semibold text-ink-2"> / {vs.total}</span></b>
          <p className="text-sm text-ink-2">{t("eng_words_sub")}</p>
          {vs.due > 0 && <p className="text-sm font-bold text-gold-ink">{t("eng_due_today", { n: vs.due })}</p>}
          <Button variant="outline" size="sm" asChild className="justify-self-start"><Link to="/english/vocabulary">{t("eng_open_vocab")}</Link></Button>
        </CardContent></Card>
        <Card><CardHeader><CardTitle>{t("eng_grammar_h")}</CardTitle></CardHeader><CardContent className="grid gap-2">
          {topics.map((g) => { const m = gramMastery(E, g); return (
            <Link key={g.id} to={"/english/grammar/" + g.id} className="flex items-center gap-2 rounded-lg px-1 py-1 text-sm no-underline hover:bg-mint">
              {m.tried && m.pct >= 70 ? <CheckCircle2 className="size-4 text-green-ink" /> : <Circle className="size-4 text-ink-2" />}<span lang="en" className="flex-1 text-ink">{g.title}</span>
              <span className="text-xs font-bold text-ink-2">{m.tried ? m.pct + "%" : ""}</span><CefrBadge level={g.level} />
            </Link>
          ); })}
          <p className="text-xs text-ink-2">{t("eng_lessons_of", { d: gDone.length, n: topics.length })}</p>
          <Button variant="outline" size="sm" asChild className="justify-self-start"><Link to="/english/grammar">{t("eng_open_grammar")}</Link></Button>
        </CardContent></Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-1"><CardHeader><CardTitle>{t("eng_recent_h")}</CardTitle></CardHeader><CardContent className="grid gap-1">
          {recent.length ? recent.map((r, i) => (
            <Link key={i} to={r.to} className="flex items-center gap-3 rounded-lg p-2 no-underline hover:bg-mint [&_svg]:size-4 [&_svg]:text-green-ink">{r.icon}<span className="flex-1"><b lang="en" className="block text-sm text-ink">{r.title}</b><small className="text-ink-2">{r.what}</small></span><small className="text-ink-2">{date(r.at, { day: "numeric", month: "short" })}</small></Link>
          )) : <p className="text-sm text-ink-2">{t("eng_recent_none")}</p>}
        </CardContent></Card>
        <Card className="border-green/30 bg-mint"><CardHeader><CardTitle className="flex items-center gap-2"><Lightbulb className="size-5 text-gold" />{t("eng_tip_h")}</CardTitle></CardHeader><CardContent className="grid gap-2">
          <p lang={x.xl} className="text-sm">{x.xt(tip, { n: Math.max(0, goal - week) })}</p>
          <small className="text-ink-2">{t("eng_tip_note")}</small>
          {tip === "eng_tip_place" ? <Button variant="outline" asChild><Link to="/english/placement">{t("eng_pl_start")}</Link></Button> : nl && <Button variant="outline" asChild><Link to={"/english/lesson/" + nl.id}>{t("eng_start_lesson")}</Link></Button>}
        </CardContent></Card>
        <Card><CardHeader><CardTitle className="flex items-center gap-2"><Award className="size-5 text-gold" />{t("eng_ach_h")}</CardTitle></CardHeader><CardContent className="grid grid-cols-2 gap-2">
          {badges.map((b) => (
            <div key={b.k} className={cn("flex items-center gap-2 rounded-xl border p-2.5 text-sm font-semibold [&_svg]:size-5", b.on ? "border-gold/50 bg-gold-bg text-gold-ink" : "border-line text-ink-2 opacity-60")}>{b.icon}<span>{t(b.k)}</span></div>
          ))}
        </CardContent></Card>
      </div>
    </div>
  );
}
