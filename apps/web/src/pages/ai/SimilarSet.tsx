/* AI-13 Similar question set. Only published, verified bank items are used; AI-drafted items are not available until reviewed. */
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2, Clock, FileQuestion, Languages, ShieldCheck, Sparkles, Target, Video, XCircle } from "lucide-react";
import { BANK, LESSONS, SKILL, type Difficulty, type Question } from "@sat1600/shared";
import { logAi } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { DiffBadge, EmptyState, LETTERS, Mascot } from "@/components/common";
import { LinkRow } from "@/components/kit";
import { QuestionBody } from "@/components/Choices";
import { Steps, verified } from "@/components/tutor";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const DORDER: Difficulty[] = ["e", "m", "h"];
/** Same skill first, then same domain; closest difficulty first. Only verified items. */
function similar(src: Question, diff: Difficulty | "same", n: number) {
  const want = diff === "same" ? src.difficulty : diff;
  const score = (q: Question) => (q.skill === src.skill ? 0 : 10) + Math.abs(DORDER.indexOf(q.difficulty) - DORDER.indexOf(want));
  return Object.values(BANK).filter((q) => q.id !== src.id && q.sub === src.sub && (q.skill === src.skill || q.domain === src.domain) && verified(q))
    .sort((a, b) => score(a) - score(b) || a.id.localeCompare(b.id)).slice(0, n);
}

