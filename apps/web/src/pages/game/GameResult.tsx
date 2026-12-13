/* Results for a battle (/battle/result?id=) or a competition (/competitions/result?key=), with every
 * question explained. Competition scores are unofficial estimates on the SAT scale. */
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Award, Download, RefreshCw, Swords, Trophy } from "lucide-react";
import { BANK, battles, compState, competitions, rating, type CompResult } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common";
import { GMascot, useLeague, useNum } from "@/components/game";
import { ReviewList } from "./Runner";

const mmss = (s: number) => Math.floor(s / 60) + ":" + String(Math.round(s % 60)).padStart(2, "0");

export default function GameResult() {
  const { t } = useT();
  const loc = useLocation(), isBattle = loc.pathname.startsWith("/battle");
  useTitle(t(isBattle ? "arn_res_t" : "cmp_res_t"));
  return isBattle ? <BattleResult /> : <CompResultPage />;
}

function Stat({ l, v, c }: { l: string; v: string; c?: string }) {
  return <div className="min-w-0 rounded-xl bg-surface/95 p-3 text-ink"><div className="text-[11px] font-semibold text-ink-2">{l}</div><div className={cn("font-display text-xl font-extrabold tabular-nums", c)}>{v}</div></div>;
}

function BattleResult() {
  const { t } = useT();
  const E = useEngine(), nav = useNavigate(), [sp] = useSearchParams(), lg = useLeague(), num = useNum();
  const b = battles(E).find((x) => x.id === sp.get("id"));
  if (!b || !b.items.length) return <EmptyState icon={<Swords />} title={t("arn_res_none")} action={<Button asChild><Link to="/battle">{t("arn_back")}</Link></Button>} />;
  const rs = b.you > b.them ? "win" : b.you < b.them ? "loss" : "draw", r = rating(E);
  const c = b.items.filter((id) => b.ans[id] === BANK[id].answer).length;
  return (
    <div className="grid gap-6">
      <Link to="/battle" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-green-ink"><ArrowLeft className="size-4" aria-hidden />{t("arn_back")}</Link>
      <section className={cn("relative overflow-hidden rounded-[24px] p-6 text-white sm:p-8", rs === "loss" ? "bg-[linear-gradient(120deg,#3B4A43,#5A6B63)]" : "bg-[linear-gradient(120deg,#06452F,#078443)]")}>
        <p className="text-sm font-bold uppercase tracking-wide text-white/80">{t("arn_res_t")}</p>
        <h1 className="mt-1 font-display text-4xl font-extrabold text-white">{t("arn_big_" + rs)}</h1>
        <p className="mt-2 font-display text-2xl font-bold tabular-nums">{t("gm_you")} {b.you} – {b.them} {t("arn_bot")}</p>
        <div className="mt-5 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-4">
          <Stat l={t("correct")} v={String(c)} c="text-green-ink" />
          <Stat l={t("arn_acc")} v={Math.round((c / b.items.length) * 100) + "%"} />
          <Stat l={t("arn_time")} v={mmss(b.dur)} />
          <Stat l={t("arn_c_dr")} v={b.ranked ? (b.dr > 0 ? "+" : "") + b.dr : t("arn_unranked")} c={b.dr > 0 ? "text-green-ink" : b.dr < 0 ? "text-err" : ""} />
        </div>
        <p className="mt-3 text-sm text-white/85">{b.ranked ? t("arn_res_rating", { r: num(r), l: lg(r).name }) : t("arn_res_unranked")}</p>
        {rs !== "loss" && <GMascot name="victory" className="absolute bottom-0 right-4 h-36 w-auto max-md:hidden" />}
      </section>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => nav(`/battle/play?fmt=${b.fmt}&sub=${b.sub}&r=${r}`)}><RefreshCw />{t("arn_again")}</Button>
        <Button variant="outline" asChild><Link to="/battle">{t("arn_back")}</Link></Button>
      </div>
      <section className="grid gap-3">
        <h2 className="font-display text-xl font-extrabold">{t("gm_review_t")}</h2>
        <p className="text-sm text-ink-2">{t("arn_res_review_d")}</p>
        <ReviewList items={b.items} ans={b.ans} />
      </section>
    </div>
  );
}

