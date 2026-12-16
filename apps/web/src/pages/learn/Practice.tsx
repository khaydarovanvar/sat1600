/* Learning Center practice on real question-bank questions (graded on the server):
 *  guided — feedback and explanation after each question;
 *  check  — knowledge check, no feedback until the end, pass mark 80%;
 *  rev    — spaced revision, feedback after each question, schedules the next review. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRight, Calculator, Check, CheckCircle2, ClipboardCheck, Loader2, LogIn, RotateCcw, Trophy, X, XCircle } from "lucide-react";
import { LC_CHECK_N, LC_GUIDED_N, LC_PASS, LC_REV_N, LC_SKILL, lcAnswer, lcMastery, lcSaveCheck, lcSession, type LcDiff } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { bankAnswer, bankErr, bankPick, bankQuestion, type PracticeQ } from "@/lib/bank";
import type { Ans, Checked } from "@/lib/mocks";
import { BankQuestion, BankText } from "@/components/BankText";
import { DesmosCalc } from "@/components/Desmos";
import { Confetti, MascotReaction, bumpStreak } from "@/components/reaction";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Panel, Ring, Tag } from "../lc/kit";
import { Crumb, LevelTag, domOf, domPath, skillPath, useLc } from "./common";

type Mode = "guided" | "check" | "rev";
const N: Record<Mode, number> = { guided: LC_GUIDED_N, check: LC_CHECK_N, rev: LC_REV_N };
const DIFF_BG: Record<LcDiff, string> = { easy: "bg-[#2FA35B]", medium: "bg-[#F2B233]", hard: "bg-[#E5484D]" };
interface Item { id: string; ok: boolean; d: LcDiff | null }

export default function LcPractice() {
  const { skill = "", mode = "" } = useParams();
  const { t } = useT();
  const { session, ready } = useCloud();
  const sk = LC_SKILL[skill];
  if (!sk || !(mode in N)) return <Navigate to={sk ? skillPath(skill) : "/learn"} replace />;
  if (!cloudOn || (ready && (!session || isSample()))) return (
    <Card className="mx-auto max-w-md p-8 text-center">
      <h1 className="font-display text-xl font-extrabold">{t("lcs_" + (mode === "check" ? "check" : mode === "rev" ? "rev" : "guided"))}</h1>
      <p className="mt-1 text-sm text-ink-2">{t("lcq_signin")}</p>
      {cloudOn && <Button asChild className="mt-4"><Link to="/login"><LogIn />{t("signin")}</Link></Button>}
    </Card>
  );
  if (!ready) return <div className="grid place-items-center py-24"><Loader2 className="size-7 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  return <Run key={skill + mode} skill={skill} mode={mode as Mode} />;
}

function Run({ skill, mode }: { skill: string; mode: Mode }) {
  const { t, l3 } = useT();
  const { E, s } = useLc();
  const sk = LC_SKILL[skill], d = domOf(skill), isMath = sk.sec === "math";
  const title = t(mode === "check" ? "lcs_check" : mode === "rev" ? "lcs_rev" : "lcs_guided");
  useTitle(`${title} · ${l3(sk.name)}`);

  const [ids, setIds] = useState<string[] | null>(null), [err, setErr] = useState("");
  const [i, setI] = useState(0);
  const [q, setQ] = useState<PracticeQ | null>(null), [qErr, setQErr] = useState("");
  const [ans, setAns] = useState<Ans | undefined>(), [res, setRes] = useState<Checked | null>(null), [busy, setBusy] = useState(false);
  const [items, setItems] = useState<Item[]>([]), [run, setRun] = useState(0);
  const [calc, setCalc] = useState(false), [done, setDone] = useState(false);
  const t0 = useRef(Date.now()), before = useMemo(() => lcMastery(s, skill).m, []); // eslint-disable-line react-hooks/exhaustive-deps

  // pick questions: unseen ones first, topped up with any from the skill
  useEffect(() => {
    let live = true;
    (async () => {
      const n = N[mode], f = { section: sk.sec, skill: sk.bank };
      let got = await bankPick({ ...f, status: "new" }, n);
      if (got.length < n) { const more = await bankPick(f, n * 2); got = [...got, ...more.filter((x) => !got.includes(x))].slice(0, n); }
      if (live) got.length ? setIds(got) : setErr("empty");
    })().catch((e) => live && setErr(bankErr(e)));
    return () => { live = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!ids || done) return;
    let live = true; setQ(null); setQErr(""); setAns(undefined); setRes(null);
    bankQuestion(ids[i]).then((x) => live && setQ(x), (e) => live && setQErr(bankErr(e)));
    return () => { live = false; };
  }, [ids, i, done]);

  const total = ids?.length ?? N[mode];
  const submit = async () => {
    if (!q || ans == null || ans === "" || busy) return;
    setBusy(true);
    try {
      const r = await bankAnswer(q.id, ans);
      const it: Item = { id: q.id, ok: r.correct, d: (q.difficulty as LcDiff) ?? null };
      setItems((a) => [...a, it]);
      if (mode !== "check") { lcAnswer(E, skill, { ok: r.correct, src: mode, d: it.d, q: q.id }); setRes(r); setRun(bumpStreak(r.correct)); }
      else advance([...items, it]);
    } catch (e) { toast.error(t("qb_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); } finally { setBusy(false); }
  };
  const advance = (all = items) => {
    if (ids && i + 1 < ids.length) { setI(i + 1); return; }
    const c = all.filter((x) => x.ok).length;
    if (mode === "check") lcSaveCheck(E, skill, { at: Date.now(), n: all.length, c, ms: Date.now() - t0.current, items: all.map((x) => ({ q: x.id, ok: x.ok, d: x.d })) });
    else lcSession(E, skill, mode, all.length, c);
    setDone(true);
  };
  const skip = () => { if (q) { const it: Item = { id: q.id, ok: false, d: (q.difficulty as LcDiff) ?? null }; const all = [...items, it]; setItems(all); if (mode !== "check") lcAnswer(E, skill, { ok: false, src: mode, d: it.d, q: q.id }); advance(all); } };

  const header = (
    <div>
      <Crumb items={[{ to: "/learn", label: t("lc_t") }, { to: domPath(d.id), label: l3(d.name) }, { to: skillPath(skill), label: l3(sk.name) }, { label: title }]} />
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="mr-auto font-display text-[24px] font-extrabold leading-tight max-sm:text-[20px]">{title}</h1>
        {!done && ids && <span className="text-[14px] font-semibold text-ink-2">{t("lcq_q_of", { i: i + 1, n: total })}</span>}
        {!done && isMath && <Button size="sm" variant={calc ? "default" : "outline"} className="rounded-full" aria-pressed={calc} onClick={() => setCalc(!calc)}><Calculator />{t("ps_calc")}</Button>}
        <Button asChild size="sm" variant="ghost" className="rounded-full"><Link to={skillPath(skill)}><X />{t("lcq_exit")}</Link></Button>
      </div>
      {!done && <div className="mt-3 flex gap-1" aria-hidden>{Array.from({ length: total }, (_, k) => (
        <span key={k} className={cn("h-1.5 flex-1 rounded-full", k < items.length ? (mode === "check" ? "bg-[#2563EB]" : items[k].ok ? "bg-green" : "bg-[#E5484D]") : k === i ? "bg-ink-2/50" : "bg-line")} />))}</div>}
      {mode === "check" && !done && <p className="mt-3 rounded-xl bg-[#EAF0FF] px-3 py-2 text-[13px] text-[#1e3a8a] dark:bg-[#1d2c44] dark:text-[#bcd0ff]">{t("lcq_check_note", { p: LC_PASS * 100 })}</p>}
    </div>
  );

  if (err) return (
    <div className="grid min-w-0 gap-5">{header}
      <Panel><div className="grid place-items-center gap-3 py-8 text-center">
        <p className="max-w-md text-ink-2">{err === "empty" ? t("lcq_empty") : t("qb_err_" + err, { defaultValue: t("mk_err_error") })}</p>
        <Button asChild variant="outline" className="rounded-full"><Link to={skillPath(skill)}>{t("lcl_back_skill")}</Link></Button>
      </div></Panel>
    </div>
  );

  if (done) {
    const c = items.filter((x) => x.ok).length, pct = items.length ? Math.round((100 * c) / items.length) : 0;
    const pass = mode === "check" && items.length > 0 && c / items.length >= LC_PASS;
    const after = lcMastery(s, skill), rev = s.rev[skill];
    return (
      <div className="grid min-w-0 gap-5">{header}
        <Card className="relative grid min-w-0 gap-5 overflow-hidden p-6 max-sm:p-4">
          {(pass || (mode !== "check" && pct >= 80)) && <Confetti n={40} />}
          <div className="flex flex-wrap items-center gap-5">
            <Ring v={pct} size={120} label={t("lcq_score", { c, n: items.length })} tone={mode === "check" ? (pass ? "green" : "gold") : "green"} />
            <div className="grid min-w-0 flex-1 gap-2">
              <h2 className="font-display text-[22px] font-extrabold">{mode === "check" ? t(pass ? "lcq_pass" : "lcq_fail") : t("lcq_done")}</h2>
              <p className="text-[14.5px] text-ink-2">{mode === "check" ? t(pass ? "lcq_pass_s" : "lcq_fail_s", { p: LC_PASS * 100 }) : mode === "rev" && rev ? t("lcq_rev_next", { d: Math.max(1, Math.round((rev.due - Date.now()) / 864e5)) }) : t("lcq_done_s")}</p>
              <p className="flex flex-wrap items-center gap-2 text-[14px]">{t("lcs_mastery")}: <b className="tabular-nums">{before}% → {after.m}%</b><LevelTag level={after.level} /></p>
            </div>
          </div>
          <ol className="grid gap-1.5 sm:grid-cols-2">{items.map((x, k) => (
            <li key={x.id + k} className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-[14px]">
              {x.ok ? <CheckCircle2 className="size-4 text-green-ink" /> : <XCircle className="size-4 text-err" />}{t("lcq_q_n", { n: k + 1 })}
              {x.d && <span className="ml-auto flex items-center gap-1.5 text-[12.5px] text-ink-2"><span className={cn("size-2 rounded-full", DIFF_BG[x.d])} />{t(x.d === "hard" ? "diff_h" : x.d === "medium" ? "diff_m" : "diff_e")}</span>}
              <Link to={`/question-bank/q/${encodeURIComponent(x.id)}`} className="text-[12.5px] font-semibold text-green-ink hover:underline">{t("lcq_review")}</Link>
            </li>))}</ol>
          <div className="flex flex-wrap gap-2">
            {mode === "check" && !pass && <Button asChild className="rounded-full"><Link to={`/learn/p/${skill}/guided`}>{t("lcs_guided")}<ArrowRight /></Link></Button>}
            {mode !== "check" && <Button asChild className="rounded-full"><Link to={`/learn/p/${skill}/check`}><ClipboardCheck />{t("lcs_check")}</Link></Button>}
            <Button variant="outline" className="rounded-full" onClick={() => window.location.reload()}><RotateCcw />{t("lcq_again")}</Button>
            <Button asChild variant="ghost" className="rounded-full"><Link to={skillPath(skill)}>{t("lcl_back_skill")}</Link></Button>
          </div>
        </Card>
      </div>
    );
  }

  const blank = ans == null || ans === "";
  return (
    <div className="grid min-w-0 gap-5">
      {header}
      <div className={cn("grid min-w-0 gap-5", calc && "lg:grid-cols-[minmax(0,1fr)_420px]")}>
        <Card className="min-w-0 p-6 max-sm:p-4">
          {qErr ? <p className="py-10 text-center text-ink-2">{t("qb_err_" + qErr, { defaultValue: t("mk_err_error") })}</p>
            : !q ? <div className="grid place-items-center py-20"><Loader2 className="size-7 animate-spin text-ink-2" aria-label={t("loading")} /></div>
            : (
              <>
                <div className="mb-4 flex items-center gap-3 border-b border-line pb-3">
                  <span className="grid h-9 min-w-9 place-items-center rounded-lg bg-ink px-2 font-display font-bold text-surface">{i + 1}</span>
                  <span className="flex-1" />
                  {q.difficulty && <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-2"><span className={cn("size-2.5 rounded-full", DIFF_BG[q.difficulty as LcDiff])} />{t(q.difficulty === "hard" ? "diff_h" : q.difficulty === "medium" ? "diff_m" : "diff_e")}</span>}
                </div>
                <BankQuestion key={q.id + (res ? "r" : "")} q={q} blue value={ans} onChange={res ? undefined : setAns}
                  result={res ? { correct: res.correct, answer: res.answer, answerDisp: res.answerDisp, accept: res.accept } : undefined} />
                <div className="mt-5">
                  {!res ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <Button onClick={() => void submit()} disabled={blank || busy} className="rounded-full bg-[#324DC7] px-6 hover:bg-[#2a41a8]">
                        {busy ? <Loader2 className="animate-spin" /> : <Check />}{t(mode === "check" ? "lcq_submit" : "mk_check")}</Button>
                      <Button variant="ghost" className="rounded-full" disabled={busy} onClick={skip}>{t("lcq_skip")}</Button>
                    </div>
                  ) : (
                    <>
                      <MascotReaction state={res.correct ? "correct" : "incorrect"} seed={q.id.length * 31 + i} streak={run} className="mb-3" />
                      <div className={cn("rounded-2xl border px-4 py-3", res.correct ? "border-green/40 bg-mint" : "border-err-line bg-err-bg")} role="status">
                        <p className="flex items-center gap-2 font-bold">{res.correct ? <CheckCircle2 className="size-5 text-green-ink" /> : <XCircle className="size-5 text-err" />}{t(res.correct ? "mk_right" : "mk_wrong")}</p>
                        {res.rationale ? <BankText text={res.rationale} className="mt-2 text-sm" /> : <p className="mt-1 text-sm text-ink-2">{t("mk_no_expl")}</p>}
                      </div>
                      <Button className="mt-3 rounded-full" onClick={() => advance()}>{ids && i + 1 < ids.length ? t("lcq_next") : <><Trophy />{t("lcq_finish")}</>}<ArrowRight /></Button>
                    </>
                  )}
                </div>
              </>
            )}
        </Card>
        {calc && isMath && (
          <aside className="min-w-0 lg:sticky lg:top-[84px] lg:self-start">
            <Card className="flex h-[520px] min-w-0 flex-col overflow-hidden p-0 max-lg:h-[420px]">
              <div className="flex items-center gap-2 border-b border-line px-3 py-2 font-bold"><Calculator className="size-4" />{t("ps_calc")}<Tag tone="blue" className="ml-auto">Desmos</Tag></div>
              <DesmosCalc id={`lcq-${skill}`} compact className="min-h-0 flex-1" fallback={<p className="p-4 text-sm text-ink-2">{t("lcm_no_desmos")}</p>} />
            </Card>
          </aside>
        )}
      </div>
    </div>
  );
}
