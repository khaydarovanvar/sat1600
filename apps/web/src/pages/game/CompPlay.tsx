/* Taking a live competition: the duration, question count and rules are shown before it starts. */
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ClipboardList, Clock, ShieldCheck, Trophy } from "lucide-react";
import { compState, compStatus, competitions, doneFor, finishComp, pickQuestions, resultKey } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { EmptyState } from "@/components/common";
import { Runner } from "./Runner";

export default function CompPlay() {
  const { t, l3 } = useT();
  useTitle(t("cmp_play_t"));
  const E = useEngine(), nav = useNavigate(), [sp] = useSearchParams();
  const c = competitions().find((x) => x.id === sp.get("id"));
  const [ok, setOk] = useState(false);
  const [items, setItems] = useState<string[] | null>(null);
  if (!c || compStatus(c) !== "live" || c.fmt === "team") return <EmptyState icon={<Trophy />} title={t("cmp_not_live")} action={<Button asChild><Link to="/competitions">{t("cmp_back")}</Link></Button>} />;
  const done = doneFor(compState(E), c);
  if (done && !items) return <EmptyState icon={<Trophy />} title={t("cmp_once")} action={<Button asChild><Link to={`/competitions/result?key=${encodeURIComponent(resultKey(c, done.at))}`}>{t("cmp_view_res")}</Link></Button>} />;

  if (items) return (
    <Runner items={items} minutes={c.min} title={l3(c.title)} leaveText={t("cmp_leave_d")} onLeave={() => nav("/competitions")}
      onDone={(ans, times, dur) => { const key = finishComp(E, c.id, items, ans, times, dur); nav(`/competitions/result?key=${encodeURIComponent(key)}`, { replace: true }); }} />
  );
  const n = pickQuestions(c.sub === "both" ? "mixed" : c.sub, c.q).length;
  return (
    <div className="mx-auto grid w-full max-w-2xl gap-5">
      <Link to="/competitions" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-green-ink"><ArrowLeft className="size-4" aria-hidden />{t("cmp_back")}</Link>
      <Card className="p-6 sm:p-8">
        <h1 className="font-display text-2xl font-extrabold">{l3(c.title)}</h1>
        <p className="mt-1 text-ink-2">{t("cmp_before")}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl bg-mint p-4"><ClipboardList className="size-6 text-green-ink" aria-hidden /><div><b className="block font-display text-xl">{n}</b><span className="text-sm text-ink-2">{t("cmp_qs")}</span></div></div>
          <div className="flex items-center gap-3 rounded-xl bg-mint p-4"><Clock className="size-6 text-green-ink" aria-hidden /><div><b className="block font-display text-xl">{t("cmp_min", { n: c.min })}</b><span className="text-sm text-ink-2">{t("cmp_time_limit")}</span></div></div>
        </div>
        {n < c.q && <p className="mt-3 text-xs text-ink-2">{t("cmp_fewer", { n, q: c.q })}</p>}
        <h2 className="mt-6 flex items-center gap-2 font-display text-lg font-bold"><ShieldCheck className="size-5 text-green-ink" aria-hidden />{t("cmp_rules_t")}</h2>
        <ol className="mt-2 grid list-decimal gap-1.5 pl-5 text-sm">{[1, 2, 3, 4, 5, 6, 7].map((k) => <li key={k}>{t("cmp_rule_" + k)}</li>)}</ol>
        <label className="mt-5 flex items-start gap-3 rounded-xl border border-line p-3 text-sm">
          <Checkbox checked={ok} onCheckedChange={(v) => setOk(!!v)} className="mt-0.5" /><span>{t("cmp_agree")}</span>
        </label>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button size="lg" disabled={!ok} onClick={() => setItems(pickQuestions(c.sub === "both" ? "mixed" : c.sub, c.q, Date.now()))}>{t("cmp_start")}</Button>
          <Button size="lg" variant="outline" asChild><Link to="/competitions">{t("cmp_not_now")}</Link></Button>
        </div>
      </Card>
    </div>
  );
}
