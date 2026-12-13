/* AI-15 Multi-test progress. Attempts are only compared when the test form and scoring version match. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, TrendingUp, Trophy } from "lucide-react";
import { DAY, examReport, fmtClock, pct, testHistory, type MockRecord, type TestAttempt } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { TEST_KEY } from "@/lib/exam";
import { EmptyState, Note, StatCard } from "@/components/common";
import { MultiLine } from "@/components/charts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const C = { total: "#06452F", math: "#078443", rw: "#7C5CC4" };

export default function MultiTest() {
  const { t, date } = useT();
  useTitle(t("mp_t"));
  const E = useEngine();
  const [range, setRange] = useState("all");
  const all = testHistory(E).filter((a) => range === "all" || a.at >= Date.now() - Number(range) * DAY);
  const groups = [...new Set(all.map((a) => a.group))];
  const [g, setG] = useState<string | null>(null);
  const formName = (a: Pick<TestAttempt, "t">) => (a.t === "diag" ? t("mp_diag") : t(TEST_KEY[a.t]));
  const head = (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-2xl"><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("mp_t")}</h1><p className="mt-1.5 text-ink-2">{t("mp_s")}</p></div>
      <Select value={range} onValueChange={setRange}>
        <SelectTrigger className="w-48" aria-label={t("mp_range")}><SelectValue /></SelectTrigger>
        <SelectContent>{["30", "90", "365", "all"].map((r) => <SelectItem key={r} value={r}>{r === "all" ? t("mp_all_time") : t("mp_last", { n: r })}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );
  if (!all.length) return <>{head}<Card><EmptyState icon={<TrendingUp />} title={t("mp_none_t")} desc={t("mp_none_d")} action={<Button asChild><Link to="/mock-lobby">{t("lb_t")}</Link></Button>} /></Card></>;

  const counts = groups.map((k) => ({ k, n: all.filter((a) => a.group === k).length, full: k.startsWith("full") }));
  const cur = g && groups.includes(g) ? g : counts.sort((a, b) => Number(b.full) - Number(a.full) || b.n - a.n)[0].k;
  const G = all.filter((a) => a.group === cur).sort((a, b) => a.at - b.at);
  const score = (a: TestAttempt) => a.total ?? a.math ?? a.rw;
  const vals = G.map(score).filter((v): v is number => v != null);
  const avg = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length / 10) * 10 : null;
  const imp = vals.length >= 2 ? vals[vals.length - 1] - vals[0] : null;
  const best = vals.length ? Math.max(...vals) : null;
  const isFull = G[0].subs.length === 2, max = isFull ? 1600 : 800;
  const series = [
    ...(isFull ? [{ name: t("mp_total"), color: C.total, values: G.map((a) => a.total) }] : []),
    ...(G[0].subs.includes("math") ? [{ name: t("math"), color: C.math, values: G.map((a) => a.math) }] : []),
    ...(G[0].subs.includes("rw") ? [{ name: t("rw"), color: C.rw, values: G.map((a) => a.rw) }] : []),
  ];
  const nums = series.flatMap((s) => s.values.filter((v): v is number => v != null));
  const lo = Math.max(200, Math.floor((Math.min(...nums) - 60) / 100) * 100), hi = Math.min(max, Math.ceil((Math.max(...nums) + 60) / 100) * 100);
  const other = all.filter((a) => a.group !== cur).length;
  // Domain comparison: first vs latest comparable mock.
  const recs = E.get<MockRecord[]>("mocks", []);
  const fR = G[0].kind === "mock" ? recs.find((r) => r.id === G[0].id) : null, lR = G.length > 1 && G[G.length - 1].kind === "mock" ? recs.find((r) => r.id === G[G.length - 1].id) : null;
  const dom = fR && lR ? (() => { const a = examReport(fR).domains, b = examReport(lR).domains; return b.map((d) => ({ id: d.id, b: d, a: a.find((x) => x.id === d.id) })); })() : [];
  const gName = (k: string) => { const a = all.find((x) => x.group === k)!; return `${formName(a)} · ${a.ver}`; };

  return (
    <>
      {head}
      {groups.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-ink-2">{t("mp_compare")}</span>
          <Select value={cur} onValueChange={setG}>
            <SelectTrigger className="w-80 max-sm:w-full" aria-label={t("mp_compare")}><SelectValue /></SelectTrigger>
            <SelectContent>{groups.map((k) => <SelectItem key={k} value={k}>{gName(k)} ({all.filter((a) => a.group === k).length})</SelectItem>)}</SelectContent>
          </Select>
        </div>
      )}
      <div className="grid min-w-0 gap-4 sm:grid-cols-3">
        <StatCard icon={<Trophy />} label={t("mp_avg")} value={avg != null ? `${avg} / ${max}` : "—"} sub={t("mp_n_tests", { n: G.length })} />
        <StatCard icon={<TrendingUp />} label={t("mp_imp")} value={imp != null ? `${imp > 0 ? "+" : ""}${imp} ${t("mp_pts")}` : "—"} sub={imp != null ? t("mp_imp_d") : t("mp_imp_need")} />
        <StatCard icon={<Award />} label={t("mp_best")} value={best != null ? String(best) : "—"} />
      </div>
      {other > 0 && <Note tone="warn"><b>{t("mp_warn_t")}</b> {t("mp_warn", { n: other })}</Note>}

      <Card className="min-w-0">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 space-y-0">
          <div><CardTitle>{t("mp_trend")}</CardTitle><p className="mt-1 text-sm text-ink-2">{gName(cur)}</p></div>
          <ul className="flex flex-wrap gap-4 text-sm">{series.map((s) => <li key={s.name} className="flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: s.color }} />{s.name}</li>)}</ul>
        </CardHeader>
        <CardContent>
          {G.length > 1 ? <div className="overflow-x-auto"><div className="min-w-[560px]"><MultiLine label={t("mp_trend")} labels={G.map((a) => date(a.at, { month: "short", day: "numeric" }))} series={series} lo={lo} hi={hi} width={960} height={300} /></div></div>
            : <p className="py-6 text-center text-ink-2">{t("mp_one")}</p>}
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader><CardTitle>{t("mp_history")}</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto max-md:hidden">
            <table className="w-full min-w-[820px] border-collapse text-sm">
              <thead><tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink-2">
                {[t("date"), t("mp_form"), t("mp_subjects"), t("mp_dur"), t("mp_q"), t("mp_ver"), t("mp_score"), ""].map((h, i) => <th key={i} className="border-b border-line px-3 py-3">{h}</th>)}</tr></thead>
              <tbody>{all.map((a) => (
                <tr key={a.id} className={cn("border-b border-line last:border-0", a.group === cur && "bg-mint/40")}>
                  <td className="px-3 py-3 whitespace-nowrap">{date(a.at)}</td>
                  <td className="px-3 py-3">{formName(a)}{a.group !== cur && <Badge variant="outline" className="ml-2">{t("mp_not_cmp")}</Badge>}</td>
                  <td className="px-3 py-3">{a.subs.map((s) => t(s === "math" ? "math" : "rw")).join(" + ")}</td>
                  <td className="px-3 py-3">{a.dur ? fmtClock(a.dur / 1000) : "—"}</td>
                  <td className="px-3 py-3">{t("mp_q_n", { a: a.answered, n: a.n })}</td>
                  <td className="px-3 py-3 text-ink-2">{a.ver}</td>
                  <td className="px-3 py-3 font-bold">{score(a) ?? "—"}</td>
                  <td className="px-3 py-3"><Button size="sm" variant="outline" asChild><Link to={a.kind === "mock" ? `/exam-results?id=${a.id}` : "/results"}>{t("mp_view")}</Link></Button></td>
                </tr>))}</tbody>
            </table>
          </div>
          <ul className="grid gap-3 md:hidden">{all.map((a) => (
            <li key={a.id} className={cn("grid gap-1.5 rounded-xl border border-line p-3.5 text-sm", a.group === cur && "border-green/40 bg-mint/40")}>
              <div className="flex items-center justify-between gap-2"><b>{formName(a)}</b><b className="text-lg">{score(a) ?? "—"}</b></div>
              <span className="text-ink-2">{date(a.at)} · {a.dur ? fmtClock(a.dur / 1000) : "—"} · {t("mp_q_n", { a: a.answered, n: a.n })}</span>
              <span className="text-xs text-ink-2">{a.ver}{a.group !== cur && ` · ${t("mp_not_cmp")}`}</span>
              <Link to={a.kind === "mock" ? `/exam-results?id=${a.id}` : "/results"} className="font-semibold text-green-ink">{t("mp_view")} <ArrowRight className="inline size-4" /></Link>
            </li>))}</ul>
        </CardContent>
      </Card>

      {dom.length > 0 && (
        <Card className="min-w-0">
          <CardHeader><CardTitle>{t("mp_dom")}</CardTitle><p className="text-sm text-ink-2">{t("mp_dom_d", { a: date(G[0].at), b: date(G[G.length - 1].at) })}</p></CardHeader>
          <CardContent>
            <ul className="grid gap-2.5 text-sm sm:grid-cols-2">{dom.map((d) => { const ch = d.a ? Math.round((d.b.acc - d.a.acc) * 100) : null; return (
              <li key={d.id} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2.5">
                <span className="min-w-0 flex-1">{t("d_" + d.id)}</span>
                <span className="text-ink-2">{d.a ? pct(d.a.acc) : "—"} → <b className="text-ink">{pct(d.b.acc)}</b></span>
                {ch != null && <Badge variant={ch > 0 ? "default" : ch < 0 ? "err" : "muted"}>{ch > 0 ? "+" : ""}{ch}%</Badge>}
              </li>); })}</ul>
          </CardContent>
        </Card>
      )}
      <Note>{t("mp_note")}</Note>
    </>
  );
}
