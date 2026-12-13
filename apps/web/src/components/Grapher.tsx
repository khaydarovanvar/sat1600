/* SAT1600's own graphing tool. The app uses the official Desmos calculator (components/Desmos.tsx);
   this is the offline fallback when Desmos can't load. findPoints is also used to read points from Desmos graphs. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Minus, Plus, RotateCcw, X as XIcon } from "lucide-react";
import { compile, extrema, fmtNum, roots, type Compiled } from "@/lib/expr";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export const GCOLORS = ["#7C4DDB", "#078443", "#3B82C4", "#E07A1F", "#C0362C"];
export type Point = { x: number; y: number; kind: "zero" | "cross" | "min" | "max"; of: number[] };
type View = { cx: number; cy: number; half: number };
const W = 400, H = 300;
const HOME: View = { cx: 0, cy: 0, half: 8 };

function step(range: number) {
  const raw = range / 8, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
}

/** Zeros, minima/maxima and intersections of the given expressions between x = a and x = b. */
export function findPoints(comp: Compiled[], a: number, b: number) {
  const out: Point[] = [];
  comp.forEach((c, i) => {
    if (!c.ok || !c.usesX) return;
    for (const r of roots(c.f, a, b)) out.push({ x: r, y: 0, kind: "zero", of: [i] });
    for (const e of extrema(c.f, a, b)) out.push({ x: e.x, y: e.y, kind: e.kind, of: [i] });
    comp.forEach((d, j) => {
      if (j <= i || !d.ok) return;
      const g = d.usesX ? d.f : () => d.f(0);
      for (const r of roots((x) => c.f(x) - g(x), a, b)) out.push({ x: r, y: c.f(r), kind: "cross", of: [i, j] });
    });
  });
  return out;
}

