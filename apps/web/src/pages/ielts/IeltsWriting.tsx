/* IELTS Writing Studio: Task 1 and Task 2 prompts for the student's module, and their past essays with AI band estimates. */
import { Link } from "react-router-dom";
import { BarChart3, Clock, FileText, Mail, PenLine } from "lucide-react";
import { fmtBand, IELTS_WRITING, ieltsState, prodBand, WRITING_BY_ID, minWords, writingMinutes, type WritingPrompt } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { EmptyState, IconBox, Note } from "@/components/common";
import { IeltsHero } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function IeltsWriting() {
  const { t, date } = useT();
  useTitle(t("ie_ws_t"));
  const E = useEngine();
  const st = ieltsState(E), module = st.setup.module || "academic";
  const t1 = IELTS_WRITING.filter((w) => w.task === (module === "general" ? "w1g" : "w1a"));
  const t2 = IELTS_WRITING.filter((w) => w.task === "w2");
  const past = [...(st.w || [])].reverse();
  const band = prodBand(E, "writing");
  const card = (w: WritingPrompt) => {
    const mine = (st.w || []).filter((a) => a.prompt === w.id);
    const best = mine.reduce<number | null>((b, a) => (a.fb && (b == null || a.fb.overall > b) ? a.fb.overall : b), null);
    const draft = st.drafts?.[w.id];
    return (
      <Card key={w.id} className="flex flex-col p-4">
        <div className="flex items-start gap-3">
          <IconBox>{w.task === "w1g" ? <Mail /> : w.task === "w1a" ? <BarChart3 /> : <FileText />}</IconBox>
          <div className="min-w-0 flex-1">
            <b className="block text-[16px]">{w.title}</b>
            <span className="text-sm text-ink-2">{t("ie_w_" + w.task)}</span>
          </div>
          {best != null && <Badge>{t("ie_band")} {fmtBand(best)}</Badge>}
        </div>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-ink-2">{w.prompt}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-2">
          <span className="flex items-center gap-1"><Clock className="size-3.5" />{t("ie_n_min", { n: writingMinutes(w.task) })}</span>
          <span>· {t("ie_min_words", { n: minWords(w.task) })}</span>
          {draft && <Badge variant="warn">{t("ie_draft")}</Badge>}
        </div>
        <Button asChild className="mt-3"><Link to={`/ielts/writing/${w.id}`}><PenLine />{draft ? t("ie_continue") : mine.length ? t("ie_try_again") : t("ie_start")}</Link></Button>
      </Card>
    );
  };
  return (
    <div className="grid gap-5">
      <IeltsHero title={t("ie_ws_t")} sub={t("ie_ws_s")} mascot="ie-write" stat={{ label: t("ie_ws_band"), value: fmtBand(band), sub: band == null ? t("ie_ws_band_none") : t("ie_ws_band_d") }} />
      <section aria-labelledby="w1"><h2 id="w1" className="mb-3 text-lg font-bold">{t("ie_task1")} <span className="text-sm font-normal text-ink-2">({t("ie_mod_" + module)})</span></h2>
        <div className="grid gap-3 md:grid-cols-2">{t1.map(card)}</div></section>
      <section aria-labelledby="w2"><h2 id="w2" className="mb-3 text-lg font-bold">{t("ie_task2")}</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{t2.map(card)}</div></section>
      <Card>
        <CardHeader><CardTitle>{t("ie_ws_past")}</CardTitle></CardHeader>
        <CardContent>
          {!past.length ? <EmptyState icon={<PenLine />} title={t("ie_ws_past_none")} desc={t("ie_ws_past_none_d")} /> : (
            <ul className="divide-y divide-line">
              {past.slice(0, 12).map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm">
                  <span className="min-w-0 flex-1 font-semibold">{WRITING_BY_ID[a.prompt]?.title || a.prompt}</span>
                  <span className="text-ink-2">{t("ie_words_n", { n: a.words })}</span>
                  {a.fb ? <Badge>{t("ie_band")} {fmtBand(a.fb.overall)}</Badge> : <Badge variant="muted">{t("ie_no_fb")}</Badge>}
                  <span className="text-xs text-ink-2">{date(a.at)}</span>
                  <Button variant="outline" size="sm" asChild><Link to={`/ielts/writing/${a.prompt}?a=${a.id}`}>{t("ie_review")}</Link></Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
      <Note>{t("ie_ws_note")}</Note>
    </div>
  );
}
