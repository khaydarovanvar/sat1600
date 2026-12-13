/* IELTS Speaking session: hear each question, record an answer (with a transcript where the browser can make one),
   Part 2 with one minute to prepare and up to two minutes to talk, then an AI band estimate from the transcript. */
import { useEffect, useId, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Mic, Sparkles, Square, Volume2 } from "lucide-react";
import { countWords, ieltsState, recordSpeaking, S_CRIT, setSpeakingFeedback, SPEAKING_BY_ID, type SpeakingAttempt, type SpeakingCard } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { aiOn, askIelts, type AiFail } from "@/lib/ai";
import { canSpeak, playLines } from "@/lib/speech";
import { canRecord, canTranscribe, startRecording, type Recording } from "@/lib/record";
import { cn } from "@/lib/utils";
import { Note } from "@/components/common";
import { Crumbs } from "@/components/kit";
import { AiNote, FeedbackCard } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const mmss = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
export type Ans = { text: string; url: string | null; secs: number };

export default function IeltsSpeak() {
  const { id = "" } = useParams();
  const [sp] = useSearchParams();
  const c = SPEAKING_BY_ID[id];
  const E = useEngine();
  if (!c) return <Navigate to="/ielts/speaking" replace />;
  const a = sp.get("a") ? (ieltsState(E).sp || []).find((x) => x.id === sp.get("a")) : undefined;
  return a ? <Review key={a.id} c={c} a={a} /> : <Session key={c.id} c={c} />;
}

function useTick(on: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => { if (!on) return; setN(0); const h = setInterval(() => setN((x) => x + 1), 1000); return () => clearInterval(h); }, [on]);
  return n;
}

/** Record one answer: hear the question, record, play back and correct the transcript. */
export function AnswerBox({ q, value, set, maxSecs, noHear }: { q: string; value: Ans; set: (a: Ans) => void; maxSecs: number; noHear?: boolean }) {
  const { t } = useT();
  const uid = useId();
  const [rec, setRec] = useState<Recording | null>(null);
  const [err, setErr] = useState<"denied" | "failed" | null>(null);
  const secs = useTick(!!rec);
  const valRef = useRef(value); valRef.current = value;
  const start = async () => {
    setErr(null);
    const before = valRef.current.text ? valRef.current.text + " " : "";
    const r = await startRecording({
      onText: (s) => set({ ...valRef.current, text: before + s }),
      onDone: (url, s) => { setRec(null); set({ ...valRef.current, url, secs: valRef.current.secs + s }); },
      onError: (e) => { setErr(e); setRec(null); },
    });
    if (r) setRec(r);
  };
  useEffect(() => { if (rec && secs >= maxSecs) rec.stop(); }, [rec, secs, maxSecs]);
  useEffect(() => () => rec?.cancel(), [rec]);
  const hear = () => playLines([{ voice: "f", text: q }], { rate: 0.95, onLine: () => {}, onEnd: () => {}, onError: () => {} });
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-start gap-3">
        <p className="min-w-0 flex-1 text-[19px] font-bold leading-snug">{q}</p>
        {canSpeak() && !noHear && <Button variant="outline" size="sm" onClick={hear}><Volume2 />{t("ie_hear_q")}</Button>}
      </div>
      {canRecord() && (
        <div className="flex flex-wrap items-center gap-3">
          {rec ? <Button variant="destructive" onClick={() => rec.stop()}><Square />{t("ie_rec_stop")}</Button>
            : <Button onClick={start}><Mic />{value.url ? t("ie_rec_more") : t("ie_rec_start")}</Button>}
          {rec && <span className="flex items-center gap-2 font-mono text-sm font-bold text-err" role="timer" aria-label={t("ie_rec_on")}><span className="size-2.5 animate-pulse rounded-full bg-err" />{mmss(secs)} / {mmss(maxSecs)}</span>}
          {!rec && value.url && <audio controls src={value.url} className="h-10 max-w-full" aria-label={t("ie_rec_play")} />}
        </div>
      )}
      {err && <p role="alert" className="rounded-xl bg-err-bg p-3 text-sm text-err">{t(err === "denied" ? "ie_mic_denied" : "ie_mic_failed")}</p>}
      <div className="grid gap-1.5">
        <Label htmlFor={uid}>{canTranscribe() && canRecord() ? t("ie_tr_label") : t("ie_tr_type")}</Label>
        <Textarea id={uid} value={value.text} onChange={(e) => set({ ...value, text: e.target.value })} className="min-h-[110px]" placeholder={t("ie_tr_ph")} />
        <span className="text-xs text-ink-2">{t("ie_words_n", { n: countWords(value.text) })}</span>
      </div>
    </div>
  );
}

