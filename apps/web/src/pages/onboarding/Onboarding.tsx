import { ThemeToggle } from "@/components/ThemeToggle";
import { useMemo, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, BarChart3, Bell, BookOpen, CalendarDays, Calculator, Check, CheckCircle2, ChevronLeft, ChevronRight, Clock, Hourglass, Info, Layers, ListChecks, Target,
} from "lucide-react";
import { DAY, daysTo, dkey, today0, type DiagState } from "@sat1600/shared";
import { cn } from "@/lib/utils";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { IconBox, LanguageMenu, Logo, Mascot, Note } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioCard } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const STEPS = ["s_goal", "s_date", "s_routine", "s_diag"];

function Frame({ step, children, foot }: { step: number; children: ReactNode; foot: ReactNode }) {
  const { t } = useT();
  return (
    <div className="min-h-dvh bg-gradient-to-b from-mint to-canvas">
      <header className="border-b border-line bg-surface">
        <div className="container flex h-[68px] items-center justify-between gap-3"><Logo /><div className="flex items-center gap-1"><ThemeToggle /><LanguageMenu /></div></div>
      </header>
      <main className="container max-w-[1080px] py-8 max-sm:py-5">
        <ol aria-label="Setup progress" className="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          {STEPS.map((k, i) => (
            <li key={k} aria-current={i === step ? "step" : undefined} className={cn("flex items-center gap-2", i === step ? "text-deep-ink" : "text-ink-2")}>
              <span className={cn("grid size-7 place-items-center rounded-full border-[1.5px] text-xs", i < step ? "border-green bg-green text-white" : i === step ? "border-green text-green-ink" : "border-line-2 bg-surface")}>
                {i < step ? <><Check className="size-3.5" /><span className="sr-only">{i + 1}</span></> : i + 1}
              </span>{t(k)}
            </li>
          ))}
        </ol>
        <div className="rounded-[24px] border border-line bg-surface p-8 shadow-lift max-sm:p-5">
          {children}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">{foot}</div>
        </div>
      </main>
    </div>
  );
}

function Tip({ text }: { text: string }) {
  return <Tooltip><TooltipTrigger type="button" className="text-ink-2" aria-label={text}><Info className="size-4" /></TooltipTrigger><TooltipContent>{text}</TooltipContent></Tooltip>;
}

