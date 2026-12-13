/* AI-11 Time management analysis for one mock test. Every number comes from recorded timings and answer events. */
import { Link, useSearchParams } from "react-router-dom";
import { Bookmark, CheckCircle2, Circle, Clock, Gauge, Pencil, Target, TriangleAlert, XCircle } from "lucide-react";
import { examReport, fmtClock, MODULE, pct, SKILL, TARGET_MS, type ExamRow } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { TEST_KEY } from "@/lib/exam";
import { EmptyState, Mascot, StatCard } from "@/components/common";
import { Bar, Table } from "@/components/kit";
import { Donut } from "@/components/charts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const sec = (ms: number) => (ms ? fmtClock(ms / 1000) : "—");
const BUCKETS: [number, string][] = [[40e3, "≤0:40"], [60e3, "0:41–1:00"], [80e3, "1:01–1:20"], [100e3, "1:21–1:40"], [120e3, "1:41–2:00"], [Infinity, ">2:00"]];
const PACE_C = { ok: "#078443", slow: "#E5A927", over: "#C0362C", none: "#C9D3CE" };

export default function TimeAnalysis() {
  const { t, date } = useT();
  useTitle(t("tm_t"));
  const E = useEngine();
  const [sp, setSp] = useSearchParams();
  const all = E.mockResults();
  const head = (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-2xl"><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("tm_t")}</h1><p className="mt-1.5 text-ink-2">{t("tm_s")}</p></div>
      <Mascot name="reading" className="h-[110px] w-auto max-md:hidden" />
    </div>
  );
  const R = all.find((r) => r.id === sp.get("id")) || all[0];
  const rep = R ? examReport(R) : null;
  const timed = rep ? rep.rows.filter((r) => r.ms > 0) : [];
  if (!R || !rep || !timed.length) return <>{head}<Card><EmptyState icon={<Clock />} title={t("tm_none_t")} desc={t("tm_none_d")} action={<Button asChild><Link to="/mock-lobby">{t("lb_t")}</Link></Button>} /></Card></>;

  const band = (p: ExamRow["pace"]) => timed.filter((r) => r.pace === p).length;
  const onTime = band("ok") / timed.length;
  const target = rep.sec.length > 1 ? (TARGET_MS.math + TARGET_MS.rw) / 2 : TARGET_MS[rep.sec[0].sub];
  const buckets = BUCKETS.map(([hi], i) => { const lo = i ? BUCKETS[i - 1][0] : 0; const r = timed.filter((x) => x.ms > lo && x.ms <= hi); return { n: r.length, ok: r.filter((x) => x.st === "ok").length }; });
  const maxB = Math.max(1, ...buckets.map((b) => b.n));
  const skills = Object.values(timed.reduce<Record<string, { s: string; n: number; ms: number; ok: number }>>((a, r) => { a[r.skill] ??= { s: r.skill, n: 0, ms: 0, ok: 0 }; a[r.skill].n++; a[r.skill].ms += r.ms; if (r.st === "ok") a[r.skill].ok++; return a; }, {})).sort((a, b) => b.ms / b.n - a.ms / a.n);
  const over = timed.filter((r) => r.pace === "over"), overWrong = over.filter((r) => r.st !== "ok").length;
  const fast = timed.filter((r) => r.ms < TARGET_MS[r.sub] * 0.4), fastWrong = fast.filter((r) => r.st === "bad").length;
  const changed = rep.rows.filter((r) => r.chg > 0), changedOk = changed.filter((r) => r.st === "ok").length;
  const recs = [
    over.length > 0 && t("tm_r_over", { n: over.length, w: overWrong }),
    fastWrong > 0 && t("tm_r_fast", { n: fast.length, w: fastWrong }),
    changed.length > 0 && t("tm_r_chg", { n: changed.length, c: changedOk }),
    rep.total.un > 0 && t("tm_r_un", { n: rep.total.un }),
    rep.total.marked > 0 && t("tm_r_mk", { n: rep.total.marked }),
    !over.length && !fastWrong && t("tm_r_good"),
  ].filter(Boolean) as string[];

  return (
    <>
      {head}
      {all.length > 1 && (
        <Select value={R.id} onValueChange={(v) => setSp({ id: v }, { replace: true })}>
          <SelectTrigger className="w-72 max-sm:w-full" aria-label={t("choose_res")}><SelectValue /></SelectTrigger>
          <SelectContent>{all.map((r) => <SelectItem key={r.id} value={r.id}>{t(TEST_KEY[r.t])} · {date(r.at)}</SelectItem>)}</SelectContent>
        </Select>
      )}
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<Clock />} label={t("tm_avg")} value={sec(rep.total.avg)} />
        <StatCard icon={<Target />} label={t("tm_target")} value={sec(target)} sub={t("tm_target_d")} />
        <StatCard icon={<CheckCircle2 />} label={t("tm_on_time")} value={pct(onTime)} sub={t("tm_on_time_d", { n: band("ok"), t: timed.length })} />
        <StatCard icon={<TriangleAlert />} label={t("tm_pressure")} value={String(band("over"))} sub={t("tm_pressure_d")} />
      </div>
      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Card className="min-w-0"><CardHeader><CardTitle>{t("tm_by_module")}</CardTitle></CardHeader><CardContent className="grid gap-4 text-sm">
          {rep.sec.map((s) => { const allot = MODULE[s.sub].min * 60000; return (
            <div key={s.sub}><div className="flex flex-wrap justify-between gap-2"><b>{t(s.sub === "math" ? "math" : "rw_long")} — {t("module_n", { n: 1 })}</b><span>{t("tm_used", { a: sec(s.ms), b: sec(allot) })} · <b>{pct(s.ms / allot)}</b></span></div>
              <Bar className="mt-2" value={Math.min(1, s.ms / allot)} tone={s.ms > allot * 0.95 ? "warn" : s.sub === "math" ? "green" : "purple"} /></div>); })}
          <p className="text-xs text-ink-2">{t("tm_used_note")}</p>
        </CardContent></Card>
        <Card className="min-w-0"><CardHeader><CardTitle>{t("tm_bands")}</CardTitle></CardHeader><CardContent className="flex flex-wrap items-center gap-5">
          <Donut size={140} center={pct(onTime)} sub={t("tm_on_pace")} parts={(["ok", "slow", "over"] as const).map((p) => ({ v: band(p), c: PACE_C[p], l: t("tm_b_" + p) }))} />
          <ul className="grid flex-1 gap-2 text-sm">{(["ok", "slow", "over"] as const).map((p) => (
            <li key={p} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: PACE_C[p] }} /><span className="flex-1">{t("tm_b_" + p)}</span><b>{band(p)}</b><small className="w-10 text-right text-ink-2">{pct(band(p) / timed.length)}</small></li>))}</ul>
        </CardContent></Card>
      </div>

      <Card className="min-w-0"><CardHeader><CardTitle>{t("tm_timeline")}</CardTitle><p className="text-sm text-ink-2">{t("tm_timeline_d")}</p></CardHeader><CardContent>
        {rep.sec.map((s) => { const rows = rep.rows.filter((r) => r.sub === s.sub), mx = Math.max(TARGET_MS[s.sub] * 2, ...rows.map((r) => r.ms)); return (
          <div key={s.sub} className="mb-5 last:mb-0">
            <b className="text-sm">{t(s.sub === "math" ? "math" : "rw_long")}</b>
            <div className="mt-2 overflow-x-auto pb-2">
              <div className="relative flex h-40 min-w-max items-end gap-1 border-b border-line pl-1" role="img" aria-label={t("tm_timeline")}>
                <span className="pointer-events-none absolute inset-x-0 border-t border-dashed border-green" style={{ bottom: `${(TARGET_MS[s.sub] / mx) * 100}%` }} aria-hidden />
                {rows.map((r) => (
                  <Link key={r.id} to={`/exam-question-review?id=${R.id}&q=${r.id}`} title={`${s.sub === "math" ? "M" : "RW"}${r.n} · ${sec(r.ms)} · ${t("qr_st_" + r.st)}${r.chg ? " · " + t("tm_chg") : ""}${r.mk ? " · " + t("rs_marked") : ""}`}
                    className="group relative flex h-full w-[18px] flex-col justify-end">
                    <span className="block w-full rounded-t-[3px] group-hover:opacity-80" style={{ height: `${Math.max(2, (r.ms / mx) * 100)}%`, background: PACE_C[r.pace] }} />
                  </Link>
                ))}
              </div>
              <div className="flex min-w-max gap-1 pl-1 pt-1 text-[10px] text-ink-2">
                {rows.map((r) => (
                  <span key={r.id} className="flex w-[18px] flex-col items-center gap-0.5">
                    {r.n}
                    {r.st === "ok" ? <CheckCircle2 className="size-2.5 text-green-ink" /> : r.st === "bad" ? <XCircle className="size-2.5 text-err" /> : <Circle className="size-2.5" />}
                    {r.chg > 0 && <Pencil className="size-2.5 text-purple" />}{r.mk && <Bookmark className="size-2.5 fill-gold text-gold" />}
                  </span>))}
              </div>
            </div>
          </div>); })}
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-2">
          {(["ok", "slow", "over"] as const).map((p) => <li key={p} className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: PACE_C[p] }} />{t("tm_b_" + p)}</li>)}
          <li className="flex items-center gap-1.5"><span className="w-4 border-t border-dashed border-green" />{t("tm_pace_line")}</li>
          <li className="flex items-center gap-1.5"><Pencil className="size-3 text-purple" />{t("tm_chg")}</li><li className="flex items-center gap-1.5"><Bookmark className="size-3 fill-gold text-gold" />{t("rs_marked")}</li>
        </ul>
      </CardContent></Card>

      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <Card className="min-w-0"><CardHeader><CardTitle>{t("tm_acc_time")}</CardTitle><p className="text-sm text-ink-2">{t("tm_acc_time_d")}</p></CardHeader><CardContent>
          <div className="flex h-44 items-end gap-2" role="img" aria-label={buckets.map((b, i) => `${BUCKETS[i][1]}: ${b.n}, ${b.n ? pct(b.ok / b.n) : "—"}`).join("; ")}>
            {buckets.map((b, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <small className="text-[11px] font-semibold">{b.n ? pct(b.ok / b.n) : "—"}</small>
                <div className="relative w-full overflow-hidden rounded-t-md bg-mint" style={{ height: `${(b.n / maxB) * 75}%` }}>
                  <span className="absolute inset-x-0 bottom-0 bg-green" style={{ height: `${b.n ? (b.ok / b.n) * 100 : 0}%` }} />
                </div>
              </div>))}
          </div>
          <div className="mt-1 flex gap-2 text-[10px] text-ink-2">{BUCKETS.map(([, l], i) => <span key={i} className="flex-1 text-center">{l}<br />{t("tm_n_q", { n: buckets[i].n })}</span>)}</div>
          <p className="mt-2 flex items-center gap-3 text-xs text-ink-2"><span className="flex items-center gap-1"><span className="size-2.5 rounded-sm bg-mint" />{t("tm_all_q")}</span><span className="flex items-center gap-1"><span className="size-2.5 rounded-sm bg-green" />{t("correct")}</span></p>
        </CardContent></Card>
        <Card className="min-w-0"><CardHeader><CardTitle>{t("tm_by_skill")}</CardTitle></CardHeader><CardContent>
          <Table className="min-w-[340px]" head={[t("xr_skill"), t("tm_avg_s"), t("accuracy")]} rows={skills.slice(0, 8).map((x) => [
            SKILL[x.s]?.name || x.s, <span key="t" className={cn(x.ms / x.n > TARGET_MS[SKILL[x.s]?.sub || "math"] * 1.5 && "font-bold text-err")}>{sec(x.ms / x.n)}</span>, `${pct(x.ok / x.n)} (${x.ok}/${x.n})`])} />
        </CardContent></Card>
      </div>
      <Card className="min-w-0 border-gold/40 bg-warn-bg/40"><CardHeader><CardTitle className="flex items-center gap-2"><Gauge className="size-5 text-gold" />{t("tm_recs")}</CardTitle><p className="text-sm text-ink-2">{t("tm_recs_d")}</p></CardHeader><CardContent>
        <ul className="grid gap-2 text-sm">{recs.map((r, i) => <li key={i} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{r}</li>)}</ul>
      </CardContent></Card>
      <p className="text-xs text-ink-2">{t("xr_module1")}</p>
    </>
  );
}

