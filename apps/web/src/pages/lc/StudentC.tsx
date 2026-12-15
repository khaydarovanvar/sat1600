/* Learning Center designs, student screens 15–21 (interactive example, worked examples, formulas, guided practice, knowledge check). */
import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, Ban, BookOpen, Brain, Calculator, Check, CheckCircle2, ChevronRight, Clock, Eye, Flag, Lightbulb, LineChart, ListChecks, Lock, RotateCcw, Search, ShieldCheck, Sigma, Sparkles, Target, Timer, TrendingUp, XCircle } from "lucide-react";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Art, Head, Hero, Meter, Panel, Ring, Row, Seg, Stat, StepNav, Tag } from "./kit";
import { DC, DesmosWorkspace, ExploreDesmos, SliderExplorer, SplitSolution, SYSTEM_STEPS } from "./math";

const lc = (id: string) => `/lc-design/${id}`;

/* ───────────── S15 Interactive example ───────────── */
export function S15() {
  return (
    <div className="grid gap-5">
      <Head crumbs={["Algebra", "Linear functions", "Interactive example"]} title="Explore y = mx + b" sub="Move the sliders and watch the line. Then complete the challenges — they turn green when your line is right." art="r/r-idea.webp" />
      <SliderExplorer id="lc-slider" />
      <div className="grid gap-4 md:grid-cols-3">
        {[["m is the slope", "How much y changes when x goes up by 1. Positive rises, negative falls, zero is flat."], ["b is the y-intercept", "Where the line crosses the y-axis: the point (0, b)."], ["Parallel lines", "Same slope, different intercept. They never meet — so a system of them has no solution."]].map(([t, b]) => (
          <Card key={t} className="p-4"><b className="flex items-center gap-2"><Lightbulb className="size-4 text-gold" />{t}</b><p className="mt-1 text-[13.5px] text-ink-2">{b}</p></Card>))}
      </div>
      <Card className="flex min-w-0 flex-wrap items-center gap-3 border-[#2563EB]/30 bg-[#EEF3FF] p-4 dark:bg-[#1d2c44]"><Sparkles className="size-5 text-[#2563EB]" /><p className="min-w-0 flex-1 text-[14px]">Exploring builds intuition but does not change your mastery. Try the guided practice to show what you learned.</p><Button asChild size="sm" className="rounded-full"><Link to={lc("S18")}>Guided practice<ArrowRight /></Link></Button></Card>
    </div>
  );
}

