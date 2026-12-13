/* One IELTS Reading or Listening set: intro (timed test or practice), answering, then a marked review with band estimate. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Clock, FileText, Headphones, Pause, Play, RotateCcw, Send, Timer, Volume2 } from "lucide-react";
import { allQs, fmtBand, IELTS_SETS, ieltsSetup, recordIelts, type IeltsAttempt, type IeltsSet, type ListeningSet, type ReadingSet } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { canSpeak, playLines } from "@/lib/speech";
import { cn } from "@/lib/utils";
import { Note } from "@/components/common";
import { Crumbs } from "@/components/kit";
import { GroupView } from "@/components/ielts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioCard } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export type Mode = "test" | "practice";
export const mmss = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

/** Keyed by set id so moving from one set to another starts fresh. */
export default function IeltsPlay({ kind }: { kind: "reading" | "listening" }) {
  const { id = "" } = useParams();
  return <Play_ key={kind + id} kind={kind} id={id} />;
}

function Play_({ kind, id }: { kind: "reading" | "listening"; id: string }) {
  const { t } = useT();
  const E = useEngine();
  const set = IELTS_SETS[id];
  useTitle(set ? set.title : t("ie_sk_" + kind));
  const [phase, setPhase] = useState<"intro" | "play" | "done">("intro");
  const [mode, setMode] = useState<Mode>("practice");
  const [ans, setAns] = useState<Record<string, string>>({});
  const [startedAt, setStartedAt] = useState(0);
  const [result, setResult] = useState<IeltsAttempt | null>(null);
  if (!ieltsSetup(E).done) return <Navigate to="/ielts/setup" replace />;
  if (!set || set.kind !== kind) return <Navigate to={"/ielts/" + kind} replace />;
  const start = () => { setAns({}); setResult(null); setStartedAt(Date.now()); setPhase("play"); window.scrollTo(0, 0); };
  const submit = (a = ans) => { const r = recordIelts(E, set, a, Date.now() - startedAt, mode); setResult(r); setPhase("done"); window.scrollTo(0, 0); };
  return (
    <div className="grid gap-4">
      <Crumbs items={[{ to: "/ielts", label: t("ie_home_t") }, { to: "/ielts/" + kind, label: t("ie_sk_" + kind) }, { label: set.title }]} />
      {phase === "intro" && <Intro set={set} mode={mode} setMode={setMode} onStart={start} />}
      {phase === "play" && <Work set={set} mode={mode} ans={ans} setAns={setAns} startedAt={startedAt} onSubmit={submit} />}
      {phase === "done" && result && <Done set={set} ans={ans} r={result} onAgain={() => setPhase("intro")} />}
    </div>
  );
}

function Intro({ set, mode, setMode, onStart }: { set: IeltsSet; mode: Mode; setMode: (m: Mode) => void; onStart: () => void }) {
  const { t } = useT();
  const n = allQs(set).length;
  return (
    <Card className="mx-auto w-full max-w-3xl">
      <CardHeader>
        <span className="eyebrow">{set.kind === "listening" ? t("ie_part", { n: set.part }) : t("ie_sk_reading")}</span>
        <CardTitle className="text-2xl">{set.title}</CardTitle>
        <p className="text-sm text-ink-2">{set.kind === "listening" ? set.context : set.source}</p>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex flex-wrap gap-2"><Badge variant="muted">{t("ie_n_q", { n })}</Badge><Badge variant="muted">{t("ie_n_min", { n: set.minutes })}</Badge><Badge variant="warn">{t("ie_sample")}</Badge></div>
        <RadioGroup value={mode} onValueChange={(v) => setMode(v as Mode)} className="sm:grid-cols-2" aria-label={t("ie_mode")}>
          <RadioCard value="practice" className="items-start"><BookOpen className="mt-0.5 size-5 shrink-0 text-green-ink" /><span><b className="block">{t("ie_mode_practice")}</b><span className="text-sm text-ink-2">{t(set.kind === "listening" ? "ie_mode_practice_l" : "ie_mode_practice_r")}</span></span></RadioCard>
          <RadioCard value="test" className="items-start"><Timer className="mt-0.5 size-5 shrink-0 text-green-ink" /><span><b className="block">{t("ie_mode_test")}</b><span className="text-sm text-ink-2">{t(set.kind === "listening" ? "ie_mode_test_l" : "ie_mode_test_r", { n: set.minutes })}</span></span></RadioCard>
        </RadioGroup>
        <ul className="grid list-disc gap-1 pl-5 text-sm text-ink-2">
          <li>{t("ie_rule_spell")}</li><li>{t("ie_rule_words")}</li>{set.kind === "listening" && <li>{t("ie_rule_audio")}</li>}
        </ul>
        {set.kind === "listening" && !canSpeak() && <Note tone="warn">{t("ie_no_speech")}</Note>}
        <div className="flex justify-end"><Button size="lg" onClick={onStart}><Play />{t("ie_begin")}</Button></div>
      </CardContent>
    </Card>
  );
}