export function Grapher({ exprs, onChange, onPoints, className, compact }: {
  exprs: string[]; onChange: (e: string[]) => void; onPoints?: (p: Point[]) => void; className?: string; compact?: boolean;
}) {
  const { t } = useT();
  const [v, setV] = useState<View>(HOME);
  const drag = useRef<{ x: number; y: number; v: View } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const hy = (v.half * H) / W;
  const X = (x: number) => ((x - (v.cx - v.half)) / (2 * v.half)) * W;
  const Y = (y: number) => H - ((y - (v.cy - hy)) / (2 * hy)) * H;
  const comp = useMemo(() => exprs.map((e) => compile(e)), [exprs]);

  const paths = comp.map((c) => {
    if (!c.ok || !c.usesX) return "";
    let d = "", pen = false;
    for (let k = 0; k <= 400; k++) {
      const x = v.cx - v.half + (2 * v.half * k) / 400, y = c.f(x);
      if (!Number.isFinite(y) || Math.abs(y - v.cy) > hy * 20) { pen = false; continue; }
      d += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`; pen = true;
    }
    return d;
  });

  const points = useMemo(() => findPoints(comp, v.cx - v.half, v.cx + v.half), [comp, v]);
  const sig = JSON.stringify(points.map((p) => [p.kind, fmtNum(p.x), fmtNum(p.y), p.of]));
  useEffect(() => { onPoints?.(points); }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps

  const s = step(2 * v.half), xs: number[] = [], ys: number[] = [];
  for (let x = Math.ceil((v.cx - v.half) / s) * s; x <= v.cx + v.half; x += s) xs.push(+x.toFixed(10));
  for (let y = Math.ceil((v.cy - hy) / s) * s; y <= v.cy + hy; y += s) ys.push(+y.toFixed(10));
  const zoom = (f: number) => setV((o) => ({ ...o, half: Math.min(1000, Math.max(0.5, o.half * f)) }));

  const onDown = (e: React.PointerEvent) => { drag.current = { x: e.clientX, y: e.clientY, v }; (e.target as Element).setPointerCapture?.(e.pointerId); };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current, el = svgRef.current; if (!d || !el) return;
    const k = (2 * d.v.half) / el.getBoundingClientRect().width;
    setV({ ...d.v, cx: d.v.cx - (e.clientX - d.x) * k, cy: d.v.cy + (e.clientY - d.y) * k });
  };
  const onKey = (e: React.KeyboardEvent) => {
    const m = s;
    if (e.key === "ArrowLeft") setV((o) => ({ ...o, cx: o.cx - m })); else if (e.key === "ArrowRight") setV((o) => ({ ...o, cx: o.cx + m }));
    else if (e.key === "ArrowUp") setV((o) => ({ ...o, cy: o.cy + m })); else if (e.key === "ArrowDown") setV((o) => ({ ...o, cy: o.cy - m }));
    else if (e.key === "+" || e.key === "=") zoom(0.8); else if (e.key === "-") zoom(1.25); else return;
    e.preventDefault();
  };

  return (
    <div className={cn("min-w-0", className)}>
      <ul className="grid gap-1.5">
        {exprs.map((ex, i) => {
          const c = comp[i];
          return (
            <li key={i} className="flex items-center gap-2">
              <span className="size-3 shrink-0 rounded-full" style={{ background: GCOLORS[i % GCOLORS.length] }} aria-hidden />
              <input value={ex} onChange={(e) => onChange(exprs.map((x, k) => (k === i ? e.target.value : x)))} aria-label={t("g_expr_n", { n: i + 1 })} spellCheck={false} autoComplete="off"
                placeholder={t("g_ph")} className={cn("h-9 min-w-0 flex-1 rounded-lg border bg-surface px-2.5 font-mono text-[13px]", ex.trim() && !c.ok ? "border-err" : "border-line-2")} />
              {c.ok && !c.usesX && <span className="shrink-0 font-mono text-[13px] font-bold">= {fmtNum(c.f(0))}</span>}
              <button type="button" onClick={() => onChange(exprs.filter((_, k) => k !== i))} aria-label={t("g_remove", { n: i + 1 })} className="grid size-7 shrink-0 place-items-center rounded-md text-ink-2 hover:bg-mint"><XIcon className="size-4" /></button>
            </li>
          );
        })}
      </ul>
      {exprs.some((ex, i) => ex.trim() && !comp[i].ok) && <p className="mt-1 text-xs text-err" role="status">{t("g_err")}</p>}
      <div className="relative mt-2.5">
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" tabIndex={0} aria-label={t("g_aria")} onKeyDown={onKey}
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)}
          className={cn("w-full touch-none cursor-grab rounded-xl border border-line bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-green active:cursor-grabbing", compact ? "max-h-[260px]" : "max-h-[380px]")}>
          {xs.map((x) => <line key={"gx" + x} x1={X(x)} x2={X(x)} y1={0} y2={H} stroke={x === 0 ? "#14231C" : "#EEF2EF"} strokeWidth={x === 0 ? 1.2 : 1} />)}
          {ys.map((y) => <line key={"gy" + y} y1={Y(y)} y2={Y(y)} x1={0} x2={W} stroke={y === 0 ? "#14231C" : "#EEF2EF"} strokeWidth={y === 0 ? 1.2 : 1} />)}
          {xs.filter((x) => x !== 0).map((x) => <text key={"tx" + x} x={X(x)} y={Math.min(H - 4, Math.max(12, Y(0) + 13))} textAnchor="middle" fontSize={10} fill="#68766F">{fmtNum(x)}</text>)}
          {ys.filter((y) => y !== 0).map((y) => <text key={"ty" + y} x={Math.min(W - 4, Math.max(14, X(0) - 5))} y={Y(y) + 3.5} textAnchor="end" fontSize={10} fill="#68766F">{fmtNum(y)}</text>)}
          {comp.map((c, i) => c.ok && !c.usesX && <line key={"h" + i} x1={0} x2={W} y1={Y(c.f(0))} y2={Y(c.f(0))} stroke={GCOLORS[i % GCOLORS.length]} strokeWidth={2.2} />)}
          {paths.map((d, i) => d && <path key={"p" + i} d={d} fill="none" stroke={GCOLORS[i % GCOLORS.length]} strokeWidth={2.4} strokeLinejoin="round" />)}
          {points.map((p, i) => <circle key={"pt" + i} cx={X(p.x)} cy={Y(p.y)} r={3.6} className="fill-surface" stroke="#68766F" strokeWidth={1.6}><title>({fmtNum(p.x)}, {fmtNum(p.y)})</title></circle>)}
        </svg>
        <div className="absolute right-2 top-2 flex flex-col gap-1">
          {[[<Plus key="p" />, () => zoom(0.8), t("g_zin")], [<Minus key="m" />, () => zoom(1.25), t("g_zout")], [<RotateCcw key="r" />, () => setV(HOME), t("g_home")]].map(([ic, fn, l], k) => (
            <button key={k} type="button" onClick={fn as () => void} aria-label={l as string} title={l as string} className="grid size-8 place-items-center rounded-lg border border-line bg-surface/95 text-ink shadow-sm hover:bg-mint [&_svg]:size-4">{ic as JSX.Element}</button>
          ))}
        </div>
      </div>
      <p className="mt-1.5 text-[11px] text-ink-2">{t("g_help")}</p>
    </div>
  );
}

/** Human-readable list of the points the graph shows. */
export function PointList({ points }: { points: Point[] }) {
  const { t } = useT();
  if (!points.length) return <p className="text-sm text-ink-2">{t("g_nopts")}</p>;
  return (
    <ul className="grid gap-1 text-sm">
      {points.slice(0, 8).map((p, i) => (
        <li key={i} className="flex items-center gap-2">
          {p.of.map((k) => <span key={k} className="size-2.5 rounded-full" style={{ background: GCOLORS[k % GCOLORS.length] }} aria-hidden />)}
          <span>{t("g_pt_" + p.kind)}</span><b className="font-mono">({fmtNum(p.x)}, {fmtNum(p.y)})</b>
        </li>
      ))}
    </ul>
  );
}
