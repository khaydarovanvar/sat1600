/* Desmos-powered math learning blocks for the Learning Center designs. All wrap the existing DesmosCalc
 * (same key, same access switches, same offline fallback) — no second Desmos integration. */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Calculator, Eye, EyeOff, Maximize2, Minimize2, RotateCcw, Sigma, SplitSquareHorizontal, LineChart, Lightbulb, Check, AlertTriangle } from "lucide-react";
import { DesmosCalc } from "@/components/Desmos";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import type { DesmosCalculator, DesmosExpr } from "@/lib/desmos";
import { cn } from "@/lib/utils";
import { Seg, Tag } from "./kit";

export type Bounds = { left: number; right: number; bottom: number; top: number };
const GREEN = "#078443", BLUE = "#2563EB", GOLD = "#D97706", PURPLE = "#7C3AED";
export const DC = { GREEN, BLUE, GOLD, PURPLE };

/** Desmos with the lesson toolbar: reset, show/hide expression list, fullscreen. */
export function DesmosWorkspace({ id, exprs, bounds, className, height = 360, title = "Desmos graph", note, onReady, showList = true }: {
  id: string; exprs: DesmosExpr[]; bounds?: Bounds; className?: string; height?: number; title?: string; note?: ReactNode; onReady?: (c: DesmosCalculator) => void;
  /** Start with the expression list open. Off where the lesson already shows the algebra beside the graph. */ showList?: boolean;
}) {
  const calc = useRef<DesmosCalculator | null>(null);
  const [list, setList] = useState(showList), [full, setFull] = useState(false);
  const listRef = useRef(list); listRef.current = list;
  const load = useCallback((c: DesmosCalculator) => {
    calc.current = c; c.updateSettings({ expressionsCollapsed: !listRef.current }); c.setBlank(); c.setExpressions(exprs); if (bounds) c.setMathBounds(bounds); onReady?.(c);
  }, [exprs, bounds, onReady]);
  useEffect(() => { calc.current?.updateSettings({ expressionsCollapsed: !list }); }, [list]);
  useEffect(() => { const c = calc.current; if (c) setTimeout(() => c.resize(), 30); }, [full]);
  useEffect(() => {
    if (!full) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setFull(false); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [full]);
  return (
    <div className={cn("min-w-0 overflow-hidden rounded-2xl border border-line bg-surface", full && "fixed inset-3 z-[80] flex flex-col shadow-2xl", className)}>
      <div className="flex flex-wrap items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="mr-auto flex items-center gap-2 text-[14px] font-bold"><LineChart className="size-4 text-[#2563EB]" />{title}</span>
        <Button size="sm" variant="ghost" onClick={() => calc.current && load(calc.current)}><RotateCcw />Reset</Button>
        <Button size="sm" variant="ghost" onClick={() => setList((v) => !v)} aria-pressed={!list}>{list ? <EyeOff /> : <Eye />}{list ? "Hide list" : "Show list"}</Button>
        <Button size="sm" variant="ghost" onClick={() => setFull((v) => !v)} aria-label={full ? "Exit full screen" : "Full screen"}>{full ? <Minimize2 /> : <Maximize2 />}</Button>
      </div>
      <div className={cn("min-w-0", full && "flex-1")} style={full ? undefined : { height }}>
        <DesmosCalc id={id} className="h-full" onReady={load}
          fallback={<p className="p-4 text-sm text-ink-2">Desmos is unavailable right now. The algebraic solution still teaches every step.</p>} />
      </div>
      {note && <div className="border-t border-line bg-canvas px-4 py-2.5 text-[13px] text-ink-2">{note}</div>}
    </div>
  );
}

export type SolStep = { tex: string; say: string; graph: DesmosExpr[]; insight?: string };
type View = "alg" | "graph" | "split";
const VIEW_KEY = "sat1600.lc.view";
const readView = (): View => { try { const v = localStorage.getItem(VIEW_KEY); return v === "alg" || v === "graph" || v === "split" ? v : "split"; } catch { return "split"; } };

/** Algebraic Solution / Desmos Visualization / Split View; selecting a step changes the graph. */
export function SplitSolution({ id, steps, bounds, approx, verify }: { id: string; steps: SolStep[]; bounds: Bounds; approx?: boolean; verify?: ReactNode }) {
  const [view, setView] = useState<View>(readView);
  const [i, setI] = useState(0);
  const calc = useRef<DesmosCalculator | null>(null);
  const pick = (v: View) => { setView(v); try { localStorage.setItem(VIEW_KEY, v); } catch { /* private mode */ } };
  const show = useCallback((k: number) => {
    const c = calc.current; if (!c) return;
    c.setBlank(); c.setExpressions(steps.slice(0, k + 1).flatMap((s) => s.graph)); c.setMathBounds(bounds);
  }, [steps, bounds]);
  useEffect(() => { show(i); }, [i, show]);
  const ready = useCallback((c: DesmosCalculator) => { calc.current = c; show(i); }, [show]); // eslint-disable-line react-hooks/exhaustive-deps
  const cur = steps[i];

  const alg = (
    <ol className="grid min-w-0 gap-2">
      {steps.map((s, k) => (
        <li key={k}>
          <button onClick={() => setI(k)} aria-current={k === i ? "step" : undefined}
            className={cn("flex w-full min-w-0 items-start gap-3 rounded-2xl border px-3.5 py-3 text-left transition",
              k === i ? "border-green bg-mint/60 shadow-sm" : k < i ? "border-line bg-surface" : "border-line bg-surface opacity-75 hover:opacity-100")}>
            <span className={cn("grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-bold", k <= i ? "bg-green text-white" : "bg-canvas text-ink-2")}>{k < i ? <Check className="size-4" /> : k + 1}</span>
            <span className="min-w-0 flex-1">
              <MathText text={`\\(${s.tex}\\)`} className="block overflow-x-auto text-[17px]" />
              <span className="mt-1 block text-[13.5px] text-ink-2">{s.say}</span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
  const graph = (
    <div className="grid min-w-0 gap-2">
      <DesmosWorkspace id={id} exprs={steps.slice(0, i + 1).flatMap((s) => s.graph)} bounds={bounds} onReady={ready} height={380} showList={false}
        title={`Graph · step ${i + 1} of ${steps.length}`}
        note={cur.insight ? <span className="flex items-start gap-2"><Lightbulb className="mt-0.5 size-4 shrink-0 text-gold" /><span><b className="text-ink">Key insight: </b>{cur.insight}</span></span> : undefined} />
      {approx && <p className="flex items-start gap-2 rounded-xl bg-warn-bg px-3 py-2 text-[13px]"><AlertTriangle className="mt-0.5 size-4 shrink-0" />Desmos shows a decimal approximation. Confirm the exact value algebraically before you choose an answer.</p>}
    </div>
  );
  return (
    <div className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Seg value={view} onChange={pick} items={[["alg", <><Sigma />Algebraic Solution</>], ["graph", <><LineChart />Desmos Visualization</>], ["split", <><SplitSquareHorizontal />Split View</>]]} />
        <Tag tone="gray">Your choice is remembered</Tag>
      </div>
      <div className={cn("grid min-w-0 gap-4", view === "split" && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]")}>
        {view !== "graph" && alg}
        {view !== "alg" && graph}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" className="rounded-full" disabled={i === 0} onClick={() => setI(i - 1)}>Previous step</Button>
        <Button className="rounded-full" disabled={i === steps.length - 1} onClick={() => setI(i + 1)}>Next step</Button>
        <span className="text-[13px] text-ink-2">Step {i + 1} of {steps.length}</span>
      </div>
      {verify && i === steps.length - 1 && <div className="rounded-2xl border border-green/40 bg-mint/50 px-4 py-3 text-[14px]">{verify}</div>}
    </div>
  );
}

/** The sample system from the brief: y = 2x + 1 and x + y = 7 meet at (2, 5). */
export const SYSTEM_STEPS: SolStep[] = [
  { tex: "y = 2x + 1", say: "Graph the first equation. Slope 2, y-intercept 1.", graph: [{ id: "l1", latex: "y=2x+1", color: GREEN }], insight: "Every point on the green line satisfies the first equation." },
  { tex: "x + y = 7 \\;\\Rightarrow\\; y = -x + 7", say: "Rewrite the second equation in slope-intercept form and graph it.", graph: [{ id: "l2", latex: "x+y=7", color: BLUE }], insight: "Every point on the blue line satisfies the second equation." },
  { tex: "x + (2x + 1) = 7 \\;\\Rightarrow\\; 3x = 6 \\;\\Rightarrow\\; x = 2", say: "Substitute and solve. On the graph, x = 2 is where the lines cross.", graph: [{ id: "vx", latex: "x=2", color: GOLD }], insight: "Substitution finds the x-coordinate of the intersection." },
  { tex: "y = 2(2) + 1 = 5", say: "Back-substitute to find y.", graph: [{ id: "pt", latex: "(2,5)", color: PURPLE }], insight: "The intersection point (2, 5) is the only pair that satisfies both equations." },
  { tex: "(x, y) = (2, 5)", say: "Check in both equations: 5 = 2(2) + 1 and 2 + 5 = 7. ✓", graph: [], insight: "A system's solution is the intersection of its graphs." },
];

/** y = mx + b slider explorer with guided challenges. */
export function SliderExplorer({ id }: { id: string }) {
  const [m, setM] = useState(1), [b, setB] = useState(2);
  const calc = useRef<DesmosCalculator | null>(null);
  useEffect(() => { calc.current?.setExpression({ id: "line", latex: `y=${m}x+${b}`.replace("+-", "-"), color: GREEN }); calc.current?.setExpression({ id: "yi", latex: `(0,${b})`, color: PURPLE }); }, [m, b]);
  const ready = useCallback((c: DesmosCalculator) => { calc.current = c; c.setBlank(); c.setMathBounds({ left: -10, right: 10, bottom: -10, top: 10 }); c.setExpression({ id: "line", latex: `y=${m}x+${b}`, color: GREEN }); c.setExpression({ id: "yi", latex: `(0,${b})`, color: PURPLE }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const slope = m > 0 ? "rises from left to right" : m < 0 ? "falls from left to right" : "is horizontal";
  const steep = Math.abs(m) >= 3 ? "steep" : Math.abs(m) <= 0.5 && m !== 0 ? "gentle" : "moderate";
  const challenges = [
    { q: "Make the line pass through (0, −3).", ok: b === -3 },
    { q: "Make the line horizontal.", ok: m === 0 },
    { q: "Make it parallel to y = −2x + 5.", ok: m === -2 },
    { q: "Pass through (2, 7) with slope 2.", ok: m === 2 && b === 3 },
  ];
  const Sl = ({ label, v, set, min, max, step }: { label: ReactNode; v: number; set: (n: number) => void; min: number; max: number; step: number }) => (
    <label className="grid gap-1.5 text-[14px]">
      <span className="flex items-center justify-between"><b>{label}</b><output className="rounded-lg bg-canvas px-2 py-0.5 font-mono tabular-nums">{v}</output></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="accent-[#078443]" />
    </label>
  );
  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      <div className="grid min-w-0 content-start gap-4 rounded-2xl border border-line bg-surface p-4">
        <MathText text={`\\(y = ${m}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}\\)`} className="block text-[22px]" />
        <Sl label={<>Slope <i>m</i></>} v={m} set={setM} min={-5} max={5} step={0.5} />
        <Sl label={<>y-intercept <i>b</i></>} v={b} set={setB} min={-8} max={8} step={1} />
        <p className="rounded-xl bg-mint/60 px-3 py-2 text-[13.5px]">The line {slope}{m !== 0 && <>, with a {steep} slope: for every 1 unit right it moves {Math.abs(m)} {m > 0 ? "up" : "down"}</>}. It crosses the y-axis at (0, {b}).</p>
        <div>
          <p className="mb-2 text-[13px] font-bold uppercase tracking-wide text-ink-2">Guided challenges</p>
          <ul className="grid gap-1.5">{challenges.map((c) => (
            <li key={c.q} className={cn("flex items-center gap-2 rounded-xl border px-3 py-2 text-[13.5px]", c.ok ? "border-green bg-mint/50" : "border-line")}>
              <span className={cn("grid size-5 shrink-0 place-items-center rounded-full", c.ok ? "bg-green text-white" : "border border-line")}>{c.ok && <Check className="size-3.5" />}</span>{c.q}
            </li>))}</ul>
        </div>
      </div>
      <DesmosWorkspace id={id} exprs={[]} onReady={ready} height={420} title="Interactive graph" showList={false} />
    </div>
  );
}

/** "Explore in Desmos" button that opens a small graph sheet for a formula. */
export function ExploreDesmos({ id, exprs, bounds, label = "Explore in Desmos" }: { id: string; exprs: DesmosExpr[]; bounds?: Bounds; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="sm" variant="outline" className="rounded-full border-[#2563EB]/40 text-[#2563EB] dark:text-[#8fb4ff]" onClick={() => setOpen((v) => !v)} aria-expanded={open}><Calculator />{open ? "Close graph" : label}</Button>
      {open && <DesmosWorkspace id={id} exprs={exprs} bounds={bounds} height={300} className="mt-3" />}
    </>
  );
}
