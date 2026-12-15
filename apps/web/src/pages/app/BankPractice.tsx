/* One Question Bank question: answer it, check it on the server, read the explanation, ask the AI tutor.
 * Previous / Next follow the list the student opened it from (or a random set of 10). */
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Bookmark, Bot, Calculator, CheckCircle2, Loader2, LogIn, PanelRightClose, RotateCcw, Timer, XCircle } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { bankAnswer, bankErr, bankQuestion, bankReveal, bankSave, domainLabel, loadSet, type PracticeQ } from "@/lib/bank";
import type { Ans, Checked } from "@/lib/mocks";
import { BankQuestion, BankText } from "@/components/BankText";
import { MockTutor, type ChatMsg } from "@/components/MockTutor";
import { DesmosCalc } from "@/components/Desmos";
import { Grapher } from "@/components/Grapher";
import { Note } from "@/components/common";
import { MascotReaction, bumpStreak } from "@/components/reaction";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type Tool = "ai" | "calc" | null;
/** mm:ss for the practice countdown. */
const fmt = (ms: number) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const TOOL_KEY = "sat1600.banktool";

export default function BankPractice() {
  const { id = "" } = useParams();
  const { t } = useT();
  const nav = useNavigate();
  const { session, ready } = useCloud();
  const [q, setQ] = useState<PracticeQ | null>(null), [err, setErr] = useState("");
  const [ans, setAns] = useState<Ans | undefined>(undefined);
  const [res, setRes] = useState<Checked | null>(null), [busy, setBusy] = useState(false);
  /** Run of correct answers, for the mascot reaction. Set only from a server-checked result. */
  const [run, setRun] = useState(0);
  /** Saved (bookmarked) for later. Comes from the server with the question, then follows the button. */
  const [saved, setSaved] = useState(false), [saving, setSaving] = useState(false);
  const [chat, setChat] = useState<Record<string, ChatMsg[]>>({});
  const [tool, setToolS] = useState<Tool>(() => { try { const v = localStorage.getItem(TOOL_KEY); return v === "ai" || v === "calc" ? v : null; } catch { return null; } });
  const setTool = (v: Tool) => { setToolS(v); try { if (v) localStorage.setItem(TOOL_KEY, v); else localStorage.removeItem(TOOL_KEY); } catch { /* ignore */ } };
  const [exprs, setExprs] = useState<string[]>([""]);
  const set = loadSet();
  const at = set ? set.ids.indexOf(id) : -1;
  const ends = set?.timed && set.at && set.mins ? set.at + set.mins * 60_000 : 0;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!ends) return;
    const h = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(h);
  }, [ends]);
  const back = set?.back ?? "/question-bank";
  useTitle(q ? q.skill || t("nav_bank") : t("nav_bank"));

  useEffect(() => {
    if (!ready || !session) return;
    setQ(null); setErr(""); setRes(null); setAns(undefined);
    let live = true;
    bankQuestion(id).then(async (x) => {
      if (!live) return;
      setQ(x);
      setSaved(!!x.saved);
      if (x.mine) {
        setAns(x.mine.answer);
        try { const r = await bankReveal(id); if (live) setRes({ correct: x.mine.correct, ...r }); } catch { /* shows the question unanswered */ }
      }
    }, (e) => live && setErr(bankErr(e)));
    return () => { live = false; };
  }, [id, ready, session]);

  if (!cloudOn || (ready && (!session || isSample()))) {
    return (
      <Card className="mx-auto max-w-md p-8 text-center">
        <h1 className="font-display text-xl font-extrabold">{t("nav_bank")}</h1>
        <p className="mt-1 text-sm text-ink-2">{t("qb_signin")}</p>
        {cloudOn && <Button asChild className="mt-4"><Link to="/login"><LogIn />{t("signin")}</Link></Button>}
      </Card>
    );
  }

  const go = (n: number) => { if (set && set.ids[n]) nav(`/question-bank/q/${encodeURIComponent(set.ids[n])}`); };
  const check = async () => {
    if (!q || ans == null || ans === "" || busy) return;
    setBusy(true);
    try { const r = await bankAnswer(q.id, ans); setRes(r); setRun(bumpStreak(r.correct)); }
    catch (e) { toast.error(t("qb_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); }
    finally { setBusy(false); }
  };
  const retry = () => { setRes(null); setAns(undefined); };
  const save = async () => {
    if (!q || saving) return;
    setSaving(true);
    try { const r = await bankSave(q.id, !saved); setSaved(r.saved); }
    catch (e) { toast.error(t("qb_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); }
    finally { setSaving(false); }
  };
  const isMath = q?.section === "math";

  const nav2 = (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <Button variant="outline" asChild><Link to={back}><ArrowLeft />{t("qb_back")}</Link></Button>
      {ends > 0 && (
        <span className={cn("flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-bold tabular-nums",
          now >= ends ? "border-err-line bg-err-bg text-err" : "border-line bg-surface")} role="timer" aria-live="off">
          <Timer className="size-4" />
          {now >= ends ? t("qb_over") : `${t("qb_time_left")} ${fmt(ends - now)}`}
        </span>
      )}
      {set && at >= 0 && (
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={at === 0} onClick={() => go(at - 1)}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
          <span className="text-sm font-semibold tabular-nums">{t("of_n", { i: at + 1, n: set.ids.length })}</span>
          <Button variant={res ? "default" : "outline"} size="sm" disabled={at >= set.ids.length - 1} onClick={() => go(at + 1)}><span className="max-sm:sr-only">{t("next")}</span><ArrowRight /></Button>
        </div>
      )}
    </div>
  );

  if (err) {
    return (
      <>
        {nav2}
        <Card className="mx-auto mt-2 max-w-lg p-8 text-center">
          <h1 className="font-display text-xl font-extrabold">{t("qb_err_t")}</h1>
          <p className="mt-1 text-sm text-ink-2">{t("qb_err_" + err, { defaultValue: t("mk_err_error") })}</p>
        </Card>
      </>
    );
  }
  const overNote = ends > 0 && now >= ends ? <Note tone="warn" className="mt-2">{t("qb_time_up")}</Note> : null;
  if (!q) return <>{nav2}<div className="grid place-items-center py-24"><Loader2 className="size-7 animate-spin text-ink-2" aria-label={t("loading")} /></div></>;

  const blank = ans == null || ans === "";
  return (
    <>
      {nav2}
      {overNote}
      <div className={cn("grid items-start gap-4", tool && "lg:grid-cols-[minmax(0,1fr)_minmax(340px,42%)]")}>
        <Card className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 border-b border-line px-6 py-3.5 max-sm:px-4">
            <Badge variant={isMath ? "default" : "purple"}>{t(isMath ? "math" : "rw_short")}</Badge>
            <span className="text-sm text-ink-2">{domainLabel(t, q.domain)}</span>
            <b className="min-w-0 text-sm">{q.skill}</b>
            {q.difficulty && <Badge variant={q.difficulty === "hard" ? "err" : q.difficulty === "medium" ? "warn" : "default"}>{t(q.difficulty === "hard" ? "diff_h" : q.difficulty === "medium" ? "diff_m" : "diff_e")}</Badge>}
            <span className="flex-1" />
            <Button variant="outline" size="sm" aria-pressed={saved} onClick={() => void save()} disabled={saving}
              title={t(saved ? "qb_unsave" : "qb_save")}>
              {saving ? <Loader2 className="animate-spin" /> : <Bookmark className={cn(saved && "fill-gold-ink text-gold-ink")} />}
              <span className="max-sm:sr-only">{t(saved ? "qb_unsave" : "qb_save")}</span>
            </Button>
            <Button variant={tool === "ai" ? "default" : "outline"} size="sm" aria-pressed={tool === "ai"} onClick={() => setTool(tool === "ai" ? null : "ai")}><Bot />{t("mk_tab_ai")}</Button>
            {isMath && <Button variant={tool === "calc" ? "default" : "outline"} size="sm" aria-pressed={tool === "calc"} onClick={() => setTool(tool === "calc" ? null : "calc")}><Calculator />{t("ex_graph")}</Button>}
          </div>
          <div className="p-6 max-sm:p-4">
            {q.mine && res && <Note className="mb-4">{t("qb_seen", { n: q.mine.tries })}</Note>}
            <BankQuestion key={q.id + (res ? "r" : "")} q={q} split={!tool && !isMath} value={ans} onChange={res ? undefined : setAns}
              result={res ? { correct: res.correct, answer: res.answer, answerDisp: res.answerDisp, accept: res.accept } : undefined} />
            <div className="mt-5 border-t border-line pt-4">
              {!res ? (
                <div className="flex flex-wrap items-center gap-3">
                  <Button onClick={() => void check()} disabled={blank || busy}>{busy ? <Loader2 className="animate-spin" /> : <CheckCircle2 />}{t("mk_check")}</Button>
                  <span className="text-xs text-ink-2">{t("qb_check_note")}</span>
                </div>
              ) : (
                <>
                <MascotReaction state={res.correct ? "correct" : "incorrect"} seed={q.id.length * 31 + (q.skill?.length ?? 0)} streak={run} className="mb-3" />
                <div className={cn("rounded-2xl border px-4 py-3", res.correct ? "border-green/40 bg-mint" : "border-err-line bg-err-bg")} role="status">
                  <p className="flex items-center gap-2 font-bold">{res.correct ? <CheckCircle2 className="size-5 text-green-ink" /> : <XCircle className="size-5 text-err" />}{t(res.correct ? "mk_right" : "mk_wrong")}</p>
                  {res.rationale ? <BankText text={res.rationale} className="mt-2 text-sm" /> : <p className="mt-1 text-sm text-ink-2">{t("mk_no_expl")}</p>}
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={retry}><RotateCcw />{t("qb_try_again")}</Button>
                    <Button variant="link" size="sm" className="px-0" onClick={() => setTool("ai")}><Bot className="size-4" />{t("mk_ask_tutor")}</Button>
                    {set && at >= 0 && at < set.ids.length - 1 && <Button size="sm" className="ml-auto" onClick={() => go(at + 1)}>{t("next")}<ArrowRight /></Button>}
                  </div>
                </div>
                </>
              )}
            </div>
          </div>
        </Card>

        {tool && (
          <Card className="flex min-w-0 flex-col lg:sticky lg:top-[84px] lg:max-h-[calc(100dvh-110px)]">
            <div className="flex items-center justify-between gap-2 border-b border-line px-5 py-3 font-bold">
              <span>{t("tools")}</span>
              <Button variant="ghost" size="sm" onClick={() => setTool(null)}><PanelRightClose />{t("ex_collapse")}</Button>
            </div>
            <Tabs value={isMath ? tool : "ai"} onValueChange={(v) => setTool(v as Tool)} className="flex min-h-0 flex-1 flex-col">
              {isMath && (
                <TabsList className="mx-4 mt-3">
                  <TabsTrigger value="ai" className="flex-1"><Bot />{t("mk_tab_ai")}</TabsTrigger>
                  <TabsTrigger value="calc" className="flex-1"><Calculator />{t("ex_graph")}</TabsTrigger>
                </TabsList>
              )}
              <TabsContent value="ai" className="mt-0 flex min-h-[420px] flex-1 flex-col overflow-hidden">
                <MockTutor q={q} checked={res ?? undefined} picked={typeof ans === "number" ? ans : undefined}
                  msgs={chat[q.id] ?? []} setMsgs={(qid, m) => setChat((x) => ({ ...x, [qid]: m }))} />
              </TabsContent>
              {isMath && <TabsContent value="calc" className="p-4"><DesmosCalc id={"bank-" + q.id} compact className="h-[min(480px,62vh)]" fallback={<Grapher compact exprs={exprs} onChange={setExprs} />} /></TabsContent>}
            </Tabs>
          </Card>
        )}
      </div>
    </>
  );
}
