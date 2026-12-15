/* SAT Question Bank: pick a section and its topics, narrow the questions, then build a practice
 * session. Every count comes from the server (0012–0015) and answers never reach the browser
 * before the student answers. The session runs in the existing bank practice page — there is no
 * second practice engine here. Layout follows the "Question Bank" design (three columns). */
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowRight, BookOpen, Bookmark, Calculator, Check, CheckCircle2, ChevronDown, ChevronRight, ClipboardCheck, Clock,
  Flag, FolderOpen, Gauge, Layers, ListChecks, ListOrdered, Loader2, LogIn, Network, Play, Star, Target, Timer, Zap,
} from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { bankCount, bankErr, bankPick, bankTopics, domainLabel, saveSet, type BankFilter, type QStatus, type QType, type Sec, type TopicsResult, type Topic } from "@/lib/bank";
import type { Diff } from "@/lib/mocks";
import { Note, PageHeader } from "@/components/common";
import { RMascot } from "@/components/reaction";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export default function QuestionBank() {
  const { t } = useT();
  useTitle(t("qb_t"));
  const { session, ready } = useCloud();
  if (cloudOn && !ready) return <div className="grid place-items-center py-16"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (!cloudOn || !session || isSample()) {
    return (
      <>
        <PageHeader title={t("qb_t")} sub={t("qb_s0")} mascot="thumbs" />
        <Note className="items-center">
          <LogIn className="size-4 shrink-0 text-green-ink" /><span className="flex-1">{t("qb_signin")}</span>
          {cloudOn && <Button asChild size="sm"><Link to="/login">{t("signin")}</Link></Button>}
        </Note>
        <Button asChild variant="outline" className="w-fit"><Link to="/practice?view=bank">{t("qb_samples")}<ArrowRight /></Link></Button>
      </>
    );
  }
  return <Bank />;
}

const MINS_PER_Q = 1.2;
const SIZES = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100];
/** "All" in the size list: every matching question, up to the server's 2000 per set. */
const ALL = 0, MAX_SET = 2000;
const diffKey = (d: Diff | "") => (d === "hard" ? "diff_h" : d === "medium" ? "diff_m" : d === "easy" ? "diff_e" : "mk_all_levels");
const DOT: Record<string, string> = { easy: "bg-[#2FA35B]", medium: "bg-[#F2B233]", hard: "bg-[#E5484D]", "": "bg-green" };
/** One skill inside one domain. */
const keyOf = (x: Topic) => x.domain + "\u0000" + x.skill;
const num = (n: number) => n.toLocaleString();

