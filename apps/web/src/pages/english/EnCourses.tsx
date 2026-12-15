/* English courses: My Courses + catalog, CEFR level overview, learning path (Pre-A1 → C2), unit overview and all lessons.
   Lessons that aren't written yet are shown as "in preparation", never as available. */
import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, BookOpenText, CheckCircle2, Circle, Clock, Languages, Lock, PlayCircle, Search } from "lucide-react";
import { CEFR, CEFR_CODE, EN_LEVEL, EN_PATH, EN_SLOT, EN_TRACKS, EN_UNIT, KIND_SKILL, enState, lessonStatus, levelProgress, supportFor, trackUnits, unitProgress, unitsOf, type Cefr, type ESkill } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Bar, Crumbs } from "@/components/kit";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CefrBadge, ExplainLangSelect, SkillBadge, XL_NAME, useXL } from "@/components/english/xl";

const MASCOT: Record<Cefr, string> = { prea1: "wave", a1: "en-level", a2: "reading", b1: "glasses", b2: "pencil", c1: "gradcap", c2: "trophy" };

function StatusIcon({ s }: { s: ReturnType<typeof lessonStatus> }) {
  if (s === "done") return <CheckCircle2 className="size-5 text-green-ink" aria-hidden />;
  if (s === "started") return <PlayCircle className="size-5 text-gold" aria-hidden />;
  if (s === "soon") return <Lock className="size-4 text-ink-2" aria-hidden />;
  return <Circle className="size-5 text-ink-2" aria-hidden />;
}
function LessonRow({ id, title, n }: { id: string; title: string; n?: number }) {
  const { t } = useT();
  const E = useEngine();
  const s = lessonStatus(E, id), slot = EN_SLOT[id];
  const body = <>
    {n != null && <span className="w-6 text-center text-xs font-bold text-ink-2">{n}</span>}
    <StatusIcon s={s} />
    <span lang="en" className={cn("flex-1 font-semibold", s === "soon" ? "text-ink-2" : "text-ink")}>{title}</span>
    {slot?.k && <span className="rounded-full bg-canvas px-2 py-0.5 text-[11px] font-semibold text-ink-2 max-md:hidden">{t("eng_k_" + slot.k)}</span>}
    {slot?.mins != null && <span className="text-xs text-ink-2 max-sm:hidden">{t("eng_min_n", { n: slot.mins })}</span>}
    <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", s === "done" ? "bg-mint text-green-ink" : s === "started" ? "bg-gold-bg text-gold-ink" : s === "soon" ? "bg-track text-ink-2" : "bg-canvas text-ink-2")}>{t("eng_st_" + s)}</span>
  </>;
  return s === "soon"
    ? <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 opacity-80" aria-disabled="true">{body}</div>
    : <Link to={"/english/lesson/" + id} className="flex items-center gap-3 rounded-xl px-3 py-2.5 no-underline hover:bg-mint">{body}</Link>;
}