/* ───────────── S16 Worked examples ───────────── */
export function S16() {
  const [ex, setEx] = useState(0);
  return (
    <div className="grid gap-5">
      <Head crumbs={["Algebra", "Systems of two linear equations", "Worked examples"]} title="Worked example: solve a system" sub="Choose how you want to see it. Every algebra step updates the graph, so you see what each step means." />
      <div className="flex flex-wrap gap-2">{["Example 1 · Substitution", "Example 2 · Elimination", "Example 3 · Word problem"].map((t, k) => <button key={t} onClick={() => setEx(k)} className={cn("h-10 rounded-full border px-4 text-[14px] font-semibold", ex === k ? "border-green bg-mint text-green-ink" : "border-line")}>{t}</button>)}</div>
      <Card className="min-w-0 p-5 max-sm:p-4">
        <p className="mb-4 text-[15.5px]">Solve the system:</p>
        <MathText as="div" className="mb-5 text-[18px]" text="\(\begin{cases} y = 2x + 1 \\ x + y = 7 \end{cases}\)" />
        <SplitSolution id="lc-worked" steps={SYSTEM_STEPS} bounds={{ left: -3, right: 8, bottom: -2, top: 10 }}
          verify={<span className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green" /><span><b>Verified two ways.</b> Algebra gives exactly (2, 5) and the Desmos intersection matches. On the SAT, trust the algebra for exact values and use the graph to catch mistakes.</span></span>} />
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="When to use which" icon={<Brain />}>
          <ul className="grid gap-2 text-[14px]"><li className="flex gap-2"><Sigma className="mt-0.5 size-4 shrink-0 text-green" /><span><b>Algebra</b> — small integers, "exact value" questions, or when the calculator isn't allowed.</span></li><li className="flex gap-2"><LineChart className="mt-0.5 size-4 shrink-0 text-[#2563EB]" /><span><b>Desmos</b> — messy decimals, "how many solutions", or to check your algebra.</span></li><li className="flex gap-2"><Sparkles className="mt-0.5 size-4 shrink-0 text-gold" /><span><b>Both</b> — solve by algebra, verify with the graph in 20 seconds.</span></li></ul>
        </Panel>
        <Panel title="Common mistakes" icon={<AlertTriangle />}>
          <ul className="grid gap-2 text-[14px]">{["Substituting x = 2 but forgetting to find y.", "Typing x + y = 7 as y = x + 7 in Desmos.", "Reading (2.33, 4.67) as the exact answer."].map((t) => <li key={t} className="flex gap-2"><XCircle className="mt-0.5 size-4 shrink-0 text-err" />{t}</li>)}</ul>
        </Panel>
      </div>
    </div>
  );
}

/* ───────────── S17 Formula & concept library ───────────── */
const FORMULAS = [
  { t: "Slope", tex: "m = \\dfrac{y_2 - y_1}{x_2 - x_1}", d: "Algebra", ex: [{ id: "l", latex: "y=\\frac{3}{2}x-1", color: DC.GREEN }, { id: "a", latex: "(2,2)", color: DC.PURPLE }, { id: "b", latex: "(4,5)", color: DC.PURPLE }] },
  { t: "Slope-intercept form", tex: "y = mx + b", d: "Algebra", ex: [{ id: "l", latex: "y=mx+b", color: DC.GREEN }, { id: "m", latex: "m=2" }, { id: "b", latex: "b=1" }] },
  { t: "Vertex form", tex: "y = a(x - h)^2 + k", d: "Advanced Math", ex: [{ id: "q", latex: "y=a(x-h)^2+k", color: DC.GREEN }, { id: "a", latex: "a=1" }, { id: "h", latex: "h=2" }, { id: "k", latex: "k=-3" }] },
  { t: "Quadratic formula", tex: "x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}", d: "Advanced Math", ex: [{ id: "q", latex: "y=x^2-2x-3", color: DC.GREEN }] },
  { t: "Exponential growth", tex: "y = a(1 + r)^t", d: "Advanced Math", ex: [{ id: "e", latex: "y=100(1.05)^x", color: DC.GREEN }] },
  { t: "Circle equation", tex: "(x - h)^2 + (y - k)^2 = r^2", d: "Geometry", ex: [{ id: "c", latex: "(x-1)^2+(y+2)^2=9", color: DC.GREEN }] },
  { t: "Pythagorean theorem", tex: "a^2 + b^2 = c^2", d: "Geometry", ex: null },
  { t: "Percent change", tex: "\\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\%", d: "Data", ex: null },
];
export function S17() {
  const [q, setQ] = useState(""), [d, setD] = useState("All");
  const list = FORMULAS.filter((f) => (d === "All" || f.d === d) && f.t.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="grid gap-5">
      <Head title="Formula & concept library" sub="Every formula you need, with when to use it. Graphable formulas open straight in Desmos with sliders." crumbs={["Learning Center", "Library"]} art="r/r-books.webp" />
      <Card className="flex min-w-0 flex-wrap items-center gap-3 p-3">
        <div className="relative min-w-[200px] flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search formulas" className="h-10 rounded-xl pl-9" /></div>
        <Seg value={d} onChange={setD} items={["All", "Algebra", "Advanced Math", "Geometry", "Data"].map((x) => [x, x] as [string, string])} />
      </Card>
      <p className="flex items-center gap-2 text-[13px] text-ink-2"><BookOpen className="size-4" />Formulas marked "On reference sheet" are given to you on test day.</p>
      <div className="grid gap-4 md:grid-cols-2">{list.map((f, k) => (
        <Card key={f.t} className="flex min-w-0 flex-col gap-3 p-5">
          <div className="flex flex-wrap items-center gap-2"><b className="font-display text-[16px]">{f.t}</b><Tag tone="gray">{f.d}</Tag>{(f.d === "Geometry") && <Tag tone="mint">On reference sheet</Tag>}</div>
          <div className="overflow-x-auto rounded-xl bg-canvas px-4 py-3"><MathText className="text-[19px]" text={`\\(${f.tex}\\)`} /></div>
          {f.ex ? <ExploreDesmos id={`lc-f-${k}`} exprs={f.ex} bounds={{ left: -6, right: 8, bottom: -6, top: 8 }} /> : <p className="text-[13px] text-ink-2">Best learned with numbers, not a graph. See the worked examples.</p>}
        </Card>))}</div>
      {!list.length && <Card className="p-8 text-center text-ink-2">No formulas match.</Card>}
    </div>
  );
}

/* ───────────── S18 Guided practice ───────────── */
export function S18() {
  const [mode, setMode] = useState<"none" | "solo" | "desmos">("none"), [hint, setHint] = useState(0), [sel, setSel] = useState<number | null>(null), [checked, setChecked] = useState(false);
  const hints = ["Rewrite the second equation as y = … so both start with y.", "Set the right sides equal: 3x − 2 = −x + 10.", "Solve for x, then substitute into either equation for y."];
  const ch = ["\\((3, 7)\\)", "\\((2, 4)\\)", "\\((4, 6)\\)", "\\((3, 5)\\)"]; const right = 0;
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-3"><Head title="Guided practice" sub="Systems of two linear equations · question 3 of 8" className="flex-1" /><Meter v={37} className="w-40" /></div>
      <div className={cn("grid min-w-0 gap-4", mode === "desmos" && "lg:grid-cols-2")}>
        <Card className="min-w-0 p-6 max-sm:p-4">
          <MathText as="p" className="text-[17px] leading-relaxed" text="What is the solution \((x, y)\) to the system \(y = 3x - 2\) and \(x + y = 10\)? (sample)" />
          {mode === "none" && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button onClick={() => setMode("solo")} className="rounded-2xl border-2 border-line p-4 text-left hover:border-green"><Sigma className="size-6 text-green" /><b className="mt-2 block">Solve without Desmos</b><span className="text-[13px] text-ink-2">Practise the algebra. Counts fully toward mastery.</span></button>
              <button onClick={() => setMode("desmos")} className="rounded-2xl border-2 border-line p-4 text-left hover:border-[#2563EB]"><LineChart className="size-6 text-[#2563EB]" /><b className="mt-2 block">Explore with Desmos</b><span className="text-[13px] text-ink-2">Graph it to see the answer, then explain it.</span></button>
            </div>
          )}
          {mode !== "none" && <>
            <div className="mt-5 grid gap-2.5">{ch.map((c, k) => (
              <button key={k} onClick={() => !checked && setSel(k)} className={cn("flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left", checked && k === right ? "border-green bg-mint/60" : checked && sel === k ? "border-err bg-err-bg" : sel === k ? "border-green" : "border-line")}>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-current text-[14px] font-bold">{"ABCD"[k]}</span><MathText text={c} />{checked && k === right && <Check className="ml-auto size-5 text-green" />}
              </button>))}</div>
            {hint > 0 && <ol className="mt-4 grid gap-2">{hints.slice(0, hint).map((h, k) => <li key={h} className="flex gap-2 rounded-xl bg-gold-bg/60 px-3 py-2 text-[14px]"><Lightbulb className="mt-0.5 size-4 shrink-0 text-gold-ink" /><span><b>Hint {k + 1}.</b> {h}</span></li>)}</ol>}
            {checked && <div className={cn("mt-4 rounded-2xl p-4 text-[14px]", sel === right ? "bg-mint/60" : "bg-err-bg")}><b>{sel === right ? "Correct!" : "Not quite."}</b> <MathText text="Substitute: \(x + (3x - 2) = 10 \Rightarrow 4x = 12 \Rightarrow x = 3\), so \(y = 7\)." />{mode === "desmos" && <p className="mt-1 text-ink-2">You used Desmos — this question counts as practice, not mastery evidence.</p>}</div>}
            <div className="mt-5 flex flex-wrap gap-2">
              <Button variant="outline" className="rounded-full" disabled={hint >= hints.length || checked} onClick={() => setHint(hint + 1)}><Lightbulb />Hint {hint < hints.length && `(${hint + 1}/${hints.length})`}</Button>
              {!checked ? <Button className="rounded-full" disabled={sel === null} onClick={() => setChecked(true)}>Check answer</Button> : <Button className="rounded-full">Next question<ArrowRight /></Button>}
              <Button variant="ghost" className="rounded-full" onClick={() => { setMode("none"); setSel(null); setChecked(false); setHint(0); }}><RotateCcw />Reset</Button>
            </div>
          </>}
        </Card>
        {mode === "desmos" && <DesmosWorkspace id="lc-guided" exprs={[{ id: "a", latex: "y=3x-2", color: DC.GREEN }, { id: "b", latex: "x+y=10", color: DC.BLUE }]} bounds={{ left: -2, right: 8, bottom: -3, top: 12 }} height={440} note="Click the intersection, then confirm the exact values in both equations." />}
      </div>
      <p className="flex items-center gap-2 text-[13px] text-ink-2"><ShieldCheck className="size-4" />Hints lower this question's mastery credit. Opening Desmos never awards mastery on its own.</p>
    </div>
  );
}

