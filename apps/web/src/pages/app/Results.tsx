/* W-S11 Diagnostic results */
import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowRight, Calendar, Check, CheckCircle2, ClipboardList, Info, List, RefreshCw, Target, X } from "lucide-react";
import { BANK, byDomain, confidence, DOM, METHOD, pct, SKILL, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { EmptyState, IconBox, LETTERS, Note, PageHeader, SubjectBadge, SubjectIcon, ConfBadge } from "@/components/common";
import { Bar, CheckList, Grid, Table, TLink } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function Results() {
  const { t } = useT();
  useTitle(t("r_t"));
  const E = useEngine();
  const [open, setOpen] = useState(false);
  const dr = E.diagResult();
  const head = <PageHeader title={t("r_t")} sub={t("r_s")} mascot="trophy" />;
  if (!dr) return <>{head}<Card><EmptyState icon={<ClipboardList />} title={t("r_none_t")} desc={t("r_none_d")} action={<Button asChild><Link to="/diagnostic">{t("r_take")}</Link></Button>} /></Card></>;

  const e = dr.est, n = dr.atts.length;
  const one: Subject | null = e.total ? null : e.math ? "math" : "rw";
  const big = (one ? e[one]?.est : e.total) ?? 0;
  const ds = byDomain(dr.atts);
  const doms = Object.keys(ds).map((id) => ({ id, ...ds[id] }));
  const str = doms.filter((d) => d.acc >= 0.7).sort((a, b) => b.acc - a.acc);
  const imp = doms.filter((d) => d.acc < 0.7).sort((a, b) => a.acc - b.acc);
  const row = (d: (typeof doms)[number], ok: boolean) => ({
    key: d.id,
    icon: ok ? <CheckCircle2 className="text-green-ink" /> : <AlertCircle className="text-err" />,
    body: <><b>{t("d_" + d.id)}</b> — {t(ok ? "r_strong" : "r_needs")} ({pct(d.acc)}, {d.c}/{d.n}) <span className="text-xs text-ink-2">· {t("conf_" + confidence(d.n))}</span></>,
  });
  const recs = imp.slice(0, 3).map((d) => {
    const ws = E.weakSkills(DOM[d.id].sub).find((s) => s.dom === d.id) || SKILL[DOM[d.id].skills[0].id];
    return { key: d.id, icon: <ArrowRight className="text-green-ink" />, body: <TLink to={`/topic/${ws.id}`}>{t("r_rec_dom", { d: t("d_" + d.id), s: ws.name })}</TLink> };
  });
  recs.push({ key: "plan", icon: <ArrowRight className="text-green-ink" />, body: <TLink to="/planner">{t(imp.length ? "r_rec_plan" : "r_rec_ok")}</TLink> });

  return (
    <>
      {head}
      <Grid>
        <Card className="p-6">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-ink-2">
            {t(one ? "r_est_sec" : "r_est")}
            <Tooltip><TooltipTrigger aria-label={t("est_tip")}><Info className="size-4" /></TooltipTrigger><TooltipContent className="max-w-xs">{t("est_tip")}</TooltipContent></Tooltip>
          </div>
          <div className="mt-2 font-display text-[56px] font-extrabold leading-none text-deep-ink">{big} <small className="text-xl font-bold text-ink-2">/ {one ? 800 : 1600}</small></div>
          <Bar className="mt-4 h-3" value={one ? (big - 200) / 600 : (big - 400) / 1200} />
          <p className="mt-3 text-xs text-ink-2">{t("r_basis", { n, m: METHOD })}</p>
        </Card>
        <div className="grid gap-4">
          {(["math", "rw"] as Subject[]).map((s) => { const x = e[s]; if (!x) return null; return (
            <Card key={s} className="p-5">
              <div className="flex items-center gap-3"><IconBox size="sm" tone={s === "math" ? "green" : "purple"}><SubjectIcon sub={s} /></IconBox><b className="flex-1">{t(s === "math" ? "math" : "rw_long")}</b><span className="font-display text-2xl font-extrabold">{x.est} <small className="text-sm text-ink-2">/ 800</small></span></div>
              <Bar className="mt-3" value={x.acc} tone={s === "math" ? "green" : "purple"} />
              <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm"><span className="text-ink-2">{t("acc_of", { p: pct(x.acc), c: x.c, n: x.n })}</span><ConfBadge n={x.n} /></div>
            </Card>); })}
        </div>
      </Grid>
      <Grid>
        <Card><CardHeader><CardTitle><CheckCircle2 />{t("r_str")}</CardTitle></CardHeader><CardContent>{str.length ? <CheckList items={str.map((d) => row(d, true))} /> : <p className="text-sm text-ink-2">{t("none_yet")}</p>}</CardContent></Card>
        <Card className="border-err-line bg-err-bg"><CardHeader><CardTitle className="text-err [&_svg]:text-err"><AlertCircle />{t("r_imp")}</CardTitle></CardHeader><CardContent>{imp.length ? <CheckList items={imp.map((d) => row(d, false))} /> : <p className="text-sm text-ink-2">{t("none_yet")}</p>}</CardContent></Card>
      </Grid>
      <Card>
        <CardHeader><CardTitle><Target />{t("r_rec")}</CardTitle></CardHeader>
        <CardContent><CheckList items={recs} /><Note className="mt-4">{t("r_conf_note")}</Note></CardContent>
      </Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" aria-expanded={open} aria-controls="rvl" onClick={() => setOpen(!open)}><List />{t(open ? "r_hide" : "r_review")}</Button>
          <Button variant="outline" asChild><Link to="/diagnostic"><RefreshCw />{t("r_retake")}</Link></Button>
        </div>
        <Button asChild><Link to="/planner"><Calendar />{t("r_build")}<ArrowRight /></Link></Button>
      </div>
      {open && (
        <Card id="rvl">
          <Table head={["#", t("questions"), t("r_your"), t("r_correct"), ""]} rows={dr.atts.map((a, i) => { const q = BANK[a.qid]; return [
            i + 1,
            <span className="flex flex-wrap items-center gap-2"><SubjectBadge sub={q.sub} /><span className="text-xs text-ink-2">{t("d_" + q.domain)} · {SKILL[q.skill]?.name}</span></span>,
            <Badge variant={a.ok ? "default" : "err"}>{a.ok ? <Check /> : <X />}{a.ch >= 0 ? LETTERS[a.ch] : "—"}</Badge>,
            <b>{LETTERS[q.answer]}</b>,
            <TLink to={`/solution?q=${q.id}`}>{t("r_sol")}</TLink>,
          ]; })} />
        </Card>
      )}
    </>
  );
}
