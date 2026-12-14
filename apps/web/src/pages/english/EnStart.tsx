/* English onboarding: welcome → goals → explanation language → current level → study plan.
   Choosing "Take the placement test" goes to the test and comes back to the plan step with the estimate. */
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Briefcase, Check, ClipboardCheck, Compass, GraduationCap, Plane, Sparkles, Sprout, Trophy } from "lucide-react";
import { CEFR, CEFR_CODE, EN_LEVEL, enState, saveEnSetup, setExplainLang, nextCefr, type Cefr, type EGoal, type XL } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CefrBadge, ExplainLangCards, Flag, XL_NAME } from "@/components/english/xl";

const GOALS: { id: EGoal; icon: JSX.Element }[] = [
  { id: "general", icon: <Compass /> }, { id: "study", icon: <GraduationCap /> }, { id: "work", icon: <Briefcase /> },
  { id: "travel", icon: <Plane /> }, { id: "ielts", icon: <Trophy /> }, { id: "school", icon: <BookOpen /> },
];
const STEPS = ["eng_st_welcome", "eng_st_goals", "eng_st_lang", "eng_st_level", "eng_st_plan"];

/** The same Present Simple rule in the three explanation languages: the English sentence stays the same. */
export function SamePreview({ highlight }: { highlight?: XL }) {
  const rows: { x: XL; text: string; tr?: string }[] = [
    { x: "en", text: "The Present Simple describes regular habits and routines." },
    { x: "ru", text: "Present Simple используется для описания привычек и регулярных действий.", tr: "Она ходит в школу каждый день." },
    { x: "uz", text: "Present Simple odatiy va muntazam bajariladigan harakatlarni ifodalaydi.", tr: "U har kuni maktabga boradi." },
  ];
  return (
    <div className="grid gap-2 md:grid-cols-3">
      {rows.map((r) => (
        <div key={r.x} className={cn("rounded-2xl border bg-surface p-4", highlight === r.x ? "border-green shadow-card" : "border-line")}>
          <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-ink-2"><Flag xl={r.x} />{XL_NAME[r.x]}</div>
          <p lang="en" className="rounded-lg bg-mint px-2.5 py-1.5 font-bold text-deep-ink">She <u className="decoration-gold decoration-2 underline-offset-4">goes</u> to school every day.</p>
          <p lang={r.x} className="mt-2 text-sm text-ink">{r.text}</p>
          {r.tr && <p lang={r.x} className="mt-1 text-xs text-ink-2">{r.tr}</p>}
        </div>
      ))}
    </div>
  );
}