/** My Courses + catalog: one course per CEFR level. */
export function EnCourses() {
  const { t } = useT();
  useTitle(t("eng_nav_courses"));
  const E = useEngine();
  const x = useXL();
  const st = enState(E), mine = st.setup.level || "prea1";
  const [tab, setTab] = useState<"mine" | "all">("mine");
  const started = CEFR.filter((c) => c === mine || levelProgress(E, c).done > 0 || EN_PATH.some((p) => p.level === c && st.les[p.id]));
  const list = tab === "mine" ? started : CEFR;
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-[clamp(26px,3vw,34px)] font-extrabold">{t("eng_courses_h")}</h1><p className="text-ink-2">{t("eng_courses_p")}</p></div>
        <ExplainLangSelect forceAccount />
      </div>
      <div role="tablist" className="flex gap-1 rounded-xl border border-line bg-surface p-1 w-fit">
        {(["mine", "all"] as const).map((k) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("rounded-lg px-4 py-2 text-sm font-bold", tab === k ? "bg-green text-white" : "text-ink-2 hover:text-green-ink")}>{t("eng_tab_" + k)}</button>)}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((c) => {
          const L = EN_LEVEL[c], p = levelProgress(E, c);
          return (
            <Card key={c} className={cn("overflow-hidden", c === mine && "ring-2 ring-green")}>
              <div className="relative flex min-h-[120px] items-center gap-3 bg-gradient-to-br from-mint to-surface p-4">
                <CefrBadge level={c} big />
                <div className="flex-1"><b className="text-lg">{L.name}</b>{c === mine && <span className="ml-2 rounded-full bg-green px-2 py-0.5 text-[11px] font-bold text-white">{t("eng_your_level")}</span>}</div>
                <img src={`./assets/m-${MASCOT[c]}.webp`} alt="" className="h-[96px] w-auto" />
              </div>
              <CardContent className="grid gap-3 pt-4">
                <p lang={x.xl} className="text-sm text-ink-2">{x.x3(L.desc)}</p>
                <div className="flex flex-wrap gap-3 text-xs font-semibold text-ink-2"><span>{t("eng_units_n", { n: unitsOf(c).length })}</span><span>{t("eng_lessons_n", { n: p.slots })}</span><span>{t("eng_ready_n", { n: p.ready })}</span></div>
                <Bar value={p.pct * 100} />
                <div className="flex items-center justify-between text-xs text-ink-2"><span>{t("eng_lessons_of", { d: p.done, n: p.ready })}</span><span className="flex items-center gap-1"><Languages className="size-3.5" />{t("eng_sup_" + supportFor(c, st.imm))}</span></div>
                <Button variant={c === mine ? "default" : "outline"} asChild><Link to={"/english/level/" + c}>{t("eng_open_course")}<ArrowRight /></Link></Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-1 pt-2"><h2 className="text-xl font-extrabold">{t("eng_tracks_h")}</h2><p className="text-sm text-ink-2">{t("eng_tracks_p")}</p></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {EN_TRACKS.map((tr) => {
          const slots = trackUnits(tr.id).flatMap((u) => u.lessons);
          return (
            <Card key={tr.id}><CardContent className="grid gap-2 pt-5">
              <div className="flex items-center justify-between gap-2"><b className="text-base">{tr.name}</b><CefrBadge level={tr.level} /></div>
              <p lang={x.xl} className="text-sm text-ink-2">{x.x3(tr.desc)}</p>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-ink-2"><span>{t("eng_lessons_n", { n: slots.length })}</span><span className="rounded-full bg-track px-2 py-0.5 font-bold">{t("eng_in_prep")}</span></div>
            </CardContent></Card>
          );
        })}
      </div>
    </div>
  );
}

