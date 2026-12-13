/* IELTS Analytics: band estimates per skill against the target, band history, accuracy by question type,
   Writing and Speaking criteria averages and mock test history. All from the student's own attempts. */
import { Link } from "react-router-dom";
import { BarChart3, BookOpen, Headphones, Mic, PenLine, Target } from "lucide-react";
import { anyBand, bandHistory, critAverages, fmtBand, ieltsState, mockBands, mockResults, MOCK_BY_ID, overallEstimate, S_CRIT, typeAccuracy, W_CRIT, type IeltsSkill, type IQType } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { EmptyState, Note } from "@/components/common";
import { Bar } from "@/components/kit";
import { IeltsHero } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const SK: { k: IeltsSkill; I: typeof Headphones; c: string }[] = [
  { k: "listening", I: Headphones, c: "#078443" }, { k: "reading", I: BookOpen, c: "#2563EB" },
  { k: "writing", I: PenLine, c: "#B7791F" }, { k: "speaking", I: Mic, c: "#7C3AED" },
];

export default function IeltsAnalytics() {
  const { t, date } = useT();
  useTitle(t("ie_an_t"));
  const E = useEngine();
  const st = ieltsState(E), target = st.setup.target ?? null;
  const hist = bandHistory(E), acc = typeAccuracy(E), mocks = [...mockResults(E)].reverse();
  const minutes = Math.round((st.att.reduce((n, a) => n + a.ms, 0) + (st.w || []).reduce((n, a) => n + a.ms, 0)) / 60000 + (st.sp || []).reduce((n, a) => n + a.secs, 0) / 60);
  const overall = overallEstimate(E);
  if (!hist.length && !st.att.length && !(st.w || []).length && !(st.sp || []).length) {
    return (
      <div className="grid gap-5">
        <IeltsHero title={t("ie_an_t")} sub={t("ie_an_sub")} mascot="ie-board" />
        <EmptyState icon={<BarChart3 />} title={t("ie_an_empty_t")} desc={t("ie_an_empty_d")} action={<Button asChild><Link to="/ielts/practice">{t("ie_pc_t")}</Link></Button>} />
      </div>
    );
  }
  const types = (Object.entries(acc) as [IQType, { c: number; n: number }][]).sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n);
  const wc = critAverages(E, "writing"), sc = critAverages(E, "speaking");
  return (
    <div className="grid gap-5">
      <IeltsHero title={t("ie_an_t")} sub={t("ie_an_sub")} mascot="ie-board" stat={{ label: t("ie_an_overall"), value: fmtBand(overall), sub: overall == null ? t("ie_an_overall_need") : target != null ? t("ie_an_target", { n: fmtBand(target) }) : undefined }} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {SK.map(({ k, I }) => {
          const b = anyBand(E, k);
          return (
            <Card key={k} className="p-4">
              <span className="flex items-center gap-2"><I className="size-5 text-green-ink" /><b>{t("ie_sk_" + k)}</b></span>
              <b className="mt-2 block font-display text-3xl">{fmtBand(b)}</b>
              <Bar value={b != null ? b / 9 : 0} className="mt-2" />
              <span className="mt-1 block text-xs text-ink-2">{b == null ? t("ie_an_no_band") : target != null ? (b >= target ? t("ie_an_at_target") : t("ie_an_gap", { n: fmtBand(target - b) })) : ""}</span>
            </Card>
          );
        })}
        <Card className="col-span-2 p-4 lg:col-span-1">
          <span className="flex items-center gap-2"><Target className="size-5 text-green-ink" /><b>{t("ie_an_time")}</b></span>
          <b className="mt-2 block font-display text-3xl">{minutes}</b>
          <span className="text-xs text-ink-2">{t("ie_an_minutes")}</span>
        </Card>
      </div>
      <Card>
        <CardHeader><CardTitle>{t("ie_an_hist")}</CardTitle></CardHeader>
        <CardContent>{hist.length >= 2 ? <History hist={hist} target={target} /> : <p className="text-sm text-ink-2">{t("ie_an_hist_need")}</p>}</CardContent>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>{t("ie_an_types")}</CardTitle><p className="text-sm text-ink-2">{t("ie_an_types_d")}</p></CardHeader>
          <CardContent className="grid gap-3">
            {types.length ? types.map(([k, v]) => (
              <div key={k} className="grid gap-1">
                <div className="flex justify-between text-sm"><span>{t("ie_type_" + k)}</span><b>{Math.round((v.c / v.n) * 100)}% <span className="font-normal text-ink-2">({v.c}/{v.n})</span></b></div>
                <Bar value={v.c / v.n} tone={v.c / v.n < 0.6 ? "warn" : "green"} />
              </div>
            )) : <p className="text-sm text-ink-2">{t("ie_an_types_none")}</p>}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>{t("ie_an_crit")}</CardTitle><p className="text-sm text-ink-2">{t("ie_an_crit_d")}</p></CardHeader>
          <CardContent className="grid gap-4">
            {([["writing", wc, W_CRIT.w2], ["speaking", sc, S_CRIT]] as const).map(([k, v, crits]) => (
              <div key={k} className="grid gap-2">
                <b className="text-sm">{t("ie_sk_" + k)}</b>
                {v ? crits.map((c) => (
                  <div key={c} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
                    <span className="truncate text-sm">{t("ie_c_" + c)}</span><b className="text-sm">{fmtBand(v[c] ?? null)}</b>
                    <Bar value={(v[c] ?? 0) / 9} tone="purple" className="col-span-2" />
                  </div>
                )) : <p className="text-sm text-ink-2">{t("ie_an_crit_none")}</p>}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader className="flex-row items-center justify-between gap-2"><CardTitle>{t("ie_an_mocks")}</CardTitle><Button variant="outline" size="sm" asChild><Link to="/ielts/mock">{t("ie_nav_mock")}</Link></Button></CardHeader>
        <CardContent className="grid gap-2">
          {mocks.length ? mocks.slice(0, 6).map((r) => {
            const b = mockBands(E, r), m = MOCK_BY_ID[r.mock];
            return (
              <Link key={r.id} to={`/ielts/mock/result/${r.id}`} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3 hover:bg-mint/40">
                <div className="min-w-0 flex-1"><b className="block truncate">{m ? t(m.module === "general" ? "ie_mk_gt" : "ie_mk_ac") : r.mock}</b><span className="text-sm text-ink-2">{date(r.at)} · {r.secs.length === 4 ? t("ie_mk_full") : r.secs.map((s) => t("ie_sk_" + s)).join(", ")}</span></div>
                <div className="flex gap-1.5">{r.secs.map((s) => <span key={s} className="rounded-md bg-canvas px-2 py-0.5 text-xs" title={t("ie_sk_" + s)}>{t("ie_sk_" + s).slice(0, 1)} {fmtBand(b.bands[s] ?? null)}</span>)}</div>
              </Link>
            );
          }) : <p className="text-sm text-ink-2">{t("ie_an_mocks_none")}</p>}
        </CardContent>
      </Card>
      <Note>{t("ie_an_note")}</Note>
    </div>
  );
}

/** Band estimates over time, one line per skill. */
function History({ hist, target }: { hist: { at: number; skill: IeltsSkill; band: number }[]; target: number | null }) {
  const { t, date } = useT();
  const W = 640, H = 220, L = 34, R = 10, T = 10, B = 26;
  const x0 = hist[0].at, x1 = Math.max(hist[hist.length - 1].at, x0 + 1);
  const lo = Math.min(3, Math.floor(Math.min(...hist.map((h) => h.band)))), hi = 9;
  const X = (at: number) => L + ((at - x0) / (x1 - x0)) * (W - L - R);
  const Y = (b: number) => T + (1 - (b - lo) / (hi - lo)) * (H - T - B);
  return (
    <div className="grid gap-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={t("ie_an_hist")}>
        {Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((b) => hi - lo <= 6 || b % 2 === 1 || b === lo).map((b) => <g key={b}><line x1={L} x2={W - R} y1={Y(b)} y2={Y(b)} stroke="#E4ECE7" /><text x={L - 6} y={Y(b) + 4} textAnchor="end" fontSize="11" fill="#5B6B63">{b}</text></g>)}
        {target != null && <line x1={L} x2={W - R} y1={Y(target)} y2={Y(target)} stroke="#B7791F" strokeDasharray="5 4" />}
        {SK.map(({ k, c }) => {
          const ps = hist.filter((h) => h.skill === k);
          if (!ps.length) return null;
          return (
            <g key={k}>
              {ps.length > 1 && <polyline fill="none" stroke={c} strokeWidth="2.5" points={ps.map((p) => `${X(p.at)},${Y(p.band)}`).join(" ")} />}
              {ps.map((p, i) => <circle key={i} cx={X(p.at)} cy={Y(p.band)} r="4" fill={c}><title>{`${t("ie_sk_" + k)} · ${date(p.at)} · ${fmtBand(p.band)}`}</title></circle>)}
            </g>
          );
        })}
        <text x={L} y={H - 6} fontSize="11" fill="#5B6B63">{date(x0)}</text>
        <text x={W - R} y={H - 6} fontSize="11" fill="#5B6B63" textAnchor="end">{date(x1)}</text>
      </svg>
      <div className="flex flex-wrap gap-3 text-xs">
        {SK.map(({ k, c }) => <span key={k} className="flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: c }} />{t("ie_sk_" + k)}</span>)}
        {target != null && <span className="flex items-center gap-1.5"><span className={cn("h-0 w-4 border-t-2 border-dashed border-[#B7791F]")} />{t("ie_an_target_line")}</span>}
      </div>
    </div>
  );
}
