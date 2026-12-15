/* Learning Center designs, student screens 08–14 (diagnostic, goals, lesson intro, lesson player, video). */
import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, Bookmark, BookOpen, Bot, Calculator, CalendarDays, Captions, Check, CheckCircle2, ChevronLeft, ChevronRight, Clock, Flag, Gauge, Highlighter, Lightbulb, LineChart, ListChecks, MessageSquare, NotebookPen, Pause, PlayCircle, Sigma, Sparkles, Target, Timer, Volume2, X } from "lucide-react";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Art, Head, Hero, Meter, Panel, PlayBadge, Ring, Row, Seg, Stat, StepNav, Tag } from "./kit";
import { DC, DesmosWorkspace } from "./math";
import { DOMAINS_S, LESSON, avg } from "./sample";

const lc = (id: string) => `/lc-design/${id}`;

/* ───────────── S08 Diagnostic intro ───────────── */
export function S08() {
  const [pick, setPick] = useState("both");
  const opts = [
    { id: "math", t: "SAT Math", n: "20 questions", m: "≈ 25 min", d: "Algebra, Advanced Math, Data and Geometry. Desmos available.", art: "r/r-calc.webp" },
    { id: "rw", t: "Reading and Writing", n: "20 questions", m: "≈ 20 min", d: "All four R&W domains with short passages.", art: "r/r-read.webp" },
    { id: "both", t: "Full diagnostic", n: "40 questions", m: "≈ 45 min", d: "Recommended. Builds the most accurate Smart Path.", art: "r/r-target.webp" },
  ];
  return (
    <div className="grid gap-5">
      <Hero title="Find your starting point" sub="A short adaptive diagnostic estimates your level in every domain, so the Learning Center can skip what you know and focus on what you need." art="r/r-think.webp" />
      <div className="grid gap-3 md:grid-cols-3">{opts.map((o) => (
        <button key={o.id} onClick={() => setPick(o.id)} aria-pressed={pick === o.id} className={cn("relative grid min-w-0 gap-2 rounded-[22px] border-2 bg-surface p-5 text-left transition", pick === o.id ? "border-green shadow-lg" : "border-line hover:border-green/40")}>
          {o.id === "both" && <Tag className="absolute right-4 top-4">Recommended</Tag>}
          <Art src={o.art} className="h-20 w-auto justify-self-start" />
          <b className="font-display text-[18px]">{o.t}</b>
          <span className="flex gap-3 text-[13px] text-ink-2"><span className="flex items-center gap-1"><ListChecks className="size-4" />{o.n}</span><span className="flex items-center gap-1"><Clock className="size-4" />{o.m}</span></span>
          <span className="text-[13.5px] text-ink-2">{o.d}</span>
          <span className={cn("mt-1 grid size-6 place-items-center rounded-full border-2", pick === o.id ? "border-green bg-green text-white" : "border-line")}>{pick === o.id && <Check className="size-3.5" />}</span>
        </button>))}</div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="How it works" icon={<Gauge />}>
          <ul className="grid gap-2.5 text-[14px]">{["Questions adapt: a correct answer brings a harder question next.", "No penalty for wrong answers — guess if you're unsure.", "You can pause and finish later; progress is saved.", "Results never affect your XP or leaderboard rank."].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-green" />{t}</li>)}</ul>
        </Panel>
        <Panel title="You'll get" icon={<Sparkles />}>
          <div className="grid gap-2"><Row icon={<Target />} title="An estimated level for all 8 domains" /><Row icon={<LineChart />} title="Your strongest and weakest skills" tone="blue" /><Row icon={<CalendarDays />} title="A personal Smart Path to your test date" tone="gold" /></div>
        </Panel>
      </div>
      <div className="flex flex-wrap items-center gap-3"><Button asChild size="lg" className="rounded-full"><Link to={lc("S09")}>Set my goals first<ArrowRight /></Link></Button><Button asChild size="lg" variant="outline" className="rounded-full"><Link to={lc("S10")}>Start diagnostic now</Link></Button></div>
    </div>
  );
}

/* ───────────── S09 Learning goals ───────────── */
export function S09() {
  const [score, setScore] = useState(1450), [mins, setMins] = useState(45);
  const [focus, setFocus] = useState<string[]>(["math"]);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const [on, setOn] = useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Sat"]);
  const tog = (a: string[], v: string) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);
  return (
    <div className="grid gap-5">
      <Head title="Set your learning goals" sub="We use these to size your Smart Path. You can change them anytime in Study Plan." crumbs={["Learning Center", "Diagnostic", "Goals"]} art="r/r-target.webp" />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 gap-5">
          <Panel title="Target score" icon={<Target />}>
            <div className="flex items-end gap-3"><b className="font-display text-[44px] leading-none tabular-nums text-green-ink">{score}</b><span className="pb-1 text-ink-2">/ 1600</span></div>
            <input type="range" min={1000} max={1600} step={10} value={score} onChange={(e) => setScore(+e.target.value)} className="mt-4 w-full accent-[#078443]" aria-label="Target score" />
            <div className="mt-1 flex justify-between text-[12px] text-ink-2"><span>1000</span><span>1300</span><span>1600</span></div>
          </Panel>
          <Panel title="Test date" icon={<CalendarDays />}>
            <div className="flex flex-wrap gap-2">{["Mar 14", "May 2", "Jun 6", "Not booked yet"].map((d, k) => <button key={d} className={cn("h-11 rounded-xl border px-4 text-[14px] font-semibold", k === 0 ? "border-green bg-mint text-green-ink" : "border-line")}>{d}</button>)}</div>
          </Panel>
          <Panel title="Study days and time" icon={<Clock />}>
            <div className="flex flex-wrap gap-2">{days.map((d) => <button key={d} onClick={() => setOn(tog(on, d))} aria-pressed={on.includes(d)} className={cn("size-12 rounded-xl border text-[13px] font-bold", on.includes(d) ? "border-green bg-green text-white" : "border-line")}>{d}</button>)}</div>
            <div className="mt-4 flex flex-wrap gap-2">{[20, 30, 45, 60, 90].map((m) => <button key={m} onClick={() => setMins(m)} className={cn("h-10 rounded-full border px-4 text-[14px]", mins === m ? "border-green bg-mint font-bold text-green-ink" : "border-line")}>{m} min</button>)}</div>
          </Panel>
          <Panel title="Focus" icon={<Sparkles />}>
            <div className="grid gap-2 sm:grid-cols-3">{[["math", "More Math"], ["rw", "More Reading & Writing"], ["bal", "Balanced"]].map(([k, l]) => <button key={k} onClick={() => setFocus([k])} className={cn("rounded-2xl border p-4 text-left text-[14px] font-semibold", focus.includes(k) ? "border-green bg-mint/60" : "border-line")}>{l}</button>)}</div>
          </Panel>
        </div>
        <Card className="h-fit min-w-0 p-5 lg:sticky lg:top-24">
          <h2 className="font-display text-[17px] font-extrabold">Your plan at a glance</h2>
          <div className="mt-4 grid gap-3 text-[14px]">
            {[["Target", `${score}`], ["Test date", "Mar 14 · 89 days"], ["Study days", `${on.length} per week`], ["Daily time", `${mins} min`], ["Weekly total", `${Math.round((on.length * mins) / 6) / 10} h`]].map(([k, v]) => <div key={k} className="flex justify-between gap-3 border-b border-line pb-2"><span className="text-ink-2">{k}</span><b>{v}</b></div>)}
          </div>
          {on.length * mins < 150 && <p className="mt-3 flex items-start gap-2 rounded-xl bg-warn-bg px-3 py-2 text-[13px]"><AlertTriangle className="mt-0.5 size-4 shrink-0" />Less than 2.5 hours a week may not be enough for a large score gain.</p>}
          <Button asChild className="mt-4 w-full rounded-full"><Link to={lc("S10")}>Save and start diagnostic</Link></Button>
        </Card>
      </div>
    </div>
  );
}

