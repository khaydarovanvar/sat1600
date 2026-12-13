/* AI-02 Exam instructions & check. The clock starts only after the attempt is created. */
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Calculator, ClipboardList, Clock, Info, Layers, List, Loader2 } from "lucide-react";
import { MOCK, mockItems, type MockType } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { loadExam, startExam, TEST_KEY, useChecks } from "@/lib/exam";
import { DeviceChecks, moduleList, RulesList } from "@/components/examkit";
import { IconBox } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export default function ExamCheck() {
  const { type } = useParams();
  const T: MockType = type && type in MOCK ? (type as MockType) : "full";
  const { t } = useT();
  useTitle(t("ec_t"));
  const nav = useNavigate();
  const [ack, setAck] = useState(false), [busy, setBusy] = useState(false), [replace, setReplace] = useState(false);
  const b = MOCK[T], fail = useChecks(b.sections.includes("math")).some((c) => c.st === "fail");
  const hm = (m: number) => (m >= 60 ? t("hm", { h: Math.floor(m / 60), m: m % 60 }) : t("h_only", { m }));
  const mods = moduleList(T), preview = mockItems(T).length;
  const go = () => {
    const old = loadExam();
    if (old && !replace) { setReplace(true); return; }
    setBusy(true);
    // In the full product the server creates the attempt; the clock starts only after it confirms.
    setTimeout(() => { startExam(T); nav(`/exam/${T}`, { replace: true }); }, 500);
  };

  return (
    <>
      <Link to="/mock-lobby" className="flex w-fit items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-green-ink"><ArrowLeft className="size-4" />{t("mk_t")}</Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl"><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("ec_t")}</h1><p className="mt-1.5 text-ink-2">{t("ec_s", { n: t(TEST_KEY[T]) })}</p></div>
      </div>
      <Card className="flex flex-wrap items-center gap-x-8 gap-y-4 p-5">
        <div className="flex items-center gap-3"><IconBox size="lg"><ClipboardList /></IconBox><div><h2 className="font-display text-lg font-bold">{t("lb_n_" + T)}</h2><p className="text-sm text-ink-2">{t("lb_blueprint")}</p></div></div>
        {[[<Clock key="c" />, "ec_total", "≈ " + hm(b.min)], [<Layers key="l" />, "ec_modules", String(b.mods)], [<List key="q" />, "ec_questions", String(b.q)]].map(([ic, l, v]) => (
          <div key={l as string} className="flex items-center gap-2.5"><span className="text-green-ink [&_svg]:size-5">{ic}</span><div><small className="block text-xs text-ink-2">{t(l as string)}</small><b className="font-display text-lg">{v}</b></div></div>
        ))}
      </Card>
      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>{t("ec_structure")}</CardTitle></CardHeader>
          <CardContent>
            <ol className="grid gap-3">
              {mods.map((m, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className={cn("grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold text-white", m.sub === "math" ? "bg-green" : "bg-purple")}>{i + 1}</span>
                  <div><b className="block text-sm">{t(m.sub === "math" ? "math" : "rw_long")} — {t("module_n", { n: m.n })}</b><small className="text-ink-2">≈ {t("h_only", { m: m.min })} · {t("questions_n", { n: m.q })}</small></div>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-xs text-ink-2">{t("ec_preview", { q: preview })}</p>
          </CardContent>
        </Card>
        <Card><CardHeader><CardTitle>{t("ec_rules")}</CardTitle></CardHeader><CardContent><RulesList /></CardContent></Card>
        <div className="grid gap-4">
          <Card>
            <CardHeader><CardTitle>{t("ec_tools")}</CardTitle></CardHeader>
            <CardContent className="grid gap-3 text-sm">
              {b.sections.includes("math") ? <>
                <p className="flex gap-2.5"><Calculator className="mt-0.5 size-[18px] shrink-0 text-green-ink" /><span><b>{t("ec_graph")}</b> <span className="text-ink-2">({t("ec_math_only")})</span><br /><span className="text-ink-2">{t("ec_graph_d")}</span></span></p>
                <p className="flex gap-2.5"><BookOpen className="mt-0.5 size-[18px] shrink-0 text-green-ink" /><span><b>{t("reference")}</b><br /><span className="text-ink-2">{t("ec_ref_d")}</span></span></p>
              </> : <p className="text-ink-2">{t("ec_no_tools")}</p>}
            </CardContent>
          </Card>
          <Card><CardHeader><CardTitle>{t("ec_device")}</CardTitle></CardHeader><CardContent><DeviceChecks t={T} /></CardContent></Card>
        </div>
      </div>
      <p className="flex items-start gap-2 rounded-xl border border-warn-line bg-warn-bg px-4 py-3 text-sm"><Info className="mt-0.5 size-4 shrink-0 text-gold" /><span><b>{t("ec_important")}</b> {t("ec_timer")}</span></p>
      {fail && <p className="rounded-xl border border-err/30 bg-err-bg px-4 py-3 text-sm text-err" role="alert">{t("ec_fail")}</p>}
      <Card className="flex flex-wrap items-center gap-3 p-4">
        <label className="flex flex-1 cursor-pointer items-center gap-3 text-sm font-semibold">
          <Checkbox checked={ack} onCheckedChange={(v) => setAck(!!v)} />{t("ec_ack")}
        </label>
        <Button variant="outline" asChild><Link to="/mock-lobby"><ArrowLeft />{t("back")}</Link></Button>
        <Button size="lg" disabled={!ack || fail || busy} onClick={go}>{busy ? <><Loader2 className="animate-spin" />{t("ec_creating")}</> : <>{t("start_test")}<ArrowRight /></>}</Button>
      </Card>
      <Dialog open={replace && !busy} onOpenChange={setReplace}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ec_replace_t")}</DialogTitle><DialogDescription>{t("ec_replace_d", { n: t(TEST_KEY[loadExam()?.t || "full"]) })}</DialogDescription></DialogHeader>
          <DialogFooter>
            <Button variant="outline" asChild><Link to={`/exam/${loadExam()?.t || T}`}>{t("ec_resume_old")}</Link></Button>
            <Button variant="destructive" onClick={go}>{t("ec_start_new")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