/** W-S06 Target score */
export function TargetPage() {
  const { t } = useT();
  useTitle(t("tg_t"));
  const e = useEngine();
  const nav = useNavigate();
  const s = e.setup();
  const [tg, setTg] = useState(s.target || 1400);
  const [cur, setCur] = useState(s.current ? String(s.current) : "");
  const [err, setErr] = useState("");
  const curVal = () => { if (!cur.trim()) return null; const n = Number(cur); return Number.isInteger(n) && n >= 400 && n <= 1600 ? n : NaN; };
  const c = curVal(), p = Math.round((tg / 1600) * 100);
  return (
    <Frame step={0} foot={<>
      <Button variant="outline" onClick={() => { e.setup({ target: null, current: null }); nav("/onboarding/exam-date"); }}>{t("skip")}</Button>
      <Button onClick={() => { if (c !== null && isNaN(c)) { setErr(t("cur_e")); document.getElementById("cur")?.focus(); return; } e.setup({ target: tg, current: c }); nav("/onboarding/exam-date"); }}>{t("cont")}<ArrowRight /></Button>
    </>}>
      <h1 className="text-[30px] font-extrabold">{t("tg_t")}</h1>
      <p className="mt-1 text-ink-2">{t("tg_s")}</p>
      <div className="mt-6 grid items-center gap-6 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <Mascot name="trophy" w={391} h={416} className="mx-auto h-[260px] w-auto max-md:hidden" />
        <div className="grid gap-4">
          <Card className="p-6">
            <h3 id="tgL" className="font-bold">{t("tg_lbl")}</h3>
            <output htmlFor="tg" aria-live="polite" className="mt-1 block text-center font-display text-[56px] font-extrabold text-green-ink">{tg}</output>
            <Slider id="tg" min={400} max={1600} step={10} value={[tg]} onValueChange={([v]) => setTg(v)} thumbLabel={t("tg_aria")} />
            <div className="flex justify-between text-xs text-ink-2"><span>400</span><span>1600</span></div>
            <div className="mt-5">
              <Label htmlFor="cur" className="flex items-center gap-1.5">{t("cur")}<Tip text={t("cur_i")} /></Label>
              <div className="relative mt-1.5">
                <BarChart3 className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-ink-2" />
                <Input id="cur" inputMode="numeric" className="pl-10" placeholder={t("cur_ph")} value={cur} aria-invalid={!!err || undefined} aria-describedby={err ? "cur-e" : undefined}
                  onChange={(ev) => { setCur(ev.target.value.replace(/[^0-9]/g, "").slice(0, 4)); setErr(""); }}
                  onBlur={() => { const v = curVal(); setErr(v !== null && isNaN(v) ? t("cur_e") : ""); }} />
              </div>
              {err && <p id="cur-e" role="alert" className="mt-1.5 text-sm text-err">{err}</p>}
            </div>
          </Card>
          <Card className="flex items-center gap-4 p-5">
            <IconBox><Target /></IconBox>
            <div className="min-w-0 flex-1">
              <b>{t("your_goal")} {tg} / 1600</b>
              <Progress value={p} className="mt-2" />
              {c != null && !isNaN(c) && <p className="mt-2 text-sm text-ink-2">{c >= tg ? t("gap_ok") : t("gap_up", { n: tg - c })}</p>}
            </div>
            <b className="font-display text-xl text-green-ink">{p}%</b>
          </Card>
        </div>
      </div>
    </Frame>
  );
}

function timeOptions(lang: string) {
  const fmt = new Intl.DateTimeFormat(lang === "uz" ? "uz-Latn-UZ" : lang === "ru" ? "ru-RU" : "en-US", { hour: "numeric", minute: "2-digit" });
  const out: { v: string; l: string }[] = [];
  for (let h = 6; h <= 23; h++) for (const m of [0, 30]) out.push({ v: `${String(h).padStart(2, "0")}:${m ? "30" : "00"}`, l: fmt.format(new Date(2000, 0, 1, h, m)) });
  return out;
}

