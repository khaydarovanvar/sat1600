/* Learning Center designs, student screens 22–28 (completion, revision, analytics, schedule, history, saved). */
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bookmark, BookOpen, Brain, CalendarDays, Check, CheckCircle2, ChevronRight, Clock, Download, Flame, Highlighter, History, Lightbulb, LineChart, NotebookPen, PlayCircle, RefreshCw, Search, Share2, Sparkles, Star, Target, Timer, Trash2, TrendingUp, Trophy, XCircle } from "lucide-react";
import { Confetti } from "@/components/reaction";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Art, Head, Hero, Meter, Panel, Rec, Ring, Row, Seg, Stat, Tag } from "./kit";
import { DOMAINS_S, WEEK, avg } from "./sample";

const lc = (id: string) => `/lc-design/${id}`;

/* ───────────── S22 Lesson completion ───────────── */
export function S22() {
  return (
    <div className="grid gap-5">
      <Card className="relative grid min-w-0 place-items-center gap-3 overflow-hidden px-6 py-10 text-center">
        <Confetti n={18} />
        <Art src="r/r-medal.webp" className="h-40 w-auto" />
        <Tag tone="gold"><Trophy />Lesson complete</Tag>
        <h1 className="font-display text-[30px] font-extrabold max-sm:text-[24px]">Solving systems by graphing — done!</h1>
        <p className="max-w-lg text-[15px] text-ink-2">You can now find a system's solution as an intersection and verify it algebraically.</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">{[["+40", "XP", "gold"], ["7", "Day streak", "err"], ["25 min", "Time", "mint"], ["4 / 8", "Lessons in skill", "blue"]].map(([v, k, tn]) => <div key={k} className="min-w-[110px] rounded-2xl bg-canvas px-4 py-3"><b className={cn("block font-display text-[22px]", tn === "gold" && "text-gold-ink", tn === "err" && "text-err", tn === "blue" && "text-[#2563EB]")}>{v}</b><span className="text-[12.5px] text-ink-2">{k}</span></div>)}</div>
      </Card>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Key takeaways" icon={<Lightbulb />}>
          <ul className="grid gap-2.5 text-[14.5px]">{["The solution of a system is the point on both lines.", "Desmos finds it fast; algebra gives the exact value.", "Parallel lines (same slope) mean no solution."].map((t) => <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green" />{t}</li>)}</ul>
        </Panel>
        <Panel title="How did this lesson feel?" icon={<Star />}>
          <div className="flex flex-wrap gap-2">{["Too easy", "Just right", "Too hard"].map((x, k) => <button key={x} className={cn("h-11 flex-1 rounded-xl border px-4 text-[14px] font-semibold", k === 1 ? "border-green bg-mint text-green-ink" : "border-line")}>{x}</button>)}</div>
          <p className="mt-3 text-[13px] text-ink-2">Your answer tunes the pace of your Smart Path.</p>
        </Panel>
      </div>
      <Card className="flex min-w-0 flex-wrap items-center gap-4 border-green/40 bg-mint/40 p-5">
        <div className="min-w-0 flex-1"><p className="text-[13px] font-semibold text-green-ink">Up next on your path</p><b className="font-display text-[18px]">Systems with no solution or infinitely many</b><p className="text-[13.5px] text-ink-2">Lesson 5 · 10 min</p></div>
        <Button variant="outline" className="rounded-full"><Share2 />Share</Button>
        <Button className="rounded-full">Next lesson<ArrowRight /></Button>
      </Card>
    </div>
  );
}

/* ───────────── S23 Revision center ───────────── */
export function S23() {
  const [tab, setTab] = useState<"due" | "weak" | "mistakes">("due");
  return (
    <div className="grid gap-5">
      <Head title="Revision center" sub="Short reviews at the right time keep what you learned. Spaced repetition brings each skill back after 3, 7 and 21 days." art="r/r-think.webp" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={<CalendarDays />} v="4" k="Due today" tone="err" /><Stat icon={<Clock />} v="32 min" k="Estimated" tone="blue" /><Stat icon={<RefreshCw />} v="18" k="Reviews this month" /><Stat icon={<TrendingUp />} v="91%" k="Retention · sample" tone="gold" />
      </div>
      <Seg value={tab} onChange={setTab} items={[["due", "Due today"], ["weak", "Weak skills"], ["mistakes", "From my mistakes"]]} />
      {tab === "due" && <div className="grid gap-3">{[["Percentages", "Data · last seen 7 days ago", "8 min", 71], ["Central ideas and details", "R&W · last seen 3 days ago", "6 min", 79], ["Linear functions", "Algebra · last seen 21 days ago", "10 min", 68], ["Transitions", "R&W · last seen 7 days ago", "8 min", 69]].map(([t, m, d, v]) => (
        <Card key={t as string} className="grid min-w-0 items-center gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_160px_auto]"><div className="min-w-0"><b>{t}</b><p className="text-[13px] text-ink-2">{m} · {d}</p></div><Meter v={v as number} /><Button asChild size="sm" className="rounded-full"><Link to={lc("S24")}>Review</Link></Button></Card>))}</div>}
      {tab === "weak" && <div className="grid gap-3 md:grid-cols-3"><Rec icon={<Target />} title="Circles" meta="33% · 6 lessons" why="Lowest Math skill and appears in most tests." priority="High" tone="blue" /><Rec icon={<Target />} title="Evaluating statistical claims" meta="37%" why="Slowest skill in your last check." priority="High" /><Rec icon={<Target />} title="Linear inequalities" meta="39%" why="Unlocks after your Systems check." priority="Medium" tone="blue" /></div>}
      {tab === "mistakes" && <Panel title="Questions you missed, grouped by skill" icon={<XCircle />}><div className="grid gap-2">{[["Infinite solutions", 3], ["Words in context", 2], ["Circle equations", 2]].map(([t, n]) => <Row key={t as string} icon={<XCircle />} title={t} meta={`${n} questions to retry`} tone="gold" end={<Button size="sm" variant="outline" className="rounded-full">Retry</Button>} />)}</div></Panel>}
    </div>
  );
}

/* ───────────── S24 Skill revision workspace ───────────── */
export function S24() {
  const [step, setStep] = useState<"recap" | "q">("recap"), [sel, setSel] = useState<number | null>(null);
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-3"><Head title="Revision: Percentages" sub="2-minute recap, then 5 mixed questions" className="flex-1" /><span className="flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 font-mono text-[14px]"><Timer className="size-4" />03:20</span></div>
      <div className="flex gap-2">{["Recap", "Q1", "Q2", "Q3", "Q4", "Q5"].map((s, k) => <span key={s} className={cn("h-2 flex-1 rounded-full", k === 0 || (step === "q" && k === 1) ? "bg-green" : "bg-line")} />)}</div>
      {step === "recap" ? (
        <Card className="grid min-w-0 gap-4 p-6 max-sm:p-4">
          <h2 className="font-display text-[20px] font-extrabold">Quick recap</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {[["Percent of", "\\(p\\% \\text{ of } x = \\frac{p}{100}\\,x\\)"], ["Percent change", "\\(\\frac{\\text{new}-\\text{old}}{\\text{old}}\\times 100\\%\\)"], ["Repeated change", "\\(x(1 \\pm r)^n\\)"]].map(([t, f]) => <div key={t} className="rounded-2xl bg-canvas p-4"><b className="text-[14px]">{t}</b><MathText as="div" className="mt-2 overflow-x-auto text-[17px]" text={f} /></div>)}
          </div>
          <p className="flex items-start gap-2 rounded-xl bg-gold-bg/60 px-3 py-2 text-[14px]"><Lightbulb className="mt-0.5 size-4 shrink-0 text-gold-ink" />A 20% increase then a 20% decrease is <b>not</b> back to the start: 1.2 × 0.8 = 0.96.</p>
          <Button className="justify-self-start rounded-full" onClick={() => setStep("q")}>Start questions<ArrowRight /></Button>
        </Card>
      ) : (
        <Card className="min-w-0 p-6 max-sm:p-4">
          <MathText as="p" className="text-[17px]" text="A price of $80 rises by 25%. What is the new price? (sample)" />
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">{["$85", "$100", "$105", "$120"].map((c, k) => <button key={c} onClick={() => setSel(k)} className={cn("rounded-xl border-2 px-4 py-3 text-left font-semibold", sel === k ? (k === 1 ? "border-green bg-mint/60" : "border-err bg-err-bg") : "border-line")}>{c}</button>)}</div>
          {sel !== null && <p className="mt-3 text-[14px]">{sel === 1 ? "Correct: 80 × 1.25 = 100." : "Not quite — multiply by 1.25: 80 × 1.25 = 100."}</p>}
        </Card>
      )}
    </div>
  );
}

/* ───────────── S25 Learning analytics ───────────── */
export function S25() {
  const [range, setRange] = useState<"4w" | "3m" | "all">("4w");
  const mins = [35, 50, 0, 45, 60, 20, 55, 40, 30, 65, 45, 0, 50, 70];
  return (
    <div className="grid gap-5">
      <Head title="Learning analytics" sub="How your learning is going — from lessons, checks and revisions in the Learning Center." actions={<Seg value={range} onChange={setRange} items={[["4w", "4 weeks"], ["3m", "3 months"], ["all", "All time"]]} />} />
      <p className="flex items-center gap-2 rounded-xl bg-[#EEF3FF] px-3 py-2 text-[13px] dark:bg-[#1d2c44]"><Sparkles className="size-4 text-[#2563EB]" />All charts on this screen use sample numbers.</p>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={<Target />} v="58%" k="Average mastery" sub="+9 in 4 weeks" /><Stat icon={<CheckCircle2 />} v="76%" k="Check accuracy" tone="blue" /><Stat icon={<Clock />} v="11.5 h" k="Time learning" tone="gold" /><Stat icon={<Flame />} v="7" k="Day streak" tone="err" />
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Mastery by domain" icon={<LineChart />}>
          <div className="grid gap-2.5">{DOMAINS_S.map((d) => { const v = avg(d); return <div key={d.id} className="grid grid-cols-[minmax(0,140px)_1fr_40px] items-center gap-3 text-[13.5px]"><span className="truncate">{d.short}</span><Meter v={v} /><b className="text-right tabular-nums">{v}%</b></div>; })}</div>
        </Panel>
        <Panel title="Minutes per day" icon={<Clock />}>
          <div className="flex h-44 items-end gap-1.5" role="img" aria-label="Bar chart of minutes studied per day over 14 days, sample data">{mins.map((m, k) => <div key={k} className="flex flex-1 flex-col items-center gap-1"><div className={cn("w-full rounded-t-md", m ? "bg-green" : "bg-line")} style={{ height: `${Math.max(4, (m / 70) * 100)}%` }} /><span className="text-[10px] text-ink-2">{k + 1}</span></div>)}</div>
          <p className="mt-2 text-[13px] text-ink-2">Goal 45 min · met on 8 of 14 days</p>
        </Panel>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        <Panel title="Method mix" icon={<Brain />}><div className="grid gap-2 text-[13.5px]">{[["Algebra only", 54], ["Desmos then verify", 31], ["Desmos only", 15]].map(([k, v]) => <div key={k as string}><div className="flex justify-between"><span>{k}</span><b>{v}%</b></div><Meter v={v as number} tone={k === "Desmos only" ? "gold" : "green"} className="mt-1" /></div>)}</div><p className="mt-2 text-[12.5px] text-ink-2">Tip: "Desmos only" answers are 12% less accurate — verify exact values.</p></Panel>
        <Panel title="Most improved" icon={<TrendingUp />}><div className="grid gap-2"><Row icon={<TrendingUp />} title="Linear functions" meta="+22 points" /><Row icon={<TrendingUp />} title="Transitions" meta="+15 points" /></div></Panel>
        <Panel title="Needs attention" icon={<Target />}><div className="grid gap-2"><Row icon={<Target />} title="Circles" meta="33% · no activity 12 days" tone="gold" /><Row icon={<Target />} title="Inferences" meta="48% · accuracy falling" tone="gold" /></div></Panel>
      </div>
    </div>
  );
}

/* ───────────── S26 Study schedule integration ───────────── */
export function S26() {
  const tone = (k: string) => (k === "Lesson" ? "mint" : k === "Check" ? "blue" : k === "Revision" ? "gold" : k === "Practice" ? "purple" : "gray");
  return (
    <div className="grid gap-5">
      <Head title="This week in your Study Plan" sub="Learning Center lessons are placed into your existing Study Plan — one schedule, not two." actions={<><Button variant="outline" className="rounded-full"><Download />Add to calendar</Button><Button className="rounded-full">Open Study Plan<ChevronRight /></Button></>} />
      <Card className="min-w-0 overflow-x-auto p-4">
        <div className="grid min-w-[760px] grid-cols-7 gap-2">{WEEK.map((d, k) => (
          <div key={d.d} className={cn("grid content-start gap-2 rounded-2xl border p-2.5", k === 2 ? "border-green bg-mint/30" : "border-line")}>
            <div className="flex items-center justify-between"><b className="text-[13.5px]">{d.d}</b>{k === 2 && <Tag>Today</Tag>}</div>
            {d.items.map(([t, kind, m]) => <div key={t} className="rounded-xl border border-line bg-surface p-2"><Tag tone={tone(kind) as "mint"}>{kind}</Tag><p className="mt-1 text-[12.5px] font-semibold leading-snug">{t}</p>{m > 0 && <p className="text-[11.5px] text-ink-2">{m} min</p>}</div>)}
          </div>))}</div>
      </Card>
      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="Weekly load" icon={<Clock />}><div className="flex items-center gap-4"><Ring v={78} size={96} /><p className="text-[14px] text-ink-2">4 h 50 min of 6 h 15 min planned. Missed items move to the next free day automatically.</p></div></Panel>
        <Panel title="Sync rules" icon={<RefreshCw />}><ul className="grid gap-2 text-[14px]">{["Smart Path items appear here automatically.", "Moving an item here moves it in Smart Path.", "Rest days are never filled."].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-green" />{t}</li>)}</ul></Panel>
      </div>
    </div>
  );
}

/* ───────────── S27 Learning history ───────────── */
export function S27() {
  const days: [string, [string, string, string, "lesson" | "check" | "rev" | "video"][]][] = [
    ["Today", [["10:42", "Solving systems by graphing", "Lesson · 25 min · +40 XP", "lesson"], ["10:05", "Percentages", "Revision · 8 min · 5/5", "rev"]]],
    ["Yesterday", [["19:20", "Knowledge check: Linear functions", "85% · passed", "check"], ["18:40", "Systems of equations in 11 minutes", "Video · 11 min", "video"]]],
    ["Dec 12", [["17:15", "Words in context: tone", "Lesson · 15 min", "lesson"]]],
  ];
  const ic = { lesson: <BookOpen />, check: <Trophy />, rev: <RefreshCw />, video: <PlayCircle /> };
  return (
    <div className="grid gap-5">
      <Head title="Learning history" sub="Everything you've done in the Learning Center, newest first." actions={<Button variant="outline" className="rounded-full"><Download />Export</Button>} />
      <Card className="flex min-w-0 flex-wrap items-center gap-3 p-3"><div className="relative min-w-[200px] flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input placeholder="Search history" className="h-10 rounded-xl pl-9" /></div><Seg value="all" onChange={() => {}} items={[["all", "All"], ["lesson", "Lessons"], ["check", "Checks"], ["rev", "Revision"]]} /></Card>
      {days.map(([d, items]) => (
        <section key={d}>
          <h2 className="mb-2 flex items-center gap-2 text-[14px] font-bold text-ink-2"><History className="size-4" />{d}</h2>
          <div className="grid gap-2">{items.map(([t, title, meta, k]) => <Row key={title} icon={ic[k]} title={title} meta={meta} tone={k === "check" ? "gold" : k === "video" ? "blue" : "mint"} end={<span className="flex items-center gap-2"><span className="font-mono text-[12.5px] text-ink-2">{t}</span><ChevronRight className="size-4 text-ink-2" /></span>} />)}</div>
        </section>))}
    </div>
  );
}

/* ───────────── S28 Saved lessons & notes ───────────── */
export function S28() {
  const [tab, setTab] = useState<"saved" | "notes" | "hl">("saved");
  return (
    <div className="grid gap-5">
      <Head title="Saved lessons & notes" sub="Your bookmarks, notes and highlights from every lesson in one place." art="r/r-write.webp" />
      <Seg value={tab} onChange={setTab} items={[["saved", <><Bookmark />Saved lessons</>], ["notes", <><NotebookPen />Notes</>], ["hl", <><Highlighter />Highlights</>]]} />
      {tab === "saved" && <div className="grid gap-3 md:grid-cols-2">{[["Solving systems by graphing", "Algebra · 25 min", 50], ["Vertex form of a quadratic", "Advanced Math · 20 min", 0], ["Command of evidence: charts", "R&W · 18 min", 100]].map(([t, m, p]) => (
        <Card key={t as string} className="flex min-w-0 flex-col gap-3 p-4"><div className="flex items-start gap-3"><Bookmark className="mt-0.5 size-5 fill-gold text-gold" /><div className="min-w-0 flex-1"><b>{t}</b><p className="text-[13px] text-ink-2">{m}</p></div><Button size="icon" variant="ghost" aria-label="Remove"><Trash2 /></Button></div><Meter v={p as number} /><Button size="sm" variant="outline" className="self-start rounded-full">{p === 100 ? "Review" : p ? "Resume" : "Start"}</Button></Card>))}</div>}
      {tab === "notes" && <div className="grid gap-3">{[["Solving systems by graphing", "Intersection = solution. Always check in BOTH equations.", "Today"], ["Percentages", "+20% then −20% ≠ 0. It's ×1.2×0.8 = 0.96.", "Dec 12"]].map(([l, n, d]) => <Card key={l} className="p-4"><div className="flex flex-wrap items-center gap-2"><b className="text-[14px]">{l}</b><span className="text-[12.5px] text-ink-2">{d}</span><Button size="sm" variant="ghost" className="ml-auto">Open lesson<ChevronRight /></Button></div><p className="mt-1.5 rounded-xl bg-canvas p-3 text-[14px]">{n}</p></Card>)}</div>}
      {tab === "hl" && <Card className="grid gap-3 p-4"><p className="text-[14.5px]">"A point that lies on <mark className="rounded bg-gold-bg px-1">both lines makes both equations true</mark> — that point is the solution of the system."</p><p className="text-[12.5px] text-ink-2">Solving systems by graphing · section 4</p></Card>}
    </div>
  );
}