/** CEFR level overview = the course for that level: outcomes, explanation support, units and lessons. */
export function EnLevel() {
  const { t } = useT();
  const { lvl } = useParams();
  const E = useEngine();
  const x = useXL();
  const c = (CEFR.includes(lvl as Cefr) ? lvl : null) as Cefr | null;
  useTitle(c ? `${CEFR_CODE[c]} ${EN_LEVEL[c].name}` : "");
  if (!c) return <Navigate to="/english/courses" replace />;
  const L = EN_LEVEL[c], p = levelProgress(E, c), units = unitsOf(c), st = enState(E);
  const sup = supportFor(c, st.imm);
  const skills = [...new Set(units.flatMap((u) => u.lessons.map((l) => KIND_SKILL[l.k || "grammar"])))] as ESkill[];
  return (
    <div className="grid gap-5">
      <Crumbs items={[{ to: "/english/courses", label: t("eng_nav_courses") }, { label: `${CEFR_CODE[c]} · ${L.name}` }]} />
      <div role="tablist" aria-label={t("eng_levels")} className="flex flex-wrap gap-1.5">
        {CEFR.map((k) => <Link key={k} to={"/english/level/" + k} role="tab" aria-selected={k === c} className={cn("rounded-xl px-4 py-2 text-sm font-extrabold no-underline", k === c ? "bg-green text-white" : "bg-surface text-ink-2 ring-1 ring-line hover:text-green-ink")}>{CEFR_CODE[k]}</Link>)}
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <section className="flex items-center gap-5 rounded-3xl border border-line bg-surface p-5 shadow-card max-sm:flex-col max-sm:items-start">
          <img src={`./assets/m-${MASCOT[c]}.webp`} alt="" className="h-[150px] w-auto" />
          <div className="grid gap-2">
            <h1 className="flex items-center gap-3 text-[clamp(24px,3vw,32px)] font-extrabold"><CefrBadge level={c} big />{L.name}</h1>
            <p lang={x.xl} className="text-ink-2">{x.x3(L.desc)}</p>
            <div className="flex flex-wrap gap-3 text-sm font-semibold"><span>{t("eng_units_n", { n: units.length })}</span>·<span>{t("eng_lessons_n", { n: p.slots })}</span>·<span>{t("eng_hours_n", { n: L.hours })}</span></div>
            <div className="flex flex-wrap gap-1.5">{skills.map((s) => <SkillBadge key={s} skill={s} />)}</div>
          </div>
        </section>
        <Card><CardHeader><CardTitle>{t("eng_course_prog")}</CardTitle></CardHeader><CardContent className="grid gap-2">
          <b className="text-4xl text-green-ink">{Math.round(p.pct * 100)}%</b><Bar value={p.pct * 100} />
          <p className="text-sm text-ink-2">{t("eng_lp_sum", { d: p.done, r: p.ready, s: p.slots })}</p>
          <p className="flex gap-2 rounded-xl bg-mint p-2.5 text-xs"><Languages className="size-4 shrink-0 text-green-ink" /><span><b>{t("eng_sup_" + sup)}</b> — {t("eng_sup_d_" + sup, { l: XL_NAME[x.xl] })}</span></p>
        </CardContent></Card>
      </div>
      <Card><CardHeader><CardTitle>{t("eng_can_h", { l: CEFR_CODE[c] })}</CardTitle></CardHeader><CardContent className="grid gap-2 md:grid-cols-3">
        {L.can.map((k, i) => <p key={i} lang={x.xl} className="flex gap-2 rounded-xl bg-canvas p-3 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{x.x3(k)}</p>)}
      </CardContent></Card>
      <div className="grid gap-4">
        {units.map((u) => {
          const up = unitProgress(E, u.id);
          return (
            <Card key={u.id}><CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
              <div><CardTitle><Link to={"/english/unit/" + u.id} className="text-ink no-underline hover:text-green-ink">{t("eng_unit_n", { n: u.n })} · <span lang="en">{u.title}</span></Link></CardTitle><p lang={x.xl} className="text-sm text-ink-2">{x.x3(u.desc)}</p></div>
              <span className="text-sm font-bold text-green-ink">{up.ready ? `${up.done}/${up.ready}` : t("eng_in_prep")}</span>
            </CardHeader><CardContent className="grid gap-0.5">{u.lessons.map((l, i) => <LessonRow key={l.id} id={l.id} title={l.title} n={i + 1} />)}</CardContent></Card>
          );
        })}
      </div>
      <p className="flex items-center gap-2 rounded-xl border border-dashed border-line-2 p-3 text-sm text-ink-2"><Lock className="size-4" />{t("eng_assess_soon", { l: CEFR_CODE[c] })}</p>
    </div>
  );
}

/** Learning path: the whole journey from Pre-A1 to C2. */
export function EnPath() {
  const { t } = useT();
  useTitle(t("eng_nav_path"));
  const E = useEngine();
  const x = useXL();
  const st = enState(E), mine = st.setup.level || "prea1";
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-[clamp(26px,3vw,34px)] font-extrabold">{t("eng_path_h")}</h1><p className="text-ink-2">{t("eng_path_p")}</p></div>
        <ExplainLangSelect forceAccount />
      </div>
      <div className="flex items-center gap-1 overflow-x-auto rounded-2xl border border-line bg-surface p-3">
        {CEFR.map((c, i) => (
          <a key={c} href={"#lvl-" + c} onClick={(e) => { e.preventDefault(); document.getElementById("lvl-" + c)?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="flex shrink-0 items-center gap-1 no-underline">
            <span className={cn("grid gap-0.5 rounded-xl px-3 py-2 text-center", c === mine && "bg-mint ring-2 ring-green")}><CefrBadge level={c} className="mx-auto" /><small className="text-[11px] font-semibold text-ink-2">{EN_LEVEL[c].name}</small></span>
            {i < CEFR.length - 1 && <ArrowRight className="size-4 text-line-2" />}
          </a>
        ))}
      </div>
      <ol className="relative grid gap-5 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-1 before:rounded before:bg-line max-sm:before:left-[19px]">
        {CEFR.map((c) => {
          const L = EN_LEVEL[c], p = levelProgress(E, c), units = unitsOf(c), sup = supportFor(c, st.imm);
          const state = p.ready && p.done === p.ready ? "done" : c === mine ? "now" : CEFR.indexOf(c) < CEFR.indexOf(mine) ? "below" : "ahead";
          return (
            <li key={c} id={"lvl-" + c} className="relative scroll-mt-24 pl-16 max-sm:pl-12">
              <span className={cn("absolute left-2 top-4 grid size-10 place-items-center rounded-full text-xs font-extrabold ring-4 ring-canvas max-sm:left-0 max-sm:size-9", state === "done" ? "bg-green text-white" : state === "now" ? "bg-gold text-white" : "bg-surface text-ink-2 ring-line")}>{state === "done" ? <CheckCircle2 className="size-5" /> : CEFR_CODE[c]}</span>
              <Card className={cn(state === "now" && "ring-2 ring-green")}><CardContent className="grid gap-3 p-5 max-sm:p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <CefrBadge level={c} big /><div className="flex-1"><b className="text-lg">{L.name}</b><p lang={x.xl} className="text-sm text-ink-2">{x.x3(L.desc)}</p></div>
                  {state === "now" && <span className="rounded-full bg-green px-2.5 py-1 text-xs font-bold text-white">{t("eng_you_are_here")}</span>}
                </div>
                <div className="grid gap-3 md:grid-cols-[1fr_260px]">
                  <ul className="grid gap-1.5 text-sm">{L.can.map((k, i) => <li key={i} lang={x.xl} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{x.x3(k)}</li>)}</ul>
                  <div className="grid content-start gap-1.5 rounded-xl bg-canvas p-3 text-xs">
                    <span><b>{t("eng_units_n", { n: units.length })}</b> · {t("eng_lessons_n", { n: p.slots })} · {t("eng_ready_n", { n: p.ready })}</span>
                    <span className="flex items-center gap-1"><Languages className="size-3.5 text-green-ink" />{t("eng_sup_" + sup)}</span>
                    <span className="flex items-center gap-1"><Clock className="size-3.5 text-green-ink" />{t("eng_hours_n", { n: L.hours })}</span>
                    <span className="flex items-center gap-1"><Lock className="size-3.5" />{t("eng_assess_short")}</span>
                    <Bar value={p.pct * 100} /><span>{t("eng_lessons_of", { d: p.done, n: p.ready })}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">{units.map((u) => <Link key={u.id} to={"/english/unit/" + u.id} className="rounded-full border border-line px-3 py-1 text-xs font-bold text-ink no-underline hover:border-green hover:text-green-ink"><span lang="en">{u.title}</span></Link>)}</div>
                <Button variant={state === "now" ? "default" : "outline"} className="justify-self-start" asChild><Link to={"/english/level/" + c}>{t("eng_open_course")}<ArrowRight /></Link></Button>
              </CardContent></Card>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Unit overview. */
export function EnUnit() {
  const { t } = useT();
  const { id } = useParams();
  const E = useEngine();
  const x = useXL();
  const u = id ? EN_UNIT[id] : null;
  useTitle(u?.title || "");
  if (!u) return <Navigate to="/english/path" replace />;
  const up = unitProgress(E, u.id);
  const first = u.lessons.find((l) => l.ready && !enState(E).les[l.id]?.done);
  return (
    <div className="grid gap-5">
      <Crumbs items={[{ to: "/english/path", label: t("eng_nav_path") }, { to: "/english/level/" + u.level, label: `${CEFR_CODE[u.level]} · ${EN_LEVEL[u.level].name}` }, { label: u.title }]} />
      <section className="flex flex-wrap items-center gap-4 rounded-3xl border border-line bg-surface p-5 shadow-card">
        <CefrBadge level={u.level} big />
        <div className="flex-1"><span className="text-xs font-extrabold uppercase tracking-wide text-ink-2">{t("eng_unit_n", { n: u.n })}</span><h1 lang="en" className="text-[clamp(24px,3vw,32px)] font-extrabold">{u.title}</h1><p lang={x.xl} className="text-ink-2">{x.x3(u.desc)}</p></div>
        <div className="grid w-[220px] gap-1.5 max-sm:w-full"><Bar value={up.pct * 100} /><small className="text-ink-2">{up.ready ? t("eng_lessons_of", { d: up.done, n: up.ready }) : t("eng_in_prep")}</small>
          {first && <Button asChild><Link to={"/english/lesson/" + first.id}>{t("eng_start_lesson")}<ArrowRight /></Link></Button>}</div>
      </section>
      <Card><CardHeader><CardTitle>{t("eng_lessons_h")}</CardTitle></CardHeader><CardContent className="grid gap-1">
        {u.lessons.map((l, i) => (
          <div key={l.id} className="grid gap-1 rounded-xl border border-line p-1"><LessonRow id={l.id} title={l.title} n={i + 1} /></div>
        ))}
      </CardContent></Card>
    </div>
  );
}

/** All lessons, filterable by level, skill and status. */
export function EnLessons() {
  const { t } = useT();
  useTitle(t("eng_nav_lessons"));
  const E = useEngine();
  const [lvl, setLvl] = useState<Cefr | "all">("all");
  const [status, setStatus] = useState<"all" | "ready" | "done" | "started">("all");
  const [q, setQ] = useState("");
  const rows = EN_PATH.filter((p) => (lvl === "all" || p.level === lvl) && (!q || p.title.toLowerCase().includes(q.toLowerCase())))
    .filter((p) => { const s = lessonStatus(E, p.id); return status === "all" || (status === "ready" ? s !== "soon" : s === status); });
  return (
    <div className="grid gap-5">
      <div><h1 className="text-[clamp(26px,3vw,34px)] font-extrabold">{t("eng_lessons_h")}</h1><p className="text-ink-2">{t("eng_lessons_p", { r: EN_PATH.filter((p) => p.ready).length, n: EN_PATH.length })}</p></div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("eng_search_ph")} aria-label={t("eng_search_ph")} className="pl-9" /></div>
        <select aria-label={t("eng_levels")} value={lvl} onChange={(e) => setLvl(e.target.value as Cefr | "all")} className="h-10 rounded-xl border border-line-2 bg-surface px-3 text-sm font-semibold">
          <option value="all">{t("eng_all_levels")}</option>{CEFR.map((c) => <option key={c} value={c}>{CEFR_CODE[c]}</option>)}
        </select>
        <select aria-label={t("eng_status")} value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className="h-10 rounded-xl border border-line-2 bg-surface px-3 text-sm font-semibold">
          {(["all", "ready", "started", "done"] as const).map((s) => <option key={s} value={s}>{t("eng_f_" + s)}</option>)}
        </select>
      </div>
      <Card><CardContent className="grid gap-0.5 p-3">
        {rows.length ? rows.map((p) => (
          <div key={p.id} className="flex items-center gap-2"><CefrBadge level={p.level} className="w-14 shrink-0" /><div className="flex-1"><LessonRow id={p.id} title={p.title} /></div></div>
        )) : <p className="flex items-center gap-2 p-4 text-sm text-ink-2"><BookOpenText className="size-4" />{t("eng_no_lessons")}</p>}
      </CardContent></Card>
    </div>
  );
}