function Session({ c }: { c: SpeakingCard }) {
  const { t } = useT();
  useTitle(c.title);
  const E = useEngine(), nav = useNavigate();
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<Ans[]>(() => c.qs.map(() => ({ text: "", url: null, secs: 0 })));
  const [phase, setPhase] = useState<"prep" | "talk">(c.part === 2 ? "prep" : "talk");
  const [notes, setNotes] = useState("");
  const [prepOn, setPrepOn] = useState(false);
  const prep = useTick(prepOn);
  useEffect(() => { if (prepOn && prep >= 60) { setPrepOn(false); setPhase("talk"); } }, [prepOn, prep]);
  const set1 = (k: number, v: Ans) => setAns((xs) => xs.map((x, j) => (j === k ? v : x)));
  const words = ans.reduce((n, a) => n + countWords(a.text), 0);
  const finish = () => {
    const transcript = c.qs.map((q, k) => `Q: ${q}\nA: ${ans[k].text.trim() || "(no answer)"}`).join("\n\n");
    const a = recordSpeaking(E, { card: c.id, part: c.part, secs: ans.reduce((n, x) => n + x.secs, 0), transcript });
    nav(`/ielts/speaking/${c.id}?a=${a.id}`, { replace: true });
  };
  const maxSecs = c.part === 2 ? 120 : c.part === 3 ? 90 : 45;
  return (
    <div className="grid gap-4">
      <Crumbs items={[{ to: "/ielts", label: t("ie_home_t") }, { to: "/ielts/speaking", label: t("ie_sp_t") }, { label: c.title }]} />
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" asChild><Link to="/ielts/speaking"><ArrowLeft />{t("ie_exit")}</Link></Button>
        <h1 className="min-w-0 flex-1 text-[22px] font-extrabold">{c.title}</h1>
        <Badge>{t("ie_sp_part", { n: c.part })}</Badge><Badge variant="warn">{t("ie_sample")}</Badge>
      </div>
      {!canRecord() && <Note tone="warn">{t("ie_no_mic")}</Note>}
      {canRecord() && !canTranscribe() && <Note>{t("ie_no_tr")}</Note>}
      {c.part === 2 ? (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <Card className="content-start border-green bg-mint/40">
            <CardHeader><CardTitle>{c.qs[0]}</CardTitle></CardHeader>
            <CardContent><p className="mb-1.5 text-sm font-semibold">{t("ie_you_should_say")}</p>
              <ul className="grid list-disc gap-1 pl-5">{c.points?.map((p) => <li key={p}>{p}</li>)}</ul></CardContent>
          </Card>
          <Card>
            <CardContent className="grid gap-3 p-5">
              {phase === "prep" ? (
                <>
                  <p className="text-sm text-ink-2">{t("ie_prep_d")}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    {!prepOn ? <Button onClick={() => setPrepOn(true)}>{t("ie_prep_start")}</Button>
                      : <span className="rounded-lg bg-mint px-3 py-1.5 font-mono text-lg font-bold text-deep-ink" role="timer" aria-label={t("ie_prep_left")}>{mmss(60 - prep)}</span>}
                    <Button variant="outline" onClick={() => { setPrepOn(false); setPhase("talk"); }}>{t("ie_prep_skip")}</Button>
                  </div>
                  <Label htmlFor="notes">{t("ie_notes")}</Label>
                  <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="min-h-[140px]" />
                </>
              ) : (
                <>
                  {notes && <details className="rounded-xl bg-canvas p-3 text-sm"><summary className="cursor-pointer font-semibold">{t("ie_notes")}</summary><p className="mt-1 whitespace-pre-wrap">{notes}</p></details>}
                  <AnswerBox q={t("ie_talk_now")} value={ans[0]} set={(v) => set1(0, v)} maxSecs={maxSecs} noHear />
                </>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base text-ink-2">{t("ie_q_of", { a: i + 1, b: c.qs.length })}</CardTitle>
            <div className="flex gap-1.5" aria-hidden="true">{c.qs.map((_, k) => <span key={k} className={cn("h-2 w-6 rounded-full", k === i ? "bg-green" : ans[k].text.trim() ? "bg-green/40" : "bg-line")} />)}</div>
          </CardHeader>
          <CardContent className="grid gap-4">
            <AnswerBox key={i} q={c.qs[i]} value={ans[i]} set={(v) => set1(i, v)} maxSecs={maxSecs} />
            <div className="flex flex-wrap justify-between gap-2">
              <Button variant="outline" disabled={i === 0} onClick={() => setI(i - 1)}><ArrowLeft />{t("ie_prev")}</Button>
              {i < c.qs.length - 1 && <Button variant="outline" onClick={() => setI(i + 1)}>{t("ie_next")}<ArrowRight /></Button>}
            </div>
          </CardContent>
        </Card>
      )}
      {(c.part !== 2 || phase === "talk") && (
        <div className="flex flex-wrap items-center justify-end gap-3">
          <span className="text-sm text-ink-2">{t("ie_words_n", { n: words })}</span>
          <Button size="lg" disabled={!words} onClick={finish}><CheckCircle2 />{t("ie_sp_finish")}</Button>
        </div>
      )}
      <p className="text-xs text-ink-2">{t("ie_audio_private")}</p>
    </div>
  );
}

function Review({ c, a }: { c: SpeakingCard; a: SpeakingAttempt }) {
  const { t, lang, date } = useT();
  useTitle(c.title);
  const E = useEngine();
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<AiFail | "off" | null>(aiOn ? null : "off");
  const words = countWords(a.transcript.replace(/^Q: .*$/gm, "").replace(/\(no answer\)/g, ""));
  const getFb = async () => {
    setBusy(true); setFail(null);
    const prompt = c.part === 2 ? `Part 2 cue card: ${c.qs[0]}\nYou should say: ${(c.points || []).join("; ")}` : `Part ${c.part}: ${c.title}`;
    const r = await askIelts({ task: ("s" + c.part) as "s1" | "s2" | "s3", prompt, text: a.transcript, lang, crits: S_CRIT });
    setBusy(false);
    if ("fb" in r) setSpeakingFeedback(E, a.id, r.fb); else setFail(r.fail);
  };
  return (
    <div className="grid gap-4">
      <Crumbs items={[{ to: "/ielts", label: t("ie_home_t") }, { to: "/ielts/speaking", label: t("ie_sp_t") }, { label: c.title }]} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-[clamp(24px,2.4vw,30px)] font-extrabold">{c.title}</h1><p className="text-ink-2">{t("ie_sp_part", { n: c.part })} · {date(a.at)} · {t("ie_words_n", { n: words })}</p></div>
        <Button variant="outline" asChild><Link to={`/ielts/speaking/${c.id}`}><Mic />{t("ie_try_again")}</Link></Button>
      </div>
      {a.fb ? <FeedbackCard fb={a.fb} crits={S_CRIT} /> : (
        <Card>
          <CardContent className="grid gap-3 p-5">
            <div className="flex flex-wrap items-center gap-3">
              <Sparkles className="size-6 text-green-ink" />
              <div className="min-w-0 flex-1"><b className="block">{t("ie_fb_get_t")}</b><span className="text-sm text-ink-2">{t("ie_fb_get_sp")}</span></div>
              <Button onClick={getFb} disabled={busy || words < 20 || fail === "off"}>{busy ? <Loader2 className="animate-spin" /> : <Sparkles />}{busy ? t("ie_fb_wait") : t("ie_fb_get")}</Button>
            </div>
            {words < 20 && <p className="text-sm text-ink-2">{t("ie_fb_short")}</p>}
            {fail && <AiNote reason={fail} />}
          </CardContent>
        </Card>
      )}
      <Card>
        <CardHeader><CardTitle>{t("ie_transcript")}</CardTitle></CardHeader>
        <CardContent><div className="whitespace-pre-wrap text-[15px] leading-relaxed">{a.transcript}</div></CardContent>
      </Card>
    </div>
  );
}
