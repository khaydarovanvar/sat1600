/* SAT Question Bank: pick a section, choose topics and skills, filter, then build a
 * practice set. Filtering, counts and paging all run on the server (0012–0014);
 * answers never reach the browser before the student answers. The set is handed to
 * the existing practice workspace — there is no second practice engine here. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRight, BookOpen, Bookmark, Calculator, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, ImageIcon, Layers, Loader2, LogIn, RotateCcw, Search, SlidersHorizontal, Timer } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { bankBrowse, bankErr, bankPick, bankTopics, domainLabel, saveSet, type BankFilter, type BankItem, type QStatus, type QType, type Sec, type Topic } from "@/lib/bank";
import type { Diff } from "@/lib/mocks";
import { EmptyState, Note, PageHeader } from "@/components/common";
import { RMascot, TIcon } from "@/components/reaction";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export default function QuestionBank() {
  const { t } = useT();
  useTitle(t("qb_hero_t"));
  const { session, ready } = useCloud();
  if (cloudOn && !ready) return <div className="grid place-items-center py-16"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (!cloudOn || !session || isSample()) {
    return (
      <>
        <PageHeader title={t("qb_hero_t")} sub={t("qb_s0")} mascot="thumbs" />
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

const PAGE = 20;
const MINS_PER_Q = 1.2;
const SIZES = [10, 20, 30, 40, 50];
const diffKey = (d: Diff | null) => (d === "hard" ? "diff_h" : d === "medium" ? "diff_m" : "diff_e");
/** One skill inside one domain. Skill names are unique in the SAT taxonomy, but the
 * domain keeps the key readable and safe if that ever changes. */
const keyOf = (x: Topic) => x.domain + "\u0000" + x.skill;