function Bank() {
  const { t } = useT();
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const section: Sec = sp.get("sec") === "math" ? "math" : "rw";
  const savedTab = sp.get("src") === "saved";
  const go = (p: Record<string, string | null>) => {
    const n = new URLSearchParams(sp);
    for (const [k, v] of Object.entries(p)) { if (v) n.set(k, v); else n.delete(k); }
    setSp(n, { replace: true });
  };

  // ---- the student's choices (kept in the page; the URL holds only section and tab) ----
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [difficulty, setDiff] = useState<Diff | "">("");
  const [qtype, setQtype] = useState<QType | "">("");
  const [status, setStatus] = useState<QStatus | "">("");
  const [skill, setSkill] = useState("");
  const [marked, setMarked] = useState<"" | "yes" | "no">("");
  const [source, setSource] = useState("");
  const [hide, setHide] = useState(false);
  const [size, setSize] = useState(20);
  const [timed, setTimed] = useState(true);
  const [range, setRange] = useState<[number, number]>([1, 1]);

  const [data, setData] = useState<TopicsResult | null>(null), [terr, setTerr] = useState("");
  useEffect(() => { setTerr(""); bankTopics(hide).then(setData, (e) => setTerr(bankErr(e))); }, [hide]);
  const topics = data?.topics ?? null;

  // a new section starts clean
  const pickSection = (s: Sec) => {
    setSel(new Set()); setOpen(new Set()); setSkill(""); setSource("");
    go({ sec: s === "math" ? "math" : null });
  };

  const tree = useMemo(() => {
    const m = new Map<string, Topic[]>();
    for (const x of topics ?? []) if (x.section === section) m.set(x.domain, [...(m.get(x.domain) ?? []), x]);
    return [...m.entries()].map(([d, skills]) => ({ d, skills, n: skills.reduce((a, s) => a + s.n, 0) }));
  }, [topics, section]);
  const secTotal = (s: Sec) => (topics ?? []).filter((x) => x.section === s).reduce((a, x) => a + x.n, 0);
  const allTotal = (topics ?? []).reduce((a, x) => a + x.n, 0);

  // the topics in play: the ticked ones, or the whole section when none is ticked
  const inPlay = useMemo(() => (topics ?? []).filter((x) => x.section === section && (!sel.size || sel.has(keyOf(x)))), [topics, section, sel]);
  const sum = (f: (x: Topic) => number) => inPlay.reduce((a, x) => a + f(x), 0);
  const rangeCounts: Record<string, number> = { "": sum((x) => x.n), new: sum((x) => x.n - x.done), wrong: sum((x) => x.done - x.right), saved: sum((x) => x.saved) };
  const skillOpts = useMemo(() => [...new Set(inPlay.map((x) => x.skill).filter(Boolean))].sort(), [inPlay]);
  useEffect(() => { if (skill && !skillOpts.includes(skill)) setSkill(""); }, [skillOpts, skill]);
  const sources = useMemo(() => (data?.sources ?? []).filter((s) => s.section === section), [data, section]);

  const skills = skill ? [skill] : sel.size ? inPlay.map((x) => x.skill) : undefined;
  const effStatus: QStatus | "" = savedTab ? "saved" : status;
  const filter: BankFilter = useMemo(() => ({ section, skills, difficulty, qtype, status: effStatus, marked, source, hide }),
    [section, skills?.join("\u0001"), difficulty, qtype, effStatus, marked, source, hide]); // eslint-disable-line react-hooks/exhaustive-deps

  // live count of matching questions (one small request after the student stops clicking)
  const [avail, setAvail] = useState<number | null>(null), [counting, setCounting] = useState(false);
  useEffect(() => {
    if (!topics) return;
    let gone = false; setCounting(true);
    const h = window.setTimeout(() => {
      bankCount(filter).then((n) => { if (!gone) { setAvail(n); setRange([1, Math.max(1, n)]); setCounting(false); } },
        (e) => { if (!gone) { setCounting(false); toast.error(t("qb_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); } });
    }, 250);
    return () => { gone = true; window.clearTimeout(h); };
  }, [filter, topics]); // eslint-disable-line react-hooks/exhaustive-deps

  const n = avail ?? 0;
  const inRange = n ? range[1] - range[0] + 1 : 0;
  const willBe = Math.min(size === ALL ? MAX_SET : size, inRange);
  const mins = Math.max(1, Math.round(willBe * MINS_PER_Q));
  const secName = t(section === "math" ? "math" : "rw_long");
  const pickedDomains = tree.filter((d) => d.skills.some((s) => sel.has(keyOf(s)))).map((d) => domainLabel(t, d.d));
  const topicName = skill || (pickedDomains.length === 1 ? pickedDomains[0] : pickedDomains.length ? t("qb_n_topics", { n: pickedDomains.length }) : t("qb_all_topics"));

  const [picking, setPicking] = useState(false);
  const start = async () => {
    if (picking || !willBe) return; setPicking(true);
    try {
      const ids = await bankPick({ ...filter, from: range[0], to: range[1] }, willBe);
      if (!ids.length) { toast(t("none_match")); return; }
      saveSet({
        ids, label: topicName, back: "/question-bank?" + sp.toString(), section, topic: topicName,
        ...(timed ? { timed: true, mins: Math.max(1, Math.round(ids.length * MINS_PER_Q)), at: Date.now() } : {}),
      });
      nav(`/question-bank/q/${encodeURIComponent(ids[0])}`);
    } catch (e) { toast.error(t("qb_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); } finally { setPicking(false); }
  };

  const toggleSkill = (k: string) => setSel((o) => { const x = new Set(o); x.has(k) ? x.delete(k) : x.add(k); return x; });
  const toggleDomain = (ks: string[]) => setSel((o) => { const x = new Set(o); const all = ks.every((k) => x.has(k)); for (const k of ks) all ? x.delete(k) : x.add(k); return x; });
  const toggleOpen = (d: string) => setOpen((o) => { const x = new Set(o); x.has(d) ? x.delete(d) : x.add(d); return x; });

  const card = "min-w-0 rounded-[22px] border border-line bg-surface p-5 shadow-[0_8px_28px_rgba(6,69,47,.06)] max-sm:p-4";
  const h2 = "flex items-center gap-2.5 font-display text-[19px] font-extrabold";
  const label = "mb-2 text-[15px] font-bold";
  const chip = (on: boolean) => cn("flex min-h-[46px] min-w-0 items-center justify-center gap-1.5 rounded-xl border px-2 py-1.5 text-center text-[13px] font-semibold leading-tight transition",
    on ? "border-green bg-mint text-green-ink shadow-[inset_0_0_0_1px_#078443]" : "border-line bg-surface text-ink hover:border-green/50");

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
      {/* ---------- hero ---------- */}
      <section className="relative mt-6 rounded-[26px] bg-[linear-gradient(100deg,#06452F_0%,#0B6B43_45%,#078443_70%,#06452F_100%)] px-8 py-7 text-white shadow-[0_14px_36px_rgba(6,69,47,.22)] max-sm:mt-0 max-sm:px-5 max-sm:py-5">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1 lg:max-w-[46%]">
            <h1 className="font-display text-[clamp(30px,3.6vw,52px)] font-extrabold leading-[1.05] text-white">{t("qb_t")}</h1>
            <p className="mt-3 max-w-[470px] text-[15px] leading-relaxed text-white/90 max-sm:text-sm">{t("qb_hero_s3", { n: topics ? num(allTotal) : "…" })}</p>
          </div>
          <RMascot name="read" w={420} h={430} className="pointer-events-none -my-12 h-[200px] w-auto shrink-0 drop-shadow-[0_12px_18px_rgba(0,0,0,.25)] max-xl:h-[170px] max-xl:hidden" />
          <ul className="ml-auto grid shrink-0 grid-cols-3 divide-x divide-white/25 max-xl:hidden">
            {[{ i: <Target />, l: t("qb_f_q", { n: topics ? num(allTotal) : "…" }) }, { i: <Layers />, l: t("qb_f_filters") }, { i: <Zap />, l: t("qb_f_build") }].map((x) => (
              <li key={x.l} className="flex w-[132px] flex-col items-center gap-2 px-3 text-center text-[14px] font-semibold leading-tight [&_svg]:size-10 [&_svg]:stroke-[1.6]">{x.i}<span>{x.l}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- source tabs ---------- */}
      <div role="tablist" aria-label={t("qb_src")} className="flex w-full gap-1 rounded-2xl sm:w-fit border border-line bg-surface p-1 shadow-[0_4px_14px_rgba(6,69,47,.06)]">
        {[{ v: false, l: t("qb_t"), i: <Layers /> }, { v: true, l: t("qb_src_saved"), i: <Bookmark /> }].map((s) => (
          <button key={String(s.v)} role="tab" aria-selected={savedTab === s.v} onClick={() => go({ src: s.v ? "saved" : null })}
            className={cn("flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-bold transition sm:min-w-[220px] max-sm:px-3 max-sm:text-sm [&_svg]:size-5",
              savedTab === s.v ? "bg-gradient-to-r from-[#0B6B43] to-green text-white shadow" : "text-ink hover:bg-canvas")}>
            {s.i}<span className="truncate">{s.l}</span>
          </button>
        ))}
      </div>

      {terr && <Note tone="warn">{t("qb_err_" + terr, { defaultValue: t("mk_err_error") })}</Note>}

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 pb-24 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.4fr)] xl:pb-0 min-[1380px]:grid-cols-[minmax(0,1.12fr)_minmax(0,1.45fr)_minmax(0,0.9fr)]">
        {/* ---------- select domain ---------- */}
        <section aria-labelledby="qb-dom" className={cn(card, "flex flex-col")}>
          <h2 id="qb-dom" className={h2}><BookOpen className="size-6 text-green-ink" />{t("qb_sel_domain")}</h2>
          <div className="mt-4 grid gap-2.5 [&>*]:min-w-0">
            {([["rw", <BookOpen key="b" />, "rw_long"], ["math", <Calculator key="c" />, "math"]] as const).map(([s, icon, lk]) => {
              const on = section === s;
              return (
                <button key={s} type="button" aria-pressed={on} onClick={() => pickSection(s)}
                  className={cn("flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition", on ? "border-green bg-mint/70" : "border-line hover:border-green/40")}>
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl [&_svg]:size-[22px]", on ? "bg-surface text-green-ink" : "bg-[#E8F1FB] text-[#2F6FE4] dark:bg-[#1d2c44] dark:text-[#8fb4ff]")}>{icon}</span>
                  <b className="min-w-0 flex-1 truncate text-[15px]">{t(lk)}</b>
                  <span className={cn("shrink-0 rounded-lg px-1.5 py-0.5 text-[14px] tabular-nums", on ? "bg-surface font-semibold" : "text-ink-2")}>{topics ? num(secTotal(s)) : "—"}</span>
                  {on ? <CheckCircle2 className="size-6 shrink-0 fill-green text-white" /> : <span className="size-6 shrink-0 rounded-full border-2 border-line" />}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-baseline justify-between gap-2">
            <h3 className="font-display text-[16px] font-extrabold">{t("qb_sec_topics", { s: secName })}</h3>
            <span className="text-[15px] tabular-nums text-ink-2">{topics ? num(secTotal(section)) : ""}</span>
          </div>
          {!topics ? (
            <div className="grid place-items-center py-10"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
          ) : (
            <ul className="mt-2 grid gap-1 [&>*]:min-w-0">
              {tree.map(({ d, skills: sk, n: dn }) => {
                const keys = sk.map(keyOf), picked = keys.filter((k) => sel.has(k)).length, all = picked === keys.length && keys.length > 0;
                const isOpen = open.has(d);
                return (
                  <li key={d} className={cn("rounded-xl", picked > 0 && "bg-mint/60")}>
                    <div className="flex min-w-0 items-center gap-3 px-2 py-2">
                      <button type="button" role="checkbox" aria-checked={all ? "true" : picked ? "mixed" : "false"} aria-label={domainLabel(t, d)} onClick={() => toggleDomain(keys)}
                        className={cn("grid size-[22px] shrink-0 place-items-center rounded-md border-2 transition", all ? "border-green bg-green text-white" : picked ? "border-green bg-surface" : "border-[#C9D6CE] bg-surface")}>
                        {all ? <Check className="size-4" strokeWidth={3} /> : picked ? <span className="h-0.5 w-2.5 rounded bg-green" /> : null}
                      </button>
                      <button type="button" onClick={() => toggleOpen(d)} aria-expanded={isOpen} className="flex min-w-0 flex-1 items-center gap-2 text-left">
                        <span className="min-w-0 flex-1 truncate text-[14.5px] font-medium">{domainLabel(t, d)}</span>
                        <span className="shrink-0 text-[14px] tabular-nums text-ink-2">{num(dn)}</span>
                        <ChevronRight className={cn("size-4 shrink-0 text-ink-2 transition", isOpen && "rotate-90")} />
                      </button>
                    </div>
                    {isOpen && (
                      <ul className="grid gap-0.5 pb-2 pl-9 pr-2 [&>*]:min-w-0">
                        {sk.map((s) => {
                          const k = keyOf(s), on = sel.has(k);
                          return (
                            <li key={k}>
                              <button type="button" role="checkbox" aria-checked={on} onClick={() => toggleSkill(k)}
                                className={cn("flex w-full min-w-0 items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-left text-[13.5px]", on ? "font-semibold text-green-ink" : "hover:bg-canvas")}>
                                <span className={cn("grid size-[18px] shrink-0 place-items-center rounded border-2", on ? "border-green bg-green text-white" : "border-[#C9D6CE] bg-surface")}>{on && <Check className="size-3" strokeWidth={3} />}</span>
                                <span className="min-w-0 flex-1 truncate">{s.skill || t("mk_other")}</span>
                                <span className="shrink-0 tabular-nums text-xs text-ink-2">{num(s.n)}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          <img src={`${import.meta.env.BASE_URL}assets/qb-books.webp`} alt="" width={380} height={128} loading="lazy"
            className="mx-auto mt-auto w-full max-w-[380px] select-none pt-4 max-xl:hidden" />
        </section>

        {/* ---------- choose questions ---------- */}
        <section aria-labelledby="qb-choose" className={card}>
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="qb-choose" className={cn(h2, "flex-1")}><Target className="size-6 text-green-ink" />{t("qb_choose")}</h2>
            <span className="flex items-center gap-1.5 rounded-full bg-mint px-3 py-1.5 text-[13.5px] font-semibold text-green-ink" aria-live="polite">
              {counting ? <Loader2 className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />}{t("qb_selected", { n: num(willBe) })}
            </span>
          </div>

          <fieldset className="mt-4">
            <legend className={label}>{t("qb_range")}</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {([["", "qb_r_all", null], ["new", "qb_r_unused", null], ["wrong", "qb_r_mist", <Target key="t" className="size-4 shrink-0 text-[#E5484D]" />], ["saved", "qb_r_book", <Star key="s" className="size-4 shrink-0 fill-gold text-gold" />]] as const).map(([v, k, ic]) => {
                const on = savedTab ? v === "saved" : status === v;
                return (
                  <button key={v || "all"} type="button" aria-pressed={on} disabled={savedTab} onClick={() => setStatus(v)} className={cn(chip(on), savedTab && !on && "opacity-50")}>
                    {ic}<span>{t(k)}<br /><span className="tabular-nums text-ink-2">({topics ? num(rangeCounts[v] ?? 0) : "…"})</span></span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-4">
            <legend className={label}>{t("difficulty")}</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(["", "easy", "medium", "hard"] as const).map((v) => (
                <button key={v || "all"} type="button" aria-pressed={difficulty === v} onClick={() => setDiff(v)} className={chip(difficulty === v)}>
                  {v && <span className={cn("size-2.5 rounded-full", DOT[v])} />}{t(diffKey(v))}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-4">
            <legend className={label}>{t("qb_numbers")}</legend>
            <RangePicker max={Math.max(1, n)} value={range} onChange={setRange} disabled={!n} />
          </fieldset>

          <h3 className="mb-2.5 mt-5 flex items-center gap-2 text-[15px] font-bold"><Network className="size-5 text-green-ink" />{t("qb_addl")}</h3>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <Pick icon={<ListChecks />} label={t("qb_qtype")} value={qtype} onChange={(v) => setQtype(v as QType | "")}
              opts={[["", t("qb_type_all_t")], ["mc", t("qb_type_mc")], ["spr", t("qb_type_spr")]]} />
            <Pick icon={<CheckCircle2 />} label={t("qb_ans_status")} value={savedTab ? "" : ["", "done", "new", "right", "wrong"].includes(status) ? status : ""} disabled={savedTab}
              onChange={(v) => setStatus(v as QStatus | "")}
              opts={[["", t("qb_as_all")], ["done", t("qb_as_solved")], ["new", t("qb_as_unsolved")], ["right", t("qb_as_right")], ["wrong", t("qb_as_wrong")]]} />
            <Pick icon={<Zap />} label={t("qb_skill")} value={skill} onChange={setSkill}
              opts={[["", t("qb_all_skills")], ...skillOpts.map((s) => [s, s] as [string, string])]} />
            <Pick icon={<Flag />} label={t("qb_marked")} value={marked} onChange={(v) => setMarked(v as "" | "yes" | "no")}
              opts={[["", t("qb_mk_all")], ["yes", t("qb_mk_yes", { n: num(data?.marked ?? 0) })], ["no", t("qb_mk_no")]]} />
            <Pick icon={<Layers />} label={t("qb_source")} value={source} onChange={setSource}
              opts={[["", t("qb_src_all")], ...sources.map((s) => [s.source, `${t("qb_srcv_" + s.source.toLowerCase().replace(/[^a-z]/g, ""), { defaultValue: s.source })} (${num(s.n)})`] as [string, string])]} />
            <Pick icon={<FolderOpen />} label={t("qb_lists")} value={savedTab || status === "saved" ? "saved" : ""} disabled={savedTab}
              onChange={(v) => setStatus(v === "saved" ? "saved" : "")}
              opts={[["", t("qb_mk_all")], ["saved", t("qb_l_saved")]]} />
          </div>
          <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-[13px] text-ink-2">
            <Switch checked={hide} onCheckedChange={setHide} />
            <span>{t("qb_hide")}{(data?.inTests ?? 0) > 0 && <> · {t("qb_in_tests", { n: num(data?.inTests ?? 0) })}</>}</span>
          </label>
          {avail === 0 && !counting && <Note tone="warn" className="mt-3 text-sm">{savedTab ? t("qb_saved_empty") : t("none_match")}</Note>}
        </section>

        {/* ---------- build your practice ---------- */}
        <section aria-labelledby="qb-build" className={cn(card, "xl:col-span-2 min-[1380px]:sticky min-[1380px]:top-[84px] min-[1380px]:col-span-1")}>
          <h2 id="qb-build" className={h2}><Layers className="size-6 text-green-ink" />{t("qb_build")}</h2>
          <div className="mt-4 flex items-start gap-3.5 rounded-2xl bg-[linear-gradient(120deg,#FFF6E2,#FFF9EF)] p-4 ring-1 ring-[#F3E3BC] dark:bg-none dark:bg-gold-bg dark:ring-gold/30">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl border-2 border-green-ink/80 bg-surface text-green-ink"><ClipboardCheck className="size-7" /></span>
            <span className="min-w-0"><b className="block text-[16px]">{t("qb_session")}</b><small className="block text-[13px] text-ink-2">{t("qb_session_s")}</small></span>
          </div>
          <dl className="mt-3 divide-y divide-line text-[14px]">
            <Row icon={<BookOpen />} k={t("qb_row_domain")} v={secName} />
            <Row icon={<ListOrdered />} k={t("qb_row_topics")} v={topicName} />
            <Row icon={<Gauge />} k={t("difficulty")} v={<span className="inline-flex items-center gap-1.5"><span className={cn("size-2 rounded-full", DOT[difficulty])} />{t(diffKey(difficulty))}</span>} />
            <div className="flex items-center gap-3 py-2.5">
              <dt className="flex min-w-0 flex-1 items-center gap-2.5 text-ink [&_svg]:size-[18px] [&_svg]:text-ink-2"><ListChecks /><label htmlFor="qb-size">{t("qb_row_n")}</label></dt>
              <dd className="relative">
                <select id="qb-size" value={size} onChange={(e) => setSize(+e.target.value)}
                  className="h-9 appearance-none rounded-lg border border-line bg-surface pl-3 pr-8 text-right font-bold tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-green">
                  {SIZES.filter((s) => s < inRange || s === size).map((s) => <option key={s} value={s}>{s}</option>)}
                  <option value={ALL}>{t("qb_size_all", { n: Math.min(inRange, MAX_SET) })}</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
              </dd>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-2.5">
              <dt className="flex shrink-0 items-center gap-2.5 [&_svg]:size-[18px] [&_svg]:text-ink-2"><Clock />{t("qb_row_mode")}</dt>
              <dd className="ml-auto flex gap-1.5" role="radiogroup" aria-label={t("qb_row_mode")}>
                {[{ v: true, i: <Timer />, l: t("qb_timed") }, { v: false, i: <Clock />, l: t("qb_untimed") }].map((m) => (
                  <button key={String(m.v)} type="button" role="radio" aria-checked={timed === m.v} onClick={() => setTimed(m.v)}
                    className={cn("flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold [&_svg]:size-4",
                      timed === m.v ? "border-green bg-mint text-green-ink shadow-[inset_0_0_0_1px_#078443]" : "border-line text-ink-2 hover:border-green/50")}>{m.i}{m.l}</button>
                ))}
              </dd>
            </div>
          </dl>
          {n > 0 && inRange < size && <p className="mt-1 text-[12.5px] text-warn-ink">{t("qb_only_avail", { n: num(inRange) })}</p>}
          <Button size="lg" disabled={picking || !willBe} onClick={() => void start()}
            className="mt-4 h-14 w-full rounded-2xl bg-gradient-to-r from-[#0B6B43] to-green text-[17px] shadow-[0_10px_22px_rgba(7,132,67,.3)]">
            {picking ? <Loader2 className="animate-spin" /> : <Play className="fill-current" />}{t("qb_start2")}<ArrowRight />
          </Button>
          <p className="mt-2 text-center text-[12.5px] text-ink-2">{t("qb_est", { n: mins })} · {t("qb_not_exam")}</p>
        </section>
      </div>

      {/* Phones: the start button stays on screen. */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 py-2.5 backdrop-blur [padding-bottom:calc(0.625rem+env(safe-area-inset-bottom))] xl:hidden">
        <div className="flex items-center gap-3">
          <span className="min-w-0 flex-1 text-sm">
            <b className="block truncate">{t("qb_selected", { n: num(willBe) })}</b>
            <small className="block text-ink-2">{t("qb_est", { n: mins })} · {timed ? t("qb_timed") : t("qb_untimed")}</small>
          </span>
          <Button disabled={picking || !willBe} onClick={() => void start()}>{picking ? <Loader2 className="animate-spin" /> : <Play className="fill-current" />}{t("qb_start_short")}</Button>
        </div>
      </div>
    </div>
  );
}

function Row({ icon, k, v }: { icon: React.ReactNode; k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <dt className="flex shrink-0 items-center gap-2.5 text-ink [&_svg]:size-[18px] [&_svg]:text-ink-2">{icon}{k}</dt>
      <dd className="min-w-0 flex-1 truncate text-right font-medium">{v}</dd>
    </div>
  );
}

/** A dropdown that looks like the design's filter box: icon, small label, current value. */
function Pick({ icon, label, value, opts, onChange, disabled }: {
  icon: React.ReactNode; label: string; value: string; opts: [string, string][]; onChange: (v: string) => void; disabled?: boolean;
}) {
  const cur = opts.find((o) => o[0] === value)?.[1] ?? opts[0]?.[1];
  return (
    <label className={cn("relative flex min-h-[52px] min-w-0 items-center gap-3 rounded-xl border border-line bg-surface px-3 py-1.5 transition focus-within:border-green focus-within:ring-2 focus-within:ring-green/25",
      disabled ? "opacity-55" : "hover:border-green/50", value && "border-green/60 bg-mint/40")}>
      <span className="text-green-ink [&_svg]:size-5">{icon}</span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-[13px] font-semibold">{label}</span>
        <span className="block truncate text-[13px] text-ink-2">{cur}</span>
      </span>
      <ChevronDown className="size-4 shrink-0 text-ink-2" />
      <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} aria-label={label}
        className="absolute inset-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed">
        {opts.map(([v, l]) => <option key={v || "all"} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

/** Question numbers from–to: two number boxes with a two-handle slider between them. */
function RangePicker({ max, value, onChange, disabled }: { max: number; value: [number, number]; onChange: (v: [number, number]) => void; disabled?: boolean }) {
  const { t } = useT();
  const [lo, hi] = value;
  const clamp = (x: number) => Math.min(max, Math.max(1, Math.round(x) || 1));
  const pct = (x: number) => (max <= 1 ? 0 : ((x - 1) / (max - 1)) * 100);
  const box = "h-11 w-[74px] shrink-0 rounded-xl border border-line bg-surface text-center text-[15px] tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-green disabled:opacity-50";
  const thumb = "qb-thumb absolute inset-0 w-full";
  return (
    <div className="flex items-center gap-3">
      <input type="number" inputMode="numeric" className={box} min={1} max={hi} value={lo} disabled={disabled} aria-label={t("qb_num_from")}
        onChange={(e) => onChange([Math.min(clamp(+e.target.value), hi), hi])} />
      <div className="relative h-[22px] min-w-0 flex-1">
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-line" />
        <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-green" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
        <input type="range" min={1} max={max} value={lo} disabled={disabled} aria-label={t("qb_num_from")} className={thumb}
          onChange={(e) => onChange([Math.min(+e.target.value, hi), hi])} />
        <input type="range" min={1} max={max} value={hi} disabled={disabled} aria-label={t("qb_num_to")} className={thumb}
          onChange={(e) => onChange([lo, Math.max(+e.target.value, lo)])} />
      </div>
      <input type="number" inputMode="numeric" className={box} min={lo} max={max} value={hi} disabled={disabled} aria-label={t("qb_num_to")}
        onChange={(e) => onChange([lo, Math.max(clamp(+e.target.value), lo)])} />
    </div>
  );
}