/* ───────────── S19 Knowledge check intro ───────────── */
export function S19() {
  return (
    <div className="grid gap-5">
      <Hero tone="mint" title="Knowledge check: Systems of equations" sub="10 questions to show what you've learned. Pass with 80% to reach Proficient and unlock Linear inequalities." art="r/r-check.webp" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={<ListChecks />} v="10" k="Questions" /><Stat icon={<Clock />} v="15 min" k="Time limit" tone="blue" /><Stat icon={<Target />} v="80%" k="To pass" tone="gold" /><Stat icon={<RotateCcw />} v="24 h" k="Before a retake" />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="Rules" icon={<ShieldCheck />}>
          <ul className="grid gap-2.5 text-[14px]">{["No hints or AI Tutor during the check.", "You can flag and come back to questions.", "Results and explanations appear at the end."].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-green" />{t}</li>)}</ul>
        </Panel>
        <Panel title="Calculator policy" icon={<Calculator />}>
          <div className="grid gap-2"><Row icon={<LineChart />} title="Questions 1–7: Desmos allowed" meta="Like the real SAT Math module" tone="blue" /><Row icon={<Ban />} title="Questions 8–10: no calculator" meta="Desmos is hidden — tests the algebra itself" tone="gray" /></div>
        </Panel>
      </div>
      <Card className="flex min-w-0 flex-wrap items-center gap-4 p-5"><TrendingUp className="size-6 text-green" /><p className="min-w-0 flex-1 text-[14px]"><b>Mastery impact:</b> your current Systems mastery is 47% (sample). A pass moves it to at least 80%.</p><Button asChild size="lg" className="rounded-full"><Link to={lc("S20")}>Start check<ArrowRight /></Link></Button></Card>
    </div>
  );
}

/* ───────────── S20 Knowledge check workspace ───────────── */
export function S20() {
  const [q, setQ] = useState(8), [calc, setCalc] = useState(false), [ans, setAns] = useState<Record<number, number>>({ 1: 0, 2: 2, 3: 1, 4: 3, 5: 0, 6: 2, 7: 1 }), [flags] = useState([4]);
  const noCalc = q >= 8;
  return (
    <div className="grid gap-4">
      <div className="flex min-w-0 flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
        <h1 className="mr-auto text-[15px] font-bold">Knowledge check · Systems</h1>
        <span className="flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 font-mono text-[14px] tabular-nums"><Timer className="size-4" />06:14</span>
        {noCalc ? <Tag tone="gray"><Ban />No calculator</Tag> : <Button size="sm" variant={calc ? "default" : "outline"} className="rounded-full" onClick={() => setCalc(!calc)}><Calculator />Desmos</Button>}
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-1">{Array.from({ length: 10 }, (_, k) => k + 1).map((n) => (
        <button key={n} onClick={() => setQ(n)} className={cn("relative grid size-10 shrink-0 place-items-center rounded-lg border-2 text-[14px] font-bold", n === q ? "border-ink bg-ink text-surface" : ans[n] !== undefined ? "border-[#324DC7] bg-[#EDF0FC] text-[#324DC7] dark:bg-[#1d2c44]" : "border-dashed border-ink-2/50")}>{n}{flags.includes(n) && <Flag className="absolute -right-1 -top-1 size-3.5 fill-err text-err" />}</button>))}</div>
      <div className={cn("grid min-w-0 gap-4", calc && !noCalc && "lg:grid-cols-2")}>
        <Card className="min-w-0 p-6 max-sm:p-4">
          {noCalc && <p className="mb-4 flex items-center gap-2 rounded-xl bg-canvas px-3 py-2 text-[13px] text-ink-2"><Lock className="size-4" />Calculator not allowed for this question. Desmos is hidden.</p>}
          <MathText as="p" className="text-[17px] leading-relaxed" text={noCalc ? "The system \\(2x + 3y = 12\\) and \\(4x + ky = 7\\) has no solution. What is the value of \\(k\\)? (sample)" : "Which point is the solution to \\(y = -x + 4\\) and \\(y = x - 2\\)? (sample)"} />
          <div className="mt-5 grid gap-2.5">{(noCalc ? ["\\(3\\)", "\\(6\\)", "\\(-6\\)", "\\(12\\)"] : ["\\((3, 1)\\)", "\\((1, 3)\\)", "\\((2, 2)\\)", "\\((4, 0)\\)"]).map((c, k) => (
            <button key={k} onClick={() => setAns({ ...ans, [q]: k })} className={cn("flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left", ans[q] === k ? "border-[#324DC7] bg-[#EDF0FC] dark:bg-[#1d2c44]" : "border-line")}>
              <span className={cn("grid size-8 shrink-0 place-items-center rounded-full border-2 text-[14px] font-bold", ans[q] === k ? "border-[#324DC7] bg-[#324DC7] text-white" : "border-ink-2/50")}>{"ABCD"[k]}</span><MathText text={c} />
            </button>))}</div>
          <div className="mt-5"><StepNav back="Back" next={q === 10 ? "Finish" : "Next"} /></div>
        </Card>
        {calc && !noCalc && <DesmosWorkspace id="lc-kc" exprs={[]} height={440} title="Desmos calculator" />}
      </div>
    </div>
  );
}