function Work({ set, mode, ans, setAns, startedAt, onSubmit }: { set: IeltsSet; mode: Mode; ans: Record<string, string>; setAns: (a: Record<string, string>) => void; startedAt: number; onSubmit: (a?: Record<string, string>) => void }) {
  const { t } = useT();
  const nav = useNavigate();
  const [now, setNow] = useState(Date.now());
  const [ask, setAsk] = useState<null | "submit" | "exit">(null);
  const [tab, setTab] = useState<"text" | "qs">("text");
  const ansRef = useRef(ans); ansRef.current = ans;
  const limit = set.minutes * 60000, left = startedAt + limit - now;
  const timed = mode === "test";
  useEffect(() => { const h = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(h); }, []);
  const fired = useRef(false);
  useEffect(() => { if (timed && left <= 0 && !fired.current) { fired.current = true; onSubmit(ansRef.current); } }, [timed, left, onSubmit]);
  const qs = allQs(set);
  const done = qs.filter(({ q }) => (ans[q.id] || "").trim()).length;
  const set1 = (qid: string, v: string) => setAns({ ...ans, [qid]: v });
  const groups = set.groups.map((g) => (
    <GroupView key={g.qs[0].id} g={g} ans={ans} set={set1} review={false} from={g.qs[0].n} to={g.qs[g.qs.length - 1].n} />
  ));
  const tryExit = () => (done ? setAsk("exit") : nav("/ielts/" + set.kind));
  return (
    <>
      <div className="sticky top-[76px] z-20 -mx-1 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface/95 px-3 py-2 shadow-card backdrop-blur">
        <Button variant="ghost" size="sm" onClick={tryExit}><ArrowLeft />{t("ie_exit")}</Button>
        <b className="min-w-0 flex-1 truncate text-sm">{set.title}</b>
        <span className="text-sm text-ink-2" aria-live="polite">{t("ie_answered", { a: done, b: qs.length })}</span>
        <span className={cn("flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-sm font-bold", timed && left < 5 * 60000 ? "bg-err-bg text-err" : "bg-mint text-deep-ink")} role="timer" aria-label={timed ? t("ie_time_left") : t("ie_time_used")}>
          <Clock className="size-4" />{timed ? mmss(left) : mmss(now - startedAt)}
        </span>
        <Button size="sm" onClick={() => setAsk("submit")}><Send />{t("ie_submit")}</Button>
      </div>
      {set.kind === "listening" ? (
        <div className="grid gap-4">
          <Player set={set} mode={mode} />
          {groups}
        </div>
      ) : (
        <>
          <div className="flex gap-2 lg:hidden" role="tablist">
            {(["text", "qs"] as const).map((k) => <Button key={k} role="tab" aria-selected={tab === k} variant={tab === k ? "default" : "outline"} size="sm" onClick={() => setTab(k)}>{k === "text" ? <FileText /> : <Send />}{t(k === "text" ? "ie_passage" : "ie_questions")}</Button>)}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <Passage set={set} className={cn(tab !== "text" && "max-lg:hidden")} />
            <div className={cn("grid content-start gap-4", tab !== "qs" && "max-lg:hidden")}>{groups}</div>
          </div>
        </>
      )}
      <div className="flex justify-end"><Button onClick={() => setAsk("submit")}><Send />{t("ie_submit")}</Button></div>
      <Dialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{ask === "exit" ? t("ie_exit_q") : t("ie_submit_q")}</DialogTitle>
            <DialogDescription>{ask === "exit" ? t("ie_exit_d") : done < qs.length ? t("ie_submit_d_blank", { n: qs.length - done }) : t("ie_submit_d")}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAsk(null)}>{t("ie_keep_going")}</Button>
            {ask === "exit" ? <Button variant="destructive" onClick={() => nav("/ielts/" + set.kind)}>{t("ie_exit_yes")}</Button>
              : <Button onClick={() => { setAsk(null); onSubmit(); }}>{t("ie_submit")}</Button>}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function Passage({ set, className }: { set: ReadingSet; className?: string }) {
  const { t } = useT();
  return (
    <Card className={cn("lg:sticky lg:top-[140px] lg:max-h-[calc(100vh-156px)] lg:overflow-y-auto", className)}>
      <CardHeader><CardTitle>{set.title}</CardTitle><p className="text-sm text-ink-2">{set.source}</p></CardHeader>
      <CardContent className="grid gap-3 text-[15.5px] leading-relaxed" aria-label={t("ie_passage")}>
        {set.paras.map((p, i) => <p key={i}>{p.key && <b className="mr-2 inline-grid size-6 place-items-center rounded-md bg-mint text-xs text-deep-ink">{p.key}</b>}{p.text}</p>)}
      </CardContent>
    </Card>
  );
}

/** Listening audio. Uses the browser's voices until recorded audio is uploaded; falls back to the transcript. */
export function Player({ set, mode }: { set: ListeningSet; mode: Mode }) {
  const { t } = useT();
  const ok = useMemo(canSpeak, []);
  const [st, setSt] = useState<"idle" | "playing" | "paused" | "ended" | "failed">(ok ? "idle" : "failed");
  const [line, setLine] = useState(-1);
  const [rate, setRate] = useState(1);
  const [showT, setShowT] = useState(false);
  const h = useRef<ReturnType<typeof playLines> | null>(null);
  useEffect(() => () => h.current?.stop(), []);
  const play = (from = 0) => {
    h.current?.stop();
    setSt("playing");
    h.current = playLines(set.script, { rate, from, onLine: setLine, onEnd: () => { setSt("ended"); setLine(-1); }, onError: () => setSt("failed") });
  };
  const test = mode === "test";
  const canReplay = !test || st === "failed";
  return (
    <Card>
      <CardContent className="grid gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="grid size-10 place-items-center rounded-xl bg-deep text-white"><Headphones className="size-5" /></span>
          <div className="min-w-0 flex-1"><b className="block">{t("ie_audio")}</b><span className="text-sm text-ink-2" aria-live="polite">
            {st === "playing" ? t("ie_playing", { a: line + 1, b: set.script.length }) : st === "paused" ? t("ie_paused") : st === "ended" ? t("ie_audio_end") : st === "failed" ? t("ie_audio_failed") : test ? t("ie_once") : t("ie_ready")}
          </span></div>
          {st === "idle" && <Button onClick={() => play(0)}><Play />{t("ie_play")}</Button>}
          {!test && st === "playing" && <Button variant="outline" onClick={() => { h.current?.pause(); setSt("paused"); }}><Pause />{t("ie_pause")}</Button>}
          {!test && st === "paused" && <Button onClick={() => { h.current?.resume(); setSt("playing"); }}><Play />{t("ie_resume")}</Button>}
          {!test && (st === "ended" || st === "paused" || st === "playing") && <Button variant="outline" onClick={() => play(0)}><RotateCcw />{t("ie_replay")}</Button>}
        </div>
        {st !== "idle" && st !== "failed" && <div className="h-1.5 overflow-hidden rounded-full bg-track"><div className="h-full rounded-full bg-green transition-all" style={{ width: `${st === "ended" ? 100 : Math.max(0, ((line + 1) / set.script.length) * 100)}%` }} /></div>}
        {!test && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <Volume2 className="size-4 text-ink-2" /><span className="text-ink-2">{t("ie_speed")}</span>
            {[0.85, 1, 1.15].map((r) => <Button key={r} size="sm" variant={rate === r ? "default" : "outline"} aria-pressed={rate === r} onClick={() => setRate(r)} disabled={st === "playing"}>{r}×</Button>)}
            <Button size="sm" variant="ghost" onClick={() => setShowT((x) => !x)} aria-expanded={showT}><FileText />{showT ? t("ie_hide_tr") : t("ie_show_tr")}</Button>
          </div>
        )}
        <p className="text-xs text-ink-2">{t("ie_voice_note")}</p>
        {(showT || (st === "failed" && canReplay)) && <Transcript set={set} at={line} />}
      </CardContent>
    </Card>
  );
}