function Bank() {
  const { t } = useT();
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const section: Sec = sp.get("sec") === "rw" ? "rw" : "math";
  const saved = sp.get("src") === "saved";
  const page = Math.max(0, +(sp.get("page") ?? 0) || 0);
  const hide = sp.get("hide") === "1";
  const [q, setQ] = useState(sp.get("q") ?? "");
  const set = (p: Record<string, string | null>, keepPage = false) => {
    const n = new URLSearchParams(sp);
    for (const [k, v] of Object.entries(p)) { if (v) n.set(k, v); else n.delete(k); }
    if (!keepPage) n.delete("page");
    setSp(n, { replace: true });
  };
  // typing goes into the URL only after a pause, so the server is not asked on every key
  useEffect(() => {
    const h = window.setTimeout(() => { if ((sp.get("q") ?? "") !== q.trim()) set({ q: q.trim() || null }); }, 350);
    return () => window.clearTimeout(h);
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- builder state (not in the URL: it would get long) ----
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [difficulty, setDiff] = useState<Diff | "">("");
  const [qtype, setQtype] = useState<QType | "">("");
  const [status, setStatus] = useState<QStatus | "">("");
  const [size, setSize] = useState<number | "all">(10);
  const [timed, setTimed] = useState(false);
  const [more, setMore] = useState(false);

  const [topics, setTopics] = useState<Topic[] | null>(null), [inTests, setInTests] = useState(0), [terr, setTerr] = useState("");
  useEffect(() => {
    setTerr("");
    bankTopics(hide).then((r) => { setTopics(r.topics); setInTests(r.inTests); }, (e) => setTerr(bankErr(e)));
  }, [hide]);

  // topic tree for the chosen section
  const tree = useMemo(() => {
    const m = new Map<string, Topic[]>();
    for (const x of topics ?? []) if (x.section === section) m.set(x.domain, [...(m.get(x.domain) ?? []), x]);
    return [...m.entries()].map(([d, skills]) => ({
      d, skills,
      n: skills.reduce((a, s) => a + s.n, 0), done: skills.reduce((a, s) => a + s.done, 0),
    }));
  }, [topics, section]);
  const secTotal = (s: Sec) => (topics ?? []).filter((x) => x.section === s).reduce((a, x) => a + x.n, 0);
  const allTotal = (topics ?? []).reduce((a, x) => a + x.n, 0);
  const allSaved = (topics ?? []).reduce((a, x) => a + x.saved, 0);

  // counts for the chips: summed from the topic query, so changing a chip costs no request
  const picked = useMemo(() => (topics ?? []).filter((x) => x.section === section && (!sel.size || sel.has(keyOf(x)))), [topics, section, sel]);
  const sum = (f: (x: Topic) => number) => picked.reduce((a, x) => a + f(x), 0);
  const chipCounts = {
    "": sum((x) => x.n), new: sum((x) => x.n - x.done), done: sum((x) => x.done),
    wrong: sum((x) => x.done - x.right), saved: sum((x) => x.saved),
  } as Record<string, number>;
  const diffCounts = { "": sum((x) => x.n), easy: sum((x) => x.easy), medium: sum((x) => x.medium), hard: sum((x) => x.hard) } as Record<string, number>;
  const typeCounts = { "": sum((x) => x.n), mc: sum((x) => x.mc), spr: sum((x) => x.spr) } as Record<string, number>;

  const skills = useMemo(() => (topics ?? []).filter((x) => x.section === section && sel.has(keyOf(x))).map((x) => x.skill), [topics, section, sel]);
  const filter: BankFilter = useMemo(() => ({
    section, skills: skills.length ? skills : undefined,
    difficulty, qtype, status: saved ? "saved" : status, q: sp.get("q") ?? "", hide,
  }), [section, skills, difficulty, qtype, status, saved, sp, hide]);

  const [data, setData] = useState<{ total: number; rows: BankItem[] } | null>(null), [err, setErr] = useState(""), [loading, setLoading] = useState(true);
  const seq = useRef(0);
  const load = () => {
    const my = ++seq.current; setLoading(true); setErr("");
    bankBrowse({ ...filter, limit: PAGE, offset: page * PAGE }).then(
      (r) => { if (my === seq.current) { setData(r); setLoading(false); } },
      (e) => { if (my === seq.current) { setErr(bankErr(e)); setLoading(false); } });
  };
  useEffect(load, [filter, page]); // eslint-disable-line react-hooks/exhaustive-deps

  const total = data?.total ?? 0, pages = Math.max(1, Math.ceil(total / PAGE));
  const want = size === "all" ? Math.min(total, 100) : size;
  const willBe = Math.min(want, total);
  const mins = Math.max(1, Math.round(willBe * MINS_PER_Q));
  const label = sel.size === 1 ? (picked[0]?.skill || t(section === "math" ? "math" : "rw_long")) : t(section === "math" ? "math" : "rw_long");

  const openQ = (r: BankItem) => {
    saveSet({ ids: (data?.rows ?? []).map((x) => x.id), label, back: "/question-bank?" + sp.toString() });
    nav(`/question-bank/q/${encodeURIComponent(r.id)}`);
  };
  const [picking, setPicking] = useState(false);
  const startSet = async () => {
    if (picking || !total) return; setPicking(true);
    try {
      const ids = await bankPick(filter, want);
      if (!ids.length) { toast(t("none_match")); return; }
      saveSet({ ids, label, back: "/question-bank?" + sp.toString(), ...(timed ? { timed: true, mins: Math.max(1, Math.round(ids.length * MINS_PER_Q)), at: Date.now() } : {}) });
      nav(`/question-bank/q/${encodeURIComponent(ids[0])}`);
    } catch (e) { toast.error(t("qb_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); } finally { setPicking(false); }
  };
  const reset = () => { setQ(""); setSel(new Set()); setDiff(""); setQtype(""); setStatus(""); setSp(new URLSearchParams(section === "rw" ? { sec: "rw" } : {}), { replace: true }); };
  const toggleSkill = (k: string) => setSel((o) => { const n = new Set(o); n.has(k) ? n.delete(k) : n.add(k); return n; });
  const setDomain = (ks: string[], on: boolean) => setSel((o) => { const n = new Set(o); for (const k of ks) on ? n.add(k) : n.delete(k); return n; });

  const chip = (on: boolean, cls = "") => cn("flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition",
    on ? "border-green bg-mint text-green-ink" : "border-line bg-surface text-ink-2 hover:border-green/50", cls);
  const num = (n: number) => n.toLocaleString();

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-deep via-green-2 to-green px-7 py-6 text-white max-sm:px-5">
        <div className="flex flex-wrap items-center gap-5">
          <div className="min-w-[220px] flex-1">
            <h1 className="font-display text-[clamp(25px,3vw,38px)] font-extrabold leading-tight">{t("qb_hero_t")}</h1>
            <p className="mt-2 max-w-xl text-sm text-white/80">{t("qb_hero_s2")}</p>
          </div>
          <RMascot name="read" w={420} h={430} className="rx-float h-[132px] w-auto max-lg:h-[104px] max-sm:hidden" />
        </div>
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {[{ i: "question", v: allTotal, l: t("qb_stat_total") },
            { i: "calc", v: secTotal("math"), l: t("qb_stat_math") },
            { i: "passage", v: secTotal("rw"), l: t("qb_stat_rw") },
            { i: "mark", v: allSaved, l: t("qb_stat_saved") }].map((x) => (
            <li key={x.l} className="flex items-center gap-3 rounded-2xl bg-white/10 px-3.5 py-2.5">
              <TIcon name={x.i} size={30} />
              <span className="min-w-0"><b className="block font-display text-xl leading-tight">{topics ? num(x.v) : "—"}</b><small className="block truncate text-white/75">{x.l}</small></span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- source ---------- */}
      <div role="tablist" aria-label={t("qb_src")} className="flex flex-wrap gap-2">
        {[{ v: false, l: t("qb_src_bank"), i: <Layers /> }, { v: true, l: t("qb_src_saved"), i: <Bookmark /> }].map((s) => (
          <button key={String(s.v)} role="tab" aria-selected={saved === s.v} onClick={() => set({ src: s.v ? "saved" : null })}
            className={cn("flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-bold transition [&_svg]:size-4",
              saved === s.v ? "border-green bg-green text-white" : "border-line bg-surface hover:border-green/50")}>
            {s.i}{s.l}{s.v && topics && <span className={cn("rounded-full px-2 text-xs", saved ? "bg-white/20" : "bg-mint text-green-ink")}>{num(allSaved)}</span>}
          </button>
        ))}
      </div>

      {/* ---------- domain cards ---------- */}
      <section aria-label={t("qb_pick_domain")}>
        <h2 className="mb-2.5 font-display text-lg font-extrabold">{t("qb_pick_domain")}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {([["rw", "passage", "rw_long"], ["math", "calc", "math"]] as const).map(([s, icon, lk]) => {
            const on = section === s, n = secTotal(s);
            const done = (topics ?? []).filter((x) => x.section === s).reduce((a, x) => a + x.done, 0);
            return (
              <button key={s} type="button" aria-pressed={on} onClick={() => { setSel(new Set()); setSp(new URLSearchParams(s === "rw" ? { sec: "rw" } : {}), { replace: true }); setQ(""); }}
                className={cn("flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition", on ? "border-green bg-mint shadow-[0_6px_18px_rgba(7,132,67,.14)]" : "border-line bg-surface hover:border-green/50")}>
                <TIcon name={icon} size={46} />
                <span className="min-w-0 flex-1">
                  <b className="flex items-center gap-2 font-display text-base">{t(lk)}{on && <Check className="size-4 text-green-ink" />}</b>
                  <small className="block text-ink-2">{topics ? t("qb_n", { n: num(n) }) : "—"}</small>
                  {topics && n > 0 && (
                    <span className="mt-1.5 flex items-center gap-2 text-xs text-ink-2">
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full bg-green" style={{ width: `${(100 * done) / n}%` }} /></span>
                      <span className="tabular-nums">{num(done)}/{num(n)}</span>
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid items-start gap-5 pb-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:pb-0">
        <div className="grid min-w-0 gap-5">
          {/* ---------- topics ---------- */}
          <Card className="p-4">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><TIcon name="domain" size={22} />{t("qb_topics_t")}</h2>
              <span className="flex-1" />
              {sel.size > 0 && <Button variant="ghost" size="sm" onClick={() => setSel(new Set())}><RotateCcw />{t("qb_clear")}</Button>}
            </div>
            {terr ? <p className="text-sm text-err">{t("qb_err_" + terr, { defaultValue: t("mk_err_error") })}</p>
              : !topics ? <div className="grid place-items-center py-10"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
              : <ul className="grid min-w-0 gap-2.5">{tree.map(({ d, skills: sk, n, done }) => <DomainCard key={d} d={d} skills={sk} n={n} done={done} sel={sel} onSkill={toggleSkill} onDomain={setDomain} />)}</ul>}
          </Card>

          {/* ---------- filters ---------- */}
          <Card className="p-4">
            <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-extrabold"><SlidersHorizontal className="size-[22px] text-green-ink" />{t("qb_choose")}</h2>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
              <Input type="search" aria-label={t("search")} placeholder={t("qb_search")} value={q} onChange={(e) => setQ(e.target.value)} className="h-11 pl-9" />
            </div>

            <Group label={t("qb_status")}>
              {([["", "qb_st_all"], ["new", "qb_st_unused"], ["done", "qb_st_solved"], ["wrong", "qb_st_wrong"], ["saved", "qb_st_saved"]] as const).map(([v, k]) => (
                <button key={v || "all"} type="button" aria-pressed={!saved && status === v} disabled={saved} onClick={() => setStatus(v)} className={chip(!saved && status === v, saved ? "opacity-50" : "")}>
                  {t(k)}<span className="tabular-nums text-xs opacity-70">{num(chipCounts[v] ?? 0)}</span>
                </button>))}
            </Group>

            <Group label={t("difficulty")}>
              {([["", "mk_all_levels", ""], ["easy", "diff_e", "bg-green"], ["medium", "diff_m", "bg-warn-ink"], ["hard", "diff_h", "bg-err"]] as const).map(([v, k, dot]) => (
                <button key={v || "all"} type="button" aria-pressed={difficulty === v} onClick={() => setDiff(v)} className={chip(difficulty === v)}>
                  {dot && <span className={cn("size-2 rounded-full", dot)} />}{t(k)}<span className="tabular-nums text-xs opacity-70">{num(diffCounts[v] ?? 0)}</span>
                </button>))}
            </Group>

            <Group label={t("qb_qtype")}>
              {([["", "qb_type_all"], ["mc", "qb_type_mc"], ["spr", "qb_type_spr"]] as const).map(([v, k]) => (
                <button key={v || "all"} type="button" aria-pressed={qtype === v} onClick={() => setQtype(v)} className={chip(qtype === v)}>
                  {t(k)}<span className="tabular-nums text-xs opacity-70">{num(typeCounts[v] ?? 0)}</span>
                </button>))}
            </Group>

            <div className="mt-3 border-t border-line pt-3">
              <button type="button" aria-expanded={more} onClick={() => setMore(!more)} className="flex items-center gap-1.5 text-sm font-semibold text-green-ink">
                <ChevronDown className={cn("size-4 transition", more && "rotate-180")} />{t("qb_more_f")}
              </button>
              {more && (
                <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm">
                  <Switch checked={hide} onCheckedChange={(v) => set({ hide: v ? "1" : null })} />
                  <span>{t("qb_hide")}{inTests > 0 && <span className="text-ink-2"> · {t("qb_in_tests", { n: num(inTests) })}</span>}</span>
                </label>
              )}
            </div>
          </Card>

          {/* ---------- browse ---------- */}
          <Card className="min-w-0 p-4">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="min-w-0 truncate font-display text-lg font-extrabold">{t("qb_browse")}</h2>
              {data && <span className="shrink-0 text-sm text-ink-2">{t("qb_n", { n: num(total) })}</span>}
            </div>
            {err ? (
              <EmptyState icon={<Layers />} title={t("qb_err_t")} desc={t("qb_err_" + err, { defaultValue: t("mk_err_error") })} action={<Button variant="outline" onClick={load}><RotateCcw />{t("retry_t")}</Button>} />
            ) : loading && !data ? (
              <div className="grid place-items-center py-16"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>
            ) : !data || !data.rows.length ? (
              <EmptyState icon={<Search />} title={t("mk_empty_t")} desc={saved ? t("qb_saved_empty") : t("none_match")} action={<Button variant="outline" onClick={reset}><RotateCcw />{t("mk_reset")}</Button>} />
            ) : (
              <ul className={cn("mt-2 divide-y divide-line", loading && "opacity-60")}>
                {data.rows.map((r, i) => (
                  <li key={r.id}>
                    <button type="button" onClick={() => openQ(r)} className="flex w-full items-start gap-3 rounded-xl px-2 py-3 text-left hover:bg-canvas">
                      <span className="mt-0.5 w-8 shrink-0 text-right text-xs font-bold tabular-nums text-ink-2">{page * PAGE + i + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-1.5 text-xs">
                          <b className="text-sm">{r.skill || domainLabel(t, r.domain)}</b>
                          {r.difficulty && <Badge variant={r.difficulty === "hard" ? "err" : r.difficulty === "medium" ? "warn" : "default"}>{t(diffKey(r.difficulty))}</Badge>}
                          {r.qtype === "spr" && <Badge variant="outline">{t("ab_gridin")}</Badge>}
                          {r.figure && <ImageIcon className="size-3.5 text-ink-2" aria-label={t("qb_figure")} />}
                          {r.saved && <Bookmark className="size-3.5 fill-gold-ink text-gold-ink" aria-label={t("qb_src_saved")} />}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-sm text-ink-2">{r.preview}</span>
                      </span>
                      <Badge variant={r.status === "right" ? "default" : r.status === "wrong" ? "err" : "muted"} className="mt-0.5 shrink-0">{t(r.status === "right" ? "st_ok" : r.status === "wrong" ? "st_bad" : "st_new")}</Badge>
                      <ChevronRight className="mt-1 size-4 shrink-0 text-ink-2 max-sm:hidden" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {data && total > PAGE && (
              <nav aria-label={t("mk_pages")} className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3 text-sm">
                <Button variant="outline" size="sm" disabled={page === 0} onClick={() => set({ page: String(page - 1) }, true)}><ChevronLeft />{t("prev")}</Button>
                <span className="text-ink-2">{t("qb_page", { p: page + 1, n: pages })}</span>
                <Button variant="outline" size="sm" disabled={page >= pages - 1} onClick={() => set({ page: String(page + 1) }, true)}>{t("next")}<ChevronRight /></Button>
              </nav>
            )}
          </Card>
        </div>

        {/* Phones: a small bar that stays on screen, so the student never scrolls back up to start. */}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 py-2.5 backdrop-blur [padding-bottom:calc(0.625rem+env(safe-area-inset-bottom))] lg:hidden">
          <div className="flex items-center gap-3">
            <span className="min-w-0 flex-1 text-sm">
              <b className="block truncate">{t("qb_n", { n: num(willBe) })}</b>
              <small className="block text-ink-2">{t("qb_est", { n: mins })} · {timed ? t("qb_timed") : t("qb_untimed")}</small>
            </span>
            <Button disabled={picking || !total} onClick={() => void startSet()}>
              {picking ? <Loader2 className="animate-spin" /> : <ArrowRight />}{t("qb_start_set")}
            </Button>
          </div>
        </div>

        {/* ---------- build your practice ---------- */}
        <Card className="p-4 lg:sticky lg:top-[84px] max-lg:order-last">
          <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><TIcon name="info" size={22} />{t("qb_build")}</h2>
          <p className="mt-1 text-sm text-ink-2">{t("qb_build_s")}</p>

          <dl className="mt-4 grid gap-2 text-sm">
            <Row k={t("qb_src")} v={saved ? t("qb_src_saved") : t("qb_src_bank")} />
            <Row k={t("topic")} v={t(section === "math" ? "math" : "rw_long")} />
            <Row k={t("qb_sel_topics")} v={sel.size ? t("qb_n_topics", { n: sel.size }) : t("qb_none_sel")} />
            <Row k={t("difficulty")} v={difficulty ? t(diffKey(difficulty as Diff)) : t("mk_all_levels")} />
            <Row k={t("qb_qtype")} v={qtype === "mc" ? t("qb_type_mc") : qtype === "spr" ? t("qb_type_spr") : t("qb_type_all")} />
            <Row k={t("qb_avail")} v={num(total)} strong />
          </dl>

          <h3 className="mt-4 text-xs font-bold uppercase tracking-wide text-ink-2">{t("qb_volume")}</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SIZES.map((s) => <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)} className={chip(size === s, "px-2.5 py-1.5")}>{s}</button>)}
            <button type="button" aria-pressed={size === "all"} onClick={() => setSize("all")} className={chip(size === "all", "px-2.5 py-1.5")}>{t("qb_all_avail")}</button>
          </div>
          {total > 0 && willBe < want && <Note tone="warn" className="mt-2 text-sm">{t("qb_only_avail", { n: num(total) })}</Note>}

          <h3 className="mt-4 text-xs font-bold uppercase tracking-wide text-ink-2">{t("qb_mode")}</h3>
          <div className="mt-2 grid gap-1.5">
            {[{ v: false, i: <Clock className="size-4" />, l: t("qb_untimed"), d: t("qb_untimed_d") },
              { v: true, i: <Timer className="size-4" />, l: t("qb_timed"), d: t("qb_timed_d") }].map((m) => (
              <button key={String(m.v)} type="button" aria-pressed={timed === m.v} onClick={() => setTimed(m.v)}
                className={cn("flex items-start gap-2.5 rounded-xl border p-2.5 text-left", timed === m.v ? "border-green bg-mint" : "border-line hover:border-green/50")}>
                <span className="mt-0.5 text-green-ink">{m.i}</span>
                <span className="min-w-0"><b className="block text-sm">{m.l}</b><small className="block text-ink-2">{m.d}</small></span>
              </button>))}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-mint px-3 py-2 text-sm">
            <span className="font-semibold text-green-ink">{t("qb_selected", { n: num(willBe) })}</span>
            <span className="text-ink-2">{t("qb_est", { n: mins })}</span>
          </div>
          <Button size="lg" className="mt-3 w-full" disabled={picking || !total} onClick={() => void startSet()}>
            {picking ? <Loader2 className="animate-spin" /> : <ArrowRight />}{t("qb_start_set")}
          </Button>
          <p className="mt-2 text-xs text-ink-2">{t("qb_not_exam")}</p>
        </Card>
      </div>
    </>
  );
}

function Row({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return <div className="flex items-baseline justify-between gap-3 border-b border-line pb-1.5 last:border-0"><dt className="shrink-0 text-ink-2">{k}</dt><dd className={cn("min-w-0 truncate text-right", strong ? "font-display font-extrabold text-green-ink" : "font-semibold")}>{v}</dd></div>;
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset className="mt-4">
      <legend className="mb-2 text-xs font-bold uppercase tracking-wide text-ink-2">{label}</legend>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </fieldset>
  );
}

/** One SAT domain with its skills: tick the whole domain or single skills. */
function DomainCard({ d, skills, n, done, sel, onSkill, onDomain }: {
  d: string; skills: Topic[]; n: number; done: number; sel: Set<string>;
  onSkill: (k: string) => void; onDomain: (ks: string[], on: boolean) => void;
}) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const keys = skills.map(keyOf);
  const picked = keys.filter((k) => sel.has(k)).length;
  const all = picked === keys.length && keys.length > 0;
  const chosen = skills.filter((s) => sel.has(keyOf(s))).reduce((a, s) => a + s.n, 0);
  return (
    <li className={cn("min-w-0 rounded-2xl border", picked ? "border-green bg-mint/40" : "border-line")}>
      <div className="flex min-w-0 items-center gap-2 p-2.5">
        <button type="button" role="checkbox" aria-checked={all ? "true" : picked ? "mixed" : "false"} aria-label={domainLabel(t, d)}
          onClick={() => onDomain(keys, !all)}
          className={cn("grid size-6 shrink-0 place-items-center rounded-md border-2", all ? "border-green bg-green text-white" : picked ? "border-green bg-white text-green-ink" : "border-line bg-white")}>
          {all ? <Check className="size-4" /> : picked ? <span className="h-0.5 w-2.5 rounded bg-green" /> : null}
        </button>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex min-w-0 flex-1 items-center gap-2 text-left">
          <span className="min-w-0 flex-1">
            <b className="block truncate text-sm">{domainLabel(t, d)}</b>
            <span className="mt-1 flex min-w-0 items-center gap-2 text-xs text-ink-2">
              <span className="h-1.5 w-12 shrink-0 overflow-hidden rounded-full bg-line sm:w-16"><span className="block h-full bg-green" style={{ width: `${n ? (100 * done) / n : 0}%` }} /></span>
              <span className="shrink-0 tabular-nums">{done}/{n}</span>
              {picked > 0 && <Badge variant="gold" className="shrink-0">{chosen.toLocaleString()}</Badge>}
            </span>
          </span>
          <ChevronDown className={cn("size-4 shrink-0 text-ink-2 transition", open && "rotate-180")} />
        </button>
      </div>
      {open && (
        <div className="border-t border-line p-2.5">
          <div className="mb-2 flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => onDomain(keys, true)}>{t("qb_select_all")}</Button>
            <Button variant="ghost" size="sm" onClick={() => onDomain(keys, false)}>{t("qb_clear")}</Button>
          </div>
          <ul className="grid gap-0.5">
            {skills.map((s) => {
              const k = keyOf(s), on = sel.has(k);
              return (
                <li key={k}>
                  <button type="button" role="checkbox" aria-checked={on} onClick={() => onSkill(k)}
                    className={cn("flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm", on ? "bg-mint font-semibold text-green-ink" : "hover:bg-canvas")}>
                    <span className={cn("grid size-5 shrink-0 place-items-center rounded border-2", on ? "border-green bg-green text-white" : "border-line bg-white")}>{on && <Check className="size-3" />}</span>
                    <span className="min-w-0 flex-1 truncate">{s.skill || t("mk_other")}</span>
                    <span className="shrink-0 tabular-nums text-xs text-ink-2">{s.done ? `${s.done}/` : ""}{s.n}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
}
