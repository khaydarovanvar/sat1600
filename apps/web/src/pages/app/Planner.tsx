/* W-S22 Study planner (week and month views) */
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Sparkles, BarChart3, BookOpen, Calculator, Calendar, Check, ChevronLeft, ChevronRight, Clock, Pencil, Repeat, Target } from "lucide-react";
import { daysTo, dkey, LES, SKILL, weekStart, type PlanTask } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { IconBox, PageHeader } from "@/components/common";
import { Bar, TLink } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export default function Planner() {
  const { t, l3, lang, date } = useT();
  useTitle(t("pl_t"));
  const E = useEngine();
  const [view, setView] = useState("w"), [ref, setRef] = useState(() => new Date());
  const loc = lang === "uz" ? "uz-Latn" : lang;
  const fD = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, o).format(d);
  const ttl = (x: PlanTask) => (x.sub === "both" ? t("mixed") : x.les && LES[x.les] ? l3(LES[x.les].title) : x.skill ? SKILL[x.skill].name : t(x.sub === "math" ? "math" : "rw_long"));
  const href = (x: PlanTask) => (x.les ? `/lesson/${x.les}` : x.skill ? `/practice?skill=${x.skill}` : "/practice");
  const st = E.setup(), ws = weekStart(ref), we = new Date(ws); we.setDate(ws.getDate() + 6);
  const tk = dkey(Date.now());
  const shift = (d: number) => { const r = new Date(ref); if (view === "w") r.setDate(r.getDate() + 7 * d); else r.setMonth(r.getMonth() + d); setRef(r); };
  const setDone = (id: string, on: boolean) => E.planUpdate((p) => { if (on) p.done[id] = true; else delete p.done[id]; });
  const move = (id: string, to: string) => { if (!to) return; E.planUpdate((p) => { const x = p.extra.find((e) => e.id === id); if (x) x.date = to; else p.moves[id] = to; }); toast.success(t("saved_t")); };
  const subIcon = (s: PlanTask["sub"]) => (s === "math" ? <Calculator /> : s === "rw" ? <BookOpen /> : <Repeat />);
  const tone = (s: PlanTask["sub"]) => (s === "math" ? "green" : s === "rw" ? "purple" : "warn") as "green" | "purple" | "warn";
  const m0 = new Date(ref.getFullYear(), ref.getMonth(), 1);

  let main: JSX.Element, side: JSX.Element;
  if (view === "w") {
    const tasks = E.planWeek(ws);
    const tot = tasks.reduce((a, x) => a + x.min, 0), dn = tasks.filter((x) => x.done).reduce((a, x) => a + x.min, 0);
    const mm = tasks.filter((x) => x.sub === "math").reduce((a, x) => a + x.min, 0), rr = tasks.filter((x) => x.sub === "rw").reduce((a, x) => a + x.min, 0);
    const bal = mm + rr ? mm / (mm + rr) : 0.5, dl = daysTo(st.examDate), tdT = tasks.find((x) => x.date === tk);
    main = (
      <div className="grid min-w-0 gap-2.5">
        <Card className="divide-y divide-line">
          {Array.from({ length: 7 }, (_, i) => {
            const d = new Date(ws); d.setDate(ws.getDate() + i); const k = dkey(d), dt = tasks.filter((x) => x.date === k);
            return (
              <div key={k} className={cn("flex gap-4 px-5 py-4 max-sm:flex-col max-sm:gap-2", k === tk && "bg-mint/50")}>
                <div className="w-20 shrink-0"><b className={cn(k === tk && "text-green-ink")}>{fD(d, { weekday: "short" })}</b><small className="block text-ink-2">{fD(d, { month: "short", day: "numeric" })}</small></div>
                <div className="grid min-w-0 flex-1 gap-2">
                  {dt.length ? dt.map((x) => (
                    <div key={x.id} className={cn("flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2.5", x.done && "opacity-60")}>
                      <IconBox size="sm" tone={tone(x.sub)}>{subIcon(x.sub)}</IconBox>
                      <div className="min-w-0 flex-1"><Link to={href(x)} className={cn("block truncate text-sm font-semibold hover:text-green-ink", x.done && "line-through")}>{ttl(x)}</Link>
                        <small className="flex items-center gap-1 text-ink-2"><Clock className="size-3" />{t("min_short", { n: x.min })} · {x.sub === "both" ? t("both") : t(x.sub === "math" ? "math" : "rw_long")}</small></div>
                      <Popover><PopoverTrigger asChild><Button variant="ghost" size="icon-sm" aria-label={t("reschedule")}><Calendar /></Button></PopoverTrigger>
                        <PopoverContent className="w-60"><Label htmlFor={"mv-" + x.id} className="text-xs">{t("move_to")}</Label><Input id={"mv-" + x.id} type="date" className="mt-1.5" defaultValue={x.date} onChange={(e) => move(x.id, e.target.value)} /></PopoverContent></Popover>
                      <Checkbox className="size-6" checked={!!x.done} onCheckedChange={(v) => setDone(x.id, !!v)} aria-label={`${t("mark_c")}: ${ttl(x)}`} />
                    </div>)) : <p className="py-1 text-sm text-ink-2">{t((st.studyDays || [1, 2, 3, 4, 5]).includes(d.getDay()) ? "no_tasks" : "rest")}</p>}
                </div>
              </div>);
          })}
        </Card>
        <p className="text-xs text-ink-2">{t("plan_rule")}</p>
      </div>
    );
    side = (
      <>
        <Card><CardHeader><CardTitle><Target />{t("wk_goal")}</CardTitle></CardHeader>
          <CardContent><div className="font-display text-[28px] font-extrabold">{t("mins", { n: tot })}</div><Bar className="mt-2" value={tot ? dn / tot : 0} />
            <p className="mt-2 text-xs text-ink-2">{t("completed_m", { a: dn, p: tot ? Math.round((dn / tot) * 100) + "%" : "0%" })}<br />{t("remaining_m", { n: tot - dn })}</p></CardContent></Card>
        <Card><CardHeader><CardTitle><Calendar />{t("upcoming")}</CardTitle></CardHeader>
          <CardContent>{st.examDate ? <><p className="font-display text-[22px] font-extrabold">{date(st.examDate + "T00:00:00")}</p><p className="text-sm text-ink-2">{dl != null && dl >= 0 ? t("days_left_p", { n: dl }) : ""}</p></>
            : <p className="text-ink-2">{t("not_set")} · <TLink to="/onboarding/exam-date">{t("set_now")}</TLink></p>}</CardContent></Card>
        <Card><CardHeader><CardTitle><BarChart3 />{t("balance")}</CardTitle></CardHeader>
          <CardContent><div className="flex h-3 overflow-hidden rounded-full bg-purple"><div className="bg-green" style={{ width: `${Math.round(bal * 100)}%` }} /></div>
            <div className="mt-1.5 flex justify-between text-xs"><span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-green" />{t("math")} {mm}</span><span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-purple" />{t("rw_short")} {rr}</span></div>
            <p className="mt-2.5 text-sm">{Math.abs(bal - 0.5) <= 0.15 ? t("bal_ok") : t("bal_more", { s: t(bal > 0.5 ? "rw_long" : "math") })}</p></CardContent></Card>
        {tdT && <Button onClick={() => setDone(tdT.id, !tdT.done)}>{t(tdT.done ? "undo_c" : "mark_c")}<Check /></Button>}
        <Button variant="outline" asChild><Link to="/onboarding/routine"><Pencil />{t("edit_goal")}</Link></Button>
      </>
    );
  } else {
    const g0 = weekStart(m0), map: Record<string, PlanTask[]> = {};
    for (let w = 0; w < 6; w++) { const s = new Date(g0); s.setDate(g0.getDate() + w * 7); E.planWeek(s).forEach((x) => { (map[x.date] ||= []).push(x); }); }
    main = (
      <Card className="overflow-x-auto p-4">
        <div className="grid min-w-[620px] grid-cols-7 gap-1.5">
          {Array.from({ length: 7 }, (_, i) => { const d = new Date(g0); d.setDate(g0.getDate() + i); return <div key={i} className="pb-1 text-center text-xs font-semibold text-ink-2">{fD(d, { weekday: "short" })}</div>; })}
          {Array.from({ length: 42 }, (_, i) => { const d = new Date(g0); d.setDate(g0.getDate() + i); const k = dkey(d), x = map[k] || [];
            return (
              <div key={k} className={cn("min-h-[88px] rounded-lg border border-line p-1.5", d.getMonth() !== m0.getMonth() && "bg-canvas opacity-60", k === tk && "border-green ring-1 ring-green")}>
                <b className="text-xs">{d.getDate()}</b>
                <div className="mt-1 grid gap-1">{x.map((y) => <span key={y.id} title={ttl(y)} className={cn("truncate rounded px-1.5 py-0.5 text-[11px] font-semibold",
                  y.sub === "math" ? "bg-mint text-deep-ink" : y.sub === "rw" ? "bg-purple-bg text-purple-ink" : "bg-warn-bg text-warn-ink", y.done && "line-through opacity-60")}>{ttl(y)}</span>)}</div>
              </div>); })}
        </div>
      </Card>
    );
    side = (
      <>
        <Card className="p-5"><ul className="grid gap-2 text-sm">{[["bg-green", t("math")], ["bg-purple", t("rw_long")], ["bg-gold", t("mixed")]].map(([c, l]) => <li key={l} className="flex items-center gap-2"><span className={cn("size-2.5 rounded-full", c)} />{l}</li>)}</ul></Card>
        <Button variant="outline" asChild><Link to="/onboarding/routine"><Pencil />{t("edit_goal")}</Link></Button>
      </>
    );
  }

  return (
    <>
      <PageHeader title={t("pl_t")} sub={t("pl_s")}><Button variant="outline" asChild><Link to="/study-plan"><Sparkles />{t("ps_open")}</Link></Button></PageHeader>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={view} onValueChange={setView}><TabsList><TabsTrigger value="w">{t("week")}</TabsTrigger><TabsTrigger value="m">{t("month")}</TabsTrigger></TabsList></Tabs>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm" aria-label={t("prev_w")} onClick={() => shift(-1)}><ChevronLeft /></Button>
          <b className="min-w-[190px] text-center text-sm" aria-live="polite">{view === "w" ? `${fD(ws, { month: "short", day: "numeric" })} – ${fD(we, { month: "short", day: "numeric", year: "numeric" })}` : fD(m0, { month: "long", year: "numeric" })}</b>
          <Button variant="outline" size="icon-sm" aria-label={t("next_w")} onClick={() => shift(1)}><ChevronRight /></Button>
          <Button variant="outline" size="sm" onClick={() => setRef(new Date())}>{t("today")}</Button>
        </div>
      </div>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">{main}<div className="grid min-w-0 gap-4">{side}</div></div>
    </>
  );
}
