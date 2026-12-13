/* AI-07 Question review + AI tutor for one mock test. */
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Bookmark, Bot, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Circle, ClipboardList, Layers, Send, Video, XCircle } from "lucide-react";
import { BANK, examReport, fmtClock, LESSONS, MCATS, mistakeCat, setMistakeCat, SKILL, type AiMsg, type ExamRow, type MistakeCat } from "@sat1600/shared";
import { logAi } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { DiffBadge, EmptyState, LETTERS, SubjectBadge } from "@/components/common";
import { LinkRow } from "@/components/kit";
import { QuestionBody } from "@/components/Choices";
import { MathText } from "@/components/MathText";
import { ContentIssue, hintCount, Reply, Steps, Thinking, TutorNote, verified, WhyOthers } from "@/components/tutor";
import { aiOn, askTutor, historyOf } from "@/lib/ai";
import { TicketDialog } from "@/components/TicketDialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

type F = "all" | "ok" | "bad" | "un" | "mk";
const ST_ICON = { ok: <CheckCircle2 className="size-4 text-green-ink" />, bad: <XCircle className="size-4 text-err" />, un: <Circle className="size-4 text-ink-2" /> };

export default function QuestionReview() {
  const { t, l3, lang } = useT();
  useTitle(t("qr_t"));
  const E = useEngine();
  const [sp, setSp] = useSearchParams();
  const [tab, setTab] = useState("s"), [hints, setHints] = useState(1), [alt, setAlt] = useState(false), [report, setReport] = useState(false);
  const [chat, setChat] = useState<AiMsg[]>([]), [ask, setAsk] = useState(""), [waiting, setWaiting] = useState(false);
  const shownQ = useRef<string | undefined>(undefined); // drops a late AI reply if the student moved to another question
  const endRef = useRef<HTMLDivElement>(null);
  const all = E.mockResults();
  const R = all.find((r) => r.id === sp.get("id")) || all[0];
  const rep = R ? examReport(R) : null;
  const f = (sp.get("f") as F) || "all";
  const list = rep ? rep.rows.filter((r) => f === "all" || (f === "mk" ? r.mk : r.st === f)) : [];
  const cur: ExamRow | undefined = rep ? rep.rows.find((r) => r.id === sp.get("q")) || list[0] || rep.rows[0] : undefined;
  useEffect(() => { setTab("s"); setHints(1); setAlt(false); setChat([]); setWaiting(false); shownQ.current = cur?.id; }, [cur?.id]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [chat.length, waiting]);
  if (!R || !rep || !cur) return <><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold">{t("qr_t")}</h1>
    <Card><EmptyState icon={<ClipboardList />} title={t("no_mock_t")} desc={t("no_mock_d")} action={<Button asChild><Link to="/mock-lobby">{t("lb_t")}</Link></Button>} /></Card></>;

  const q = BANK[cur.id], ok = verified(q), label = (r: ExamRow) => `${r.sub === "math" ? "M" : "RW"}${r.n}`;
  const go = (p: Partial<{ q: string; f: F }>) => setSp({ id: R.id, f: p.f ?? f, q: p.q ?? cur.id }, { replace: true });
  const idx = list.findIndex((r) => r.id === cur.id);
  const cnt = (k: F) => rep.rows.filter((r) => k === "all" || (k === "mk" ? r.mk : r.st === k)).length;
  const mc = mistakeCat(E, { qid: cur.id, ms: cur.ms });
  const ls = LESSONS.filter((l) => l.skill === q.skill && !l.soon).slice(0, 2);
  const send = async () => {
    const v = ask.trim(); if (!v || waiting) return; setAsk("");
    logAi(E, { kind: "chat", qid: q.id, text: v });
    const mine: AiMsg = { r: "me", kind: "text", text: v };
    if (!aiOn) { setChat((c) => [...c, mine, { r: "ai", kind: "off" }, { r: "ai", kind: "steps" }]); return; }
    const history = historyOf(chat), qid = q.id;
    setChat((c) => [...c, mine]); setWaiting(true);
    const r = await askTutor({ q, message: v, history, lang, revealed: true, picked: cur.ch });
    if (shownQ.current !== qid) return;
    setWaiting(false);
    setChat((c) => [...c, ...("text" in r ? [{ r: "ai", kind: "ai", text: r.text } as AiMsg] : [{ r: "ai", kind: "off", text: r.fail } as AiMsg, { r: "ai", kind: "steps" } as AiMsg])]);
  };

  return (
    <>
      <Link to={`/exam-results?id=${R.id}`} className="flex w-fit items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-green-ink"><ArrowLeft className="size-4" />{t("qr_back")}</Link>
      <div><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("qr_t")}</h1><p className="mt-1.5 text-ink-2">{t("qr_s")}</p></div>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[260px_minmax(0,1fr)] 2xl:grid-cols-[260px_minmax(0,1fr)_400px]">
        {/* Navigator */}
        <Card className="min-w-0 p-3 max-lg:order-3">
          <div className="flex flex-wrap gap-1 p-1" role="group" aria-label={t("qr_filter")}>
            {(["all", "ok", "bad", "un", "mk"] as F[]).map((k) => (
              <button key={k} type="button" aria-pressed={f === k} onClick={() => go({ f: k, q: rep.rows.find((r) => k === "all" || (k === "mk" ? r.mk : r.st === k))?.id })}
                className={cn("rounded-lg px-2.5 py-1 text-xs font-semibold", f === k ? "bg-green text-white" : "bg-canvas text-ink-2 hover:text-green-ink")}>{t("qr_f_" + k)} ({cnt(k)})</button>
            ))}
          </div>
          {list.length ? <ul className="mt-2 grid max-h-[560px] gap-0.5 overflow-y-auto">
            {list.map((r) => (
              <li key={r.id}><button type="button" onClick={() => go({ q: r.id })} aria-current={r.id === cur.id ? "true" : undefined}
                className={cn("flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm", r.id === cur.id ? "bg-mint ring-1 ring-green" : "hover:bg-canvas")}>
                <b className="w-10">{label(r)}</b><span aria-label={t("qr_st_" + r.st)}>{ST_ICON[r.st]}</span>
                <span className="min-w-0 flex-1 truncate">{SKILL[r.skill]?.name}</span>{r.mk && <Bookmark className="size-3.5 fill-gold text-gold" />}
              </button></li>))}
          </ul> : <p className="p-3 text-sm text-ink-2">{t("qr_none")}</p>}
        </Card>

        {/* Question */}
        <Card className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 border-b border-line px-6 py-3.5 max-sm:px-4">
            <h2 className="mr-1 font-display text-lg font-bold">{t("qr_q", { n: label(cur) })}</h2><SubjectBadge sub={q.sub} /><DiffBadge f={q.difficulty} />
            <span className="flex-1" />
            <Button variant="outline" size="icon" aria-label={t("prev")} disabled={idx <= 0} onClick={() => go({ q: list[idx - 1].id })}><ChevronLeft /></Button>
            <Button variant="outline" size="icon" aria-label={t("next")} disabled={idx < 0 || idx >= list.length - 1} onClick={() => go({ q: list[idx + 1].id })}><ChevronRight /></Button>
          </div>
          <div className="p-6 max-sm:p-4">
            <QuestionBody key={cur.id} q={q} name={"qr" + cur.id} value={cur.ch} reveal={ok} />
            <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl border border-line p-3 text-sm max-sm:grid-cols-1">
              <div><small className="block text-xs text-ink-2">{t("your_ans")}</small><b>{cur.ch != null ? LETTERS[cur.ch] : t("qr_blank")}</b></div>
              <div><small className="block text-xs text-ink-2">{t("qr_correct")}</small><b className="text-green-ink">{ok ? LETTERS[q.answer] : "—"}</b></div>
              <div><small className="block text-xs text-ink-2">{t("qr_result")}</small><b className={cn("flex items-center gap-1.5", cur.st === "ok" ? "text-green-ink" : cur.st === "bad" ? "text-err" : "text-ink-2")}>{ST_ICON[cur.st]}{t("qr_st_" + cur.st)}</b></div>
            </div>
            <p className="mt-2 text-xs text-ink-2">{t("qr_time", { t: cur.ms ? fmtClock(cur.ms / 1000) : "—" })}{cur.chg > 0 && ` · ${t("qr_changed", { n: cur.chg })}`}</p>
            {cur.st === "bad" && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm"><span className="font-semibold">{t("qr_cat")}</span>
                <Select value={mc.cat} onValueChange={(v) => setMistakeCat(E, cur.id, v as MistakeCat)}><SelectTrigger className="w-52" aria-label={t("qr_cat")}><SelectValue /></SelectTrigger>
                  <SelectContent>{MCATS.map((c) => <SelectItem key={c} value={c}>{t("mc_" + c)}</SelectItem>)}</SelectContent></Select></div>
            )}
            {ok ? (
              <div className="mt-4 rounded-xl border border-green/30 bg-mint/50 p-4 text-sm">
                <b className="flex items-center gap-2"><CheckCircle2 className="size-4 text-green-ink" />{t("qr_verified")}</b>
                <MathText as="p" text={q.steps[q.steps.length - 1]} className="mt-1" />
                <p className="mt-2 text-xs text-ink-2">{t("qr_source", { id: q.id })}</p>
              </div>
            ) : <div className="mt-4"><ContentIssue onReport={() => setReport(true)} /></div>}
          </div>
        </Card>

        {/* Tutor */}
        <Card className="min-w-0 lg:col-span-2 2xl:col-span-1">
          <h2 className="flex items-center gap-2 px-5 pt-5 font-display text-[17px] font-bold"><Bot className="text-purple" />{t("tutor")}</h2>
          {ok ? (
            <Tabs value={tab} onValueChange={(v) => { setTab(v); if (v === "h") logAi(E, { kind: "hint", qid: q.id }); }} className="px-5 pt-3">
              <TabsList className="w-full"><TabsTrigger value="s" className="flex-1">{t("solution")}</TabsTrigger><TabsTrigger value="h" className="flex-1">{t("qr_hints")}</TabsTrigger><TabsTrigger value="w" className="flex-1">{t("qr_why")}</TabsTrigger><TabsTrigger value="a" className="flex-1">{t("qr_ask")}</TabsTrigger></TabsList>
              <div aria-live="polite" className="py-4 text-sm">
                <TabsContent value="s">
                  <h3 className="mb-2.5 font-bold">{t("steps")}</h3><Steps q={q} />
                  <button type="button" aria-expanded={alt} onClick={() => setAlt(!alt)} className="mt-4 flex w-full items-center justify-between rounded-xl border border-line px-3 py-2.5 font-semibold">{t("qr_alt")}<ChevronDown className={cn("size-4 transition-transform", alt && "rotate-180")} /></button>
                  {alt && <p className="mt-2 text-ink-2">{t("qr_alt_none")}</p>}
                  <h3 className="mt-4 font-bold">{t("related")}</h3>
                  <div className="mt-2 grid gap-2">{ls.map((l) => <LinkRow key={l.id} to={`/lesson/${l.id}`} icon={<Video />} title={l3(l.title)} />)}<LinkRow to={`/topic/${q.skill}`} icon={<Layers />} title={SKILL[q.skill]?.name} /></div>
                </TabsContent>
                <TabsContent value="h" className="grid gap-3">
                  {Array.from({ length: Math.min(hints, hintCount(q)) }, (_, k) => <div key={k} className="rounded-xl border border-purple/20 bg-purple-bg p-3.5"><Reply q={q} m={{ r: "ai", kind: "hint", n: k }} /></div>)}
                  <div className="flex flex-wrap gap-2">
                    {hints < hintCount(q) && <Button size="sm" variant="outline" onClick={() => { setHints(hints + 1); logAi(E, { kind: "hint", qid: q.id }); }}>{t("tu_next_hint")}</Button>}
                    <Button size="sm" variant="secondary" onClick={() => setTab("s")}>{t("show_sol")}</Button>
                  </div>
                </TabsContent>
                <TabsContent value="w"><WhyOthers q={q} picked={cur.ch} /></TabsContent>
                <TabsContent value="a">
                  <div className="grid max-h-80 gap-2 overflow-y-auto">
                    {!chat.length && <p className="text-ink-2">{t("qr_ask_d")}</p>}
                    {chat.map((m, k) => m.r === "me"
                      ? <div key={k} className="justify-self-end rounded-2xl rounded-br-sm bg-green px-3.5 py-2 text-white">{m.text}</div>
                      : <div key={k} className="rounded-2xl rounded-bl-sm bg-canvas px-3.5 py-2.5"><Reply q={q} m={m} picked={cur.ch} /></div>)}
                    {waiting && <Thinking />}
                    <div ref={endRef} />
                  </div>
                  <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); void send(); }}>
                    <label htmlFor="qa" className="sr-only">{t("ask_ph")}</label>
                    <Input id="qa" placeholder={t("ask_ph")} value={ask} onChange={(e) => setAsk(e.target.value)} autoComplete="off" />
                    <Button type="submit" size="icon" aria-label={t("send_btn")} disabled={waiting}><Send /></Button>
                  </form>
                </TabsContent>
              </div>
            </Tabs>
          ) : <div className="p-5"><ContentIssue onReport={() => setReport(true)} /></div>}
          <div className="border-t border-line px-5 py-3">
            <TutorNote className="text-xs text-ink-2" />
            <Button variant="outline" size="sm" className="mt-2" onClick={() => setReport(true)}><AlertTriangle />{t("hp_report")}</Button>
          </div>
        </Card>
      </div>
      <TicketDialog open={report} onOpenChange={setReport} report qid={q.id} cat="content" subject={t("qr_report_subj", { id: q.id })} context={`${q.id} · ${R.id}`} />
    </>
  );
}
