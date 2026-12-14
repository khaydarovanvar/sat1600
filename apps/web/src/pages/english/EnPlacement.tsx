/* Placement test: introduction → questions in level blocks (A1 → C1, stops early after a weak block) → result.
   Instructions use the explanation language; the questions, passages and audio are English. The result is an estimate. */
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Headphones, HelpCircle, Info, RotateCcw, SpellCheck, Type, Volume2, Snail } from "lucide-react";
import { CEFR_CODE, EN_LEVEL, PLACEMENT, PLACE_LEVELS, enState, placeLevel, saveEnSetup, savePlacement, savePlaceRun, stopAfter, type Cefr, type PSkill } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { canSpeak, sayEn } from "@/lib/speech";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar } from "@/components/kit";
import { CefrBadge, ExplainLangSelect, useXL } from "@/components/english/xl";

const SK_ICON: Record<PSkill, JSX.Element> = { listening: <Headphones />, reading: <BookOpen />, grammar: <SpellCheck />, vocabulary: <Type /> };
const SKILLS: PSkill[] = ["listening", "reading", "grammar", "vocabulary"];
const IDK = -1;

export default function EnPlacement() {
  const { t, date } = useT();
  useTitle(t("eng_pl_t"));
  const E = useEngine();
  const x = useXL();
  const nav = useNavigate();
  const st = enState(E);
  // Without device speech the listening items can't be heard, so they are left out (and not scored).
  const items = useMemo(() => (canSpeak() ? PLACEMENT : PLACEMENT.filter((i) => !i.say)), []);
  const [phase, setPhase] = useState<"intro" | "run" | "result">(st.prun ? "run" : "intro");
  const [idx, setIdx] = useState(st.prun?.idx || 0);
  const [ans, setAns] = useState<Record<string, number>>(st.prun?.ans || {});
  const [started, setStarted] = useState(st.prun?.at || 0);
  const [pick, setPick] = useState<number | null>(null);
  const last = st.place?.[st.place.length - 1];
  const [resId, setResId] = useState<string | null>(null);
  const res = resId ? st.place?.find((p) => p.id === resId) : null;
  const it = items[idx];
  const sameLevel = useMemo(() => items.filter((i) => i.level === it?.level), [items, it]);
  useEffect(() => setPick(null), [idx]);
  useEffect(() => () => { if (canSpeak()) window.speechSynthesis.cancel(); }, []);

  const start = () => { const at = Date.now(); setStarted(at); setIdx(0); setAns({}); savePlaceRun(E, { at, idx: 0, ans: {} }); setPhase("run"); };
  const finish = (a: Record<string, number>) => {
    const p = savePlacement(E, items, a, Date.now() - started);
    setResId(p.id); setPhase("result"); window.scrollTo(0, 0);
  };
  const submit = (choice: number) => {
    const a = { ...ans, [it.id]: choice };
    setAns(a);
    const endOfBlock = idx === items.length - 1 || items[idx + 1].level !== it.level;
    if (idx === items.length - 1 || (endOfBlock && stopAfter(items, a, it.level))) { finish(a); return; }
    savePlaceRun(E, { at: started, idx: idx + 1, ans: a }); setIdx(idx + 1);
  };

  if (phase === "intro") return (
    <div className="mx-auto grid w-full max-w-[1000px] gap-5">
      <section className="grid items-center gap-6 rounded-3xl border border-line bg-surface p-6 shadow-card md:grid-cols-[1fr_230px] max-sm:p-4">
        <div className="grid gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-full bg-mint px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-green-ink">{t("eng_pl_kicker")}</span><ExplainLangSelect compact /></div>
          <h1 className="text-[clamp(26px,3vw,36px)] font-extrabold leading-tight">{t("eng_pl_h")}</h1>
          <p lang={x.xl} className="text-ink-2">{x.xt("eng_pl_p")}</p>
          <ul className="grid gap-2 text-sm">
            <li className="flex gap-2"><Clock className="size-4 shrink-0 text-green-ink" />{x.xt("eng_pl_time")}</li>
            <li className="flex gap-2"><CheckCircle2 className="size-4 shrink-0 text-green-ink" />{x.xt("eng_pl_skills")}</li>
            <li className="flex gap-2"><HelpCircle className="size-4 shrink-0 text-green-ink" />{x.xt("eng_pl_idk")}</li>
            <li className="flex gap-2"><Volume2 className="size-4 shrink-0 text-green-ink" />{canSpeak() ? x.xt("eng_pl_audio") : x.xt("eng_pl_noaudio")}</li>
          </ul>
          <p className="flex gap-2 rounded-xl border border-gold/40 bg-gold-bg px-3 py-2 text-sm text-gold-ink"><Info className="mt-0.5 size-4 shrink-0" />{x.xt("eng_pl_estimate")}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button size="lg" onClick={start}>{t("eng_pl_start")}<ArrowRight /></Button>
            {last && <Button size="lg" variant="outline" onClick={() => { setResId(last.id); setPhase("result"); }}>{t("eng_pl_last", { l: CEFR_CODE[last.level] })}</Button>}
          </div>
        </div>
        <img src="./assets/m-en-place.webp" alt="" className="mx-auto h-[250px] w-auto max-md:h-[170px]" />
      </section>
      <Card><CardHeader><CardTitle>{t("eng_pl_levels")}</CardTitle></CardHeader><CardContent className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {(["prea1", ...PLACE_LEVELS] as Cefr[]).map((l) => (
          <div key={l} className="flex gap-3 rounded-xl border border-line p-3"><CefrBadge level={l} /><div><b className="text-sm">{EN_LEVEL[l].name}</b><p lang={x.xl} className="text-xs text-ink-2">{x.x3(EN_LEVEL[l].desc)}</p></div></div>
        ))}
      </CardContent></Card>
    </div>
  );

  if (phase === "run" && it) {
    const nInLevel = sameLevel.indexOf(it) + 1;
    const bi = PLACE_LEVELS.indexOf(it.level);
    return (
      <div className="mx-auto grid w-full max-w-[860px] gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2"><CefrBadge level={it.level} /><span className="text-sm font-bold text-ink-2">{t("eng_pl_block", { n: bi + 1, of: PLACE_LEVELS.length })} · {t("eng_pl_q", { n: nInLevel, of: sameLevel.length })}</span></div>
          <ExplainLangSelect compact />
        </div>
        <Bar value={(idx / items.length) * 100} />
        <Card><CardContent className="grid gap-4 p-6 max-sm:p-4">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-extrabold uppercase text-green-ink [&_svg]:size-3.5">{SK_ICON[it.skill]}{x.xt("eng_sk_" + it.skill)}</span>
          <p lang={x.xl} className="font-semibold">{x.x3(it.instr)}</p>
          {it.say && (
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-canvas p-3">
              <Button onClick={() => sayEn(it.say!)} disabled={!canSpeak()}><Volume2 />{t("eng_play")}</Button>
              <Button variant="outline" onClick={() => sayEn(it.say!, { rate: 0.65 })} disabled={!canSpeak()}><Snail />{t("eng_play_slow")}</Button>
              <span className="text-xs text-ink-2">{canSpeak() ? t("eng_audio_en") : t("eng_say_none")}</span>
            </div>
          )}
          {it.passage && <div lang="en" className="max-h-[300px] overflow-y-auto rounded-2xl border border-line bg-canvas p-4 leading-relaxed">{it.passage}</div>}
          <p lang="en" className="text-lg font-bold">{it.prompt}</p>
          <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
            {it.options.map((o, i) => (
              <button key={i} type="button" role="radio" aria-checked={pick === i} onClick={() => setPick(i)}
                className={cn("flex items-center gap-3 rounded-xl border-2 bg-surface px-3 py-2.5 text-left font-semibold", pick === i ? "border-green bg-mint" : "border-line hover:border-green/60")}>
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full text-xs font-extrabold", pick === i ? "bg-green text-white" : "bg-track text-ink-2")}>{"ABCD"[i]}</span><span lang="en">{o}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-4">
            <Button variant="ghost" onClick={() => submit(IDK)}>{x.xt("eng_pl_idk_btn")}</Button>
            <Button onClick={() => pick != null && submit(pick)} disabled={pick == null}>{t("eng_pl_next")}<ArrowRight /></Button>
          </div>
        </CardContent></Card>
        <button type="button" onClick={() => { savePlaceRun(E, null); setPhase("intro"); }} className="justify-self-start text-sm font-bold text-ink-2 hover:text-err">{t("eng_pl_quit")}</button>
      </div>
    );
  }

  const r = res || last;
  if (!r) return null;
  const est = placeLevel(items, r.ans);
  const L = EN_LEVEL[r.level];
  return (
    <div className="mx-auto grid w-full max-w-[1000px] gap-5">
      <section className="grid items-center gap-6 rounded-3xl bg-gradient-to-br from-deep via-[#075a3a] to-green p-6 text-white shadow-card md:grid-cols-[auto_1fr_auto] max-sm:p-4">
        <div className="grid size-28 place-items-center rounded-3xl bg-white/12 ring-1 ring-white/25"><b className="text-4xl">{CEFR_CODE[r.level]}</b></div>
        <div className="grid gap-1.5">
          <span className="text-xs font-extrabold uppercase tracking-wide text-white/75">{t("eng_pl_res_k")}</span>
          <h1 className="text-[clamp(24px,3vw,34px)] font-extrabold text-white">{t("eng_pl_res_h", { l: CEFR_CODE[r.level], n: L.name })}</h1>
          <p lang={x.xl} className="text-white/85">{x.x3(L.desc)}</p>
          <small className="text-white/70">{date(r.at)} · {t("eng_min_n", { n: Math.max(1, Math.round(r.ms / 60000)) })}</small>
        </div>
        <img src="./assets/m-cheer.webp" alt="" className="h-[150px] w-auto max-md:hidden" />
      </section>
      <p className="flex gap-2 rounded-xl border border-gold/40 bg-gold-bg px-3 py-2 text-sm text-gold-ink"><Info className="mt-0.5 size-4 shrink-0" />{x.xt("eng_pl_estimate")}</p>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>{t("eng_pl_by_skill")}</CardTitle></CardHeader><CardContent className="grid gap-3">
          {SKILLS.map((k) => { const v = est.bySkill[k]; return (
            <div key={k} className="grid gap-1"><div className="flex items-center justify-between text-sm font-semibold"><span className="flex items-center gap-2 [&_svg]:size-4 [&_svg]:text-green-ink">{SK_ICON[k]}{t("eng_sk_" + k)}</span><span>{v ? `${v[0]}/${v[1]}` : "–"}</span></div><Bar value={v ? (v[0] / v[1]) * 100 : 0} /></div>
          ); })}
        </CardContent></Card>
        <Card><CardHeader><CardTitle>{t("eng_pl_by_level")}</CardTitle></CardHeader><CardContent className="grid gap-2">
          {PLACE_LEVELS.map((l) => { const v = est.byLevel[l]; return (
            <div key={l} className="flex items-center gap-3"><CefrBadge level={l} className="w-14" /><Bar value={v ? (v[0] / v[1]) * 100 : 0} className="flex-1" /><span className="w-16 text-right text-sm font-semibold">{v ? `${v[0]}/${v[1]}` : t("eng_pl_not_reached")}</span></div>
          ); })}
          <p lang={x.xl} className="pt-1 text-xs text-ink-2">{x.xt("eng_pl_rule")}</p>
        </CardContent></Card>
      </div>
      <Card><CardHeader><CardTitle>{t("eng_pl_can")}</CardTitle></CardHeader><CardContent className="grid gap-2 sm:grid-cols-3">
        {L.can.map((c, i) => <p key={i} lang={x.xl} className="flex gap-2 rounded-xl bg-canvas p-3 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{x.x3(c)}</p>)}
      </CardContent></Card>
      <div className="flex flex-wrap gap-2">
        <Button size="lg" onClick={() => { saveEnSetup(E, { level: r.level, how: "test" }); nav(enState(E).setup.done ? "/english/level/" + r.level : "/english/start?step=4"); }}>{t(st.setup.done ? "eng_pl_use" : "eng_pl_plan")}<ArrowRight /></Button>
        <Button size="lg" variant="outline" onClick={start}><RotateCcw />{t("eng_pl_again")}</Button>
        <Button size="lg" variant="ghost" asChild><Link to="/english/path">{t("eng_nav_path")}</Link></Button>
      </div>
    </div>
  );
}