/* ───────────── S10 Diagnostic workspace ───────────── */
export function S10() {
  const [sel, setSel] = useState<number | null>(null), [calc, setCalc] = useState(false), [flag, setFlag] = useState(false);
  const ch = ["\\(15\\)", "\\(25\\)", "\\(30\\)", "\\(35\\)"];
  return (
    <div className="grid gap-4">
      <div className="flex min-w-0 flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
        <h1 className="sr-only">Diagnostic workspace</h1><b className="mr-auto">Diagnostic · Math</b>
        <span className="flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 font-mono text-[14px] tabular-nums"><Timer className="size-4" />18:42</span>
        <Button size="sm" variant={calc ? "default" : "outline"} className="rounded-full" onClick={() => setCalc(!calc)} aria-pressed={calc}><Calculator />Desmos</Button>
        <Button size="sm" variant="outline" className="rounded-full"><Pause />Pause</Button>
      </div>
      <div className="flex items-center gap-3"><span className="text-[13px] text-ink-2">Question 7 of 20</span><Meter v={35} tone="blue" className="flex-1" /></div>
      <div className={cn("grid min-w-0 gap-4", calc && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]")}>
        <Card className="min-w-0 p-6 max-sm:p-4">
          <div className="mb-4 flex items-center gap-2"><span className="grid h-8 min-w-8 place-items-center rounded-md bg-ink px-2 text-[14px] font-bold text-surface">7</span><button onClick={() => setFlag(!flag)} className={cn("flex items-center gap-1.5 text-[13px] font-semibold", flag ? "text-err" : "text-ink-2")}><Flag className={cn("size-4", flag && "fill-current")} />Mark for review</button><Tag tone="gray" className="ml-auto">Algebra</Tag></div>
          <MathText as="p" className="text-[17px] leading-relaxed" text="If \(3x + 5 = 20\), what is the value of \(6x\)? (sample)" />
          <div className="mt-5 grid gap-2.5">{ch.map((c, k) => (
            <button key={k} onClick={() => setSel(k)} className={cn("flex min-w-0 items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition", sel === k ? "border-[#324DC7] bg-[#EDF0FC] dark:bg-[#1d2c44]" : "border-line hover:border-ink-2/40")}>
              <span className={cn("grid size-8 shrink-0 place-items-center rounded-full border-2 text-[14px] font-bold", sel === k ? "border-[#324DC7] bg-[#324DC7] text-white" : "border-ink-2/50")}>{"ABCD"[k]}</span><MathText text={c} />
            </button>))}</div>
          <StepNav back="Back" next="Next" />
        </Card>
        {calc && <DesmosWorkspace id="lc-diag" exprs={[]} height={460} title="Desmos calculator" />}
      </div>
      <p className="text-center text-[12.5px] text-ink-2">Hints and explanations are turned off during the diagnostic so your level estimate stays accurate.</p>
    </div>
  );
}

/* ───────────── S11 Diagnostic results ───────────── */
export function S11() {
  return (
    <div className="grid gap-5">
      <Hero tone="mint" title="Your diagnostic results" sub="An estimate from 40 adaptive questions. It will sharpen as you complete lessons and checks." art="r/r-medal.webp">
        <div className="flex flex-wrap gap-3">{[["Estimated score", "1280–1340"], ["Math", "650–690"], ["Reading & Writing", "620–660"]].map(([k, v]) => <div key={k} className="rounded-2xl bg-surface px-4 py-3 shadow-sm"><b className="block font-display text-[22px]">{v}</b><span className="text-[12.5px] text-ink-2">{k} · sample</span></div>)}</div>
      </Hero>
      <Panel title="Level by domain" icon={<Gauge />}>
        <div className="grid gap-3 md:grid-cols-2">{DOMAINS_S.map((d) => { const v = avg(d); return (
          <div key={d.id} className="flex min-w-0 items-center gap-3 rounded-2xl border border-line p-3">
            <Art src={d.icon} className="size-10 shrink-0" />
            <div className="min-w-0 flex-1"><div className="flex justify-between gap-2 text-[14px]"><b className="truncate">{d.name}</b><b className="tabular-nums">{v}%</b></div><Meter v={v} className="mt-1.5" /></div>
          </div>); })}</div>
      </Panel>
      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="Strengths" icon={<CheckCircle2 />}><div className="grid gap-2"><Row icon={<Check />} title="Linear equations in one variable" meta="Correct on all 3 hard questions" /><Row icon={<Check />} title="Central ideas and details" meta="Fast and accurate" /></div></Panel>
        <Panel title="Focus areas" icon={<Target />}><div className="grid gap-2"><Row icon={<AlertTriangle />} title="Circles" meta="0 of 2 correct" tone="gold" /><Row icon={<AlertTriangle />} title="Evaluating statistical claims" meta="Took 2× the average time" tone="gold" /></div></Panel>
      </div>
      <Card className="flex min-w-0 flex-wrap items-center gap-4 border-green/40 bg-mint/40 p-5">
        <Art src="r/r-plan.webp" className="h-20 w-auto" />
        <div className="min-w-0 flex-1"><b className="font-display text-[18px]">Your Smart Path is ready</b><p className="text-[14px] text-ink-2">It starts with Systems of equations and Circles, and fits 45 minutes a day.</p></div>
        <Button asChild className="rounded-full"><Link to={lc("S07")}>See my path<ArrowRight /></Link></Button>
      </Card>
    </div>
  );
}

/* ───────────── S12 Skill lesson intro ───────────── */
export function S12() {
  return (
    <div className="grid gap-5">
      <Head crumbs={["Algebra", "Systems of two linear equations", "Lesson 4"]} title={LESSON.title} sub="Lesson 4 of 8 · about 25 minutes · includes an interactive Desmos graph" />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 gap-5">
          <Panel title="By the end you will be able to" icon={<Target />}>
            <ul className="grid gap-2.5">{LESSON.objectives.map((o) => <li key={o} className="flex gap-2.5 text-[14.5px]"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green" />{o}</li>)}</ul>
          </Panel>
          <Panel title="What's inside" icon={<ListChecks />}>
            <ol className="grid gap-2 sm:grid-cols-2">{LESSON.sections.map((s, k) => <li key={s} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5 text-[14px]"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-canvas text-[12px] font-bold">{k + 1}</span>{s}{k === 3 && <Tag tone="blue" className="ml-auto">Desmos</Tag>}</li>)}</ol>
          </Panel>
        </div>
        <div className="grid min-w-0 content-start gap-5">
          <Card className="grid gap-3 p-5">
            <Art src="r/r-study.webp" className="h-28 w-auto justify-self-center" />
            <div className="grid grid-cols-3 gap-2 text-center text-[12.5px]">{[["25 min", "Length"], ["Core", "Level"], ["+40", "XP"]].map(([v, k]) => <div key={k} className="rounded-xl bg-canvas p-2"><b className="block text-[15px]">{v}</b><span className="text-ink-2">{k}</span></div>)}</div>
            <Button asChild size="lg" className="rounded-full"><Link to={lc("S13")}><PlayCircle />Start lesson</Link></Button>
            <Button variant="outline" className="rounded-full"><Bookmark />Save for later</Button>
          </Card>
          <Panel title="You'll need" icon={<Lightbulb />}><p className="text-[13.5px] text-ink-2">Slope-intercept form (<MathText text="\(y = mx + b\)" />) and substitution. Review <Link to={lc("S05")} className="font-semibold text-green-ink underline">Linear functions</Link> if those feel shaky.</p></Panel>
        </div>
      </div>
    </div>
  );
}

/* ───────────── S13 Lesson player ───────────── */
export function S13() {
  const [sec, setSec] = useState(3), [side, setSide] = useState<"ai" | "notes">("ai"), [nav, setNav] = useState(true);
  return (
    <div className="grid gap-4">
      <div className="flex min-w-0 flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2">
        <Button size="sm" variant="ghost" onClick={() => setNav(!nav)} aria-pressed={nav}><ListChecks />Sections</Button>
        <h1 className="mr-auto min-w-0 truncate text-[14.5px] font-bold">{LESSON.title}</h1>
        <span className="hidden text-[13px] text-ink-2 sm:inline">Section {sec + 1} of {LESSON.sections.length}</span>
        <Meter v={((sec + 1) / LESSON.sections.length) * 100} className="w-24" />
      </div>
      <div className={cn("grid min-w-0 gap-4", nav ? "xl:grid-cols-[230px_minmax(0,1fr)_320px]" : "xl:grid-cols-[minmax(0,1fr)_320px]")}>
        {nav && (
          <nav aria-label="Lesson sections" className="min-w-0">
            <ol className="flex gap-2 overflow-x-auto pb-1 xl:grid xl:overflow-visible">{LESSON.sections.map((s, k) => (
              <li key={s} className="shrink-0"><button onClick={() => setSec(k)} aria-current={k === sec ? "step" : undefined} className={cn("flex w-full items-center gap-2.5 whitespace-nowrap rounded-xl px-3 py-2.5 text-left text-[14px] xl:whitespace-normal", k === sec ? "bg-green font-semibold text-white" : k < sec ? "text-ink" : "text-ink-2 hover:bg-canvas")}>
                <span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold", k === sec ? "bg-white/20" : k < sec ? "bg-mint text-green-ink" : "bg-canvas")}>{k < sec ? <Check className="size-3.5" /> : k + 1}</span>{s}
              </button></li>))}</ol>
          </nav>
        )}
        <Card className="min-w-0 p-6 max-sm:p-4">
          <Tag tone="blue">Section 4 · See it in Desmos</Tag>
          <h2 className="mt-2 font-display text-[22px] font-extrabold">The solution is where the lines cross</h2>
          <p className="mt-3 text-[15.5px] leading-relaxed">Each linear equation is a line. A point lies on a line exactly when its coordinates make that equation true. So a point that lies on <b>both</b> lines makes <b>both</b> equations true — that point is the solution of the system.</p>
          <div className="my-4 rounded-2xl bg-canvas p-4"><MathText as="div" className="text-[17px]" text="\(\begin{cases} y = 2x + 1 \\ x + y = 7 \end{cases}\)" /></div>
          <DesmosWorkspace id="lc-lesson-sys" showList={false} exprs={[{ id: "l1", latex: "y=2x+1", color: DC.GREEN }, { id: "l2", latex: "x+y=7", color: DC.BLUE }, { id: "p", latex: "(2,5)", color: DC.PURPLE }]} bounds={{ left: -3, right: 8, bottom: -2, top: 10 }} height={340}
            note={<span className="flex gap-2"><Lightbulb className="size-4 shrink-0 text-gold" />Click the purple point: Desmos shows (2, 5). Now check it algebraically: 5 = 2(2) + 1 ✓ and 2 + 5 = 7 ✓.</span>} />
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold-bg/50 p-4 text-[14px]"><AlertTriangle className="mt-0.5 size-5 shrink-0 text-gold-ink" /><span><b>SAT tip.</b> If the intersection looks like (2.33, 4.67), the exact answer is probably a fraction — solve algebraically to choose between 7/3 and 2.3.</span></div>
          <div className="mt-5"><StepNav back="Previous section" next="Next section" mid={<Button size="sm" variant="ghost"><Bookmark />Save</Button>} /></div>
        </Card>
        <Card className="flex min-w-0 flex-col p-0">
          <div className="border-b border-line p-2"><Seg value={side} onChange={setSide} className="w-full" items={[["ai", <><Bot />AI Tutor</>], ["notes", <><NotebookPen />Notes</>]]} /></div>
          {side === "ai" ? (
            <div className="grid gap-3 p-4">
              <p className="rounded-2xl rounded-tl-sm bg-mint/60 p-3 text-[14px]">I can explain any step of this section. What would help?</p>
              {["Why is the intersection the solution?", "Show me substitution again", "When should I use Desmos instead?", "Give me a similar example"].map((q) => <button key={q} className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-left text-[13.5px] hover:border-green/50"><MessageSquare className="size-4 shrink-0 text-green-ink" />{q}</button>)}
              <p className="text-[12px] text-ink-2">Uses the existing SAT1600 AI Tutor. Preview only.</p>
            </div>
          ) : (
            <div className="grid gap-3 p-4">
              <Textarea rows={6} placeholder="Write a note for this section…" defaultValue="Intersection = solution. Always check in BOTH equations." />
              <div className="flex flex-wrap gap-2"><Tag tone="gold"><Highlighter />2 highlights</Tag><Tag tone="gray">Saved 1 min ago</Tag></div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

/* ───────────── S14 Video lesson ───────────── */
export function S14() {
  const ch = [["0:00", "Why systems?"], ["1:45", "Substitution"], ["4:20", "Graphing in Desmos"], ["7:05", "No solution and infinite solutions"], ["9:30", "SAT practice question"]];
  const [cc, setCc] = useState(true);
  return (
    <div className="grid gap-5">
      <Head crumbs={["Algebra", "Systems of two linear equations"]} title="Video: Systems of equations in 11 minutes" />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 gap-4">
          <div className="relative grid aspect-video min-w-0 place-items-center overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#06452F,#0b2b20)]">
            <MathText className="absolute left-6 top-6 text-[22px] text-white/80" text="\(y = 2x + 1\)" />
            <MathText className="absolute bottom-16 right-8 text-[22px] text-white/80" text="\(x + y = 7\)" />
            <PlayBadge />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-black/50 px-4 py-2.5 text-white">
              <PlayCircle className="size-5" /><span className="font-mono text-[13px]">4:21 / 11:02</span>
              <div className="h-1.5 flex-1 rounded-full bg-white/25"><div className="h-full w-[39%] rounded-full bg-[#4ade80]" /></div>
              <button onClick={() => setCc(!cc)} aria-pressed={cc} aria-label="Captions"><Captions className={cn("size-5", !cc && "opacity-50")} /></button><Volume2 className="size-5" /><span className="text-[13px]">1×</span>
            </div>
          </div>
          <Panel title="Transcript" icon={<Captions />}>
            <div className="grid max-h-56 gap-2 overflow-y-auto pr-1 text-[14px]">{[["4:12", "Now let's type both equations into Desmos."], ["4:20", "Look where the green and blue lines meet — click that point."], ["4:31", "Desmos says (2, 5). But don't stop there: plug it back into both equations."], ["4:45", "Five equals two times two plus one. Two plus five is seven. Both work."]].map(([t, x], k) => <p key={t} className={cn("flex gap-3 rounded-lg px-2 py-1", k === 1 && "bg-mint/60")}><span className="font-mono text-[12.5px] text-green-ink">{t}</span>{x}</p>)}</div>
          </Panel>
        </div>
        <div className="grid min-w-0 content-start gap-5">
          <Panel title="Chapters" icon={<ListChecks />}>
            <ol className="grid gap-1.5">{ch.map(([t, n], k) => <li key={t}><button className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[14px]", k === 2 ? "bg-mint font-semibold text-green-ink" : "hover:bg-canvas")}><span className="font-mono text-[12.5px] text-ink-2">{t}</span>{n}{k < 2 && <Check className="ml-auto size-4 text-green" />}</button></li>)}</ol>
          </Panel>
          <Panel title="My notes" icon={<NotebookPen />}>
            <div className="grid gap-2 text-[13.5px]"><p className="rounded-xl bg-canvas p-2.5"><span className="font-mono text-green-ink">2:10</span> Substitute the expression for y, not the number.</p></div>
            <Textarea rows={3} placeholder="Add a note at 4:21…" className="mt-2" />
          </Panel>
          <Card className="flex items-center gap-3 p-4"><Sigma className="size-5 text-green-ink" /><span className="flex-1 text-[14px]">Practice right after the video</span><Button asChild size="sm" className="rounded-full"><Link to={lc("S18")}>Go<ChevronRight /></Link></Button></Card>
        </div>
      </div>
      <div className="flex justify-between gap-2"><Button variant="outline" className="rounded-full"><ChevronLeft />Previous lesson</Button><Button variant="outline" className="rounded-full"><X />Exit</Button></div>
    </div>
  );
}