/** A plain certificate as an SVG file the student can save or print. */
export function certificate(o: { name: string; title: string; date: string; score: string; heading: string; awarded: string; note: string }) {
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="990" viewBox="0 0 1400 990">
<rect width="1400" height="990" fill="#FFFDF7"/><rect x="30" y="30" width="1340" height="930" fill="none" stroke="#06452F" stroke-width="10"/>
<rect x="56" y="56" width="1288" height="878" fill="none" stroke="#E5A927" stroke-width="3"/>
<text x="700" y="190" text-anchor="middle" font-family="Georgia,serif" font-size="40" fill="#078443" letter-spacing="6">SAT1600</text>
<text x="700" y="290" text-anchor="middle" font-family="Georgia,serif" font-size="68" font-weight="bold" fill="#06452F">${esc(o.heading)}</text>
<text x="700" y="380" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" fill="#68766F">${esc(o.awarded)}</text>
<text x="700" y="480" text-anchor="middle" font-family="Georgia,serif" font-size="64" fill="#14231C">${esc(o.name)}</text>
<line x1="380" y1="510" x2="1020" y2="510" stroke="#DCEAE1" stroke-width="3"/>
<text x="700" y="590" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="bold" fill="#06452F">${esc(o.title)}</text>
<text x="700" y="650" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" fill="#14231C">${esc(o.score)}</text>
<text x="700" y="705" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" fill="#68766F">${esc(o.date)}</text>
<circle cx="700" cy="805" r="52" fill="#E5A927"/><circle cx="700" cy="805" r="40" fill="none" stroke="#fff" stroke-width="3"/>
<text x="700" y="905" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" fill="#68766F">${esc(o.note)}</text></svg>`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  a.download = "SAT1600-certificate.svg"; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export function useCertificate() {
  const { t, l3, date } = useT();
  const E = useEngine(), num = useNum();
  return (r: CompResult) => {
    const c = competitions().find((x) => x.id === r.id); if (!c) return;
    certificate({ name: E.user().name || t("student"), title: l3(c.title), date: date(r.at), heading: t("cmp_cert_h"), awarded: t("cmp_cert_awarded"),
      score: t("cmp_cert_score", { s: num(r.score), a: Math.round(r.acc * 100) }), note: t("cmp_cert_note") + (r.sample ? " · " + t("gm_sample") : "") });
  };
}

function CompResultPage() {
  const { t, l3, date } = useT();
  const E = useEngine(), [sp] = useSearchParams(), num = useNum(), cert = useCertificate();
  const key = sp.get("key") || "", r = compState(E).done[key], c = r && competitions().find((x) => x.id === r.id);
  if (!r || !c) return <EmptyState icon={<Trophy />} title={t("cmp_res_none")} action={<Button asChild><Link to="/competitions">{t("cmp_back")}</Link></Button>} />;
  const n = r.items.length, ok = r.items.filter((id) => r.ans[id] === BANK[id]?.answer).length;
  return (
    <div className="grid gap-6">
      <Link to="/competitions" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-green-ink"><ArrowLeft className="size-4" aria-hidden />{t("cmp_back")}</Link>
      <section className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(120deg,#06452F,#0B6B43)] p-6 text-white sm:p-8">
        <p className="text-sm font-bold uppercase tracking-wide text-[#F4CE62]">{t("cmp_res_t")}</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">{l3(c.title)}</h1>
        <p className="mt-1 text-white/80">{date(r.at)}</p>
        <div className="mt-5 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-4">
          <Stat l={t("cmp_score")} v={num(r.score)} />
          <Stat l={t("arn_acc")} v={Math.round(r.acc * 100) + "%"} />
          <Stat l={t("correct")} v={n ? `${ok}/${n}` : "–"} c="text-green-ink" />
          <Stat l={t("cmp_rank")} v={r.rank ? "#" + num(r.rank) : "–"} />
        </div>
        <p className="mt-3 max-w-2xl text-sm text-white/85">{t("cmp_res_note")} {r.rank ? "" : t("cmp_rank_later")}</p>
        <GMascot name="cert" className="absolute bottom-0 right-4 h-40 w-auto max-md:hidden" />
      </section>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => cert(r)}><Download />{t("cmp_cert_dl")}</Button>
        <Button variant="outline" asChild><Link to="/competitions"><Award />{t("cmp_back")}</Link></Button>
      </div>
      {n > 0 && (
        <section className="grid gap-3">
          <h2 className="font-display text-xl font-extrabold">{t("gm_review_t")}</h2>
          <ReviewList items={r.items} ans={r.ans} />
        </section>
      )}
    </div>
  );
}
