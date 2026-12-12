/* IELTS Reading or Listening: the practice sets with the student's best result. */
import { Link, Navigate } from "react-router-dom";
import { BookOpen, Clock, Headphones, ListChecks } from "lucide-react";
import { allQs, bestFor, fmtBand, IELTS_LISTENING, IELTS_READING, ieltsSetup, type IeltsSet } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { PageHeader, Note, IconBox } from "@/components/common";
import { Crumbs } from "@/components/kit";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function IeltsList({ kind }: { kind: "reading" | "listening" }) {
  const { t } = useT();
  useTitle(t("ie_sk_" + kind));
  const E = useEngine(), s = ieltsSetup(E);
  if (!s.done) return <Navigate to="/ielts/setup" replace />;
  const mod = s.module || "academic";
  const sets: IeltsSet[] = kind === "reading" ? IELTS_READING.filter((r) => r.module === "both" || r.module === mod) : IELTS_LISTENING;
  return (
    <div className="grid gap-5">
      <Crumbs items={[{ to: "/ielts", label: t("ie_home_t") }, { label: t("ie_sk_" + kind) }]} />
      <PageHeader title={t("ie_sk_" + kind)} sub={t("ie_list_" + kind + "_s", { m: t("ie_mod_" + mod) })} />
      <div className="grid gap-3 md:grid-cols-2">
        {sets.map((x) => {
          const b = bestFor(E, x.id), n = allQs(x).length;
          return (
            <Card key={x.id} className="flex flex-col gap-3 p-4">
              <div className="flex items-start gap-3">
                <IconBox>{kind === "reading" ? <BookOpen /> : <Headphones />}</IconBox>
                <div className="min-w-0 flex-1">
                  <b className="block text-[17px] leading-snug">{x.title}</b>
                  <span className="text-sm text-ink-2">{x.kind === "listening" ? t("ie_part", { n: x.part }) + " · " + x.context : x.source}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                <Badge variant="muted"><ListChecks className="size-3.5" />{t("ie_n_q", { n })}</Badge>
                <Badge variant="muted"><Clock className="size-3.5" />{t("ie_n_min", { n: x.minutes })}</Badge>
                {x.kind === "reading" && <Badge variant={x.module === "general" ? "purple" : "default"}>{t("ie_mod_" + (x.module === "both" ? mod : x.module))}</Badge>}
                <Badge variant="warn">{t("ie_sample")}</Badge>
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                <span className="text-sm text-ink-2">{b ? <>{t("ie_best")}: <b className="text-ink">{b.correct}/{b.total}</b> · {t("ie_band")} <b className="text-ink">{fmtBand(b.band)}</b></> : t("ie_not_tried")}</span>
                <Button asChild size="sm"><Link to={`/ielts/${kind}/${x.id}`}>{b ? t("ie_try_again") : t("ie_start")}</Link></Button>
              </div>
            </Card>
          );
        })}
      </div>
      <Note>{t(kind === "reading" ? "ie_list_note_r" : "ie_list_note_l")}</Note>
    </div>
  );
}