/** W-S07 Exam date */
export function ExamDatePage() {
  const { t, lang, date } = useT();
  useTitle(t("dt_t"));
  const e = useEngine();
  const nav = useNavigate();
  const s = e.setup();
  const today = today0();
  const initial = s.examDate && new Date(s.examDate + "T00:00:00") >= today ? new Date(s.examDate + "T00:00:00") : null;
  const [sel, setSel] = useState<Date | null>(initial);
  const [view, setView] = useState(() => { const d = initial || today; return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [unsched, setUnsched] = useState(!!s.examUnscheduled);
  const [rem, setRem] = useState(s.reminders !== false);
  const [rt, setRt] = useState(s.reminderTime || "19:00");
  const [err, setErr] = useState("");
  const times = useMemo(() => timeOptions(lang), [lang]);
  const first = new Date(view); first.setDate(1 - first.getDay());
  const cells = Array.from({ length: 42 }, (_, i) => { const d = new Date(first); d.setDate(first.getDate() + i); return d; });
  const left = sel ? daysTo(dkey(sel)) : null;
  const wd = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 7 + i));
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  return (
    <Frame step={1} foot={<>
      <Button asChild variant="outline"><Link to="/onboarding/target"><ArrowLeft />{t("back")}</Link></Button>
      <Button onClick={() => {
        if (!sel && !unsched) { setErr(t("dt_need")); return; }
        e.setup({ examDate: sel && !unsched ? dkey(sel) : null, examUnscheduled: unsched, reminders: rem, reminderTime: rt }); nav("/onboarding/routine");
      }}>{t("cont")}<ArrowRight /></Button>
    </>}>
      <h1 className="text-[30px] font-extrabold">{t("dt_t")}</h1>
      <p className="mt-1 text-ink-2">{t("dt_s")}</p>
      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
        <div>
          <Card className={cn("p-4", unsched && "opacity-50")}>
            <div className="mb-2 flex items-center justify-between">
              <Button variant="ghost" size="icon-sm" aria-label={t("prev_month")} disabled={!canPrev || unsched} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}><ChevronLeft /></Button>
              <b aria-live="polite">{date(view, { month: "long", year: "numeric" })}</b>
              <Button variant="ghost" size="icon-sm" aria-label={t("next_month")} disabled={unsched} onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}><ChevronRight /></Button>
            </div>
            <table role="grid" className="w-full table-fixed text-center text-sm">
              <thead><tr>{wd.map((d) => <th key={d.getDay()} scope="col" title={date(d, { weekday: "long" })} className="pb-2 text-xs font-semibold text-ink-2">{date(d, { weekday: "short" })}</th>)}</tr></thead>
              <tbody>
                {Array.from({ length: 6 }, (_, r) => (
                  <tr key={r}>{cells.slice(r * 7, r * 7 + 7).map((d) => {
                    const out = d.getMonth() !== view.getMonth(), past = d < today, on = sel && dkey(sel) === dkey(d), isToday = dkey(d) === dkey(today);
                    return (
                      <td key={d.getTime()} className="p-0.5">
                        {!out && <button type="button" disabled={past || unsched} aria-pressed={!!on} aria-label={date(d, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                          onClick={() => { setSel(d); setErr(""); }}
                          className={cn("mx-auto grid size-9 place-items-center rounded-full font-semibold hover:bg-mint disabled:cursor-not-allowed disabled:text-ink-2/40 disabled:hover:bg-transparent",
                            on && "bg-green text-white hover:bg-green", isToday && !on && "ring-1 ring-green")}>{d.getDate()}</button>}
                      </td>);
                  })}</tr>
                ))}
              </tbody>
            </table>
          </Card>
          <label className="mt-4 flex items-center gap-2.5 text-sm font-medium"><Checkbox checked={unsched} onCheckedChange={(v) => { setUnsched(v === true); setErr(""); }} />{t("not_sched")}</label>
          {unsched && <Note className="mt-3">{t("not_sched_n")}</Note>}
          {err && <p role="alert" className="mt-2 text-sm text-err">{err}</p>}
          <Card className="mt-4 p-4">
            <div className="flex items-center gap-3"><IconBox size="sm"><Bell /></IconBox><div className="flex-1"><b className="block text-sm">{t("rem_t")}</b><span className="text-xs text-ink-2">{t("rem_d")}</span></div>
              <Switch checked={rem} onCheckedChange={setRem} aria-label={t("rem_t")} /></div>
            {rem && <div className="mt-3 flex items-center justify-between gap-3 text-sm"><span>{t("rem_time")}</span>
              <Select value={rt} onValueChange={setRt}><SelectTrigger className="w-40" aria-label={t("rem_time")}><SelectValue /></SelectTrigger><SelectContent>{times.map((x) => <SelectItem key={x.v} value={x.v}>{x.l}</SelectItem>)}</SelectContent></Select></div>}
          </Card>
        </div>
        <div className="grid content-start gap-4">
          <Card className="grid gap-4 bg-gradient-to-br from-mint to-surface p-5">
            <div className="flex gap-3"><IconBox><CalendarDays /></IconBox><div><small className="text-ink-2">{t("your_date")}</small><strong className="block text-lg">{unsched ? t("not_sched") : sel ? date(sel, { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "–"}</strong></div></div>
            <div className="flex gap-3"><IconBox><Hourglass /></IconBox><div><small className="text-ink-2">{t("remaining")}</small>
              <strong className="block font-display text-3xl font-extrabold text-green-ink">{left == null || unsched ? "–" : left === 0 ? t("today") : left === 1 ? t("day_1") : t("days_n", { n: left })}</strong>
              {left != null && left >= 7 && !unsched && <span className="mt-1 inline-block rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-deep-ink">{Math.floor(left / 7) === 1 ? t("week_1") : t("weeks_n", { n: Math.floor(left / 7) })}</span>}
            </div></div>
          </Card>
          <Mascot name="reading" w={315} h={412} className="mx-auto h-[220px] w-auto max-md:hidden" />
        </div>
      </div>
    </Frame>
  );
}

/** W-S08 Study routine */
export function RoutinePage() {
  const { t, lang, date } = useT();
  useTitle(t("rt_t"));
  const e = useEngine();
  const nav = useNavigate();
  const s = e.setup();
  const [days, setDays] = useState<number[]>(Array.isArray(s.studyDays) ? s.studyDays : [1, 2, 3, 4, 5]);
  const [per, setPer] = useState(s.minutes || 45);
  const [rt, setRt] = useState(s.studyReminder || "19:00");
  const times = useMemo(() => timeOptions(lang), [lang]);
  const n = days.length, r = 7 - n;
  return (
    <Frame step={2} foot={<>
      <Button asChild variant="outline"><Link to="/onboarding/exam-date"><ArrowLeft />{t("back")}</Link></Button>
      <Button disabled={!n} onClick={() => { e.setup({ studyDays: days, minutes: per, studyReminder: rt }); nav("/diagnostic"); }}>{t("cont")}<ArrowRight /></Button>
    </>}>
      <h1 className="text-[30px] font-extrabold">{t("rt_t")}</h1>
      <p className="mt-1 text-ink-2">{t("rt_s")}</p>
      <fieldset className="mt-6">
        <legend className="mb-2.5 flex items-center gap-1.5 font-bold">{t("days_t")}<Tip text={t("days_i")} /></legend>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 0].map((d) => { const ref = new Date(2024, 0, 7 + d), on = days.includes(d); return (
            <label key={d} className={cn("flex h-11 min-w-[64px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border-[1.5px] px-3 text-sm font-semibold has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-green-soft/50",
              on ? "border-green bg-green text-white" : "border-line-2 bg-surface")}>
              <input type="checkbox" className="sr-only" checked={on} aria-label={date(ref, { weekday: "long" })} onChange={() => setDays(on ? days.filter((x) => x !== d) : [...days, d])} />
              {date(ref, { weekday: "short" })}{on && <Check className="size-3.5" />}
            </label>); })}
        </div>
        <p className="mt-2 flex gap-4 text-sm text-ink-2"><span>{n === 1 ? t("leg_study1") : t("leg_study", { n })}</span><span>{r === 1 ? t("leg_rest1") : t("leg_rest", { n: r })}</span></p>
        {!n && <p role="alert" className="mt-1 text-sm text-err">{t("need_day")}</p>}
      </fieldset>
      <fieldset className="mt-6">
        <legend className="mb-2.5 flex items-center gap-1.5 font-bold">{t("time_t")}<Tip text={t("time_i")} /></legend>
        <RadioGroup value={String(per)} onValueChange={(v) => setPer(+v)} className="flex flex-wrap gap-2">
          {[30, 45, 60, 90, 120].map((m) => <RadioCard key={m} value={String(m)} className="h-11 w-auto justify-center px-4 text-sm font-semibold data-[state=checked]:bg-green data-[state=checked]:text-white">{m} {t("min")}</RadioCard>)}
        </RadioGroup>
      </fieldset>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm"><Label>{t("pref_rem")}</Label>
        <Select value={rt} onValueChange={setRt}><SelectTrigger className="w-44" aria-label={t("pref_rem")}><SelectValue /></SelectTrigger><SelectContent>{times.map((x) => <SelectItem key={x.v} value={x.v}>{x.l}</SelectItem>)}</SelectContent></Select></div>
      <Card className="mt-6 flex items-center gap-4 bg-mint p-5">
        <IconBox className="bg-surface"><CalendarDays /></IconBox>
        <div><b className="block">{t("weekly")}</b><span className="text-sm text-ink-2">{n === 1 ? t("weekly_f1", { m: per }) : t("weekly_f", { d: n, m: per })}</span>
          <em className="block font-display text-lg font-extrabold not-italic text-green-ink">{t("per_week", { n: n * per })}</em></div>
      </Card>
    </Frame>
  );
}

