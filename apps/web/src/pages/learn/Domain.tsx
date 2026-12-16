/* One domain: its skills with mastery, and where to start. */
import { Navigate, useParams, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { LC_DOM, lcDomainMastery, lcSkillsOf } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Head, Meter, Panel } from "../lc/kit";
import { Crumb, SkillCard, meterTone, skillPath, useLc } from "./common";

export default function LcDomain() {
  const { dom = "" } = useParams();
  const { t, l3 } = useT();
  const { s } = useLc();
  const d = LC_DOM[dom];
  useTitle(d ? l3(d.name) : t("lc_t"));
  if (!d) return <Navigate to="/learn" replace />;
  const sks = lcSkillsOf(d.id), m = lcDomainMastery(s, sks.map((k) => k.id));
  const start = sks.find((k) => k.lessons.some((l) => l.ready && !s.les[l.id]?.done)) || sks[0];
  return (
    <div className="grid min-w-0 gap-5">
      <div>
        <Crumb items={[{ to: "/learn", label: t("lc_t") }, { label: t(d.sec === "math" ? "math" : "rw_long") }, { label: l3(d.name) }]} />
        <Head title={l3(d.name)} sub={l3(d.desc)} art={d.art}
          actions={<Button asChild className="h-auto min-h-10 max-w-full whitespace-normal rounded-full py-2 text-left"><Link to={skillPath(start.id)}>{t("lcd_start", { s: l3(start.name) })}<ArrowRight /></Link></Button>} />
      </div>
      <Panel>
        <div className="flex flex-wrap items-center gap-3">
          <b className="text-[15px]">{t("lcd_mastery")}</b>
          <Meter v={m} tone={meterTone(m)} className="min-w-[160px] flex-1" label={t("lcd_mastery")} />
          <b className="tabular-nums">{m}%</b>
          <span className="w-full text-[13px] text-ink-2">{t("lch_share", { n: d.share })} · {t("lch_skills_n", { n: sks.length })}</span>
        </div>
      </Panel>
      <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-3">{sks.map((k) => <SkillCard key={k.id} k={k.id} s={s} />)}</div>
    </div>
  );
}
