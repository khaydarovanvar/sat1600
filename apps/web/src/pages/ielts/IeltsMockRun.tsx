/* IELTS mock test runner: one section at a time with the section timer, saved as you go so it can be resumed. */
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, FileText, Send } from "lucide-react";
import { allQs, countWords, IELTS_SETS, MOCK_BY_ID, mockRun, nextSection, saveRun, SPEAKING_BY_ID, WRITING_BY_ID, minWords, type ListeningSet, type MockRun, type ReadingSet } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Note } from "@/components/common";
import { GroupView } from "@/components/ielts";
import { TaskChart } from "@/components/ieltsws";
import { Passage, Player, mmss } from "@/pages/ielts/IeltsPlay";
import { AnswerBox, type Ans } from "@/pages/ielts/IeltsSpeak";
import { SEC_ICON } from "@/pages/ielts/IeltsMock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function IeltsMockRun() {
  const E = useEngine();
  const run = mockRun(E);
  if (!run || !MOCK_BY_ID[run.mock]) return <Navigate to="/ielts/mock" replace />;
  return <Section key={run.id + ":" + run.idx} run={run} />;
}

function Section({ run }: { run: MockRun }) {
  const { t } = useT();
  const E = useEngine(), nav = useNavigate();
  const m = MOCK_BY_ID[run.mock], sec = run.secs[run.idx];
  useTitle(t("ie_sk_" + sec) + " · " + t("ie_mk_t"));
  const timed = sec !== "speaking";
  const [left, setLeft] = useState(run.left);
  const [ask, setAsk] = useState<null | "finish" | "exit">(null);
  const [timeUp, setTimeUp] = useState(false);
  const leftRef = useRef(left); leftRef.current = left;
  // Count down; save the time left every few seconds and when leaving, so a resumed test continues from there.
  useEffect(() => {
    if (!timed) return;
    let last = Date.now();
    const h = setInterval(() => { const n = Date.now(); setLeft((x) => Math.max(0, x - (n - last))); last = n; }, 1000);
    const s = setInterval(() => saveRun(E, { left: leftRef.current }), 5000);
    return () => { clearInterval(h); clearInterval(s); const cur = mockRun(E); if (cur && cur.id === run.id && cur.idx === run.idx) saveRun(E, { left: leftRef.current }); };
  }, [timed, E, run.id, run.idx]);
  const done = useRef(false);
  const finish = () => {
    if (done.current) return; done.current = true;
    const r = nextSection(E);
    window.scrollTo(0, 0);
    if (r) nav(`/ielts/mock/result/${r.id}`, { replace: true });
  };
  useEffect(() => { if (timed && left <= 0 && !done.current) { setTimeUp(true); const h = setTimeout(finish, 2500); return () => clearTimeout(h); } }, [timed, left]); // eslint-disable-line react-hooks/exhaustive-deps
  const I = SEC_ICON[sec];
  const last = run.idx === run.secs.length - 1;
  return (
    <div className="grid gap-4">
      <div className="sticky top-[76px] z-20 -mx-1 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface/95 px-3 py-2 shadow-card backdrop-blur">
        <Button variant="ghost" size="sm" onClick={() => setAsk("exit")}><ArrowLeft />{t("ie_exit")}</Button>
        <span className="flex min-w-0 flex-1 items-center gap-2 text-sm"><I className="size-4 shrink-0 text-green-ink" /><b className="truncate">{t("ie_sk_" + sec)}</b><span className="text-ink-2 max-sm:hidden">· {t("ie_mk_sec_of", { a: run.idx + 1, b: run.secs.length })}</span></span>
        {timed ? (
          <span className={cn("flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-sm font-bold", left < 5 * 60000 ? "bg-err-bg text-err" : "bg-mint text-deep-ink")} role="timer" aria-label={t("ie_time_left")}><Clock className="size-4" />{mmss(left)}</span>
        ) : <Badge variant="muted">{t("ie_mk_untimed")}</Badge>}
        <Button size="sm" onClick={() => setAsk("finish")}><Send />{last ? t("ie_mk_finish_test") : t("ie_mk_finish_sec")}</Button>
      </div>
      <div className="flex flex-wrap gap-1.5" aria-label={t("ie_mk_sections")}>
        {run.secs.map((s, k) => <span key={s} className={cn("rounded-full px-3 py-1 text-xs font-bold", k === run.idx ? "bg-green text-white" : k < run.idx ? "bg-mint text-deep-ink" : "bg-canvas text-ink-2")}>{k + 1}. {t("ie_sk_" + s)}</span>)}
        <Badge variant="warn">{t("ie_sample")}</Badge>
      </div>
      {timeUp && <p role="alert" className="rounded-xl bg-warn-bg p-3 font-semibold">{t("ie_mk_time_up")}</p>}
      {(sec === "listening" || sec === "reading") && <LR run={run} sets={m[sec]} />}
      {sec === "writing" && <Writing run={run} ids={m.writing} />}
      {sec === "speaking" && <Speaking run={run} ids={m.speaking} />}
      <div className="flex justify-end"><Button onClick={() => setAsk("finish")}><Send />{last ? t("ie_mk_finish_test") : t("ie_mk_finish_sec")}</Button></div>
      <Dialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{ask === "exit" ? t("ie_mk_exit_q") : last ? t("ie_mk_finish_test_q") : t("ie_mk_finish_sec_q")}</DialogTitle>
            <DialogDescription>{ask === "exit" ? t("ie_mk_exit_d") : t("ie_mk_finish_d")}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAsk(null)}>{t("ie_keep_going")}</Button>
            {ask === "exit" ? <Button variant="outline" asChild><Link to="/ielts/mock">{t("ie_mk_exit_yes")}</Link></Button>
              : <Button onClick={() => { setAsk(null); finish(); }}>{last ? t("ie_mk_finish_test") : t("ie_mk_finish_sec")}</Button>}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PartTabs({ items, at, set }: { items: string[]; at: number; set: (i: number) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {items.map((x, i) => <Button key={i} role="tab" aria-selected={at === i} size="sm" variant={at === i ? "default" : "outline"} onClick={() => { set(i); window.scrollTo(0, 0); }}>{x}</Button>)}
    </div>
  );
}

function LR({ run, sets }: { run: MockRun; sets: string[] }) {
  const { t } = useT();
  const E = useEngine();
  const [at, setAt] = useState(0);
  const [tab, setTab] = useState<"text" | "qs">("text");
  const set = IELTS_SETS[sets[at]];
  if (!set) return null;
  const ans = run.ans[set.id] || {};
  const set1 = (qid: string, v: string) => saveRun(E, { ans: { ...run.ans, [set.id]: { ...ans, [qid]: v } } });
  const groups = set.groups.map((g) => <GroupView key={g.qs[0].id} g={g} ans={ans} set={set1} review={false} from={g.qs[0].n} to={g.qs[g.qs.length - 1].n} />);
  const answered = sets.reduce((n, id) => n + allQs(IELTS_SETS[id]).filter(({ q }) => (run.ans[id]?.[q.id] || "").trim()).length, 0);
  const total = sets.reduce((n, id) => n + allQs(IELTS_SETS[id]).length, 0);
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PartTabs items={sets.map((id, i) => (set.kind === "listening" ? t("ie_part", { n: IELTS_SETS[id].kind === "listening" ? (IELTS_SETS[id] as ListeningSet).part : i + 1 }) : t("ie_mk_passage_n", { n: i + 1 })))} at={at} set={setAt} />
        <span className="text-sm text-ink-2" aria-live="polite">{t("ie_answered", { a: answered, b: total })}</span>
      </div>
      {set.kind === "listening" ? (
        <><Note>{t("ie_mk_listen_note")}</Note><Player key={set.id} set={set as ListeningSet} mode="test" />{groups}</>
      ) : (
        <>
          <div className="flex gap-2 lg:hidden" role="tablist">
            {(["text", "qs"] as const).map((k) => <Button key={k} role="tab" aria-selected={tab === k} variant={tab === k ? "default" : "outline"} size="sm" onClick={() => setTab(k)}>{k === "text" ? <FileText /> : <Send />}{t(k === "text" ? "ie_passage" : "ie_questions")}</Button>)}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <Passage set={set as ReadingSet} className={cn(tab !== "text" && "max-lg:hidden")} />
            <div className={cn("grid content-start gap-4", tab !== "qs" && "max-lg:hidden")}>{groups}</div>
          </div>
        </>
      )}
    </div>
  );
}

