/* IELTS Speaking Practice: Part 1, 2 and 3 cards, and past sessions with AI band estimates. */
import { Link } from "react-router-dom";
import { Clock, MessageCircle, Mic, Users } from "lucide-react";
import { fmtBand, IELTS_SPEAKING, ieltsState, prodBand, SPEAKING_BY_ID } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { canRecord } from "@/lib/record";
import { EmptyState, IconBox, Note } from "@/components/common";
import { IeltsHero } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function IeltsSpeaking() {
  const { t, date } = useT();
  useTitle(t("ie_sp_t"));
  const E = useEngine();
  const st = ieltsState(E), past = [...(st.sp || [])].reverse(), band = prodBand(E, "speaking");
  return (
    <div className="grid gap-5">
      <IeltsHero title={t("ie_sp_t")} sub={t("ie_sp_s")} mascot="ie-speak" stat={{ label: t("ie_sp_band"), value: fmtBand(band), sub: band == null ? t("ie_ws_band_none") : t("ie_ws_band_d") }} />
      {!canRecord() && <Note tone="warn">{t("ie_no_mic")}</Note>}
      {([1, 2, 3] as const).map((p) => (
        <section key={p} aria-labelledby={"p" + p}>
          <h2 id={"p" + p} className="mb-1 text-lg font-bold">{t("ie_sp_part", { n: p })}</h2>
          <p className="mb-3 text-sm text-ink-2">{t("ie_sp_p" + p + "_d")}</p>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {IELTS_SPEAKING.filter((c) => c.part === p).map((c) => {
              const mine = (st.sp || []).filter((a) => a.card === c.id);
              const best = mine.reduce<number | null>((b, a) => (a.fb && (b == null || a.fb.overall > b) ? a.fb.overall : b), null);
              return (
                <Card key={c.id} className="flex flex-col p-4">
                  <div className="flex items-start gap-3">
                    <IconBox>{p === 1 ? <MessageCircle /> : p === 2 ? <Mic /> : <Users />}</IconBox>
                    <div className="min-w-0 flex-1"><b className="block text-[16px]">{c.title}</b>
                      <span className="flex items-center gap-1 text-sm text-ink-2"><Clock className="size-3.5" />{p === 2 ? t("ie_sp_p2_time") : t("ie_sp_nq", { n: c.qs.length })}</span></div>
                    {best != null && <Badge>{t("ie_band")} {fmtBand(best)}</Badge>}
                  </div>
                  <p className="mt-2 flex-1 text-sm text-ink-2">{c.qs[0]}</p>
                  <Button asChild className="mt-3"><Link to={`/ielts/speaking/${c.id}`}><Mic />{mine.length ? t("ie_try_again") : t("ie_start")}</Link></Button>
                </Card>
              );
            })}
          </div>
        </section>
      ))}
      <Card>
        <CardHeader><CardTitle>{t("ie_sp_past")}</CardTitle></CardHeader>
        <CardContent>
          {!past.length ? <EmptyState icon={<Mic />} title={t("ie_sp_past_none")} desc={t("ie_sp_past_none_d")} /> : (
            <ul className="divide-y divide-line">
              {past.slice(0, 12).map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm">
                  <span className="min-w-0 flex-1 font-semibold">{SPEAKING_BY_ID[a.card]?.title || a.card} <span className="font-normal text-ink-2">· {t("ie_sp_part", { n: a.part })}</span></span>
                  {a.fb ? <Badge>{t("ie_band")} {fmtBand(a.fb.overall)}</Badge> : <Badge variant="muted">{t("ie_no_fb")}</Badge>}
                  <span className="text-xs text-ink-2">{date(a.at)}</span>
                  <Button variant="outline" size="sm" asChild><Link to={`/ielts/speaking/${a.card}?a=${a.id}`}>{t("ie_review")}</Link></Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
      <Note>{t("ie_sp_note")}</Note>
    </div>
  );
}
