/* AI-01 Mock test lobby. Choosing a test here never starts the clock. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Calculator, CheckCircle2, Clock, History, Info, Layers, List, Monitor, Sparkles, Shapes } from "lucide-react";
import { MOCK, mockItems, MODULE, type MockType, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { loadExam } from "@/lib/exam";
import { DeviceChecks, RulesList } from "@/components/examkit";
import { EmptyState, IconBox, PageHeader } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const TESTS: { id: MockType; icon: JSX.Element; tone: "green" | "warn" | "purple"; subs: Subject[] }[] = [
  { id: "full", icon: <Layers />, tone: "green", subs: ["math", "rw"] },
  { id: "math", icon: <Calculator />, tone: "warn", subs: ["math"] },
  { id: "rw", icon: <BookOpen />, tone: "purple", subs: ["rw"] },
];

export default function Lobby() {
  const { t, date } = useT();
  useTitle(t("lb_t"));
  const E = useEngine();
  const [tab, setTab] = useState("full"), [scope, setScope] = useState<"math" | "rw" | "both">("both");
  const [dlg, setDlg] = useState<null | "check" | "rules">(null);
  const res = E.mockResults(), ses = loadExam();
  const hm = (m: number) => (m >= 60 ? t("hm", { h: Math.floor(m / 60), m: m % 60 }) : t("h_only", { m }));
  const list = TESTS.filter((x) => scope === "both" || (x.subs.length === 1 && x.subs[0] === scope));

  return (
    <>
      <PageHeader title={t("mk_t")} sub={t("lb_s")} mascot="gradcap" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={tab} onValueChange={setTab}><TabsList><TabsTrigger value="full">{t("full_len")}</TabsTrigger><TabsTrigger value="sec">{t("sec_tests")}</TabsTrigger></TabsList></Tabs>
        <Button variant="outline" size="sm" className="h-10" asChild><Link to="/analytics?tab=mocks"><History />{t("history")}</Link></Button>
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold" id="scope-l">{t("lb_scope")}</p>
        <div role="group" aria-labelledby="scope-l" className="grid gap-2 sm:grid-cols-3">
          {([["math", <Calculator key="m" />, "math"], ["rw", <BookOpen key="r" />, "rw_long"], ["both", <Shapes key="b" />, "both"]] as const).map(([k, ic, l]) => (
            <button key={k} type="button" aria-pressed={scope === k} onClick={() => setScope(k)}
              className={cn("flex h-11 items-center justify-center gap-2 rounded-xl border-[1.5px] bg-surface text-sm font-semibold transition [&_svg]:size-[18px]", scope === k ? "border-green bg-mint text-deep-ink" : "border-line hover:border-green/50")}>
              {ic}{t(l)}{scope === k && <CheckCircle2 className="text-green-ink" />}
            </button>
          ))}
        </div>
      </div>

      {tab === "full" ? (
        <div className="grid gap-3">
          {list.map((x) => {
            const b = MOCK[x.id], last = res.find((r) => r.t === x.id), inprog = ses?.t === x.id;
            const qs = b.sections.map((s) => t(s === "math" ? "lb_q_math" : "lb_q_rw", { n: MODULE[s].q * 2 })).join(", ");
            return (
              <Card key={x.id} className="p-5">
                <div className="flex flex-wrap items-start gap-4">
                  <IconBox size="lg" tone={x.tone}>{x.icon}</IconBox>
                  <div className="min-w-0 flex-1 basis-[200px]">
                    <h2 className="font-display text-[19px] font-bold">{t("lb_n_" + x.id)}</h2>
                    <p className="text-sm text-ink-2">{t("lb_blueprint")}</p>
                  </div>
                  {inprog ? <Button asChild className="max-sm:w-full"><Link to={`/exam/${x.id}`}>{t("resume_test")}<ArrowRight /></Link></Button>
                    : <Button asChild className="max-sm:w-full"><Link to={`/exam-check/${x.id}`}>{t("lb_continue")}<ArrowRight /></Link></Button>}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm [&_span]:flex [&_span]:items-center [&_span]:gap-1.5 [&_svg]:size-4 [&_svg]:text-green-ink">
                  <span><Clock />≈ {hm(b.min)}</span>
                  <span><Layers />{t("modules_n", { n: b.mods })}{b.sections.length > 1 && <small className="text-ink-2">({t("lb_per_sec")})</small>}</span>
                  <span><List />{t("questions_n", { n: b.q })}<small className="text-ink-2">({qs})</small></span>
                  <span><Calculator />{t(x.id === "rw" ? "no_calc" : x.id === "math" ? "calc_ok" : "calc_math")}</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm">
                  <span className="text-ink-2">{t("lb_latest", { d: last ? date(last.at) : "—" })}{last?.est.total ? ` · ${last.est.total}` : last?.est.math ? ` · ${last.est.math.est}` : last?.est.rw ? ` · ${last.est.rw.est}` : ""}</span>
                  {inprog ? <Badge variant="purple"><Clock />{t("st_prog")}</Badge> : last ? <Badge><CheckCircle2 />{t("st_done")}</Badge> : <Badge variant="muted">{t("st_not")}</Badge>}
                </div>
                <p className="mt-2 text-xs text-ink-2">{t("preview_struct", { q: mockItems(x.id).length, min: b.sections.reduce((a, s) => a + MODULE[s].min, 0) })}</p>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card><EmptyState icon={<Sparkles />} title={t("lb_sec_t")} desc={t("lb_sec_d")} action={<Button asChild><Link to="/ai-practice">{t("lb_sec_cta")}<ArrowRight /></Link></Button>} /></Card>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" onClick={() => setDlg("check")}><Monitor />{t("lb_check")}</Button>
        <Button variant="outline" onClick={() => setDlg("rules")}><Info />{t("lb_rules")}</Button>
        <p className="flex min-w-[240px] flex-1 items-start gap-2 rounded-xl border border-warn-line bg-warn-bg px-3.5 py-2.5 text-sm"><Info className="mt-0.5 size-4 shrink-0 text-gold" />{t("lb_note")}</p>
      </div>

      <Dialog open={!!dlg} onOpenChange={(o) => !o && setDlg(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t(dlg === "check" ? "lb_check" : "lb_rules")}</DialogTitle>
            <DialogDescription>{t(dlg === "check" ? "lb_check_d" : "lb_rules_d")}</DialogDescription></DialogHeader>
          {dlg === "check" ? <DeviceChecks t="full" /> : <RulesList />}
          <DialogFooter><Button onClick={() => setDlg(null)}>{t("close")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