export default function SimilarSet() {
  const { t, l3 } = useT();
  useTitle(t("sq_t"));
  const E = useEngine();
  const [sp, setSp] = useSearchParams();
  const mistakes = E.mistakes();
  const srcId = sp.get("q") && BANK[sp.get("q")!] ? sp.get("q")! : mistakes[0]?.qid;
  const diff = (sp.get("d") as Difficulty | "same") || "same", n = Number(sp.get("n")) || 5;
  const [i, setI] = useState(0), [pick, setPick] = useState<Record<string, number>>({}), [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => { setI(0); setPick({}); setDone({}); }, [srcId, diff, n]);
  const head = (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-2xl"><h1 className="flex items-center gap-3 text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight"><Sparkles className="size-7 text-purple" />{t("sq_t")}</h1><p className="mt-1.5 text-ink-2">{t("sq_s")}</p></div>
      <Mascot name="cheer" className="h-[110px] w-auto max-md:hidden" />
    </div>
  );
  if (!srcId) return <>{head}<Card><EmptyState icon={<FileQuestion />} title={t("sq_none_t")} desc={t("sq_none_d")} action={<Button asChild><Link to="/practice">{t("nav_practice")}</Link></Button>} /></Card></>;
  const src = BANK[srcId], set = similar(src, diff, n), q = set[i];
  const upd = (p: Record<string, string>) => setSp({ q: srcId, d: diff, n: String(n), ...p }, { replace: true });
  const opts = [...new Set([srcId, ...mistakes.map((m) => m.qid)])].slice(0, 12);
  const check = () => { if (!q || pick[q.id] == null) return; E.addAttempt({ qid: q.id, ch: pick[q.id], src: "practice" }); if (!Object.keys(done).length) logAi(E, { kind: "similar", qid: srcId, n: set.length }); setDone({ ...done, [q.id]: true }); };
  const score = set.filter((x) => done[x.id] && pick[x.id] === x.answer).length;
  const ls = LESSONS.filter((l) => l.skill === src.skill && !l.soon).slice(0, 2);

  return (
    <>
      {head}
      <Card className="flex flex-wrap items-center gap-3 p-4 text-sm">
        <span className="font-semibold">{t("sq_based")}</span>
        <Select value={srcId} onValueChange={(v) => setSp({ q: v, d: diff, n: String(n) }, { replace: true })}>
          <SelectTrigger className="w-auto min-w-[220px] max-w-[320px] max-sm:w-full max-sm:max-w-none" aria-label={t("sq_based")}><SelectValue /></SelectTrigger>
          <SelectContent>{opts.map((id) => <SelectItem key={id} value={id}>{SKILL[BANK[id].skill]?.name} · {id}</SelectItem>)}</SelectContent>
        </Select>
        <span className="flex-1" />
        <span className="font-semibold">{t("ap_diff")}</span>
        <Select value={diff} onValueChange={(v) => upd({ d: v })}><SelectTrigger className="w-36" aria-label={t("ap_diff")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="same">{t("sq_same_diff")}</SelectItem>{DORDER.map((d) => <SelectItem key={d} value={d}>{t("diff_" + d)}</SelectItem>)}</SelectContent></Select>
        <span className="font-semibold">{t("ap_count")}</span>
        <Select value={String(n)} onValueChange={(v) => upd({ n: v })}><SelectTrigger className="w-20" aria-label={t("ap_count")}><SelectValue /></SelectTrigger>
          <SelectContent>{[3, 5, 10].map((x) => <SelectItem key={x} value={String(x)}>{x}</SelectItem>)}</SelectContent></Select>
      </Card>

      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="min-w-0">
          {!q ? <EmptyState icon={<FileQuestion />} title={t("sq_empty_t")} desc={t("sq_empty_d")} /> : <>
            <div className="flex flex-wrap items-center gap-2 border-b border-line px-6 py-3.5 max-sm:px-4">
              <h2 className="mr-1 font-display text-lg font-bold">{t("q_of", { n: i + 1, t: set.length })}</h2><DiffBadge f={q.difficulty} />
              <Badge variant={q.skill === src.skill ? "default" : "outline"}>{t(q.skill === src.skill ? "sq_same_skill" : "sq_same_domain")}</Badge>
              <span className="flex-1" /><Badge variant="solid" className="gap-1"><BadgeCheck className="size-3.5" />{t("sq_published")}</Badge>
            </div>
            <div className="p-6 max-sm:p-4">
              <QuestionBody key={q.id} q={q} name={"sq" + q.id} value={pick[q.id]} reveal={!!done[q.id]} onChange={done[q.id] ? undefined : (v) => setPick({ ...pick, [q.id]: v })} />
              {done[q.id] ? <>
                <p role="status" className={cn("mt-4 flex items-center gap-2 rounded-xl p-3 text-sm font-semibold", pick[q.id] === q.answer ? "bg-mint text-deep-ink" : "bg-err-bg text-err")}>
                  {pick[q.id] === q.answer ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}{t(pick[q.id] === q.answer ? "st_ok" : "st_bad")}{pick[q.id] !== q.answer && ` · ${t("ai_correct_is", { l: LETTERS[q.answer] })}`}</p>
                <div className="mt-4 text-sm"><h3 className="mb-2 font-bold">{t("steps")}</h3><Steps q={q} /></div>
              </> : <Button className="mt-4" disabled={pick[q.id] == null} onClick={check}>{t("check")}</Button>}
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-line px-6 py-4 max-sm:px-4">
              <Button variant="outline" disabled={i === 0} onClick={() => setI(i - 1)}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
              <div className="flex flex-wrap justify-center gap-1.5">{set.map((x, k) => (
                <button key={x.id} type="button" onClick={() => setI(k)} aria-current={k === i ? "true" : undefined} aria-label={t("q_of", { n: k + 1, t: set.length })}
                  className={cn("size-9 rounded-lg border-[1.5px] text-sm font-bold", k === i ? "border-green bg-green text-white" : done[x.id] ? (pick[x.id] === x.answer ? "border-green/50 bg-mint" : "border-err-line bg-err-bg text-err") : "border-line bg-surface")}>{k + 1}</button>))}</div>
              <Button disabled={i >= set.length - 1} onClick={() => setI(i + 1)}><span className="max-sm:sr-only">{t("next")}</span><ArrowRight /></Button>
            </div>
            {set.length < n && <p className="px-6 pb-4 text-xs text-ink-2 max-sm:px-4">{t("sq_fewer", { a: set.length, n })}</p>}
            {Object.keys(done).length === set.length && set.length > 0 && <p className="mx-6 mb-4 rounded-xl bg-canvas p-3 text-sm font-semibold max-sm:mx-4">{t("sq_score", { c: score, n: set.length })}</p>}
          </>}
        </Card>

        <div className="grid min-w-0 gap-4">
          {q && <Card className="min-w-0"><CardHeader><CardTitle>{t("sq_why")}</CardTitle></CardHeader><CardContent className="text-sm">
            <p>{t(q.skill === src.skill ? "sq_why_skill" : "sq_why_domain", { s: SKILL[src.skill]?.name, d: t("d_" + src.domain) })}</p>
            <h3 className="mt-4 font-bold">{t("sq_prov")}</h3>
            <ul className="mt-2 grid gap-1.5">
              <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-green-ink" />{t("sq_p_answer")}</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-green-ink" />{t("sq_p_expl")}</li>
              <li className="flex items-center gap-2"><Languages className="size-4 text-gold" />{t("sq_p_lang")}</li>
              <li className="flex items-center gap-2 text-ink-2"><FileQuestion className="size-4" />{t("qr_source", { id: q.id })}</li>
            </ul>
          </CardContent></Card>}
          <Card className="min-w-0"><CardHeader><CardTitle className="flex items-center gap-2"><Target className="size-5 text-green-ink" />{t("sq_focus")}</CardTitle></CardHeader><CardContent className="grid gap-2 text-sm">
            <p><b>{SKILL[src.skill]?.name}</b> · {t("d_" + src.domain)}</p>
            {ls.map((l) => <LinkRow key={l.id} to={`/lesson/${l.id}`} icon={<Video />} title={l3(l.title)} />)}
            <LinkRow to={`/topic/${src.skill}`} icon={<Target />} title={t("sq_topic")} />
          </CardContent></Card>
          <Card className="min-w-0 border-dashed"><CardHeader><CardTitle className="flex items-center gap-2"><Clock className="size-5 text-ink-2" />{t("sq_drafts")}</CardTitle></CardHeader><CardContent className="text-sm">
            <p className="text-ink-2">{t("sq_drafts_d")}</p>
            <ul className="mt-2 grid gap-1 text-ink-2">{["sq_d1", "sq_d2", "sq_d3", "sq_d4"].map((k) => <li key={k} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-ink-2" />{t(k)}</li>)}</ul>
          </CardContent></Card>
        </div>
      </div>
    </>
  );
}
