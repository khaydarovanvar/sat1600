/* IELTS Writing / Speaking pieces: the Task 1 chart, the AI feedback card and the AI status note. */
import type { ReactNode } from "react";
import { Info, Sparkles, ThumbsUp, Wrench } from "lucide-react";
import { fmtBand, type ChartData, type Crit, type IeltsFeedback } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar } from "@/components/kit";
import { Mascot } from "@/components/common";

const COLORS = ["#078443", "#E5A927", "#7C4DDB", "#0B6B43"];

/** Task 1 chart: grouped bars or lines, with the numbers as a table for screen readers and for checking values. */
export function TaskChart({ c, title }: { c: ChartData; title: string }) {
  const { t } = useT();
  const W = 560, H = 250, pl = 40, pb = 30, pt = 10;
  const max = Math.max(...c.series.flatMap((s) => s.values));
  const step = max <= 10 ? 2 : max <= 60 ? 10 : max <= 120 ? 20 : 50;
  const top = Math.ceil(max / step) * step || step;
  const ticks = Array.from({ length: top / step + 1 }, (_, i) => i * step);
  const y = (v: number) => pt + (H - pb - pt) * (1 - v / top);
  const n = c.labels.length, band = (W - pl - 10) / n;
  return (
    <figure className="rounded-xl border border-line bg-surface p-3">
      <figcaption className="text-sm font-bold">{title} <span className="font-normal text-ink-2">({c.unit})</span></figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 h-auto w-full text-[11px]" aria-hidden="true">
        {ticks.map((v, i) => { return (
          <g key={i}><line x1={pl} x2={W} y1={y(v)} y2={y(v)} stroke="#E4ECE7" /><text x={pl - 6} y={y(v) + 4} textAnchor="end" fill="#68766F">{v}</text></g>); })}
        {c.labels.map((l, i) => <text key={l} x={pl + band * i + band / 2} y={H - 10} textAnchor="middle" fill="#68766F">{l}</text>)}
        {c.kind === "bar"
          ? c.series.map((s, si) => s.values.map((v, i) => {
              const w = (band * 0.7) / c.series.length, x = pl + band * i + band * 0.15 + w * si;
              return <rect key={si + "-" + i} x={x} y={y(v)} width={w - 2} height={H - pb - y(v)} rx={3} fill={COLORS[si]} />;
            }))
          : c.series.map((s, si) => (
              <g key={si}>
                <polyline fill="none" stroke={COLORS[si]} strokeWidth={2.5} points={s.values.map((v, i) => `${pl + band * i + band / 2},${y(v)}`).join(" ")} />
                {s.values.map((v, i) => <circle key={i} cx={pl + band * i + band / 2} cy={y(v)} r={3.5} fill={COLORS[si]} />)}
              </g>
            ))}
      </svg>
      <ul className="mt-1 flex flex-wrap gap-3 text-xs text-ink-2" aria-hidden="true">
        {c.series.map((s, si) => <li key={s.name} className="flex items-center gap-1.5"><span className="size-3 rounded-sm" style={{ background: COLORS[si] }} />{s.name}</li>)}
      </ul>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer font-semibold text-green-ink">{t("ie_data_table")}</summary>
        <table className="mt-2 w-full text-left text-[13px]">
          <thead><tr><th className="py-1 pr-2" /> {c.labels.map((l) => <th key={l} className="py-1 pr-2">{l}</th>)}</tr></thead>
          <tbody>{c.series.map((s) => <tr key={s.name} className="border-t border-line"><th className="py-1 pr-2">{s.name}</th>{s.values.map((v, i) => <td key={i} className="py-1 pr-2">{v}</td>)}</tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

/** Why AI feedback is not available right now. */
export function AiNote({ reason }: { reason: "signin" | "limit" | "busy" | "off" }) {
  const { t } = useT();
  return <p role="status" className="flex items-start gap-1.5 rounded-xl bg-purple-bg p-3 text-sm"><Info className="mt-0.5 size-4 shrink-0 text-purple" />{t("ie_ai_" + reason)}</p>;
}

/** The AI band estimate: overall, each criterion, a summary, strengths and what to improve. */
export function FeedbackCard({ fb, crits }: { fb: IeltsFeedback; crits: Crit[] }) {
  const { t } = useT();
  return (
    <Card className="border-green">
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
        <CardTitle className="flex items-center gap-2"><Sparkles className="size-5 text-green-ink" />{t("ie_fb_t")}</CardTitle>
        <Badge variant="purple">{t("ie_fb_est")}</Badge>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="grid size-20 place-items-center rounded-full bg-deep text-white"><span className="text-[26px] font-extrabold leading-none">{fmtBand(fb.overall)}</span><span className="-mt-3 text-[11px]">{t("ie_band")}</span></div>
          <ul className="grid min-w-[220px] flex-1 gap-2">
            {crits.map((c) => (
              <li key={c} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-semibold">{t("ie_c_" + c)}</span><b>{fmtBand(fb.bands[c])}</b>
                <Bar value={(fb.bands[c] || 0) / 9} className="col-span-2" />
              </li>
            ))}
          </ul>
        </div>
        {fb.summary && <p className="text-[15px]">{fb.summary}</p>}
        <div className="grid gap-3 md:grid-cols-2">
          <div><h3 className="mb-1.5 flex items-center gap-1.5 font-bold"><ThumbsUp className="size-4 text-green-ink" />{t("ie_fb_good")}</h3>
            <ul className="grid list-disc gap-1 pl-5 text-sm">{fb.strengths.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
          <div><h3 className="mb-1.5 flex items-center gap-1.5 font-bold"><Wrench className="size-4 text-warn" />{t("ie_fb_fix")}</h3>
            <ul className="grid list-disc gap-1 pl-5 text-sm">{fb.improve.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
        </div>
        <p className="text-xs text-ink-2">{t("ie_fb_note")}</p>
      </CardContent>
    </Card>
  );
}

/** The dark-green banner at the top of IELTS pages, with one of the IELTS penguins. */
export function IeltsHero({ title, sub, mascot, kicker, stat, children }: { title: ReactNode; sub?: ReactNode; mascot: string; kicker?: string; stat?: { label: string; value: ReactNode; sub?: ReactNode }; children?: ReactNode }) {
  return (
    <section className="relative flex min-h-[200px] items-center overflow-hidden rounded-3xl bg-gradient-to-br from-deep via-[#075a3a] to-green px-6 py-6 text-white shadow-card max-md:min-h-0 max-sm:px-4">
      <div className="relative z-10 max-w-[62%] max-md:max-w-full">
        {kicker && <span className="mb-2 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold">{kicker}</span>}
        <h1 className="text-[clamp(26px,3vw,38px)] font-extrabold leading-tight text-white">{title}</h1>
        {sub && <p className="mt-2 text-white/85">{sub}</p>}
        {stat && <div className="mt-4 inline-flex flex-col rounded-2xl bg-white/12 px-4 py-2.5 ring-1 ring-white/20"><span className="text-xs text-white/80">{stat.label}</span><b className="text-[24px] leading-tight">{stat.value}</b>{stat.sub && <span className="text-xs text-white/80">{stat.sub}</span>}</div>}
        {children && <div className="mt-4 flex flex-wrap gap-2">{children}</div>}
      </div>
      <Mascot name={mascot} className="absolute -bottom-2 right-4 h-[190px] w-auto max-md:h-[120px] max-md:opacity-90 max-sm:hidden" />
    </section>
  );
}