export default function EnStart() {
  const { t, lang } = useT();
  useTitle(t("eng_start_t"));
  const E = useEngine();
  const nav = useNavigate();
  const [sp] = useSearchParams();
  const st = enState(E), su = st.setup;
  const [step, setStep] = useState(() => Math.min(4, Math.max(0, Number(sp.get("step")) || 0)));
  const [goals, setGoals] = useState<EGoal[]>(su.goals || []);
  const [xl, setXl] = useState<XL>(st.xl || lang);
  const placed = st.place?.[st.place.length - 1];
  const [how, setHow] = useState<"zero" | "self" | "test">(su.how || (placed ? "test" : "zero"));
  const [level, setLevel] = useState<Cefr>(su.level || placed?.level || "prea1");
  const [target, setTarget] = useState<Cefr>(su.target || nextCefr(nextCefr(su.level || placed?.level || "prea1")));
  const [mins, setMins] = useState(su.mins || 20);
  const [days, setDays] = useState(su.days || 5);

  const next = () => {
    if (step === 1) saveEnSetup(E, { goals });
    if (step === 2) setExplainLang(E, xl);
    if (step === 3) {
      if (how === "test") { saveEnSetup(E, { how }); nav("/english/placement"); return; }
      const lv = how === "zero" ? "prea1" : level;
      setLevel(lv); saveEnSetup(E, { how, level: lv });
      if (CEFR.indexOf(target) <= CEFR.indexOf(lv)) setTarget(nextCefr(lv));
    }
    if (step === 4) { saveEnSetup(E, { level, target, mins, days, done: true, at: su.at || Date.now() }); nav("/english"); return; }
    setStep(step + 1);
  };

  return (
    <div className="mx-auto grid w-full max-w-[980px] gap-5">
      <ol aria-label={t("eng_steps")} className="flex items-center gap-2 overflow-x-auto pb-1">
        {STEPS.map((k, i) => (
          <li key={k} className="flex shrink-0 items-center gap-2">
            <span aria-current={i === step ? "step" : undefined} className={cn("grid size-8 place-items-center rounded-full text-sm font-extrabold", i < step ? "bg-green text-white" : i === step ? "bg-deep text-white ring-4 ring-mint" : "bg-track text-ink-2")}>{i < step ? <Check className="size-4" /> : i + 1}</span>
            <span className={cn("text-sm font-bold", i === step ? "text-ink" : "text-ink-2 max-md:hidden")}>{t(k)}</span>
            {i < STEPS.length - 1 && <span className="h-0.5 w-8 rounded bg-line-2 max-md:w-4" />}
          </li>
        ))}
      </ol>

      <Card><CardContent className="grid gap-5 p-6 max-sm:p-4">
        {step === 0 && (
          <div className="grid items-center gap-6 md:grid-cols-[1fr_260px]">
            <div className="grid gap-3">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-green-ink"><Sparkles className="size-3.5" />{t("eng_academy")}</span>
              <h1 className="text-[clamp(28px,3.4vw,40px)] font-extrabold leading-tight">{t("eng_welcome_h")}</h1>
              <p className="text-ink-2">{t("eng_welcome_p")}</p>
              <ul className="grid gap-2 text-sm">
                {["eng_welcome_b1", "eng_welcome_b2", "eng_welcome_b3"].map((k) => <li key={k} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-green-ink" />{t(k)}</li>)}
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-1">{CEFR.map((c) => <CefrBadge key={c} level={c} />)}</div>
            </div>
            <img src="./assets/m-gradcap.webp" alt="" className="mx-auto h-[240px] w-auto max-md:h-[160px]" />
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-4">
            <div><h1 className="text-2xl font-extrabold">{t("eng_goals_h")}</h1><p className="text-ink-2">{t("eng_goals_p")}</p></div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GOALS.map((g) => {
                const on = goals.includes(g.id);
                return (
                  <button key={g.id} type="button" role="checkbox" aria-checked={on} onClick={() => setGoals(on ? goals.filter((x) => x !== g.id) : [...goals, g.id])}
                    className={cn("flex items-start gap-3 rounded-2xl border-2 bg-surface p-4 text-left hover:border-green", on ? "border-green bg-mint" : "border-line")}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-green-ink [&_svg]:size-5">{g.icon}</span>
                    <span className="flex-1"><b className="block">{t("eng_goal_" + g.id)}</b><small className="text-ink-2">{t("eng_goal_" + g.id + "_d")}</small></span>
                    {on && <Check className="size-5 text-green-ink" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-4">
            <div><h1 className="text-2xl font-extrabold">{t("eng_lang_h")}</h1><p className="text-ink-2">{t("eng_lang_p")}</p></div>
            <ExplainLangCards value={xl} onChange={setXl} />
            <div className="grid gap-2 rounded-2xl bg-canvas p-4">
              <p className="text-sm font-bold">{t("eng_lang_same")}</p>
              <SamePreview highlight={xl} />
              <p className="text-xs text-ink-2">{t("eng_lang_target")}</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-4">
            <div><h1 className="text-2xl font-extrabold">{t("eng_level_h")}</h1><p className="text-ink-2">{t("eng_level_p")}</p></div>
            <div role="radiogroup" className="grid gap-3 md:grid-cols-3">
              {([["zero", <Sprout key="z" />], ["test", <ClipboardCheck key="t" />], ["self", <GraduationCap key="s" />]] as const).map(([k, ic]) => (
                <button key={k} type="button" role="radio" aria-checked={how === k} onClick={() => setHow(k)}
                  className={cn("flex flex-col gap-2 rounded-2xl border-2 bg-surface p-4 text-left hover:border-green", how === k ? "border-green bg-mint" : "border-line")}>
                  <span className="grid size-10 place-items-center rounded-xl bg-mint text-green-ink [&_svg]:size-5">{ic}</span>
                  <b>{t("eng_how_" + k)}</b><small className="text-ink-2">{t("eng_how_" + k + "_d")}</small>
                </button>
              ))}
            </div>
            {how === "self" && (
              <div className="grid gap-2">
                <p className="text-sm font-bold">{t("eng_pick_level")}</p>
                <div role="radiogroup" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                  {CEFR.map((c) => (
                    <button key={c} type="button" role="radio" aria-checked={level === c} onClick={() => setLevel(c)}
                      className={cn("grid gap-1 rounded-xl border-2 bg-surface p-2.5 text-center", level === c ? "border-green bg-mint" : "border-line hover:border-green/60")}>
                      <CefrBadge level={c} className="mx-auto" /><small className="text-xs font-semibold text-ink-2">{EN_LEVEL[c].name}</small>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {how === "test" && <p className="rounded-xl bg-mint px-3 py-2 text-sm">{placed ? t("eng_how_test_done", { l: CEFR_CODE[placed.level] }) : t("eng_how_test_note")}</p>}
          </div>
        )}

        {step === 4 && (
          <div className="grid gap-5">
            <div><h1 className="text-2xl font-extrabold">{t("eng_plan_h")}</h1><p className="text-ink-2">{t("eng_plan_p")}</p></div>
            <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-canvas p-4">
              <span className="text-sm font-bold">{t("eng_plan_from")}</span><CefrBadge level={level} big />
              <ArrowRight className="text-ink-2" />
              <span className="text-sm font-bold">{t("eng_plan_to")}</span>
              <select aria-label={t("eng_target")} value={target} onChange={(e) => setTarget(e.target.value as Cefr)} className="h-11 rounded-xl border border-line-2 bg-surface px-3 font-bold">
                {CEFR.filter((c) => CEFR.indexOf(c) > CEFR.indexOf(level)).map((c) => <option key={c} value={c}>{CEFR_CODE[c]} · {EN_LEVEL[c].name}</option>)}
                {level === "c2" && <option value="c2">C2</option>}
              </select>
            </div>
            <fieldset className="grid gap-2"><legend className="mb-1 text-sm font-bold">{t("eng_plan_mins")}</legend>
              <div className="flex flex-wrap gap-2">{[10, 20, 30, 45].map((m) => <Chip key={m} on={mins === m} onClick={() => setMins(m)}>{t("eng_min_n", { n: m })}</Chip>)}</div>
            </fieldset>
            <fieldset className="grid gap-2"><legend className="mb-1 text-sm font-bold">{t("eng_plan_days")}</legend>
              <div className="flex flex-wrap gap-2">{[3, 4, 5, 6, 7].map((d) => <Chip key={d} on={days === d} onClick={() => setDays(d)}>{t("eng_days_n", { n: d })}</Chip>)}</div>
            </fieldset>
            <div className="grid gap-1 rounded-2xl border border-green/30 bg-mint p-4 text-sm">
              <b className="text-deep-ink">{t("eng_plan_sum", { n: days, m: mins })}</b>
              <span className="text-ink-2">{t("eng_plan_sum2", { n: days, h: Math.round((days * mins) / 6) / 10 })}</span>
              <span className="text-xs text-ink-2">{t("eng_plan_hours", { h: EN_LEVEL[target].hours })}</span>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
          <Button variant="outline" onClick={() => (step ? setStep(step - 1) : nav(-1))}><ArrowLeft />{t("back")}</Button>
          <Button onClick={next} disabled={step === 1 && goals.length === 0}>
            {step === 0 ? t("eng_begin") : step === 3 && how === "test" ? t("eng_go_test") : step === 4 ? t("eng_finish_setup") : t("cont")}<ArrowRight />
          </Button>
        </div>
      </CardContent></Card>
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={cn("h-10 rounded-xl border-2 px-4 text-sm font-bold", on ? "border-green bg-green text-white" : "border-line bg-surface text-ink hover:border-green/60")}>{children}</button>;
}
