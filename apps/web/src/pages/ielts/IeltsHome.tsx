/* IELTS home: setup summary, band estimates per skill, test date and recent practice. */
import { Link, Navigate } from "react-router-dom";
import { BookOpen, CalendarDays, Headphones, Mic, PenLine, Settings2, Target } from "lucide-react";
import { fmtBand, IELTS_SETS, ieltsState, skillBand } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { PageHeader, Note, StatCard, IconBox, EmptyState } from "@/components/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const daysTo = (d: string) => Math.ceil((new Date(d + "T00:00:00").getTime() - Date.now()) / 864e5);

export default function IeltsHome() {
  const { t, date } = useT();
  useTitle(t("ie_home_t"));
  const E = useEngine();
  const st = ieltsState(E), s = st.setup;
  if (!s.done) return <Navigate to="/ielts/setup" replace />;
  const lb = skillBand(E, "listening"), rb = skillBand(E, "reading");
  const left = s.examDate ? daysTo(s.examDate) : null;
  const recent = [...st.att].reverse().slice(0, 6);
  const skills = [
    { k: "listening", icon: <Headphones />, to: "/ielts/listening", band: lb, n: st.att.filter((a) => a.skill === "listening").length },
    { k: "reading", icon: <BookOpen />, to: "/ielts/reading", band: rb, n: st.att.filter((a) => a.skill === "reading").length },
    { k: "writing", icon: <PenLine />, soon: true },
    { k: "speaking", icon: <Mic />, soon: true },
  ];
  return (
    <div className="grid gap-5">
      <PageHeader title={t("ie_home_t")} sub={t("ie_home_s", { m: t("ie_mod_" + (s.module || "academic")) })} mascot="reading">
        <Button variant="outline" asChild><Link to="/ielts/setup"><Settings2 />{t("ie_edit_setup")}</Link></Button>
      </PageHeader>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Target />} label={t("ie_target")} value={fmtBand(s.target)} sub={s.current != null ? t("ie_from", { b: fmtBand(s.current) }) : t("ie_mod_" + (s.module || "academic"))} tone="dark" />
        <StatCard icon={<Headphones />} label={t("ie_sk_listening")} value={fmtBand(lb)} sub={lb == null ? t("ie_no_est") : t("ie_est_note")} />
        <StatCard icon={<BookOpen />} label={t("ie_sk_reading")} value={fmtBand(rb)} sub={rb == null ? t("ie_no_est") : t("ie_est_note")} />
        <StatCard icon={<CalendarDays />} label={t("ie_test_date")} value={left == null ? "–" : left <= 0 ? t("ie_today") : t("ie_days", { n: left })}
          sub={s.examDate ? date(s.examDate + "T00:00:00") : t("ie_no_date")} tone="warm" />
      </div>
      <p className="text-sm text-ink-2">{t("ie_overall_wait")}</p>
      <section aria-labelledby="ie-skills"><h2 id="ie-skills" className="mb-3 text-lg font-bold">{t("ie_skills")}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((x) => (
            <Card key={x.k} className="flex flex-col p-4">
              <div className="flex items-center justify-between gap-2"><IconBox tone={x.soon ? "purple" : "green"}>{x.icon}</IconBox>{x.soon ? <Badge variant="purple">{t("ie_next_update")}</Badge> : <Badge>{t("ie_band")} {fmtBand(x.band)}</Badge>}</div>
              <b className="mt-3 text-[17px]">{t("ie_sk_" + x.k)}</b>
              <p className="mt-1 flex-1 text-sm text-ink-2">{t("ie_sk_" + x.k + "_d")}</p>
              {x.soon ? <Button variant="outline" disabled className="mt-3">{t("ie_soon")}</Button>
                : <Button asChild className="mt-3"><Link to={x.to!}>{x.n ? t("ie_continue") : t("ie_start")}</Link></Button>}
            </Card>
          ))}
        </div>
      </section>
      <Card>
        <CardHeader><CardTitle>{t("ie_recent")}</CardTitle></CardHeader>
        <CardContent>
          {!recent.length ? <EmptyState icon={<Headphones />} title={t("ie_recent_none")} desc={t("ie_recent_none_d")} /> : (
            <ul className="divide-y divide-line">
              {recent.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm">
                  <IconBox size="sm">{a.skill === "listening" ? <Headphones /> : <BookOpen />}</IconBox>
                  <span className="min-w-0 flex-1 font-semibold">{IELTS_SETS[a.set]?.title || a.set}</span>
                  <span className="text-ink-2">{a.correct}/{a.total}</span>
                  <Badge>{t("ie_band")} {fmtBand(a.band)}</Badge>
                  <span className="text-xs text-ink-2">{date(a.at)}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
      <Note>{t("ie_sample_note")}</Note>
    </div>
  );
}
