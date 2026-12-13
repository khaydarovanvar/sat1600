/* W-S20 Mistake review */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRight, Calendar, CheckCircle2, Lightbulb, RefreshCw, X } from "lucide-react";
import { BANK, DOM, SKILL } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { DiffBadge, EmptyState, IconBox, Note, PageHeader } from "@/components/common";
import { CheckList, TLink } from "@/components/kit";
import { Donut } from "@/components/charts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const DOM_COLOR: Record<string, string> = { alg: "#078443", adv: "#3B82C4", psda: "#E5A927", geo: "#E07A1F", ii: "#7C4DDB", cs: "#B48CF2", eoi: "#C0362C", sec: "#5E6B65" };
const ALL = "_all";

export default function Mistakes() {
  const { t, date } = useT();
  useTitle(t("mr_t"));
  const E = useEngine();
  const [tab, setTab] = useState("all"), [sort, setSort] = useState("new");
  const [fd, setFd] = useState(ALL), [fe, setFe] = useState(ALL), [fdt, setFdt] = useState(ALL), [fs, setFs] = useState(ALL);
  const all = E.mistakes(), et = kv.get<Record<string, string>>("etag", {});
  const cnt = (s: string) => all.filter((m) => s === "all" || BANK[m.qid].sub === s).length;
  const now = Date.now();
  const l = useMemo(() => {
    let r = all.filter((m) => { const q = BANK[m.qid]; return (tab === "all" || q.sub === tab) && (fd === ALL || q.domain === fd) &&
      (fe === ALL || (fe === "none" ? !et[m.qid] : et[m.qid] === fe)) && (fdt === ALL || now - m.at <= +fdt * 864e5) && (fs === ALL || m.src === fs); });
    if (sort === "old") r = r.slice().reverse();
    if (sort === "rep") r = r.slice().sort((a, b) => b.times - a.times);
    return r;
  }, [all, tab, fd, fe, fdt, fs, sort, et, now]);
  const sel = (id: string, v: string, set: (v: string) => void, label: string, opts: [string, string][]) => (
    <Select value={v} onValueChange={set}><SelectTrigger id={id} aria-label={label} className="w-full sm:w-44"><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value={ALL}>{label}</SelectItem>{opts.map(([k, x]) => <SelectItem key={k} value={k}>{x}</SelectItem>)}</SelectContent></Select>
  );
  const head = <PageHeader title={t("mr_t")} sub={t("mr_s")} />;
  if (!all.length) return <>{head}<Card><EmptyState icon={<CheckCircle2 />} title={t("no_mist_t")} desc={t("no_mist_d")} action={<Button asChild><Link to="/practice">{t("start_prac")}</Link></Button>} /></Card></>;

  const byD: Record<string, number> = {}; l.forEach((m) => { const d = BANK[m.qid].domain; byD[d] = (byD[d] || 0) + 1; });
  const parts = Object.keys(byD).sort((a, b) => byD[b] - byD[a]).map((d) => ({ l: t("d_" + d), v: byD[d], c: DOM_COLOR[d] }));
  const byS: Record<string, number> = {}; l.forEach((m) => { const k = BANK[m.qid].skill; byS[k] = (byS[k] || 0) + 1; });
  const rep = Object.keys(byS).filter((k) => byS[k] >= 2).sort((a, b) => byS[b] - byS[a]).slice(0, 2);

  return (
    <>
      {head}
      <Tabs value={tab} onValueChange={(v) => { setTab(v); setFd(ALL); }}>
        <TabsList className="max-w-full overflow-x-auto">
          <TabsTrigger value="all">{t("all_m", { n: cnt("all") })}</TabsTrigger><TabsTrigger value="math">{t("math_n", { n: cnt("math") })}</TabsTrigger><TabsTrigger value="rw">{t("rw_n", { n: cnt("rw") })}</TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="flex flex-wrap gap-3">
        {sel("fd", fd, setFd, t("domain"), Object.keys(DOM).filter((id) => tab === "all" || DOM[id].sub === tab).map((id) => [id, t("d_" + id)]))}
        {sel("fe", fe, setFe, t("err_type"), ["none", "c", "k", "r", "t"].map((k) => [k, t("et_" + k)]))}
        {sel("fdt", fdt, setFdt, t("all_time"), [["7", t("last7")], ["30", t("last30")]])}
        {sel("fs", fs, setFs, t("source"), [["practice", t("src_practice")], ["mock", t("src_mock")], ["diag", t("src_diag")]])}
      </div>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
        <div className="grid min-w-0 gap-4">
          <Card><CardHeader><CardTitle>{t("m_sum")}</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap items-center gap-4">
              <Donut parts={parts.length ? parts : [{ v: 1, c: "#E4ECE7", l: "" }]} center={String(l.length)} sub={t("mistakes_w")} size={140} />
              <ul className="grid min-w-[150px] flex-1 gap-1.5 text-sm">{parts.map((p) => <li key={p.l} className="flex items-center gap-2"><span className="size-2.5 shrink-0 rounded-full" style={{ background: p.c }} /><span className="flex-1">{p.l}</span><b>{p.v} ({Math.round((p.v / l.length) * 100)}%)</b></li>)}</ul>
            </CardContent></Card>
          {rep.length > 0 && <Card className="border-warn-line bg-warn-bg"><CardHeader><CardTitle className="[&_svg]:text-gold"><Lightbulb />{t("rec_next")}</CardTitle></CardHeader>
            <CardContent><CheckList items={rep.map((k) => ({ key: k, icon: <ArrowRight className="text-green-ink" />, body: <TLink to={`/practice?skill=${k}`}>{t("rep_ins", { s: SKILL[k].name, n: byS[k] })}</TLink> }))} /></CardContent></Card>}
          <Note className="text-xs">{t("mr_rule")}</Note>
        </div>
        <Card>
          <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
            <CardTitle>{t("m_list")}</CardTitle>
            <div className="flex items-center gap-2 text-sm"><span>{t("sort")}:</span>
              <Select value={sort} onValueChange={setSort}><SelectTrigger className="h-9 w-40" aria-label={t("sort")}><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="new">{t("newest")}</SelectItem><SelectItem value="old">{t("oldest")}</SelectItem><SelectItem value="rep">{t("most_rep")}</SelectItem></SelectContent></Select></div>
          </CardHeader>
          <div className="divide-y divide-line border-t border-line">
            {l.length ? l.map((m) => { const q = BANK[m.qid]; return (
              <div key={m.qid} className="flex flex-wrap items-center gap-4 px-5 py-3.5">
                <IconBox size="sm" tone="err"><X /></IconBox>
                <div className="min-w-0 flex-1 basis-56">
                  <b className="text-sm">{q.id.toUpperCase()} · {t("d_" + q.domain)}</b>
                  <small className="block text-ink-2">{SKILL[q.skill].name} · {date(m.at)} · {t("src_" + m.src)}</small>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5"><DiffBadge f={q.difficulty} />{m.times > 1 && <Badge variant="err">{t("missed_n", { n: m.times })}</Badge>}
                    <Select value={et[q.id] || "none"} onValueChange={(v) => { const e = kv.get<Record<string, string>>("etag", {}); if (v !== "none") e[q.id] = v; else delete e[q.id]; kv.set("etag", e); }}>
                      <SelectTrigger className="h-7 w-auto gap-1 px-2 text-xs" aria-label={t("err_type")}><SelectValue /></SelectTrigger>
                      <SelectContent>{["none", "c", "k", "r", "t"].map((k) => <SelectItem key={k} value={k}>{t("et_" + k)}</SelectItem>)}</SelectContent></Select>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="sm" variant="outline" asChild><Link to={`/solution?q=${q.id}`}>{t("view_rev")}</Link></Button>
                  <Button size="sm" variant="outline" asChild><Link to={`/practice?retry=${q.id}`}><RefreshCw />{t("retry_t")}</Link></Button>
                  <Button size="icon-sm" variant="ghost" aria-label={t("add_plan")} onClick={() => { E.addToPlan({ sub: q.sub, skill: q.skill, min: 15 }); toast.success(t("added_plan")); }}><Calendar /></Button>
                </div>
              </div>); }) : <p className="p-5 text-sm text-ink-2">{t("no_results")}</p>}
          </div>
        </Card>
      </div>
    </>
  );
}
