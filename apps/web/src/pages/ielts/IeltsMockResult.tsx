/* IELTS mock test result: Listening and Reading are marked at once; Writing and Speaking get an AI band estimate on request. */
import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Loader2, RotateCcw, Sparkles } from "lucide-react";
import { countWords, fmtBand, ieltsState, mockBands, mockResults, MOCK_BY_ID, S_CRIT, setSpeakingFeedback, setWritingFeedback, SPEAKING_BY_ID, W_CRIT, WRITING_BY_ID, type MockSec } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { aiOn, askIelts, type AiFail } from "@/lib/ai";
import { cn } from "@/lib/utils";
import { Note } from "@/components/common";
import { Crumbs } from "@/components/kit";
import { AiNote } from "@/components/ieltsws";
import { SEC_ICON } from "@/pages/ielts/IeltsMock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const spWords = (tr: string) => countWords(tr.replace(/^Q: .*$/gm, "").replace(/\(no answer\)/g, ""));

export default function IeltsMockResult() {
  const { id = "" } = useParams();
  const { t, lang, date } = useT();
  useTitle(t("ie_mk_result_t"));
  const E = useEngine();
  const r = mockResults(E).find((x) => x.id === id);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<AiFail | "off" | null>(aiOn ? null : "off");
  if (!r) return <Navigate to="/ielts/mock?tab=results" replace />;
  const m = MOCK_BY_ID[r.mock], st = ieltsState(E), { bands, overall } = mockBands(E, r);
  const ws = r.w.map((x) => (st.w || []).find((a) => a.id === x)).filter(Boolean) as NonNullable<typeof st.w>[number][];
  const sps = r.sp.map((x) => (st.sp || []).find((a) => a.id === x)).filter(Boolean) as NonNullable<typeof st.sp>[number][];
  const pending = [...ws.filter((x) => !x.fb && x.words >= 20), ...sps.filter((x) => !x.fb && spWords(x.transcript) >= 20)];
  const tooShort = ws.some((x) => !x.fb && x.words < 20) || sps.some((x) => !x.fb && spWords(x.transcript) < 20);
  const getAll = async () => {
    setBusy(true); setFail(null);
    for (const w of ws.filter((x) => !x.fb && x.words >= 20)) {
      const p = WRITING_BY_ID[w.prompt];
      const res = await askIelts({ task: w.task, prompt: p ? [p.prompt, ...(p.bullets || []).map((b) => "- " + b), p.chart ? "Data: " + JSON.stringify(p.chart) : ""].filter(Boolean).join("\n") : "", text: w.text, lang, crits: w.task === "w2" ? W_CRIT.w2 : W_CRIT.w1 });
      if ("fb" in res) setWritingFeedback(E, w.id, res.fb); else { setFail(res.fail); setBusy(false); return; }
    }
    for (const s of sps.filter((x) => !x.fb && spWords(x.transcript) >= 20)) {
      const c = SPEAKING_BY_ID[s.card];
      const prompt = c?.part === 2 ? `Part 2 cue card: ${c.qs[0]}\nYou should say: ${(c.points || []).join("; ")}` : `Part ${s.part}: ${c?.title || ""}`;
      const res = await askIelts({ task: ("s" + s.part) as "s1" | "s2" | "s3", prompt, text: s.transcript, lang, crits: S_CRIT });
      if ("fb" in res) setSpeakingFeedback(E, s.id, res.fb); else { setFail(res.fail); setBusy(false); return; }
    }
    setBusy(false);
  };
  const full = r.secs.length === 4;
  return (
    <div className="grid gap-4">
      <Crumbs items={[{ to: "/ielts", label: t("ie_home_t") }, { to: "/ielts/mock", label: t("ie_mk_t") }, { label: t("ie_mk_result_t") }]} />
      <Card className="overflow-hidden">
        <div className="grid gap-4 bg-deep p-5 text-white sm:grid-cols-[auto_1fr_auto] sm:items-center">
          <div className="grid size-28 place-items-center rounded-2xl bg-white/10 text-center">
            <span><span className="block text-xs text-[#BDE3CB]">{full ? t("ie_mk_overall") : t("ie_band")}</span><b className="font-display text-4xl">{full ? fmtBand(overall) : fmtBand(bands[r.secs[0]] ?? null)}</b></span>
          </div>
          <div>
            <b className="block text-xl">{m ? t(m.module === "general" ? "ie_mk_gt" : "ie_mk_ac") : r.mock}</b>
            <p className="mt-1 text-sm text-[#BDE3CB]">{date(r.at)} · {full ? t("ie_mk_full") : r.secs.map((s) => t("ie_sk_" + s)).join(", ")}</p>
            {full && overall == null && <p className="mt-1 text-sm text-[#BDE3CB]">{t("ie_mk_overall_wait")}</p>}
          </div>
          <div className="flex flex-wrap gap-2"><Button variant="secondary" asChild><Link to="/ielts/mock"><RotateCcw />{t("ie_mk_another")}</Link></Button></div>
        </div>
      </Card>
      <div className={cn("grid gap-3", r.secs.length > 1 ? "grid-cols-2 lg:grid-cols-4" : "max-w-sm")}>
        {r.secs.map((s) => { const I = SEC_ICON[s]; const b = bands[s]; const lr = s === "listening" || s === "reading" ? r.lr[s] : undefined; return (
          <Card key={s} className="p-4">
            <div className="flex items-center gap-2"><I className="size-5 text-green-ink" /><b>{t("ie_sk_" + s)}</b></div>
            <b className="mt-2 block font-display text-3xl">{b != null ? fmtBand(b) : "–"}</b>
            <span className="text-sm text-ink-2">{lr ? t("ie_score", { a: lr.correct, b: lr.total }) : b == null ? t("ie_mk_needs_ai") : t("ie_mk_ai_est")}</span>
          </Card>
        ); })}
      </div>
      {(r.secs.includes("writing") || r.secs.includes("speaking")) && (
        <Card>
          <CardContent className="grid gap-3 p-5">
            <div className="flex flex-wrap items-center gap-3">
              <Sparkles className="size-6 text-green-ink" />
              <div className="min-w-0 flex-1"><b className="block">{t("ie_mk_ai_t")}</b><span className="text-sm text-ink-2">{t("ie_mk_ai_d", { n: pending.length })}</span></div>
              {pending.length > 0 && <Button onClick={getAll} disabled={busy || fail === "off"}>{busy ? <Loader2 className="animate-spin" /> : <Sparkles />}{busy ? t("ie_fb_wait") : t("ie_mk_ai_go")}</Button>}
            </div>
            {tooShort && <p className="text-sm text-ink-2">{t("ie_mk_w_short")}</p>}
            {fail && <AiNote reason={fail} />}
          </CardContent>
        </Card>
      )}
      {(ws.length > 0 || sps.length > 0) && (
        <Card>
          <CardHeader><CardTitle>{t("ie_mk_your_work")}</CardTitle></CardHeader>
          <CardContent className="grid gap-2">
            {ws.map((w) => <Row key={w.id} to={`/ielts/writing/${w.prompt}?a=${w.id}`} sec="writing" title={WRITING_BY_ID[w.prompt]?.title || w.prompt} meta={t("ie_w_" + w.task) + " · " + t("ie_words_n", { n: w.words })} band={w.fb?.overall} />)}
            {sps.map((s) => <Row key={s.id} to={`/ielts/speaking/${s.card}?a=${s.id}`} sec="speaking" title={SPEAKING_BY_ID[s.card]?.title || s.card} meta={t("ie_sp_part", { n: s.part })} band={s.fb?.overall} />)}
          </CardContent>
        </Card>
      )}
      <Note>{t("ie_mk_est_note")}</Note>
    </div>
  );
}

function Row({ to, sec, title, meta, band }: { to: string; sec: MockSec; title: string; meta: string; band?: number }) {
  const { t } = useT();
  const I = SEC_ICON[sec];
  return (
    <Link to={to} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3 hover:bg-mint/40">
      <I className="size-5 text-green-ink" />
      <div className="min-w-0 flex-1"><b className="block truncate">{title}</b><span className="text-sm text-ink-2">{meta}</span></div>
      {band != null ? <Badge>{t("ie_band")} {fmtBand(band)}</Badge> : <Badge variant="muted">{t("ie_mk_pending")}</Badge>}
      <ArrowRight className="size-4 text-ink-2" />
    </Link>
  );
}
