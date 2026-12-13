/* AI-14 Personalised study plan: a week of tasks built from the learner's own evidence. */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, CalendarClock, CheckCircle2, Clock, Flame, Pencil, Play, RefreshCw, SkipForward, Target, Undo2 } from "lucide-react";
import { aiPlan, daysTo, dkey, genAiPlan, LES, pct, saveAiPlan, SKILL, weekStart, type AiPlan, type AiTask } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { Mascot, Note, StatCard, SubjectBadge } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const PRI = { high: "err", med: "warn", low: "default" } as const;

export function taskHref(x: AiTask) {
  if (x.kind === "practice") return `/ai-practice?skills=${x.skill}&sub=${x.sub}`;
  if (x.kind === "lesson" && x.lesson) return `/lesson/${x.lesson}`;
  if (x.kind === "mistakes") return "/mistake-intel";
  if (x.kind === "mini") return "/mock-lobby";
  return "/flashcards";
}

export default function StudyPlanAi() {
  const { t, l3, date } = useT();
  useTitle(t("ps_t"));
  const E = useEngine();
  const nav = useNavigate();
  const plan = aiPlan(E), st = E.setup(), goal = st.minutes || 45;
  const [f, setF] = useState("all"), [ord, setOrd] = useState(false), [ed, setEd] = useState<AiTask | null>(null);
  const [eDate, setEDate] = useState(""), [eMin, setEMin] = useState("");
  const save = (fn: (p: AiPlan) => void, edited = true) => { const p: AiPlan = JSON.parse(JSON.stringify(plan)); fn(p); if (edited) p.edited = Date.now(); saveAiPlan(E, p); };
  const upd = (id: string, patch: Partial<AiTask>) => save((p) => { const x = p.tasks.find((k) => k.id === id); if (x) Object.assign(x, patch); });

  const left = daysTo(st.examDate), today = dkey(Date.now());
  const live = plan.tasks.filter((x) => x.st !== "skip");
  const totalMin = live.reduce((a, x) => a + x.min, 0), doneN = live.filter((x) => x.st === "done").length;
  const focus = [...new Set(plan.tasks.filter((x) => x.pri === "high" && x.skill).map((x) => SKILL[x.skill!].name))].slice(0, 2);
  const list = plan.tasks.filter((x) => f === "all" || x.sub === f || x.sub === "both");
  const next = plan.tasks.find((x) => x.st === "todo" && x.date === today) || plan.tasks.find((x) => x.st === "todo" && x.date > today);
  const evidence = E.allAttempts().length;
  const ws = weekStart(Date.now());
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(ws); d.setDate(ws.getDate() + i); return dkey(d); });
  const dayLoad = (d: string, skip?: string) => live.filter((x) => x.date === d && x.id !== skip).reduce((a, x) => a + x.min, 0);

  const title = (x: AiTask) => x.kind === "practice" ? t("ps_k_practice", { n: x.n ?? 0 }) : x.kind === "lesson" ? t("ps_k_lesson", { t: x.lesson && LES[x.lesson] ? l3(LES[x.lesson].title) : "" })
    : x.kind === "mistakes" ? t("ps_k_mistakes", { n: x.n ?? 0 }) : x.kind === "mini" ? t("ps_k_mini") : t("ps_k_vocab");
  const why = (x: AiTask) => x.why === "weak" ? t("ps_w_weak", { p: pct(x.acc), n: x.cnt ?? 0 }) : x.why === "new" ? t("ps_w_new") : x.why === "repeat" ? t("ps_w_repeat") : x.why === "review" ? t("ps_w_review")
    : x.why === "keep" ? t("ps_w_keep", { p: pct(x.acc) }) : x.why === "stamina" ? t("ps_w_stamina", { d: left ?? 0 }) : t("ps_w_vocab");
  const day = (d: string) => date(d + "T12:00:00", { weekday: "short" });
  const move = (i: number, dir: -1 | 1) => save((p) => {
    const a = p.tasks[i], b = p.tasks[i + dir]; if (!a || !b) return;
    const da = a.date; a.date = b.date; b.date = da; p.tasks[i] = b; p.tasks[i + dir] = a;
  });
  const openEdit = (x: AiTask) => { setEd(x); setEDate(x.date); setEMin(String(x.min)); };
  const mins = Number(eMin), minErr = !(mins >= 5 && mins <= 180);
  const over = ed && !minErr ? dayLoad(eDate, ed.id) + mins : 0;

  const Actions = ({ x, i }: { x: AiTask; i: number }) => (
    <div className="flex items-center gap-1.5">
      {ord ? <>
        <Button size="icon-sm" variant="outline" disabled={i === 0} onClick={() => move(i, -1)} aria-label={t("ps_up")}><ArrowUp /></Button>
        <Button size="icon-sm" variant="outline" disabled={i === plan.tasks.length - 1} onClick={() => move(i, 1)} aria-label={t("ps_down")}><ArrowDown /></Button>
      </> : <>
        {x.st === "todo" && <Button size="sm" variant="outline" asChild><Link to={taskHref(x)}><Play />{t("ps_start")}</Link></Button>}
        <Button size="icon-sm" variant="ghost" onClick={() => openEdit(x)} aria-label={t("ps_edit_task")} disabled={x.st === "done"}><Pencil /></Button>
        {x.st === "skip"
          ? <Button size="icon-sm" variant="ghost" onClick={() => upd(x.id, { st: "todo" })} aria-label={t("ps_restore")}><Undo2 /></Button>
          : <Button size="icon-sm" variant="ghost" onClick={() => upd(x.id, { st: "skip" })} aria-label={t("ps_skip")} disabled={x.st === "done"}><SkipForward /></Button>}
      </>}
    </div>
  );
  const Done = ({ x }: { x: AiTask }) => (
    <Checkbox checked={x.st === "done"} disabled={x.st === "skip"} onCheckedChange={(v) => upd(x.id, { st: v ? "done" : "todo" })} aria-label={t("ps_mark_done", { t: title(x) })} />
  );

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Mascot name="reading" className="h-[120px] w-auto max-md:hidden" />
          <div className="max-w-2xl"><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("ps_t")}</h1><p className="mt-1.5 text-ink-2">{t("ps_s")}</p></div>
        </div>
        <Card className="flex items-center gap-3 px-5 py-4">
          <CalendarClock className="size-6 text-green-ink" />
          {left != null && left >= 0
            ? <div><small className="block text-xs font-semibold text-ink-2">{t("ps_countdown")}</small><b className="text-2xl font-extrabold">{t("ps_days", { n: left })}</b></div>
            : <div><small className="block text-xs font-semibold text-ink-2">{t("ps_countdown")}</small><Link to="/settings" className="text-sm font-semibold text-green-ink">{t("ps_set_date")}</Link></div>}
        </Card>
      </div>

      <Tabs value={f} onValueChange={setF} className="min-w-0 max-w-full"><TabsList><TabsTrigger value="all">{t("all")}</TabsTrigger><TabsTrigger value="math">{t("math")}</TabsTrigger><TabsTrigger value="rw">{t("rw")}</TabsTrigger></TabsList></Tabs>

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<CheckCircle2 />} label={t("ps_weekly")} value={`${doneN}/${live.length}`} sub={t("ps_weekly_d", { m: totalMin })} />
        <StatCard icon={<Clock />} label={t("ps_daily")} value={t("ps_min", { n: goal })} sub={<Link to="/settings" className="text-green-ink">{t("ps_change")}</Link>} />
        <StatCard icon={<Target />} label={t("ps_target")} value={st.target ? String(st.target) : "—"} sub={st.target ? undefined : <Link to="/onboarding/target" className="text-green-ink">{t("ps_set_target")}</Link>} />
        <StatCard icon={<Flame />} label={t("ps_focus")} value={<span className="text-base leading-snug">{focus.length ? focus.join(", ") : t("ps_focus_none")}</span>} />
      </div>

      {evidence < 10 && <Note tone="warn">{t("ps_low_ev", { n: evidence })} <Link to="/diagnostic" className="font-semibold text-green-ink">{t("ps_take_diag")}</Link></Note>}

      <Card className="min-w-0">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 space-y-0">
          <div><CardTitle>{t("ps_week")}</CardTitle><p className="mt-1 text-sm text-ink-2">{t("ps_week_d", { a: date(days[0] + "T12:00:00", { month: "short", day: "numeric" }), b: date(days[6] + "T12:00:00", { month: "short", day: "numeric" }) })}</p></div>
          {plan.accepted ? <Badge><CheckCircle2 />{t("ps_accepted")}</Badge> : plan.edited ? <Badge variant="warn">{t("ps_edited")}</Badge> : <Badge variant="outline">{t("ps_draft")}</Badge>}
        </CardHeader>
        <CardContent>
          {ord && <Note className="mb-3">{t("ps_reorder_note")}</Note>}
          <div className="overflow-x-auto max-lg:hidden">
            <table className="w-full min-w-[920px] border-collapse text-sm">
              <thead><tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink-2">
                {["", t("ps_c_day"), t("ps_c_task"), t("ps_c_topic"), t("ps_c_time"), t("ps_c_due"), t("ps_c_pri"), t("ps_c_why"), ""].map((h, i) => <th key={i} className="border-b border-line px-3 py-3">{h}</th>)}
              </tr></thead>
              <tbody>{list.map((x) => { const i = plan.tasks.indexOf(x); return (
                <tr key={x.id} className={cn("border-b border-line last:border-0", x.st === "skip" && "opacity-55", x.date === today && "bg-mint/40")}>
                  <td className="px-3 py-3"><Done x={x} /></td>
                  <td className="px-3 py-3 font-semibold">{day(x.date)}</td>
                  <td className={cn("px-3 py-3", x.st === "done" && "line-through text-ink-2")}><span className="flex items-center gap-2">{x.sub !== "both" && <SubjectBadge sub={x.sub} />}{title(x)}</span></td>
                  <td className="px-3 py-3">{x.skill ? SKILL[x.skill].name : "—"}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{t("ps_min", { n: x.min })}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{date(x.date + "T12:00:00", { month: "short", day: "numeric" })}</td>
                  <td className="px-3 py-3"><Badge variant={PRI[x.pri]}>{t("ps_p_" + x.pri)}</Badge></td>
                  <td className="max-w-[220px] px-3 py-3 text-ink-2">{x.st === "skip" ? t("ps_skipped") : why(x)}</td>
                  <td className="px-3 py-3"><div className="w-max"><Actions x={x} i={i} /></div></td>
                </tr>); })}</tbody>
            </table>
          </div>
          <ul className="grid gap-3 lg:hidden">{list.map((x) => { const i = plan.tasks.indexOf(x); return (
            <li key={x.id} className={cn("grid gap-2 rounded-xl border border-line p-3.5", x.st === "skip" && "opacity-55", x.date === today && "border-green/50 bg-mint/40")}>
              <div className="flex items-start gap-3"><Done x={x} />
                <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2 text-xs text-ink-2"><b className="text-ink">{day(x.date)}</b>{x.sub !== "both" && <SubjectBadge sub={x.sub} />}<Badge variant={PRI[x.pri]}>{t("ps_p_" + x.pri)}</Badge><span>{t("ps_min", { n: x.min })}</span></div>
                  <p className={cn("mt-1 font-semibold", x.st === "done" && "line-through text-ink-2")}>{title(x)}{x.skill && <span className="font-normal text-ink-2"> · {SKILL[x.skill].name}</span>}</p>
                  <p className="text-sm text-ink-2">{x.st === "skip" ? t("ps_skipped") : why(x)}</p></div></div>
              <Actions x={x} i={i} />
            </li>); })}</ul>
          {!list.length && <p className="py-6 text-center text-ink-2">{t("ps_none")}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Button variant="outline" disabled={!!plan.accepted && !plan.edited} onClick={() => { save((p) => { p.accepted = Date.now(); p.edited = undefined; }, false); toast.success(t("ps_accepted_t")); }}><CheckCircle2 />{t("ps_accept")}</Button>
            <Button variant={ord ? "secondary" : "outline"} onClick={() => setOrd(!ord)} aria-pressed={ord}><ArrowUp />{ord ? t("ps_reorder_done") : t("ps_reorder")}</Button>
            <Button variant="outline" onClick={() => { saveAiPlan(E, genAiPlan(E, Date.now(), plan.tasks)); toast.success(t("ps_regen_t")); }}><RefreshCw />{t("ps_regen")}</Button>
            <Button className="ml-auto max-sm:ml-0 max-sm:w-full" disabled={!next} onClick={() => next && nav(taskHref(next))}><Play />{next && next.date === today ? t("ps_begin") : t("ps_begin_next")}</Button>
          </div>
        </CardContent>
      </Card>
      <p className="text-sm text-ink-2">{t("ps_rule_note", { n: evidence })}</p>

      <Dialog open={!!ed} onOpenChange={(o) => !o && setEd(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ps_edit_task")}</DialogTitle><DialogDescription>{ed && title(ed)}</DialogDescription></DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-1.5"><Label htmlFor="ps-day">{t("ps_c_day")}</Label>
              <Select value={eDate} onValueChange={setEDate}><SelectTrigger id="ps-day"><SelectValue /></SelectTrigger>
                <SelectContent>{days.map((d) => <SelectItem key={d} value={d}>{date(d + "T12:00:00", { weekday: "long", month: "short", day: "numeric" })}</SelectItem>)}</SelectContent></Select></div>
            <div className="grid gap-1.5"><Label htmlFor="ps-min">{t("ps_c_time")}</Label>
              <Input id="ps-min" type="number" inputMode="numeric" min={5} max={180} value={eMin} onChange={(e) => setEMin(e.target.value)} aria-invalid={minErr} aria-describedby="ps-min-h" />
              <small id="ps-min-h" className={cn("text-xs", minErr ? "text-err" : "text-ink-2")}>{minErr ? t("ps_min_err") : t("ps_min_h")}</small></div>
            {!minErr && over > goal && <Note tone="warn">{t("ps_overload", { m: over, g: goal })}</Note>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEd(null)}>{t("cancel")}</Button>
            <Button disabled={minErr} onClick={() => { if (!ed) return; upd(ed.id, { date: eDate, min: mins, ...(ed.kind === "practice" ? { n: Math.max(3, Math.min(30, Math.round(mins / 1.5))) } : {}) }); setEd(null); toast.success(t("ps_saved")); }}>{t("save")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
