/* Small dependency-free SVG charts. Each chart has a text label for screen readers. */
import { cn } from "@/lib/utils";

export function BarChart({ values, labels, label, color = "#078443", height = 180, width = 420 }: { values: number[]; labels: string[]; label: string; color?: string; height?: number; width?: number }) {
  const max = Math.max(1, ...values), pl = 30, pb = 26, n = values.length, bw = (width - pl - 10) / n;
  const nice = Math.ceil(max / 4) * 4 || 4;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-2 h-auto w-full overflow-visible text-[11px]" role="img" aria-label={`${label}: ${labels.map((l, i) => `${l} ${values[i]}`).join(", ")}`}>
      {[0, 1, 2, 3, 4].map((i) => { const y = 8 + (height - pb - 8) * (1 - i / 4); return (
        <g key={i}><line x1={pl} x2={width} y1={y} y2={y} stroke="#E4ECE7" /><text x={pl - 6} y={y + 4} textAnchor="end" fill="#68766F">{Math.round((nice * i) / 4)}</text></g>); })}
      {values.map((v, i) => { const h = ((height - pb - 8) * v) / nice, x = pl + i * bw + bw * 0.2; return (
        <g key={i}>
          <rect x={x} y={height - pb - h} width={bw * 0.6} height={Math.max(0, h)} rx={4} fill={color} />
          <text x={x + bw * 0.3} y={height - 8} textAnchor="middle" fill="#68766F">{labels[i]}</text>
        </g>); })}
    </svg>
  );
}

export function LineChart({ points, lo, hi, label, height = 200, width = 560 }: { points: { v: number; l: string }[]; lo: number; hi: number; label: string; height?: number; width?: number }) {
  if (!points.length) return null;
  const pl = 40, pb = 24;
  const x = (i: number) => (points.length === 1 ? (pl + width) / 2 : pl + 24 + ((width - pl - 52) * i) / (points.length - 1));
  const y = (v: number) => 10 + (height - pb - 10) * (1 - (v - lo) / (hi - lo));
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-2 h-auto w-full text-[11px]" role="img" aria-label={`${label}: ${points.map((p) => `${p.l} ${p.v}`).join(", ")}`}>
      {[0, 1, 2, 3, 4].map((i) => { const v = lo + ((hi - lo) * i) / 4; return (
        <g key={i}><line x1={pl} x2={width} y1={y(v)} y2={y(v)} stroke="#E4ECE7" /><text x={pl - 6} y={y(v) + 4} textAnchor="end" fill="#68766F">{Math.round(v)}</text></g>); })}
      <polyline fill="none" stroke="#078443" strokeWidth={2.5} points={points.map((p, i) => `${x(i)},${y(p.v)}`).join(" ")} />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(p.v)} r={4.5} fill="#fff" stroke="#078443" strokeWidth={2.5} />
          <text x={x(i)} y={y(p.v) - 10} textAnchor="middle" fontWeight={700} fill="#14231C">{p.v}</text>
          <text x={x(i)} y={height - 6} textAnchor="middle" fill="#68766F">{p.l}</text>
        </g>
      ))}
    </svg>
  );
}

export function Donut({ parts, center, sub, size = 150 }: { parts: { v: number; c: string; l: string }[]; center: string; sub?: string; size?: number }) {
  const total = parts.reduce((a, p) => a + p.v, 0) || 1, r = 15.9;
  let off = 25;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 42 42" className="size-full -rotate-0" role="img" aria-label={`${center} ${sub || ""}: ${parts.map((p) => `${p.l} ${p.v}`).join(", ")}`}>
        <circle cx={21} cy={21} r={r} fill="none" stroke="#E4ECE7" strokeWidth={5} />
        {parts.map((p, i) => { const len = (p.v / total) * 100, el = (
          <circle key={i} cx={21} cy={21} r={r} fill="none" stroke={p.c} strokeWidth={5} strokeDasharray={`${len} ${100 - len}`} strokeDashoffset={off} />); off -= len; return el; })}
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <b className="font-display text-2xl font-extrabold leading-none">{center}</b>
        {sub && <span className="mt-1 text-xs text-ink-2">{sub}</span>}
      </div>
    </div>
  );
}

export function Ring({ value, size = 64, label, className }: { value: number; size?: number; label?: string; className?: string }) {
  const r = 15.9, len = Math.max(0, Math.min(100, value * 100));
  return (
    <div className={cn("relative shrink-0", className)} style={{ width: size, height: size }} role="img" aria-label={label || `${Math.round(len)}%`}>
      <svg viewBox="0 0 42 42" className="size-full -rotate-90">
        <circle cx={21} cy={21} r={r} fill="none" stroke="#E4ECE7" strokeWidth={4} />
        <circle cx={21} cy={21} r={r} fill="none" stroke="#078443" strokeWidth={4} strokeLinecap="round" strokeDasharray={`${len} ${100 - len}`} />
      </svg>
      <b className="absolute inset-0 grid place-items-center text-[13px] font-bold">{Math.round(len)}%</b>
    </div>
  );
}

/** Several lines on one chart. Missing values (null) leave a gap in that line. */
export function MultiLine({ labels, series, lo, hi, label, height = 220, width = 600 }: {
  labels: string[]; series: { name: string; color: string; values: (number | null)[] }[]; lo: number; hi: number; label: string; height?: number; width?: number;
}) {
  if (!labels.length) return null;
  const pl = 44, pb = 26;
  const x = (i: number) => (labels.length === 1 ? (pl + width) / 2 : pl + 24 + ((width - pl - 52) * i) / (labels.length - 1));
  const y = (v: number) => 10 + (height - pb - 10) * (1 - (v - lo) / (hi - lo));
  const desc = series.map((s) => `${s.name}: ${s.values.map((v, i) => `${labels[i]} ${v ?? "–"}`).join(", ")}`).join("; ");
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-2 h-auto w-full text-[11px]" role="img" aria-label={`${label}. ${desc}`}>
      {[0, 1, 2, 3, 4].map((i) => { const v = lo + ((hi - lo) * i) / 4; return (
        <g key={i}><line x1={pl} x2={width} y1={y(v)} y2={y(v)} stroke="#E4ECE7" /><text x={pl - 6} y={y(v) + 4} textAnchor="end" fill="#68766F">{Math.round(v)}</text></g>); })}
      {labels.map((l, i) => <text key={i} x={x(i)} y={height - 6} textAnchor="middle" fill="#68766F">{l}</text>)}
      {series.map((s) => {
        const segs: string[][] = [[]];
        s.values.forEach((v, i) => { if (v == null) segs.push([]); else segs[segs.length - 1].push(`${x(i)},${y(v)}`); });
        return (
          <g key={s.name}>
            {segs.filter((g) => g.length > 1).map((g, k) => <polyline key={k} fill="none" stroke={s.color} strokeWidth={2.5} points={g.join(" ")} />)}
            {s.values.map((v, i) => v == null ? null : <g key={i}><circle cx={x(i)} cy={y(v)} r={4} fill="#fff" stroke={s.color} strokeWidth={2.5} /><text x={x(i)} y={y(v) - 9} textAnchor="middle" fontWeight={700} fill={s.color}>{v}</text></g>)}
          </g>
        );
      })}
    </svg>
  );
}