/** W-S09 Diagnostic test intro */
export function DiagnosticIntro() {
  const { t } = useT();
  useTitle(t("dg_t"));
  const e = useEngine();
  const nav = useNavigate();
  const [scope, setScope] = useState<"math" | "rw" | "both">(e.setup().diagScope || "both");
  const prog = e.get<DiagState | null>("diag", null);
  const resumable = !!prog && !prog.submitted && prog.scope === scope;
  const card = (sub: "math" | "rw") => (
    <Card className={cn("p-5 transition-opacity", scope !== "both" && scope !== sub && "opacity-45")}>
      <h3 className="flex items-center gap-2.5 font-bold"><IconBox size="sm" tone={sub === "math" ? "green" : "purple"}>{sub === "math" ? <Calculator /> : <BookOpen />}</IconBox>{t(sub)}</h3>
      <p className="mt-3 text-sm"><b>{t("covers")}</b> {t(sub + "_cov")}</p>
      <ul className="mt-3 grid gap-1.5 text-sm [&_svg]:size-4 [&_svg]:text-green-ink">
        <li className="flex items-center gap-2"><Clock />{t("mins_n", { n: 50 })}</li>
        <li className="flex items-center gap-2"><Layers />{t("qs_n", { n: scope === "both" ? 10 : 20 })}</li>
        <li className="flex items-center gap-2"><CheckCircle2 />{t("timed")}</li>
      </ul>
    </Card>
  );
  return (
    <Frame step={3} foot={<>
      <Button asChild variant="outline"><Link to="/onboarding/routine"><ArrowLeft />{t("back")}</Link></Button>
      <Button size="lg" onClick={() => { e.setup({ diagScope: scope }); nav(`/diagnostic/test?scope=${scope}`); }}>{t(resumable ? "resume_diag" : "start_diag")}<ArrowRight /></Button>
    </>}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,.75fr)]">
        <div>
          <h1 className="text-[30px] font-extrabold">{t("dg_t")}</h1>
          <p className="mt-1 text-ink-2">{t("dg_s")}</p>
          <fieldset className="mt-5">
            <legend className="mb-2 font-bold">{t("scope_t")}</legend>
            <RadioGroup value={scope} onValueChange={(v) => { setScope(v as typeof scope); e.setup({ diagScope: v as typeof scope }); }} className="grid-cols-3 max-sm:grid-cols-1">
              {(["math", "rw", "both"] as const).map((k) => (
                <RadioCard key={k} value={k} className="gap-2.5 text-sm font-semibold">
                  <span className={cn("grid size-5 shrink-0 place-items-center rounded-full border-[1.5px]", scope === k ? "border-green" : "border-line-2")}>{scope === k && <span className="size-2.5 rounded-full bg-green" />}</span>{t(k)}
                </RadioCard>
              ))}
            </RadioGroup>
          </fieldset>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">{card("math")}{card("rw")}</div>
        </div>
        <div className="grid content-start gap-4">
          <Card className="p-5">
            <h3 className="flex items-center gap-2 font-bold"><BarChart3 className="size-[18px] text-green-ink" />{t("get_t")}</h3>
            <ul className="mt-3 grid gap-2 text-sm">{["g1", "g2", "g3", "g4"].map((k) => <li key={k} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{t(k)}</li>)}</ul>
          </Card>
          <Note tone="warn">{t("dg_note")}</Note>
        </div>
      </div>
      <Card className="mt-6 p-5">
        <h3 className="flex items-center gap-2 font-bold"><ListChecks className="size-[18px] text-green-ink" />{t("rules_t")}</h3>
        <ul className="mt-3 grid gap-2 text-sm md:grid-cols-3">{["rule1", "rule2", "rule3"].map((k) => <li key={k} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{t(k)}</li>)}</ul>
      </Card>
    </Frame>
  );
}