/* ───────────── S21 Knowledge check results ───────────── */
export function S21() {
  const rows: [number, string, boolean, string][] = [[1, "Intersection from a graph", true, "0:48"], [2, "Substitution", true, "1:10"], [3, "Elimination", true, "1:32"], [4, "Word problem", false, "2:40"], [5, "Substitution", true, "0:55"], [6, "Intersection", true, "0:40"], [7, "Elimination", true, "1:05"], [8, "No-solution systems", true, "1:20"], [9, "Infinite solutions", false, "1:50"], [10, "Word problem", true, "2:05"]];
  return (
    <div className="grid gap-5">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card className="flex min-w-0 flex-wrap items-center gap-5 p-6">
          <Ring v={80} size={140} label="8 of 10" />
          <div className="min-w-0 flex-1"><Tag>Passed</Tag><h1 className="mt-2 font-display text-[26px] font-extrabold">Nice work — Systems is now Proficient</h1><p className="mt-1 text-[14px] text-ink-2">Time 13:05 · Linear inequalities is unlocked.</p></div>
        </Card>
        <Card className="grid min-w-0 gap-3 p-6">
          <b className="font-display text-[17px]">Mastery change</b>
          <div className="flex items-center gap-3 text-[14px]"><span className="w-20 text-ink-2">Before</span><Meter v={47} className="flex-1" tone="gold" /><b className="w-10 text-right">47%</b></div>
          <div className="flex items-center gap-3 text-[14px]"><span className="w-20 text-ink-2">After</span><Meter v={81} className="flex-1" /><b className="w-10 text-right">81%</b></div>
          <p className="text-[13px] text-ink-2">Sample values. Mastery comes from scored questions only.</p>
        </Card>
      </div>
      <Panel title="Question review" icon={<Eye />}>
        <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-[14px]">
          <thead><tr className="border-b border-line text-left text-[12.5px] text-ink-2"><th className="py-2 pr-3">#</th><th className="py-2 pr-3">Topic</th><th className="py-2 pr-3">Result</th><th className="py-2 pr-3">Time</th><th /></tr></thead>
          <tbody>{rows.map(([n, t, ok, tm]) => <tr key={n} className="border-b border-line/60"><td className="py-2.5 pr-3 font-bold">{n}</td><td className="pr-3">{t}</td><td className="pr-3">{ok ? <Tag><Check />Correct</Tag> : <Tag tone="err"><XCircle />Wrong</Tag>}</td><td className="pr-3 font-mono text-[13px]">{tm}</td><td className="text-right"><Button size="sm" variant="ghost">Explanation<ChevronRight /></Button></td></tr>)}</tbody>
        </table></div>
      </Panel>
      <div className="grid gap-3 md:grid-cols-3">
        <Card className="p-4"><Brain className="size-5 text-purple" /><b className="mt-2 block">Review: infinite solutions</b><p className="text-[13px] text-ink-2">You missed Q9. A 6-minute recap is added to revision.</p></Card>
        <Card className="p-4"><Sparkles className="size-5 text-gold" /><b className="mt-2 block">+60 XP</b><p className="text-[13px] text-ink-2">Added to your existing XP and streak.</p></Card>
        <Card className="flex flex-col p-4"><ArrowRight className="size-5 text-green" /><b className="mt-2 block">Next: Linear inequalities</b><Button asChild size="sm" className="mt-auto self-start rounded-full"><Link to={lc("S22")}>Continue</Link></Button></Card>
      </div>
      <Art src="r/r-medal.webp" className="mx-auto h-28 w-auto" />
    </div>
  );
}
