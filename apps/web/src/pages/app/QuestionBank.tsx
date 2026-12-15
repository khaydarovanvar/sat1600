/* Question Bank: every active question in the server bank, sorted by section, domain and skill.
 * Filtering, search and paging run on the server; answers never reach the browser before the student answers. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRight, BookOpen, Calculator, ChevronDown, ChevronLeft, ChevronRight, ImageIcon, Layers, Loader2, LogIn, RotateCcw, Search, Shuffle } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { bankBrowse, bankErr, bankPick, bankTopics, domainLabel, saveSet, type BankFilter, type BankItem, type QStatus, type Sec, type Topic, resetTally } from "@/lib/bank";
import type { Diff } from "@/lib/mocks";
import { EmptyState, Note, PageHeader } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export default function QuestionBank() {
  const { t } = useT();
  useTitle(t("nav_bank"));
  const { session, ready } = useCloud();
  if (cloudOn && !ready) return <div className="grid place-items-center py-16"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (!cloudOn || !session || isSample()) {
    return (
      <>
        <PageHeader title={t("nav_bank")} sub={t("qb_s0")} mascot="thumbs" />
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

const ANY = "_any";
const PAGE = 20;
const diffKey = (d: Diff | null) => (d === "hard" ? "diff_h" : d === "medium" ? "diff_m" : "diff_e");

function Bank() {
  const { t } = useT();
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const section: Sec = sp.get("sec") === "rw" ? "rw" : "math";
  const domain = sp.get("domain") ?? "", skill = sp.get("skill") ?? "";
  const difficulty = (sp.get("diff") ?? "") as Diff | "", status = (sp.get("status") ?? "") as QStatus | "";
  const page = Math.max(0, +(sp.get("page") ?? 0) || 0);
  const hide = sp.get("hide") === "1";
  const [q, setQ] = useState(sp.get("q") ?? "");
  const set = (p: Record<string, string | null>, keepPage = false) => {
    const n = new URLSearchParams(sp);
    for (const [k, v] of Object.entries(p)) { if (v) n.set(k, v); else n.delete(k); }
    if (!keepPage) n.delete("page");
    setSp(n, { replace: true });
  };

  // debounce typing into the URL
  useEffect(() => {
    const h = window.setTimeout(() => { if ((sp.get("q") ?? "") !== q.trim()) set({ q: q.trim() || null }); }, 350);
    return () => window.clearTimeout(h);
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  const [topics, setTopics] = useState<Topic[] | null>(null), [inTests, setInTests] = useState(0), [terr, setTerr] = useState("");
  useEffect(() => {
    setTerr("");
    bankTopics(hide).then((r) => { setTopics(r.topics); setInTests(r.inTests); }, (e) => setTerr(bankErr(e)));
  }, [hide]);

  const filter: BankFilter = useMemo(() => ({ section, domain, skill, difficulty, status, q: sp.get("q") ?? "", hide }), [section, domain, skill, difficulty, status, sp, hide]);
  const [data, setData] = useState<{ total: number; rows: BankItem[] } | null>(null), [err, setErr] = useState(""), [loading, setLoading] = useState(true);
  const seq = useRef(0);
  const load = () => {
    const my = ++seq.current; setLoading(true); setErr("");
    bankBrowse({ ...filter, limit: PAGE, offset: page * PAGE }).then(
      (r) => { if (my === seq.current) { setData(r); setLoading(false); } },
      (e) => { if (my === seq.current) { setErr(bankErr(e)); setLoading(false); } });
  };
  useEffect(load, [filter, page]); // eslint-disable-line react-hooks/exhaustive-deps

  // topic tree for the current section
  const tree = useMemo(() => {
    const m = new Map<string, Topic[]>();
    for (const x of topics ?? []) if (x.section === section) m.set(x.domain, [...(m.get(x.domain) ?? []), x]);
    return [...m.entries()].map(([d, skills]) => ({ d, skills, n: skills.reduce((a, s) => a + s.n, 0), done: skills.reduce((a, s) => a + s.done, 0) }));
  }, [topics, section]);
  const secTotal = (s: Sec) => (topics ?? []).filter((x) => x.section === s).reduce((a, x) => a + x.n, 0);
  const allTotal = (topics ?? []).reduce((a, x) => a + x.n, 0);
  const [open, setOpen] = useState<string | null>(domain || null);
  useEffect(() => { if (domain) setOpen(domain); }, [domain]);

  const label = skill || (domain ? domainLabel(t, domain) : t(section === "math" ? "math" : "rw_long"));
  const openQ = (r: BankItem) => {
    resetTally();                       // a new set starts its own streak and tally
    saveSet({ ids: (data?.rows ?? []).map((x) => x.id), label, back: "/question-bank?" + sp.toString() });
    nav(`/question-bank/q/${encodeURIComponent(r.id)}`);
  };
  const [picking, setPicking] = useState(false);
  const practise = async () => {
    if (picking) return; setPicking(true);
    try {
      const ids = await bankPick(filter, 10);
      if (!ids.length) { toast(t("none_match")); return; }
      resetTally();
      saveSet({ ids, label, back: "/question-bank?" + sp.toString() });
      nav(`/question-bank/q/${encodeURIComponent(ids[0])}`);
    } catch (e) { toast.error(t("qb_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); } finally { setPicking(false); }
  };
  const total = data?.total ?? 0, pages = Math.max(1, Math.ceil(total / PAGE));
  const reset = () => { setQ(""); setSp(new URLSearchParams(section === "rw" ? { sec: "rw" } : {}), { replace: true }); };

  return (
    <>
      <PageHeader title={t("nav_bank")} sub={topics ? t("qb_s", { n: allTotal.toLocaleString() }) : t("qb_s0")} mascot="thumbs" />

      <div role="tablist" aria-label={t("nav_bank")} className="flex flex-wrap gap-2">
        {(["math", "rw"] as const).map((s) => (
          <button key={s} role="tab" aria-selected={section === s} onClick={() => { setSp(new URLSearchParams(s === "rw" ? { sec: "rw" } : {}), { replace: true }); setQ(""); setOpen(null); }}
            className={cn("flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-bold transition [&_svg]:size-4", section === s ? "border-green bg-green text-white" : "border-line bg-surface hover:border-green/50")}>
            {s === "math" ? <Calculator /> : <BookOpen />}{t(s === "math" ? "math" : "rw_long")}
            {topics && <span className={cn("rounded-full px-2 text-xs", section === s ? "bg-white/20" : "bg-mint text-green-ink")}>{secTotal(s).toLocaleString()}</span>}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
        {/* Topics */}
        <Card className="p-3 lg:sticky lg:top-[84px] lg:max-h-[calc(100dvh-110px)] lg:overflow-y-auto">
          <h2 className="px-2 pb-2 pt-1 font-display font-extrabold">{t("topic")}</h2>
          {terr ? <p className="px-2 text-sm text-err">{t("qb_err_" + terr, { defaultValue: t("mk_err_error") })}</p> : !topics ? (
            <div className="grid place-items-center py-8"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
          ) : (
            <ul className="grid gap-1 text-sm">
              <li>
                <button type="button" onClick={() => set({ domain: null, skill: null })} aria-current={!domain && !skill ? "true" : undefined}
                  className={cn("flex w-full items-center justify-between rounded-xl px-3 py-2 text-left font-semibold", !domain && !skill ? "bg-mint text-green-ink" : "hover:bg-canvas")}>
                  {t("all_topics")}<span className="tabular-nums text-ink-2">{secTotal(section).toLocaleString()}</span>
                </button>
              </li>
              {tree.map(({ d, skills, n, done }) => {
                const isOpen = open === d;
                return (
                  <li key={d}>
                    <div className={cn("flex items-center rounded-xl", domain === d && !skill ? "bg-mint text-green-ink" : "hover:bg-canvas")}>
                      <button type="button" className="min-w-0 flex-1 px-3 py-2 text-left" onClick={() => { set({ domain: d, skill: null }); setOpen(d); }} aria-current={domain === d && !skill ? "true" : undefined}>
                        <b className="block truncate">{domainLabel(t, d)}</b>
                        <span className="mt-1 flex items-center gap-2 text-xs text-ink-2">
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full bg-green" style={{ width: `${n ? (100 * done) / n : 0}%` }} /></span>
                          <span className="tabular-nums">{done}/{n}</span>
                        </span>
                      </button>
                      <button type="button" aria-expanded={isOpen} aria-label={domainLabel(t, d)} onClick={() => setOpen(isOpen ? null : d)} className="grid size-9 shrink-0 place-items-center rounded-lg hover:bg-mint">
                        <ChevronDown className={cn("size-4 transition", isOpen && "rotate-180")} />
                      </button>
                    </div>
                    {isOpen && (
                      <ul className="ml-3 mt-1 grid gap-0.5 border-l border-line pl-2">
                        {skills.map((s) => (
                          <li key={s.skill}>
                            <button type="button" onClick={() => set({ domain: d, skill: s.skill })} aria-current={skill === s.skill ? "true" : undefined}
                              className={cn("flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left", skill === s.skill ? "bg-mint font-semibold text-green-ink" : "text-ink-2 hover:bg-canvas hover:text-ink")}>
                              <span className="min-w-0">{s.skill || t("mk_other")}</span><span className="shrink-0 tabular-nums text-xs">{s.done ? `${s.done}/` : ""}{s.n}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        {/* Questions */}
        <Card className="min-w-0 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
              <Input type="search" aria-label={t("search")} placeholder={t("qb_search")} value={q} onChange={(e) => setQ(e.target.value)} className="h-11 pl-9" />
            </div>
            <Select value={difficulty || ANY} onValueChange={(v) => set({ diff: v === ANY ? null : v })}>
              <SelectTrigger aria-label={t("difficulty")} className="h-11 w-[150px]"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value={ANY}>{t("mk_all_levels")}</SelectItem><SelectItem value="easy">{t("diff_e")}</SelectItem><SelectItem value="medium">{t("diff_m")}</SelectItem><SelectItem value="hard">{t("diff_h")}</SelectItem></SelectContent>
            </Select>
            <Select value={status || ANY} onValueChange={(v) => set({ status: v === ANY ? null : v })}>
              <SelectTrigger aria-label={t("mk_f_status")} className="h-11 w-[160px]"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value={ANY}>{t("qb_all_status")}</SelectItem><SelectItem value="new">{t("st_new")}</SelectItem><SelectItem value="right">{t("st_ok")}</SelectItem><SelectItem value="wrong">{t("st_bad")}</SelectItem></SelectContent>
            </Select>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <Switch checked={hide} onCheckedChange={(v) => set({ hide: v ? "1" : null })} />
              <span>{t("qb_hide")}{inTests > 0 && <span className="text-ink-2"> · {t("qb_in_tests", { n: inTests.toLocaleString() })}</span>}</span>
            </label>
            <Button onClick={() => void practise()} disabled={picking || !total}>{picking ? <Loader2 className="animate-spin" /> : <Shuffle />}{t("qb_practise10")}</Button>
          </div>

          <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-line pt-3">
            <h2 className="min-w-0 truncate font-display text-lg font-extrabold">{label}</h2>
            {data && <span className="shrink-0 text-sm text-ink-2">{t("qb_n", { n: total.toLocaleString() })}</span>}
          </div>

          {err ? (
            <EmptyState icon={<Layers />} title={t("qb_err_t")} desc={t("qb_err_" + err, { defaultValue: t("mk_err_error") })} action={<Button variant="outline" onClick={load}><RotateCcw />{t("retry_t")}</Button>} />
          ) : loading && !data ? (
            <div className="grid place-items-center py-16"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>
          ) : !data || !data.rows.length ? (
            <EmptyState icon={<Search />} title={t("mk_empty_t")} desc={t("none_match")} action={<Button variant="outline" onClick={reset}><RotateCcw />{t("mk_reset")}</Button>} />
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
    </>
  );
}