export function Transcript({ set, at = -1 }: { set: ListeningSet; at?: number }) {
  const { t } = useT();
  return (
    <div className="grid max-h-80 gap-1.5 overflow-y-auto rounded-xl bg-canvas p-3 text-sm" aria-label={t("ie_transcript")}>
      {set.script.map((l, i) => <p key={i} id={"line-" + i} className={cn("rounded-md px-1.5 py-0.5", i === at && "bg-mint")}><b className="mr-1.5">{l.who}:</b>{l.text}</p>)}
    </div>
  );
}

function Done({ set, ans, r, onAgain }: { set: IeltsSet; ans: Record<string, string>; r: IeltsAttempt; onAgain: () => void }) {
  const { t } = useT();
  return (
    <div className="grid gap-4">
      <Card className="overflow-hidden">
        <div className="grid gap-4 bg-deep p-5 text-white sm:grid-cols-[auto_1fr_auto] sm:items-center">
          <div className="grid size-24 place-items-center rounded-2xl bg-white/10 text-center"><span><span className="block text-xs text-[#BDE3CB]">{t("ie_band")}</span><b className="font-display text-4xl">{fmtBand(r.band)}</b></span></div>
          <div><b className="block text-xl">{t("ie_score", { a: r.correct, b: r.total })}</b><p className="mt-1 text-sm text-[#BDE3CB]">{t("ie_band_note", { n: r.total })}</p></div>
          <div className="flex flex-wrap gap-2"><Button variant="secondary" onClick={onAgain}><RotateCcw />{t("ie_try_again")}</Button><Button variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10" asChild><Link to={"/ielts/" + set.kind}>{t("ie_more_sets")}</Link></Button></div>
        </div>
      </Card>
      <div className={cn("grid gap-4", set.kind === "reading" && "lg:grid-cols-2")}>
        {set.kind === "reading" ? <Passage set={set} /> : <Card><CardHeader><CardTitle>{t("ie_transcript")}</CardTitle></CardHeader><CardContent><Transcript set={set} /></CardContent></Card>}
        <div className="grid content-start gap-4">
          {set.groups.map((g) => <GroupView key={g.qs[0].id} g={g} ans={ans} set={() => {}} review from={g.qs[0].n} to={g.qs[g.qs.length - 1].n} />)}
        </div>
      </div>
    </div>
  );
}
