/* IELTS Study Plan: this week's sessions per skill, weighted by the gap to the target band, ticked off from real practice. */
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Circle, Headphones, Mic, PenLine, Settings2, Trophy } from "lucide-react";
import { fmtBand, ieltsPlan, ieltsSetup, saveIeltsSetup, type IeltsSkill } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Note } from "@/components/common";
import { Bar } from "@/components/kit";
import { IeltsHero } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const SK: Record<IeltsSkill, { I: typeof Headphones; to: string }> = {
  listening: { I: Headphones, to: "/ielts/practice?skill=listening" }, reading: { I: BookOpen, to: "/ielts/practice?skill=reading" },
  writing: { I: PenLine, to: "/ielts/writing" }, speaking: { I: Mic, to: "/ielts/speaking" },
};
const PACES = [4, 6, 8, 10];

export default function IeltsPlan() {
  const { t, date } = useT();
  useTitle(t("ie_pl_t"));
  const E = useEngine();
  const perWeek = ieltsSetup(E).perWeek || 6;
  const p = ieltsPlan(E, perWeek);
  const total = p.items.reduce((n, x) => n + x.sessions, 0), done = p.items.reduce((n, x) => n + Math.min(x.done, x.sessions), 0);
  const order = [...p.items].sort((a, b) => b.gap - a.gap);
  const weekEnd = p.weekStart + 6 * 864e5;
  return (
    <div className="grid gap-5">
      <IeltsHero title={t("ie_pl_t")} sub={t("ie_pl_sub")} mascot="ie-thumbs"
        stat={{ label: t("ie_pl_this_week"), value: `${done} / ${total}`, sub: t("ie_pl_sessions_done") }} />
      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-4"><span className="flex items-center gap-2 text-sm text-ink-2"><Trophy className="size-4 text-green-ink" />{t("ie_pl_target")}</span><b className="mt-1 block font-display text-3xl">{fmtBand(p.target)}</b></Card>
        <Card className="p-4"><span className="flex items-center gap-2 text-sm text-ink-2"><CalendarDays className="size-4 text-green-ink" />{t("ie_pl_exam")}</span>
          <b className="mt-1 block font-display text-3xl">{p.days == null ? "–" : p.days < 0 ? t("ie_pl_passed") : t("ie_pl_days", { n: p.days })}</b>
          {p.days == null && <Link to="/ielts/setup" className="text-sm font-semibold text-green-ink underline">{t("ie_pl_set_date")}</Link>}
          {p.weeks != null && p.days != null && p.days >= 0 && <span className="text-sm text-ink-2">{t("ie_pl_weeks", { n: p.weeks })}</span>}
        </Card>
        <Card className="p-4">
          <span className="flex items-center gap-2 text-sm text-ink-2"><Settings2 className="size-4 text-green-ink" />{t("ie_pl_pace")}</span>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={t("ie_pl_pace")}>
            {PACES.map((n) => <Button key={n} size="sm" variant={perWeek === n ? "default" : "outline"} aria-pressed={perWeek === n} onClick={() => saveIeltsSetup(E, { perWeek: n })}>{n}</Button>)}
          </div>
          <span className="mt-1 block text-xs text-ink-2">{t("ie_pl_pace_d")}</span>
        </Card>
      </div>
      <Card>
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle>{t("ie_pl_week_t")}</CardTitle>
          <span className="text-sm text-ink-2">{date(p.weekStart)} – {date(weekEnd)}</span>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Bar value={total ? done / total : 0} />
          {order.map((x) => {
            const { I, to } = SK[x.skill], ok = x.done >= x.sessions;
            return (
              <div key={x.skill} className={cn("grid gap-3 rounded-xl border p-3 sm:grid-cols-[auto_1fr_auto] sm:items-center", ok ? "border-green/40 bg-mint/40" : "border-line")}>
                <span className="grid size-10 place-items-center rounded-xl bg-mint text-green-ink"><I className="size-5" /></span>
                <div className="min-w-0">
                  <b className="flex flex-wrap items-center gap-2">{t("ie_sk_" + x.skill)} {x === order[0] && !ok && <Badge variant="warn">{t("ie_pl_focus")}</Badge>}</b>
                  <span className="text-sm text-ink-2">{x.band == null ? t("ie_pl_no_band") : t("ie_pl_band_gap", { b: fmtBand(x.band), g: fmtBand(Math.max(0, p.target - x.band)) })}</span>
                  <div className="mt-1.5 flex gap-1" aria-label={t("ie_pl_n_of", { a: Math.min(x.done, x.sessions), b: x.sessions })}>
                    {Array.from({ length: x.sessions }, (_, i) => i < x.done ? <CheckCircle2 key={i} className="size-5 text-green-ink" /> : <Circle key={i} className="size-5 text-line" />)}
                  </div>
                </div>
                <Button variant={ok ? "outline" : "default"} size="sm" asChild><Link to={to}>{ok ? t("ie_pl_more") : t("ie_pl_go")}<ArrowRight /></Link></Button>
              </div>
            );
          })}
          {p.mockDue && (
            <div className="flex flex-wrap items-center gap-3 rounded-xl bg-warn-bg p-3">
              <Trophy className="size-5 text-gold-ink" />
              <span className="min-w-0 flex-1 text-sm">{t("ie_pl_mock_due")}</span>
              <Button size="sm" variant="outline" asChild><Link to="/ielts/mock">{t("ie_nav_mock")}</Link></Button>
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>{t("ie_pl_how")}</CardTitle></CardHeader>
        <CardContent><ul className="grid list-disc gap-1.5 pl-5 text-sm text-ink-2"><li>{t("ie_pl_how1")}</li><li>{t("ie_pl_how2")}</li><li>{t("ie_pl_how3")}</li></ul></CardContent>
      </Card>
      <Note>{t("ie_pl_note")}</Note>
    </div>
  );
}
