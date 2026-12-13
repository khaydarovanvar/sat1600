/* G-02 Competitions. The schedule and participant counts are labelled samples; registration,
 * the live Daily Practice Sprint, your results and certificates are real and saved on this device. */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Award, BookOpen, Calculator as CalcIcon, CalendarDays, CheckCircle2, ClipboardList, Clock, Download, FileText, Gift, Info, Medal,
  Radio, Search, ShieldCheck, Sparkles, Trophy, UserRound, Users, Zap,
} from "lucide-react";
import { compState, compStatus, competitions, doneFor, register, resultKey, XP, type Comp, type CompResult } from "@sat1600/shared";
import { useNow, useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { GameHero, GMascot, HeroStat, MoreWays, SampleTag, SectionHead, useNum } from "@/components/game";
import { useCertificate } from "./GameResult";

type Tab = "all" | "upcoming" | "live" | "completed" | "mine";
const DAYMS = 864e5;

function Art({ c, className }: { c: Comp; className?: string }) {
  const base = "relative grid place-items-center overflow-hidden rounded-xl text-white [&>svg]:size-10";
  if (c.art === "math") return <div className={cn(base, "bg-[linear-gradient(135deg,#078443,#06452F)]", className)}><span aria-hidden className="absolute inset-0 select-none p-2 font-mono text-[11px] leading-5 text-white/25">x²+3x−4=0 · f(x)=2x+1 · √(a²+b²) · y=mx+b · π r²</span><CalcIcon className="relative" /></div>;
  if (c.art === "rw") return <div className={cn(base, "bg-[linear-gradient(135deg,#7C4DDB,#4B2A9E)]", className)}><BookOpen /></div>;
  if (c.art === "team") return <div className={cn(base, "bg-[linear-gradient(135deg,#0B6B43,#14231C)]", className)}><Users /></div>;
  if (c.art === "live") return <div className={cn(base, "bg-[linear-gradient(135deg,#E5A927,#078443)]", className)}><Zap /></div>;
  return <div className={cn(base, "bg-[linear-gradient(135deg,#F4CE62,#C58B12)]", className)}><Trophy /></div>;
}

export default function Competitions() {
  const { t, l3, date } = useT();
  useTitle(t("cmp_t"));
  const E = useEngine(), num = useNum(), nav = useNavigate(), cert = useCertificate();
  const now = useNow(30000);
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useState("");
  const [fSub, setFSub] = useState("any"), [fType, setFType] = useState("any"), [fDiff, setFDiff] = useState("any"), [fDate, setFDate] = useState("any");
  const [detail, setDetail] = useState<Comp | null>(null);
  const [rules, setRules] = useState(false);
  const S = compState(E), list = competitions(now);
  const st = (c: Comp) => compStatus(c, now);
  const subName = (s: string) => t(s === "math" ? "math" : s === "rw" ? "rw_long" : "cmp_both");
  const featured = list.find((c) => c.featured)!;
  const active = list.filter((c) => st(c) !== "completed").length;
  const myDone = Object.values(S.done);

  const reg = (c: Comp, on: boolean) => {
    try { register(E, c.id, on); toast.success(t(on ? "cmp_reg_ok" : "cmp_wd_ok", { n: l3(c.title) })); }
    catch { toast.error(t("cmp_reg_closed")); }
  };
  const days = (ms: number) => Math.max(0, Math.ceil(ms / DAYMS));
  const when = (c: Comp) => {
    const s = st(c);
    if (s === "upcoming") { const d = days(c.start - now); return d <= 1 ? t("cmp_starts_soon", { t: date(c.start, { hour: "numeric", minute: "2-digit" }) }) : t("cmp_starts_in", { n: d }); }
    if (s === "live") { const m = Math.max(0, Math.round((c.end - now) / 60000)); return t("cmp_ends_in", { h: Math.floor(m / 60), m: m % 60 }); }
    return t("cmp_ended");
  };
  const range = (c: Comp) => (new Date(c.start).toDateString() === new Date(c.end).toDateString() ? date(c.start) : `${date(c.start, { month: "long", day: "numeric" })} – ${date(c.end)}`);

  const match = (c: Comp) => {
    const s = st(c), mine = !!S.reg[c.id] || !!doneFor(S, c);
    if (tab === "upcoming" && s !== "upcoming") return false;
    if (tab === "live" && s !== "live") return false;
    if (tab === "completed" && s !== "completed") return false;
    if (tab === "mine" && !mine) return false;
    if (q && !l3(c.title).toLowerCase().includes(q.toLowerCase())) return false;
    if (fSub !== "any" && c.sub !== fSub) return false;
    if (fType !== "any" && c.fmt !== fType) return false;
    if (fDiff !== "any" && c.diff !== fDiff) return false;
    if (fDate === "week" && !(c.start < now + 7 * DAYMS && c.end > now)) return false;
    if (fDate === "month" && !(c.start < now + 30 * DAYMS && c.end > now)) return false;
    if (fDate === "past" && s !== "completed") return false;
    return true;
  };
  const filtered = tab !== "all" || q || [fSub, fType, fDiff, fDate].some((x) => x !== "any");

  const regBtn = (c: Comp, size?: "sm" | "lg") => {
    const s = st(c), done = doneFor(S, c);
    if (done) return <Button size={size} variant="outline" asChild><Link to={`/competitions/result?key=${encodeURIComponent(resultKey(c, done.at))}`}>{t("cmp_view_res")}</Link></Button>;
    if (c.fmt === "team") return <Button size={size} variant="outline" disabled>{t("cmp_team_soon")}</Button>;
    if (s === "live") return <Button size={size} onClick={() => nav(`/competitions/play?id=${c.id}`)}><Radio />{t("cmp_join")}</Button>;
    if (s === "completed") return <Button size={size} variant="outline" onClick={() => setDetail(c)}>{t("cmp_details")}</Button>;
    return S.reg[c.id] ? <Button size={size} variant="secondary" onClick={() => setDetail(c)}><CheckCircle2 />{t("cmp_registered")}</Button>
      : <Button size={size} onClick={() => reg(c, true)}>{t("cmp_register")}</Button>;
  };

  const meta = (c: Comp) => (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
      <li className="flex items-center gap-1.5"><BookOpen className="size-4 shrink-0 text-green-ink" aria-hidden />{subName(c.sub)}</li>
      <li className="flex items-center gap-1.5"><ClipboardList className="size-4 shrink-0 text-green-ink" aria-hidden />{t("cmp_q", { n: c.q })}</li>
      <li className="flex items-center gap-1.5"><Clock className="size-4 shrink-0 text-green-ink" aria-hidden />{t("cmp_min", { n: c.min })}</li>
      <li className="flex items-center gap-1.5"><Sparkles className="size-4 shrink-0 text-green-ink" aria-hidden />{t("cmp_d_" + c.diff)}</li>
      <li className="flex items-center gap-1.5">{c.fmt === "team" ? <Users className="size-4 shrink-0 text-green-ink" aria-hidden /> : <UserRound className="size-4 shrink-0 text-green-ink" aria-hidden />}{c.fmt === "team" ? t("cmp_team_of", { a: c.teamSize![0], b: c.teamSize![1] }) : t("cmp_individual")}</li>
      <li className="flex items-center gap-1.5"><CalendarDays className="size-4 shrink-0 text-green-ink" aria-hidden />{date(c.start, { month: "short", day: "numeric", year: "numeric" })}</li>
    </ul>
  );
  const card = (c: Comp) => (
    <Card key={c.id} className="flex min-w-0 flex-col gap-4 p-4 sm:flex-row">
      <Art c={c} className="h-28 shrink-0 sm:h-auto sm:w-32" />
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2"><b className="font-display text-[17px] leading-tight">{l3(c.title)}</b>{badge(c)}</div>
        {meta(c)}
        <div className="mt-auto flex flex-wrap items-center gap-2">{regBtn(c, "sm")}<Button size="sm" variant="ghost" onClick={() => setDetail(c)}>{t("cmp_details")}</Button><span className="ml-auto text-xs font-semibold text-ink-2">{when(c)}</span></div>
      </div>
    </Card>
  );
  const badge = (c: Comp) => {
    const s = st(c);
    return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold", s === "live" ? "bg-err-bg text-err" : s === "upcoming" ? "bg-mint text-green-ink" : "bg-chip text-ink-2")}>
      {s === "live" && <span className="size-1.5 rounded-full bg-err" aria-hidden />}{t("cmp_s_" + s)}</span>;
  };

  const upcoming = list.filter((c) => st(c) === "upcoming" && !c.featured);
  const live = list.filter((c) => st(c) === "live");
  const past = list.filter((c) => st(c) === "completed" && !c.rolling);
  const mine = list.filter((c) => S.reg[c.id] || doneFor(S, c) || (c.rolling && myDone.some((d) => d.id === c.id)));
  const fs = st(featured), fReg = !!S.reg[featured.id];

  return (
    <div className="grid gap-7 [&>*]:min-w-0">
      <GameHero title={t("cmp_t")} sub={t("cmp_sub")} desc={t("cmp_desc")} mascot="cup"
        stats={<>
          <HeroStat icon={<Trophy />} gold label={t("cmp_active")} value={num(active)} />
          <HeroStat icon={<Users />} label={t("cmp_registered_students")} value={num(featured.parts)} sub={<SampleTag />} />
          <HeroStat icon={<CheckCircle2 />} label={t("cmp_completed")} value={num(myDone.length)} sub={t("cmp_completed_you")} />
        </>} />

      <div className="flex items-start gap-2.5 rounded-xl border border-mint-2 bg-mint px-4 py-3 text-sm"><Info className="mt-0.5 size-4 shrink-0 text-green-ink" aria-hidden /><span>{t("cmp_note")}</span></div>

      <Card className="grid gap-4 p-4 sm:p-5">
        <div role="tablist" aria-label={t("cmp_t")} className="flex flex-wrap gap-1.5 border-b border-line pb-3">
          {(["all", "upcoming", "live", "completed", "mine"] as Tab[]).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} type="button" onClick={() => setTab(k)}
              className={cn("rounded-full px-4 py-2 text-sm font-semibold", tab === k ? "bg-green text-white" : "text-ink hover:bg-mint")}>{t("cmp_tab_" + k)}</button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))]">
          <label className="relative sm:col-span-2 lg:col-span-1"><span className="sr-only">{t("cmp_search")}</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("cmp_search")} className="pl-9" /></label>
          {([["cmp_f_sub", fSub, setFSub, ["any", "math", "rw", "both"]], ["cmp_f_type", fType, setFType, ["any", "individual", "team"]], ["cmp_f_diff", fDiff, setFDiff, ["any", "mixed", "advanced"]], ["cmp_f_date", fDate, setFDate, ["any", "week", "month", "past"]]] as const).map(([k, v, set, opts]) => (
            <label key={k} className="grid min-w-0 gap-1 text-xs font-semibold text-ink-2">{t(k)}
              <select value={v} onChange={(e) => set(e.target.value)} className="h-11 w-full min-w-0 rounded-xl border border-line-2 bg-surface px-3 text-sm font-normal text-ink">
                {opts.map((o) => <option key={o} value={o}>{t(`${k}_${o}`)}</option>)}
              </select></label>
          ))}
        </div>
      </Card>

      {filtered ? (
        <section className="grid gap-4">
          <SectionHead title={t("cmp_results_n", { n: list.filter(match).length })} right={<Button variant="ghost" size="sm" onClick={() => { setTab("all"); setQ(""); setFSub("any"); setFType("any"); setFDiff("any"); setFDate("any"); }}>{t("cmp_clear")}</Button>} />
          {list.filter(match).length ? <div className="grid gap-4 lg:grid-cols-2">{list.filter(match).map(card)}</div>
            : <Card className="p-8 text-center text-sm text-ink-2">{t("cmp_none")}</Card>}
        </section>
      ) : (
        <>
          {/* Featured */}
          <section className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(115deg,#04331F_0%,#06452F_45%,#0B6B43_100%)] p-6 text-white shadow-[0_18px_40px_rgba(6,69,47,.22)] sm:p-8">
            <div aria-hidden className="pointer-events-none absolute -right-10 top-0 size-[380px] rounded-full bg-[radial-gradient(circle,rgba(244,206,98,.35),transparent_65%)]" />
            <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] [&>*]:min-w-0">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4CE62] px-3 py-1 text-xs font-extrabold text-deep"><Trophy className="size-3.5" aria-hidden />{t("cmp_featured")}</span>
                <h2 className="mt-3 font-display text-[clamp(26px,3vw,38px)] font-extrabold leading-tight text-white">{l3(featured.title)}</h2>
                <p className="mt-1 text-[#BFEBD0]">{t("cmp_feat_d")}</p>
                <dl className="mt-5 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  {[["cmp_k_type", t("cmp_intl_ind")], ["cmp_k_sub", t("cmp_both_full")], ["cmp_k_q", String(featured.q)], ["cmp_k_dur", t("cmp_min", { n: featured.min })],
                    ["cmp_k_fmt", t("cmp_sat_style")], ["cmp_k_parts", num(featured.parts) + " · " + t("gm_sample")], ["cmp_k_dates", range(featured)], ["cmp_k_reg", t(fs === "completed" ? "cmp_reg_closed_s" : "cmp_reg_open")]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 border-b border-white/15 pb-2"><dt className="text-white/70">{t(k)}</dt><dd className="text-right font-semibold">{v}</dd></div>
                  ))}
                </dl>
                <p className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 font-display text-lg font-extrabold"><Clock className="size-5 text-[#F4CE62]" aria-hidden />{when(featured)}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {fs === "completed" ? null : fReg ? <Button size="lg" variant="secondary" onClick={() => setDetail(featured)}><CheckCircle2 />{t("cmp_registered")}</Button>
                    : <Button size="lg" className="bg-[#F4CE62] text-deep hover:bg-[#EFC24A]" onClick={() => reg(featured, true)}>{t("cmp_register_now")}</Button>}
                  {fs === "live" && <Button size="lg" onClick={() => nav(`/competitions/play?id=${featured.id}`)}><Radio />{t("cmp_join")}</Button>}
                  <Button size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white" onClick={() => setDetail(featured)}>{t("cmp_view_details")}</Button>
                </div>
                <button type="button" onClick={() => setRules(true)} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4CE62] underline-offset-4 hover:underline"><FileText className="size-4" aria-hidden />{t("cmp_rules_official")}</button>
              </div>
              <div className="relative hidden min-h-[300px] lg:block">
                <GMascot name="flag" className="absolute bottom-[-32px] right-0 h-[330px] w-auto" />
              </div>
            </div>
          </section>

          {upcoming.length > 0 && (
            <section className="grid gap-4">
              <SectionHead title={t("cmp_upcoming_t")} right={<SampleTag />} />
              <div className="grid gap-4 lg:grid-cols-2">{upcoming.map(card)}</div>
            </section>
          )}

          <section className="grid gap-4">
            <SectionHead title={t("cmp_live_t")} />
            {live.filter((c) => !c.featured).map((c) => {
              const done = doneFor(S, c);
              return (
                <Card key={c.id} className="flex flex-col gap-4 border-2 border-err-line p-5 md:flex-row md:items-center">
                  <Art c={c} className="h-24 shrink-0 md:w-28" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">{badge(c)}<b className="font-display text-lg">{l3(c.title)}</b></div>
                    <div className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2 lg:grid-cols-4">
                      <span><span className="text-ink-2">{t("cmp_k_sub")}: </span>{subName(c.sub)}</span>
                      <span><span className="text-ink-2">{t("cmp_left")}: </span><b>{when(c)}</b></span>
                      <span><span className="text-ink-2">{t("cmp_k_parts")}: </span>{num(c.parts)} <SampleTag /></span>
                      <span><span className="text-ink-2">{t("cmp_elig")}: </span>{t("cmp_elig_all")}</span>
                    </div>
                    <p className="mt-1 text-xs text-ink-2">{t("cmp_live_rules", { q: c.q, m: c.min })}</p>
                  </div>
                  {done ? <Button variant="outline" asChild><Link to={`/competitions/result?key=${encodeURIComponent(resultKey(c, done.at))}`}>{t("cmp_done_today")}</Link></Button>
                    : <Button size="lg" onClick={() => nav(`/competitions/play?id=${c.id}`)}><Radio />{t("cmp_join")}</Button>}
                </Card>
              );
            })}
          </section>

          <section className="grid gap-4">
            <SectionHead title={t("cmp_mine_t")} />
            <Card className="overflow-hidden">
              {!mine.length ? <p className="p-6 text-center text-sm text-ink-2">{t("cmp_mine_empty")}</p> : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-sm">
                    <thead><tr className="border-b border-line bg-canvas text-left text-xs font-bold uppercase tracking-wide text-ink-2">
                      <th className="px-5 py-2.5">{t("cmp_c_comp")}</th><th className="py-2.5">{t("cmp_c_sub")}</th><th className="py-2.5">{t("cmp_c_date")}</th>
                      <th className="py-2.5">{t("cmp_c_reg")}</th><th className="py-2.5">{t("cmp_c_status")}</th><th className="px-5 py-2.5 text-right">{t("cmp_c_action")}</th>
                    </tr></thead>
                    <tbody>
                      {mine.map((c) => {
                        const s = st(c), d = doneFor(S, c) || (c.rolling ? myDone.filter((x) => x.id === c.id).sort((a, b) => b.at - a.at)[0] : undefined);
                        const status = d ? "done" : s === "completed" ? "awaiting" : s;
                        return (
                          <tr key={c.id} className="border-b border-line/70 last:border-0">
                            <td className="px-5 py-3 font-semibold">{l3(c.title)}</td>
                            <td className="py-3">{subName(c.sub)}</td>
                            <td className="py-3 text-ink-2">{date(d ? d.at : c.start, { month: "short", day: "numeric" })}</td>
                            <td className="py-3"><span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-green-ink">{t("cmp_registered")}</span></td>
                            <td className="py-3"><span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", status === "done" ? "bg-gold-bg text-gold-ink" : status === "live" ? "bg-err-bg text-err" : "bg-chip text-ink-2")}>{t("cmp_st_" + status)}</span></td>
                            <td className="px-5 py-3 text-right">
                              <span className="inline-flex flex-wrap justify-end gap-1.5">
                                {d ? <Button size="sm" variant="outline" asChild><Link to={`/competitions/result?key=${encodeURIComponent(resultKey(c, d.at))}`}>{t("cmp_view_res")}</Link></Button>
                                  : s === "live" ? <Button size="sm" onClick={() => nav(`/competitions/play?id=${c.id}`)}>{t("cmp_join")}</Button>
                                  : <Button size="sm" variant="outline" onClick={() => setDetail(c)}>{t("cmp_details")}</Button>}
                                {s === "upcoming" && <Button size="sm" variant="ghost" onClick={() => reg(c, false)}>{t("cmp_withdraw")}</Button>}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </section>

          <section className="grid gap-4">
            <SectionHead title={t("cmp_past_t")} />
            <div className="grid gap-4 lg:grid-cols-3">
              {past.slice(0, 3).map((c) => {
                const r: CompResult | undefined = S.done[c.id];
                return (
                  <Card key={c.id} className="flex flex-col p-5">
                    <div className="flex items-start gap-3"><Art c={c} className="size-12 shrink-0 [&>svg]:size-6" /><div className="min-w-0"><b className="block leading-tight">{l3(c.title)}</b><span className="text-xs text-ink-2">{date(c.start)}</span></div></div>
                    {r ? (
                      <>
                        <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                          {[["cmp_rank", r.rank ? "#" + num(r.rank) : "–"], ["cmp_score", num(r.score)], ["arn_acc", Math.round(r.acc * 100) + "%"], ["cmp_xp", "+" + num(XP.comp)]].map(([k, v]) => (
                            <div key={k} className="rounded-xl bg-canvas p-2.5"><dt className="text-[11px] text-ink-2">{t(k)}</dt><dd className="font-display font-extrabold">{v}</dd></div>
                          ))}
                        </dl>
                        <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-gold-ink"><Medal className="size-4 text-gold" aria-hidden />{t("cmp_cert_ready")}{r.sample && <SampleTag className="ml-1" />}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {r.items.length ? <Button size="sm" variant="outline" asChild><Link to={`/competitions/result?key=${c.id}`}>{t("cmp_view_res")}</Link></Button> : null}
                          <Button size="sm" onClick={() => cert(r)}><Download />{t("cmp_cert_dl")}</Button>
                        </div>
                      </>
                    ) : <p className="mt-4 text-sm text-ink-2">{t("cmp_not_taken", { n: num(c.parts) })}</p>}
                  </Card>
                );
              })}
            </div>
          </section>

          <section className="relative overflow-hidden rounded-[24px] border border-warn-line bg-[linear-gradient(120deg,rgb(var(--c-gold-bg)),rgb(var(--c-surface)))] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
              <div>
                <h2 className="font-display text-[22px] font-extrabold">{t("cmp_rewards_t")}</h2>
                <p className="mt-1 text-sm text-ink-2">{t("cmp_rewards_d")}</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {([["cert", <FileText />, true], ["xp", <Zap />, true], ["trophy", <Trophy />, false], ["medal", <Medal />, false], ["outfit", <Gift />, false], ["deco", <Award />, false]] as const).map(([k, icon, now]) => (
                    <li key={k} className="flex items-start gap-3 rounded-xl border border-line bg-surface p-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#F7D774,#C58B12)] text-white [&_svg]:size-5">{icon}</span>
                      <span className="min-w-0"><b className="block text-sm">{t("cmp_rw_" + k)}</b><span className="text-xs text-ink-2">{now ? t("cmp_rw_now") : t("soon")}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
              <GMascot name="cert" className="mx-auto h-56 w-auto self-end max-lg:hidden" />
            </div>
          </section>

          <section className="grid gap-4">
            <SectionHead title={t("cmp_how_t")} right={<Button variant="link" className="h-auto p-0" onClick={() => setRules(true)}><ShieldCheck />{t("cmp_rules")}</Button>} />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((k) => (
                <li key={k} className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                  <span className="font-display text-3xl font-extrabold text-green/30">0{k}</span>
                  <b className="mt-1 block font-display text-lg">{t("cmp_how_" + k)}</b>
                  <p className="mt-1 text-sm text-ink-2">{t("cmp_how_" + k + "_d")}</p>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      <MoreWays />

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-w-lg">
          {detail && (<>
            <DialogTitle>{l3(detail.title)}</DialogTitle>
            <DialogDescription>{range(detail)} · {when(detail)}</DialogDescription>
            {meta(detail)}
            <p className="text-sm text-ink-2">{t("cmp_detail_parts", { n: num(detail.parts) })} {detail.fmt === "team" && t("cmp_team_note")}</p>
            <DialogFooter className="gap-2">
              <Button variant="ghost" onClick={() => setRules(true)}>{t("cmp_rules")}</Button>
              {st(detail) === "upcoming" && detail.fmt !== "team" && (S.reg[detail.id]
                ? <Button variant="outline" onClick={() => { reg(detail, false); setDetail(null); }}>{t("cmp_withdraw")}</Button>
                : <Button onClick={() => { reg(detail, true); setDetail(null); }}>{t("cmp_register")}</Button>)}
              {st(detail) === "live" && !doneFor(S, detail) && <Button onClick={() => nav(`/competitions/play?id=${detail.id}`)}>{t("cmp_join")}</Button>}
            </DialogFooter>
          </>)}
        </DialogContent>
      </Dialog>
      <Dialog open={rules} onOpenChange={setRules}>
        <DialogContent className="max-w-lg">
          <DialogTitle>{t("cmp_rules_t")}</DialogTitle>
          <DialogDescription>{t("cmp_rules_d")}</DialogDescription>
          <ol className="grid list-decimal gap-2 pl-5 text-sm">{[1, 2, 3, 4, 5, 6, 7].map((k) => <li key={k}>{t("cmp_rule_" + k)}</li>)}</ol>
          <DialogFooter><Button onClick={() => setRules(false)}>{t("close")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
