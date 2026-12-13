/* IELTS Writing editor: the task, a timer, a word counter, autosaved drafts, then a self-check and an AI band estimate. */
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Clock, Lightbulb, Loader2, Send, Sparkles } from "lucide-react";
import { countWords, ieltsState, minWords, recordWriting, saveDraft, setWritingFeedback, W_CRIT, WRITING_BY_ID, writingMinutes, type WritingAttempt, type WritingPrompt } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { aiOn, askIelts, type AiFail } from "@/lib/ai";
import { cn } from "@/lib/utils";
import { Crumbs } from "@/components/kit";
import { AiNote, FeedbackCard, TaskChart } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const mmss = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

export default function IeltsWrite() {
  const { id = "" } = useParams();
  const [sp] = useSearchParams();
  const w = WRITING_BY_ID[id];
  const E = useEngine();
  if (!w) return <Navigate to="/ielts/writing" replace />;
  const a = sp.get("a") ? (ieltsState(E).w || []).find((x) => x.id === sp.get("a")) : undefined;
  return a ? <Review key={a.id} w={w} a={a} /> : <Editor key={w.id} w={w} />;
}

function Prompt({ w }: { w: WritingPrompt }) {
  const { t } = useT();
  const [plan, setPlan] = useState(false);
  return (
    <Card className="content-start">
      <CardHeader>
        <div className="flex flex-wrap gap-2"><Badge>{t("ie_w_" + w.task)}</Badge><Badge variant="muted">{t("ie_n_min", { n: writingMinutes(w.task) })}</Badge><Badge variant="muted">{t("ie_min_words", { n: minWords(w.task) })}</Badge><Badge variant="warn">{t("ie_sample")}</Badge></div>
        <CardTitle className="mt-2">{w.title}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <p className="text-[15px] leading-relaxed">{w.prompt}</p>
        {w.bullets && <ul className="grid list-disc gap-1 pl-5 text-[15px]">{w.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        {w.chart && <TaskChart c={w.chart} title={w.title} />}
        <p className="text-sm text-ink-2">{t(w.task === "w2" ? "ie_w2_rule" : w.task === "w1g" ? "ie_w1g_rule" : "ie_w1a_rule")}</p>
        <Button variant="outline" size="sm" className="w-fit" aria-expanded={plan} onClick={() => setPlan(!plan)}><Lightbulb />{plan ? t("ie_plan_hide") : t("ie_plan_show")}</Button>
        {plan && <ol className="grid list-decimal gap-1 rounded-xl bg-mint p-3 pl-8 text-sm">{w.plan.map((p) => <li key={p}>{p}</li>)}</ol>}
      </CardContent>
    </Card>
  );
}

function Editor({ w }: { w: WritingPrompt }) {
  const { t } = useT();
  useTitle(w.title);
  const E = useEngine(), nav = useNavigate();
  const [text, setText] = useState(() => ieltsState(E).drafts?.[w.id] || "");
  const [timed, setTimed] = useState(false);
  const [start, setStart] = useState(Date.now());
  const [now, setNow] = useState(Date.now());
  const [ask, setAsk] = useState(false);
  const n = countWords(text), min = minWords(w.task), limit = writingMinutes(w.task) * 60000;
  const left = start + limit - now, over = timed && left <= 0;
  useEffect(() => { const h = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(h); }, []);
  // Autosave the draft a moment after typing stops, and when leaving the page.
  const latest = useRef(text); latest.current = text;
  useEffect(() => { const h = setTimeout(() => saveDraft(E, w.id, text), 1200); return () => clearTimeout(h); }, [text, E, w.id]);
  useEffect(() => () => { if (latest.current.trim()) saveDraft(E, w.id, latest.current); }, [E, w.id]);
  const submit = () => {
    const a = recordWriting(E, { prompt: w.id, task: w.task, ms: Date.now() - start, text: text.trim(), words: n });
    latest.current = "";
    nav(`/ielts/writing/${w.id}?a=${a.id}`, { replace: true });
  };
  return (
    <div className="grid gap-4">
      <Crumbs items={[{ to: "/ielts", label: t("ie_home_t") }, { to: "/ielts/writing", label: t("ie_ws_t") }, { label: w.title }]} />
      <div className="sticky top-[76px] z-20 -mx-1 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface/95 px-3 py-2 shadow-card backdrop-blur">
        <Button variant="ghost" size="sm" asChild><Link to="/ielts/writing"><ArrowLeft />{t("ie_exit")}</Link></Button>
        <b className="min-w-0 flex-1 truncate text-sm">{w.title}</b>
        <div className="flex items-center gap-2"><Switch id="timed" checked={timed} onCheckedChange={(v) => { setTimed(v); setStart(Date.now()); }} /><Label htmlFor="timed" className="text-sm">{t("ie_timed")}</Label></div>
        <span className={cn("flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-sm font-bold", timed && left < 5 * 60000 ? "bg-err-bg text-err" : "bg-mint text-deep-ink")} role="timer" aria-label={timed ? t("ie_time_left") : t("ie_time_used")}>
          <Clock className="size-4" />{timed ? mmss(left) : mmss(now - start)}
        </span>
        <Button size="sm" disabled={!text.trim()} onClick={() => (n < min ? setAsk(true) : submit())}><Send />{t("ie_submit")}</Button>
      </div>
      {over && <p role="alert" className="rounded-xl bg-warn-bg p-3 text-sm font-semibold text-warn-ink">{t("ie_time_up_w")}</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        <Prompt w={w} />
        <div className="grid content-start gap-2">
          <Label htmlFor="essay" className="font-bold">{t("ie_your_answer")}</Label>
          <Textarea id="essay" value={text} onChange={(e) => setText(e.target.value)} readOnly={over} spellCheck={false} placeholder={t("ie_write_here")}
            className="min-h-[420px] text-[16px] leading-relaxed" aria-describedby="wc" />
          <div id="wc" className="flex flex-wrap items-center justify-between gap-2 text-sm" aria-live="polite">
            <span className={cn("font-bold", n >= min ? "text-green-ink" : "text-ink-2")}>{t("ie_words_of", { n, m: min })}</span>
            <span className="text-xs text-ink-2">{t("ie_autosave")}</span>
          </div>
          <p className="text-xs text-ink-2">{t("ie_spell_off")}</p>
        </div>
      </div>
      <Dialog open={ask} onOpenChange={setAsk}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ie_short_t")}</DialogTitle><DialogDescription>{t("ie_short_d", { n, m: min })}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => setAsk(false)}>{t("ie_keep_writing")}</Button><Button onClick={submit}>{t("ie_submit_anyway")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Review({ w, a }: { w: WritingPrompt; a: WritingAttempt }) {
  const { t, lang, date } = useT();
  useTitle(w.title);
  const E = useEngine();
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<AiFail | "off" | null>(aiOn ? null : "off");
  const crits = W_CRIT[w.task === "w2" ? "w2" : "w1"];
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const getFb = async () => {
    setBusy(true); setFail(null);
    const r = await askIelts({ task: w.task, prompt: [w.prompt, ...(w.bullets || []).map((b) => "- " + b), w.chart ? "Data: " + JSON.stringify(w.chart) : ""].filter(Boolean).join("\n"), text: a.text, lang, crits });
    setBusy(false);
    if ("fb" in r) setWritingFeedback(E, a.id, r.fb); else setFail(r.fail);
  };
  const tooShort = a.words < 20;
  return (
    <div className="grid gap-4">
      <Crumbs items={[{ to: "/ielts", label: t("ie_home_t") }, { to: "/ielts/writing", label: t("ie_ws_t") }, { label: w.title }]} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-[clamp(24px,2.4vw,30px)] font-extrabold">{w.title}</h1><p className="text-ink-2">{t("ie_w_" + w.task)} · {date(a.at)} · {t("ie_words_n", { n: a.words })} · {mmss(a.ms)}</p></div>
        <Button variant="outline" asChild><Link to={`/ielts/writing/${w.id}`}><Send />{t("ie_try_again")}</Link></Button>
      </div>
      {a.words < minWords(w.task) && <p className="rounded-xl bg-warn-bg p-3 text-sm text-warn-ink">{t("ie_under", { n: a.words, m: minWords(w.task) })}</p>}
      {a.fb ? <FeedbackCard fb={a.fb} crits={crits} /> : (
        <Card>
          <CardContent className="grid gap-3 p-5">
            <div className="flex flex-wrap items-center gap-3">
              <Sparkles className="size-6 text-green-ink" />
              <div className="min-w-0 flex-1"><b className="block">{t("ie_fb_get_t")}</b><span className="text-sm text-ink-2">{t("ie_fb_get_d")}</span></div>
              <Button onClick={getFb} disabled={busy || tooShort || fail === "off"}>{busy ? <Loader2 className="animate-spin" /> : <Sparkles />}{busy ? t("ie_fb_wait") : t("ie_fb_get")}</Button>
            </div>
            {tooShort && <p className="text-sm text-ink-2">{t("ie_fb_short")}</p>}
            {fail && <AiNote reason={fail} />}
          </CardContent>
        </Card>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>{t("ie_your_answer")}</CardTitle></CardHeader>
          <CardContent><div className="whitespace-pre-wrap text-[15px] leading-relaxed">{a.text}</div></CardContent>
        </Card>
        <div className="grid content-start gap-4">
          <Card>
            <CardHeader><CardTitle>{t("ie_selfcheck")}</CardTitle></CardHeader>
            <CardContent>
              <ul className="grid gap-2.5">
                {crits.map((c) => (
                  <li key={c}>
                    <label className="flex cursor-pointer items-start gap-2.5 text-sm">
                      <input type="checkbox" className="mt-1 size-4 accent-green" checked={!!checks[c]} onChange={(e) => setChecks({ ...checks, [c]: e.target.checked })} />
                      <span><b className="block">{t("ie_c_" + c)}</b><span className="text-ink-2">{t("ie_cq_" + c + (c === "ta" ? (w.task === "w2" ? "2" : "1") : ""))}</span></span>
                    </label>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Prompt w={w} />
        </div>
      </div>
    </div>
  );
}