function Writing({ run, ids }: { run: MockRun; ids: string[] }) {
  const { t } = useT();
  const E = useEngine();
  const [at, setAt] = useState(0);
  return (
    <div className="grid gap-4">
      <PartTabs items={ids.map((id) => t(WRITING_BY_ID[id].task === "w2" ? "ie_mk_task2" : "ie_mk_task1"))} at={at} set={setAt} />
      <p className="text-sm text-ink-2">{t("ie_mk_w_time")}</p>
      <WTask key={ids[at]} id={ids[at]} initial={run.w[ids[at]] || ""} save={(id, text) => saveRun(E, { w: { ...(mockRun(E)?.w || {}), [id]: text } })} />
    </div>
  );
}

/** One writing task; keyed by task so switching never shows the other task's text. Saves a moment after typing and on switching. */
function WTask({ id, initial, save }: { id: string; initial: string; save: (id: string, text: string) => void }) {
  const { t } = useT();
  const w = WRITING_BY_ID[id];
  const [text, setText] = useState(initial);
  const latest = useRef(text); latest.current = text;
  useEffect(() => { const h = setTimeout(() => save(id, text), 800); return () => clearTimeout(h); }, [text]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => save(id, latest.current), [id]); // eslint-disable-line react-hooks/exhaustive-deps
  const n = countWords(text), min = minWords(w.task);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="content-start">
        <CardHeader><Badge className="w-fit">{t("ie_w_" + w.task)}</Badge><CardTitle className="mt-2">{w.title}</CardTitle></CardHeader>
        <CardContent className="grid gap-3">
          <p className="text-[15px] leading-relaxed">{w.prompt}</p>
          {w.bullets && <ul className="grid list-disc gap-1 pl-5 text-[15px]">{w.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          {w.chart && <TaskChart c={w.chart} title={w.title} />}
        </CardContent>
      </Card>
      <Card>
        <CardContent className="grid gap-2 p-4">
          <Textarea aria-label={t("ie_mk_your_answer")} value={text} onChange={(e) => setText(e.target.value)} className="min-h-[420px] text-[15.5px] leading-relaxed" spellCheck={false} />
          <span className={cn("text-sm font-semibold", n >= min ? "text-green-ink" : "text-ink-2")} aria-live="polite">{t("ie_words_of", { n, m: min })}</span>
        </CardContent>
      </Card>
    </div>
  );
}

function Speaking({ run, ids }: { run: MockRun; ids: string[] }) {
  const { t } = useT();
  const E = useEngine();
  const [at, setAt] = useState(0);
  const c = SPEAKING_BY_ID[ids[at]];
  const [media, setMedia] = useState<Record<string, { url: string | null; secs: number }>>({});
  const key = (k: number) => c.id + ":" + k;
  const val = (k: number): Ans => ({ text: run.sp[key(k)] || "", url: media[key(k)]?.url ?? null, secs: media[key(k)]?.secs ?? 0 });
  const put = (k: number, a: Ans) => { setMedia((x) => ({ ...x, [key(k)]: { url: a.url, secs: a.secs } })); saveRun(E, { sp: { ...mockRun(E)!.sp, [key(k)]: a.text } }); };
  return (
    <div className="grid gap-4">
      <PartTabs items={ids.map((id) => t("ie_sp_part", { n: SPEAKING_BY_ID[id].part }))} at={at} set={setAt} />
      <Note>{t("ie_mk_sp_note")}</Note>
      {c.part === 2 ? (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <Card className="content-start border-green bg-mint/40">
            <CardHeader><CardTitle>{c.qs[0]}</CardTitle></CardHeader>
            <CardContent><p className="mb-1.5 text-sm font-semibold">{t("ie_you_should_say")}</p><ul className="grid list-disc gap-1 pl-5">{c.points?.map((p) => <li key={p}>{p}</li>)}</ul></CardContent>
          </Card>
          <Card><CardContent className="p-5"><AnswerBox key={key(0)} q={t("ie_talk_now")} value={val(0)} set={(a) => put(0, a)} maxSecs={120} noHear /></CardContent></Card>
        </div>
      ) : (
        <div className="grid gap-4">
          {c.qs.map((q, k) => <Card key={key(k)}><CardContent className="p-5"><AnswerBox q={q} value={val(k)} set={(a) => put(k, a)} maxSecs={c.part === 3 ? 90 : 45} /></CardContent></Card>)}
        </div>
      )}
      <p className="text-xs text-ink-2">{t("ie_audio_private")}</p>
    </div>
  );
}
