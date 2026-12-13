/* AI-04 Review & submit the current module. */
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Bookmark, Check, CheckCircle2, Circle, ClipboardList, Loader2, Timer } from "lucide-react";
import { examLeft, MOCK } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { loadExam, moduleItems, saveExam, submitModule, TEST_KEY, useTick } from "@/lib/exam";
import { EmptyState } from "@/components/common";
import { clock, GridLegend, QuestionGrid } from "@/components/exam";
import { Ring } from "@/components/charts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export default function ReviewSubmit() {
  const { t } = useT();
  useTitle(t("rs_t"));
  const E = useEngine();
  const nav = useNavigate();
  useTick(500);
  const [f, setF] = useState<"all" | "un" | "mk">("all"), [confirm, setConfirm] = useState(false), [busy, setBusy] = useState(false);
  const S = loadExam();
  const left = S ? examLeft(S) : 0;

  const submit = () => {
    const s = loadExam(); if (!s) return;
    setBusy(true);
    setTimeout(() => {
      const r = submitModule(E, s);
      if (r.next === "break") nav(`/exam/${s.t}`, { replace: true });
      else nav(`/exam-results?id=${r.rid}`, { replace: true });
    }, 600);
  };
  // Time ran out while reviewing: the module is submitted automatically.
  useEffect(() => { if (S && S.phase === "q" && S.endsAt && left <= 0 && !busy) submit(); }); // eslint-disable-line react-hooks/exhaustive-deps

  if (!S || S.phase !== "q") {
    return <Card className="p-6"><EmptyState icon={<ClipboardList />} title={t("rs_none_t")} desc={t("rs_none_d")}
      action={<Button asChild><Link to={S ? `/exam/${S.t}` : "/mock-lobby"}>{t(S ? "rs_back_exam" : "lb_t")}</Link></Button>} /></Card>;
  }
  const secs = MOCK[S.t].sections, sub = secs[S.sec], mod = moduleItems(S);
  const answered = mod.filter((x) => S.ans[x] != null).length, marked = mod.filter((x) => S.mk[x]).length, un = mod.length - answered;
  const open = (i: number) => { saveExam({ ...S, i }); nav(`/exam/${S.t}`); };
  const hidden = (x: string) => (f === "un" ? S.ans[x] != null : f === "mk" ? !S.mk[x] : false);
  const last = S.sec === secs.length - 1;

  return (
    <>
      <Link to={`/exam/${S.t}`} className="flex w-fit items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-green-ink"><ArrowLeft className="size-4" />{t("rs_back_exam")}</Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("rs_t")}</h1>
          <p className="mt-1.5 text-ink-2">{t(TEST_KEY[S.t])} · {t("rs_mod", { m: S.sec + 1, n: secs.length, s: t(sub === "math" ? "math" : "rw_long") })}</p></div>
        <div role="timer" aria-label={t("time_left")} className={cn("flex items-center gap-2 rounded-xl border bg-surface px-4 py-2", left < 5 * 60000 ? "border-err-line text-err" : "border-line")}>
          <Timer className="size-5" /><div><small className="block text-xs text-ink-2">{t("time_left")}</small><b className="font-display text-xl tabular-nums">{clock(left)}</b></div>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="flex items-center gap-4 p-5"><Ring value={answered / mod.length} size={68} /><div><small className="text-sm text-ink-2">{t("rs_progress")}</small><b className="block font-display text-xl">{answered}/{mod.length}</b></div></Card>
        {[[<CheckCircle2 key="a" className="text-green-ink" />, "rs_answered", answered], [<Circle key="u" className="text-ink-2" />, "rs_unanswered", un], [<Bookmark key="m" className="fill-gold text-gold" />, "rs_marked", marked]].map(([ic, l, v]) => (
          <Card key={l as string} className="flex items-center gap-3 p-5"><span className="[&_svg]:size-7">{ic}</span><div><small className="text-sm text-ink-2">{t(l as string)}</small><b className="block font-display text-2xl">{v as number}</b></div></Card>
        ))}
      </div>
      <Card>
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-3 space-y-0">
          <CardTitle>{t("rs_grid")}</CardTitle>
          <Tabs value={f} onValueChange={(v) => setF(v as typeof f)} className="min-w-0 max-w-full">
            <TabsList><TabsTrigger value="all">{t("all")}</TabsTrigger><TabsTrigger value="un">{t("rs_unanswered")} ({un})</TabsTrigger><TabsTrigger value="mk">{t("rs_marked")} ({marked})</TabsTrigger></TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          {(f === "un" && !un) || (f === "mk" && !marked) ? <p className="py-6 text-center text-sm text-ink-2">{t(f === "un" ? "rs_none_un" : "rs_none_mk")}</p>
            : <div className="max-w-3xl"><QuestionGrid ids={mod} cur={-1} cols={Math.min(10, mod.length)} hidden={hidden} answered={(x) => S.ans[x] != null} marked={(x) => !!S.mk[x]} onGo={open} /></div>}
          <GridLegend items={[{ icon: <Check className="size-4 text-green-ink" />, label: t("rs_lg_a") }, { icon: <Circle className="size-4 text-ink-2" />, label: t("rs_lg_u") }, { icon: <Bookmark className="size-4 fill-gold text-gold" />, label: t("rs_lg_m") }]} />
          <p className="mt-3 text-sm text-ink-2">{t("rs_click")}</p>
        </CardContent>
      </Card>
      {un > 0 && <p className="flex items-start gap-2 rounded-xl border border-warn-line bg-warn-bg px-4 py-3 text-sm"><AlertTriangle className="mt-0.5 size-4 shrink-0 text-gold" />{t("rs_warn_un", { n: un })}</p>}
      <div className="flex flex-wrap justify-between gap-3">
        <Button variant="outline" asChild><Link to={`/exam/${S.t}`}><ArrowLeft />{t("rs_return")}</Link></Button>
        <Button size="lg" onClick={() => setConfirm(true)}>{t(last ? "rs_submit_test" : "submit_mod")}</Button>
      </div>
      <Dialog open={confirm} onOpenChange={(o) => !busy && setConfirm(o)}>
        <DialogContent hideClose={busy}>
          <DialogHeader><DialogTitle>{t(last ? "rs_c_test_t" : "rs_c_mod_t")}</DialogTitle>
            <DialogDescription>{t(last ? "rs_c_test_d" : "rs_c_mod_d")}{un > 0 && <> {t("rs_c_un", { n: un })}</>}</DialogDescription></DialogHeader>
          <DialogFooter>
            <Button variant="outline" disabled={busy} autoFocus onClick={() => setConfirm(false)}>{t("rs_return")}</Button>
            <Button disabled={busy} onClick={submit}>{busy ? <><Loader2 className="animate-spin" />{t("rs_processing")}</> : t(last ? "rs_submit_test" : "submit_mod")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
