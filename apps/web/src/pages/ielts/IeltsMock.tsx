/* IELTS Mock Tests: full mocks per module, single-section tests, the real test's format and the student's results. */
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, BarChart3, CheckCircle2, Clock, Headphones, Info, Layers, Mic, PenLine, BookOpen, PlayCircle, RotateCcw } from "lucide-react";
import { fmtBand, IELTS_MOCKS, ieltsSetup, mockBands, mockResults, mockRun, MOCK_BY_ID, REAL_FORMAT, secLimit, startMock, abandonRun, type IeltsMock as Mock, type MockSec } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { EmptyState, Note } from "@/components/common";
import { IeltsHero } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const SEC_ICON: Record<MockSec, typeof Headphones> = { listening: Headphones, reading: BookOpen, writing: PenLine, speaking: Mic };
const TABS = ["full", "section", "results"] as const;
const mins = (m: Mock, secs: MockSec[]) => Math.round(secs.reduce((n, s) => n + secLimit(m, s), 0) / 60000);

export default function IeltsMock() {
  const { t, date } = useT();
  useTitle(t("ie_mk_t"));
  const E = useEngine(), nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const tab = (TABS as readonly string[]).includes(sp.get("tab") || "") ? (sp.get("tab") as (typeof TABS)[number]) : "full";
  const module = ieltsSetup(E).module || "academic";
  const run = mockRun(E);
  const results = [...mockResults(E)].reverse();
  const [confirm, setConfirm] = useState<null | { mock: string; secs: MockSec[] }>(null);
  const begin = (mock: string, secs: MockSec[]) => (run ? setConfirm({ mock, secs }) : go(mock, secs));
  const go = (mock: string, secs: MockSec[]) => { if (run) abandonRun(E); if (startMock(E, mock, secs)) nav("/ielts/mock/run"); };
  const mine = IELTS_MOCKS.filter((m) => m.module === module), other = IELTS_MOCKS.filter((m) => m.module !== module);
  return (
    <div className="grid gap-5">
      <IeltsHero title={t("ie_mk_t")} sub={t("ie_mk_sub")} mascot="ie-trophy" kicker={t("ie_mk_kicker")} />
      <Note>{t("ie_mk_sample_note")}</Note>
      {run && MOCK_BY_ID[run.mock] && (
        <Card className="border-green bg-mint/50">
          <CardContent className="flex flex-wrap items-center gap-3 p-4">
            <RotateCcw className="size-6 text-green-ink" />
            <div className="min-w-0 flex-1"><b className="block">{t("ie_mk_resume_t")}</b><span className="text-sm text-ink-2">{MOCK_BY_ID[run.mock].title} · {t("ie_mk_sec_of", { a: run.idx + 1, b: run.secs.length })} · {t("ie_sk_" + run.secs[run.idx])}</span></div>
            <Button variant="outline" onClick={() => abandonRun(E)}>{t("ie_mk_discard")}</Button>
            <Button asChild><Link to="/ielts/mock/run">{t("ie_mk_resume")}<ArrowRight /></Link></Button>
          </CardContent>
        </Card>
      )}
      <div className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-surface p-1" role="tablist" aria-label={t("ie_mk_t")}>
        {TABS.map((k) => {
          const I = k === "full" ? Layers : k === "section" ? Clock : BarChart3;
          return <button key={k} role="tab" aria-selected={tab === k} onClick={() => setSp(k === "full" ? {} : { tab: k }, { replace: true })} className={cn("flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-sm font-bold transition-colors max-sm:text-xs", tab === k ? "bg-green text-white" : "text-ink-2 hover:bg-mint")}><I className="size-4 shrink-0" />{t("ie_mk_tab_" + k)}</button>;
        })}
      </div>

      {tab === "full" && (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            {[...mine, ...other].map((m) => (
              <Card key={m.id} className={cn("flex flex-col p-5", m.module === module && "border-green")}>
                <div className="flex items-start justify-between gap-2"><b className="text-lg">{t(m.module === "general" ? "ie_mk_gt" : "ie_mk_ac")}</b>{m.module === module && <Badge>{t("ie_mk_yours")}</Badge>}</div>
                <ul className="mt-3 grid flex-1 gap-1.5 text-sm text-ink-2">
                  <li className="flex gap-2"><CheckCircle2 className="size-4 shrink-0 text-green-ink" />{t(m.module === "general" ? "ie_mk_gt_for" : "ie_mk_ac_for")}</li>
                  <li className="flex gap-2"><CheckCircle2 className="size-4 shrink-0 text-green-ink" />{t("ie_mk_4secs")}</li>
                  <li className="flex gap-2"><CheckCircle2 className="size-4 shrink-0 text-green-ink" />{t("ie_mk_len", { n: mins(m, ["listening", "reading", "writing"]) })}</li>
                </ul>
                <Button className="mt-4" onClick={() => begin(m.id, ["listening", "reading", "writing", "speaking"])}><PlayCircle />{t(m.module === "general" ? "ie_mk_start_gt" : "ie_mk_start_ac")}</Button>
              </Card>
            ))}
          </div>
          <Format />
          <BeforeStart />
        </>
      )}

      {tab === "section" && (
        <div className="grid gap-4">
          <p className="text-ink-2">{t("ie_mk_section_d")}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(["listening", "reading", "writing", "speaking"] as MockSec[]).map((s) => {
              const m = mine[0], I = SEC_ICON[s], n = Math.round(secLimit(m, s) / 60000);
              return (
                <Card key={s} className="flex flex-col p-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-mint text-green-ink"><I className="size-5" /></span>
                  <b className="mt-3 text-[17px]">{t("ie_sk_" + s)}</b>
                  <span className="flex-1 text-sm text-ink-2">{s === "speaking" ? t("ie_mk_untimed") : t("ie_n_min", { n })}</span>
                  <Button className="mt-3" variant="outline" onClick={() => begin(m.id, [s])}>{t("ie_mk_start_sec")}</Button>
                </Card>
              );
            })}
          </div>
          <Format />
        </div>
      )}

      {tab === "results" && (results.length ? (
        <Card>
          <CardHeader><CardTitle>{t("ie_mk_results")}</CardTitle></CardHeader>
          <CardContent className="grid gap-2">
            {results.map((r) => {
              const m = MOCK_BY_ID[r.mock], b = mockBands(E, r);
              const shown = r.secs.length === 4 ? b.overall : r.secs.length === 1 ? b.bands[r.secs[0]] : null;
              return (
                <Link key={r.id} to={`/ielts/mock/result/${r.id}`} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3 hover:bg-mint/40">
                  <BarChart3 className="size-5 text-green-ink" />
                  <div className="min-w-0 flex-1"><b className="block truncate">{m ? t(m.module === "general" ? "ie_mk_gt" : "ie_mk_ac") : r.mock}</b><span className="text-sm text-ink-2">{date(r.at)} · {r.secs.length === 4 ? t("ie_mk_full") : r.secs.map((s) => t("ie_sk_" + s)).join(", ")}</span></div>
                  <span className={cn("rounded-lg px-2.5 py-1 font-display text-lg font-bold", shown != null ? "bg-warn-bg text-gold-ink" : "bg-canvas text-ink-2 text-sm")}>{shown != null ? fmtBand(shown) : t("ie_mk_pending")}</span>
                </Link>
              );
            })}
          </CardContent>
        </Card>
      ) : <EmptyState icon={<BarChart3 />} title={t("ie_mk_none_t")} desc={t("ie_mk_none_d")} action={<Button onClick={() => setSp({}, { replace: true })}>{t("ie_mk_tab_full")}</Button>} />)}

      <Dialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ie_mk_replace_q")}</DialogTitle><DialogDescription>{t("ie_mk_replace_d")}</DialogDescription></DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirm(null)}>{t("ie_keep_going")}</Button>
            <Button variant="destructive" onClick={() => { const c = confirm!; setConfirm(null); go(c.mock, c.secs); }}>{t("ie_mk_replace_yes")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Format() {
  const { t } = useT();
  return (
    <Card>
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-2"><CardTitle>{t("ie_mk_format")}</CardTitle><span className="flex items-center gap-1 text-xs text-ink-2"><Info className="size-3.5" />{t("ie_mk_format_note")}</span></CardHeader>
      <CardContent className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {REAL_FORMAT.map((f) => { const I = SEC_ICON[f.s]; return (
          <div key={f.s} className="grid justify-items-center gap-1 rounded-xl border border-line p-3 text-center">
            <I className="size-6 text-green-ink" /><b>{t("ie_sk_" + f.s)}</b><span className="text-sm font-semibold text-green-ink">{t("ie_n_min", { n: f.min })}</span><span className="text-xs text-ink-2">{f.parts}</span>
          </div>
        ); })}
        <div className="col-span-2 grid place-items-center gap-1 rounded-xl bg-warn-bg p-3 text-center md:col-span-1"><Clock className="size-6 text-gold-ink" /><b className="text-sm">{t("ie_mk_total")}</b><span className="font-display text-lg font-bold">{t("ie_mk_total_v")}</span></div>
      </CardContent>
    </Card>
  );
}

function BeforeStart() {
  const { t } = useT();
  return (
    <Card className="bg-mint/40">
      <CardContent className="grid items-center gap-4 p-5 md:grid-cols-[1fr_auto]">
        <div>
          <b className="text-lg">{t("ie_mk_before")}</b>
          <ul className="mt-2 grid gap-1.5 text-sm">
            {["ie_mk_b1", "ie_mk_b2", "ie_mk_b3", "ie_mk_b4"].map((k) => <li key={k} className="flex gap-2"><CheckCircle2 className="size-4 shrink-0 text-green-ink" />{t(k)}</li>)}
          </ul>
        </div>
        <img src="./assets/m-ie-mock.webp" alt="" className="h-36 w-auto justify-self-center max-sm:hidden" />
      </CardContent>
    </Card>
  );
}
