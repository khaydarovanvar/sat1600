/* W-S19 Explanation and AI tutor. Typed questions go to the live AI tutor when it is switched on (lib/ai.ts); otherwise, and on any failure, the reply is the written solution. */
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bot, CheckCircle2, Layers, Send, Video } from "lucide-react";
import { BANK, LESSONS, questions, SKILL } from "@sat1600/shared";
import { logAi } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { DiffBadge, LETTERS, SubjectBadge } from "@/components/common";
import { Bar, LinkRow } from "@/components/kit";
import { QuestionBody } from "@/components/Choices";
import { MathText, SafeMathText } from "@/components/MathText";
import { OffNote, Thinking, TutorNote, verified } from "@/components/tutor";
import { aiOn, askTutor, type AiFail } from "@/lib/ai";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { PracSession } from "./Practice";

export default function Solution() {
  const { t, l3, lang } = useT();
  useTitle(t("tutor"));
  const E = useEngine();
  const [sp, setSp] = useSearchParams();
  const prac = kv.get<PracSession | null>("prac", null);
  const qid = (() => { const q = sp.get("q"); if (q && BANK[q]) return q; const m = E.mistakes()[0]; if (m) return m.qid; const a = E.allAttempts(); return a.length ? a[a.length - 1].qid : "m0"; })();
  const q = BANK[qid];
  const inPrac = !!prac?.ids?.includes(qid);
  const list = inPrac ? prac!.ids : questions((x) => x.skill === q.skill).map((x) => x.id);
  const i = list.indexOf(qid);
  const lastFor = (id: string) => { let l = null as null | { ch: number; ok: boolean }; for (const a of E.allAttempts()) if (a.qid === id) l = a; return l; };
  const la = lastFor(qid);
  const [tab, setTab] = useState("h"), [h2, setH2] = useState(false), [pick, setPick] = useState<number | null>(null);
  // bot text = live AI reply; empty text = the written solution, with fail saying why the AI wasn't used
  const [chat, setChat] = useState<{ r: "me" | "bot"; text: string; fail?: AiFail }[]>([]), [ask, setAsk] = useState(""), [waiting, setWaiting] = useState(false);
  const chatEnd = useRef<HTMLDivElement>(null), shownQ = useRef(qid);
  useEffect(() => { setTab("h"); setH2(false); setPick(null); setChat([]); setWaiting(false); shownQ.current = qid; }, [qid]);
  useEffect(() => { chatEnd.current?.scrollIntoView({ block: "nearest" }); }, [chat.length, waiting]);
  const send = async () => {
    const v = ask.trim(); if (!v || waiting) return; setAsk("");
    logAi(E, { kind: "chat", qid, text: v });
    if (!aiOn || !verified(q)) { setChat((c) => [...c, { r: "me", text: v }, { r: "bot", text: "" }]); return; }
    const history = chat.flatMap((m): { r: "me" | "ai"; text: string }[] => (m.r === "me" ? [{ r: "me", text: m.text }] : m.text ? [{ r: "ai", text: m.text }] : [])).slice(-10);
    const asked = qid, revealed = !!la || tab === "s" || tab === "e";
    setChat((c) => [...c, { r: "me", text: v }]); setWaiting(true);
    const r = await askTutor({ q, message: v, history, lang, revealed, picked: la?.ch });
    if (shownQ.current !== asked) return;
    setWaiting(false);
    setChat((c) => [...c, "text" in r ? { r: "bot", text: r.text } : { r: "bot", text: "", fail: r.fail }]);
  };
  const goQ = (id: string) => setSp({ q: id }, { replace: true });
  const ls = LESSONS.filter((l) => l.skill === q.skill && !l.soon);

  return (
    <>
      <Card className="flex flex-wrap items-center gap-3 px-4 py-3">
        <Badge>{inPrac ? `${t("practice_lbl")} · ${prac!.label}` : `${t("d_" + q.domain)} · ${SKILL[q.skill].name}`}</Badge>
        <span className="flex items-center gap-2 text-sm"><b>{i + 1} / {list.length}</b><Bar className="w-[140px]" value={(i + 1) / list.length} /></span>
        <span className="flex-1" />
        <Button variant="outline" size="sm" asChild><Link to="/practice"><ArrowLeft />{t("back_prac")}</Link></Button>
      </Card>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[200px_minmax(0,1fr)] 2xl:grid-cols-[200px_minmax(0,1fr)_380px]">
        <Card className="p-4 max-lg:order-3">
          <h2 className="mb-3 font-display font-bold">{t("q_list")}</h2>
          <div className="grid grid-cols-5 gap-1.5 lg:grid-cols-4">
            {list.map((x, k) => { const l = lastFor(x); return (
              <button key={x} type="button" onClick={() => goQ(x)} aria-current={x === qid ? "true" : undefined} aria-label={t("q_of", { n: k + 1, t: list.length })}
                className={cn("h-10 rounded-lg border-[1.5px] text-sm font-bold", x === qid ? "border-green bg-green text-white" : l ? (l.ok ? "border-green/50 bg-mint" : "border-err-line bg-err-bg text-err") : "border-line bg-surface")}>{k + 1}</button>); })}
          </div>
        </Card>
        <Card className="min-w-0">
          <div className="p-6 max-sm:p-4">
            <div className="mb-4 flex flex-wrap items-center gap-2"><h1 className="mr-1 font-display text-lg font-bold">{t("q_of", { n: i + 1, t: list.length })}</h1><SubjectBadge sub={q.sub} /><DiffBadge f={q.difficulty} /><Badge variant="outline">{SKILL[q.skill].name}</Badge></div>
            <QuestionBody q={q} name={"s" + qid} value={la ? la.ch : pick} reveal={!!la} onChange={la ? undefined : setPick} />
            {la ? <p className="mt-3 text-sm text-ink-2">{t("your_ans")}: <b>{LETTERS[la.ch]}</b> · {t(la.ok ? "st_ok" : "st_bad")}</p>
              : <Button className="mt-4" disabled={pick == null} onClick={() => pick != null && E.addAttempt({ qid, ch: pick, ms: 0, src: "practice" })}>{t("check")}</Button>}
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line px-6 py-4 max-sm:px-4">
            <Button variant="outline" disabled={i <= 0} onClick={() => goQ(list[i - 1])}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
            <span className="text-sm text-ink-2">{t("q_of", { n: i + 1, t: list.length })}</span>
            <Button disabled={i >= list.length - 1} onClick={() => goQ(list[i + 1])}>{t("next")}<ArrowRight /></Button>
          </div>
        </Card>
        <Card className="min-w-0 lg:col-span-2 2xl:col-span-1" aria-labelledby="tut">
          <h2 id="tut" className="flex items-center gap-2 px-5 pt-5 font-display text-[17px] font-bold [&_svg]:text-purple"><Bot />{t("tutor")}</h2>
          <Tabs value={tab} onValueChange={(v) => { setTab(v); logAi(E, { kind: v === "s" ? "explain" : "hint", qid }); }} className="px-5 pt-3">
            <TabsList className="w-full"><TabsTrigger value="h" className="flex-1">{t("hint")}</TabsTrigger><TabsTrigger value="e" className="flex-1">{t("explain")}</TabsTrigger><TabsTrigger value="s" className="flex-1">{t("solution")}</TabsTrigger></TabsList>
            <div aria-live="polite" className="py-4 text-sm">
              <TabsContent value="h" className="grid gap-3">
                <div className="rounded-xl border border-purple/20 bg-purple-bg p-3.5"><b className="text-purple-ink">{t("hint1")}</b><MathText as="p" text={q.steps[0]} className="mt-1" /></div>
                {q.steps.length > 2 && (h2 ? <div className="rounded-xl border border-purple/20 bg-purple-bg p-3.5"><b className="text-purple-ink">{t("hint2")}</b><MathText as="p" text={q.steps[1]} className="mt-1" /></div>
                  : <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setH2(true)}>{t("show_h2")}</Button>)}
                <Button size="sm" variant="secondary" className="justify-self-start" onClick={() => setTab("s")}>{t("show_sol")}</Button>
              </TabsContent>
              <TabsContent value="s">
                <h3 className="font-bold">{t("steps")}</h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5">{q.steps.map((s, k) => <li key={k}><MathText text={s} /></li>)}</ol>
                <div className="mt-4 flex items-start gap-2 rounded-xl bg-mint p-3"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" /><span><b>{t("final")}:</b> {LETTERS[q.answer]}) <MathText text={q.choices[q.answer]} /></span></div>
              </TabsContent>
              <TabsContent value="e">
                <h3 className="font-bold">{t("key_idea")}</h3><MathText as="p" text={q.steps[q.steps.length - 1]} className="mt-1" />
                <h3 className="mt-4 font-bold">{t("why_wrong")}</h3>
                <ul className="mt-2 grid gap-2">{q.choices.map((c, k) => k === q.answer ? null : (
                  <li key={k} className="rounded-lg border border-line p-2.5"><b>{LETTERS[k]}) <MathText text={c} /></b><span className="mt-0.5 block text-ink-2">{q.whyWrong?.[k] ? <MathText text={q.whyWrong[k]} /> : t("wrong_gen")}</span></li>))}</ul>
                <h3 className="mt-4 font-bold">{t("related")}</h3>
                <div className="mt-2 grid gap-2">{ls.map((l) => <LinkRow key={l.id} to={`/lesson/${l.id}`} icon={<Video />} title={l3(l.title)} />)}<LinkRow to={`/topic/${q.skill}`} icon={<Layers />} title={SKILL[q.skill].name} /></div>
              </TabsContent>
            </div>
          </Tabs>
          {(chat.length > 0 || waiting) && (
            <div className="grid max-h-80 gap-2 overflow-y-auto border-t border-line px-5 py-4 text-sm" aria-live="polite">
              {chat.map((m, k) => m.r === "me"
                ? <div key={k} className="justify-self-end rounded-2xl rounded-br-sm bg-green px-3.5 py-2 text-white">{m.text}</div>
                : m.text ? <div key={k} className="rounded-2xl rounded-bl-sm bg-canvas px-3.5 py-2.5"><SafeMathText as="div" text={m.text} /></div>
                : <div key={k} className="rounded-2xl rounded-bl-sm bg-canvas px-3.5 py-2.5">{m.fail ? <OffNote reason={m.fail} /> : <p>{t("ai_off")}</p>}<ol className="mt-1.5 list-decimal space-y-1 pl-5">{q.steps.map((s, j) => <li key={j}><MathText text={s} /></li>)}</ol></div>)}
              {waiting && <Thinking />}
              <div ref={chatEnd} />
            </div>
          )}
          <form className="flex gap-2 border-t border-line px-5 py-3" onSubmit={(e) => { e.preventDefault(); void send(); }}>
            <label htmlFor="aq" className="sr-only">{t("ask_ph")}</label>
            <Input id="aq" placeholder={t("ask_ph")} value={ask} onChange={(e) => setAsk(e.target.value)} autoComplete="off" />
            <Button type="submit" size="icon" aria-label={t("send_btn")} disabled={waiting}><Send /></Button>
          </form>
          <TutorNote className="px-5 pb-4 text-xs text-ink-2" />
        </Card>
      </div>
    </>
  );
}
