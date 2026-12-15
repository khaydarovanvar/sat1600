/* SAT Mock Tests library. SAT only. Tests, counts, statuses and scores come from Supabase
 * (mock_list / mock_summary); search, filters, sorting and paging run on the server.
 * Visitors who aren't signed in keep the earlier sample lobby. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowRight, BarChart3, BookOpen, Brain, Calculator, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleDashed, Clock,
  FileText, Filter, LayoutGrid, Layers, List, Loader2, LogIn, MoreVertical, PauseCircle, PlayCircle, RotateCcw, Search, Star, Target, Trash2,
} from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { mockAbandon, mockErr, mockFav, mockList, mockMax, mockTitle, mockStart, mockSummary, type MockList, type MockMode, type MockRow, type MockSummary } from "@/lib/mocks";
import { MockModeDialog } from "@/components/MockModeDialog";
import { EmptyState, Mascot, Note } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Lobby from "./Lobby";

export default function MockLibrary() {
  const { t } = useT();
  const { session, ready } = useCloud();
  if (cloudOn && !ready) return <div className="grid place-items-center py-16"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (!cloudOn || !session || isSample()) {
    return (
      <>
        {cloudOn && (
          <Note className="items-center">
            <LogIn className="size-4 shrink-0 text-green-ink" /><span className="flex-1">{t("mk_signin_note")}</span>
            <Button asChild size="sm"><Link to="/login">{t("signin")}</Link></Button>
          </Note>
        )}
        <Lobby />
      </>
    );
  }
  return <Library />;
}

const TABS = [["", "mk_tab_all"], ["full", "mk_tab_full"], ["math", "mk_tab_math"], ["rw", "mk_tab_rw"]] as const;
const SORTS = ["position", "newest", "oldest", "popular", "shortest", "longest", "score", "recent"] as const;
const SIZES = [10, 20, 50];
type F = { kind: string; status: string; series: string; difficulty: string; duration: string; favorites: boolean };
const NOF: F = { kind: "", status: "", series: "", difficulty: "", duration: "", favorites: false };

function Library() {
  const { t, date } = useT();
  useTitle(t("mk_lib_t"));
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const tab = sp.get("tab") ?? "";
  const [q, setQ] = useState(""), [dq, setDq] = useState("");
  const [f, setF] = useState<F>(NOF), [sort, setSort] = useState<string>("position");
  const [size, setSize] = useState(10), [page, setPage] = useState(0);
  const [view, setView] = useState<"list" | "grid">(() => { try { return localStorage.getItem("sat1600.mockview") === "grid" ? "grid" : "list"; } catch { return "list"; } });
  const [showF, setShowF] = useState(false);
  const [data, setData] = useState<MockList | null>(null), [err, setErr] = useState(""), [loading, setLoading] = useState(true);
  const [sum, setSum] = useState<MockSummary | null>(null);
  const [pick, setPick] = useState<MockRow | null>(null), [starting, setStarting] = useState(false);
  const startLock = useRef(false);

  useEffect(() => { const h = setTimeout(() => setDq(q.trim()), 350); return () => clearTimeout(h); }, [q]);
  useEffect(() => { setPage(0); }, [dq, f, sort, size, tab]);
  const args = useMemo(() => ({ q: dq, ...f, kind: tab || f.kind, sort, limit: size, offset: page * size }), [dq, f, tab, sort, size, page]);
  const seq = useRef(0);
  const load = () => {
    const n = ++seq.current;
    setLoading(true); setErr("");
    mockList(args).then((d) => { if (n === seq.current) setData(d); }, (e) => { if (n === seq.current) setErr(mockErr(e)); })
      .finally(() => { if (n === seq.current) setLoading(false); });
  };
  useEffect(load, [args]); // eslint-disable-line react-hooks/exhaustive-deps
  const loadSum = () => { mockSummary().then(setSum, () => setSum(null)); };
  useEffect(loadSum, []);
  useEffect(() => { try { localStorage.setItem("sat1600.mockview", view); } catch { /* ignore */ } }, [view]);
  // "Retake" from a report opens the mode dialog for that test
  useEffect(() => {
    const rt = sp.get("retake");
    if (rt && /^[a-z0-9_-]{3,60}(~(math|rw))?$/.test(rt)) { setPick({ id: rt, title: "" } as MockRow); const n = new URLSearchParams(sp); n.delete("retake"); setSp(n, { replace: true }); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const setTab = (v: string) => { const n = new URLSearchParams(sp); if (v) n.set("tab", v); else n.delete("tab"); setSp(n, { replace: true }); };
  const nf = Object.entries(f).filter(([k, v]) => v && !(k === "kind" && tab)).length;
  const reset = () => { setF(NOF); setQ(""); setSort("position"); };

  const start = async (m: MockMode) => {
    if (!pick || startLock.current) return;
    startLock.current = true; setStarting(true);
    try {
      const s = await mockStart(pick.id, m);
      nav(`/mock/run/${s.id}`);
    } catch (e) { toast.error(t("mk_err_" + mockErr(e), { defaultValue: t("mk_err_error") })); }
    finally { startLock.current = false; setStarting(false); setPick(null); }
  };
  const fav = async (r: MockRow) => {
    const on = !r.favorite;
    setData((d) => d && { ...d, rows: d.rows.map((x) => (x.id === r.id ? { ...x, favorite: on } : x)) });
    try { await mockFav(r.id, on); } catch (e) {
      setData((d) => d && { ...d, rows: d.rows.map((x) => (x.id === r.id ? { ...x, favorite: !on } : x)) });
      toast.error(t("mk_err_" + mockErr(e), { defaultValue: t("mk_err_error") }));
    }
  };
  const abandon = async (r: MockRow) => {
    if (!r.openId || !window.confirm(t("mk_abandon_q"))) return;
    try { await mockAbandon(r.openId); load(); loadSum(); } catch (e) { toast.error(t("mk_err_" + mockErr(e), { defaultValue: t("mk_err_error") })); }
  };

  const total = data?.total ?? 0, pages = Math.max(1, Math.ceil(total / size));
  const hm = (m: number) => (m >= 60 ? t("hm", { h: Math.floor(m / 60), m: m % 60 }) : t("h_only", { m }));

  const Filters = (
    <div className="grid gap-4 text-sm">
      <FGroup title={t("mk_f_type")}>
        {!tab && <Radio name="kind" v={f.kind} set={(v) => setF({ ...f, kind: v })} opts={[["", t("all")], ["full", t("mk_kind_full")], ["math", t("mk_kind_math")], ["rw", t("mk_kind_rw")], ["diagnostic", t("mk_kind_diagnostic")], ["custom", t("mk_kind_custom")]]} />}
        {tab && <p className="text-ink-2">{t(TABS.find((x) => x[0] === tab)?.[1] ?? "mk_tab_all")}</p>}
      </FGroup>
      <FGroup title={t("mk_f_status")}>
        <Radio name="status" v={f.status} set={(v) => setF({ ...f, status: v })} opts={[["", t("all")], ["not_started", t("mk_st_not_started")], ["in_progress", t("mk_st_in_progress")], ["completed", t("mk_st_completed")]]} />
      </FGroup>
      <FGroup title={t("mk_f_diff")}>
        <Radio name="difficulty" v={f.difficulty} set={(v) => setF({ ...f, difficulty: v })} opts={[["", t("mk_all_levels")], ["easy", t("diff_e")], ["medium", t("diff_m")], ["hard", t("diff_h")]]} />
      </FGroup>
      <FGroup title={t("mk_f_dur")}>
        <Radio name="duration" v={f.duration} set={(v) => setF({ ...f, duration: v })} opts={[["", t("all")], ["short", t("mk_dur_short")], ["medium", t("mk_dur_medium")], ["long", t("mk_dur_long")]]} />
      </FGroup>
      {!!data?.series.length && (
        <FGroup title={t("mk_f_series")}>
          <Radio name="series" v={f.series} set={(v) => setF({ ...f, series: v })} opts={[["", t("all")], ...data.series.map((s) => [s, s] as [string, string])]} />
        </FGroup>
      )}
      <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" className="size-4 accent-[#078443]" checked={f.favorites} onChange={(e) => setF({ ...f, favorites: e.target.checked })} /><Star className="size-4 text-gold" />{t("mk_f_fav")}</label>
    </div>
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#06452F] via-[#0B6B43] to-[#078443] px-8 py-7 text-white max-md:px-5 max-md:py-6">
        <div className="relative z-10 flex flex-wrap items-center gap-6">
          <div className="min-w-0 flex-1 basis-[300px]">
            <h1 className="font-display text-[clamp(28px,3.2vw,44px)] font-extrabold leading-tight text-white">{t("mk_lib_t")}</h1>
            <p className="mt-2 max-w-xl text-white/85">{t("mk_lib_s")}</p>
          </div>
          <Mascot name="mk-sheet" w={313} h={286} className="-my-6 h-[170px] w-auto max-lg:h-[130px] max-sm:hidden" />
          <ul className="grid grid-cols-3 gap-2 max-lg:w-full max-sm:grid-cols-1">
            {([[<Target key="a" />, "mk_hi_real"], [<BarChart3 key="b" />, "mk_hi_analysis"], [<Brain key="c" />, "mk_hi_ai"]] as const).map(([ic, k]) => (
              <li key={k} className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/10 px-3 py-3 text-center text-sm font-semibold max-sm:flex-row max-sm:text-left [&_svg]:size-7 max-sm:[&_svg]:size-5">{ic}<span>{t(k)}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tabs + search + sort + view */}
      <div className="flex flex-wrap items-center gap-3">
        <div role="tablist" aria-label={t("mk_lib_t")} className="flex flex-wrap gap-2">
          {TABS.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
              className={cn("h-11 rounded-xl border px-4 text-sm font-bold transition", tab === k ? "border-green bg-green text-white" : "border-line bg-surface hover:border-green/50")}>{t(l)}</button>
          ))}
        </div>
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
          <Input type="search" aria-label={t("search")} placeholder={t("mk_search_ph")} value={q} onChange={(e) => setQ(e.target.value)} className="h-11 pl-9" />
        </div>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="h-11 w-[190px]" aria-label={t("mk_sort")}><SelectValue /></SelectTrigger>
          <SelectContent>{SORTS.map((s) => <SelectItem key={s} value={s}>{t("mk_sort_" + s)}</SelectItem>)}</SelectContent>
        </Select>
        <div className="flex rounded-xl border border-line bg-surface p-1" role="group" aria-label={t("mk_view")}>
          <Button variant="ghost" size="icon" className={cn("size-9", view === "grid" && "bg-mint text-green-ink")} aria-pressed={view === "grid"} aria-label={t("mk_view_grid")} onClick={() => setView("grid")}><LayoutGrid /></Button>
          <Button variant="ghost" size="icon" className={cn("size-9", view === "list" && "bg-mint text-green-ink")} aria-pressed={view === "list"} aria-label={t("mk_view_list")} onClick={() => setView("list")}><List /></Button>
        </div>
        <Button variant="outline" className="h-11 xl:hidden" aria-expanded={showF} onClick={() => setShowF(!showF)}><Filter />{t("mk_filters")}{nf > 0 && <Badge variant="solid" className="ml-1">{nf}</Badge>}</Button>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[220px_minmax(0,1fr)_280px]">
        {/* Filters */}
        <Card className={cn("p-4 xl:sticky xl:top-[84px]", !showF && "max-xl:hidden")}>
          <div className="mb-3 flex items-center justify-between"><b>{t("mk_filters")}</b><Button variant="link" size="sm" className="h-auto px-0" onClick={reset}><RotateCcw className="size-3.5" />{t("mk_reset")}</Button></div>
          {Filters}
        </Card>

        {/* Results */}
        <Card className="min-w-0 p-4 max-sm:p-3">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold" aria-live="polite">{loading && !data ? t("loading") : t("mk_n_tests", { n: total })}</h2>
            {loading && data && <Loader2 className="size-4 animate-spin text-ink-2" aria-label={t("loading")} />}
          </div>
          {err ? (
            <EmptyState icon={<CircleDashed />} title={t("mk_err_t")} desc={t("mk_err_" + err, { defaultValue: t("mk_err_error") })} action={<Button onClick={load}><RotateCcw />{t("retry_t")}</Button>} />
          ) : !data ? (
            <div className="grid gap-3">{[0, 1, 2].map((i) => <div key={i} className="h-[104px] animate-pulse rounded-2xl bg-canvas" />)}</div>
          ) : !data.rows.length ? (
            <EmptyState icon={<Search />} title={t("mk_empty_t")} desc={t("mk_empty_d")} action={<Button variant="outline" onClick={reset}><RotateCcw />{t("mk_reset")}</Button>} />
          ) : (
            <ul className={cn("grid gap-3", view === "grid" && "sm:grid-cols-2 xl:grid-cols-1 min-[1680px]:grid-cols-2")}>
              {data.rows.map((r) => (
                <TestItem key={r.id} r={r} grid={view === "grid"} hm={hm} date={date}
                  onStart={() => setPick(r)} onFav={() => fav(r)} onAbandon={() => abandon(r)}
                  onResume={() => r.openId && nav(`/mock/run/${r.openId}`)} onReport={() => r.lastDone && nav(`/mock/report/${r.lastDone}`)} />
              ))}
            </ul>
          )}
          {data && total > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3 text-sm">
              <label className="flex items-center gap-2 text-ink-2">{t("mk_per_page")}
                <select value={size} onChange={(e) => setSize(+e.target.value)} className="h-9 rounded-lg border border-line bg-surface px-2 text-ink">
                  {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <nav aria-label={t("mk_pages")} className="flex items-center gap-1">
                <Button variant="outline" size="icon" className="size-9" disabled={page === 0} aria-label={t("prev")} onClick={() => setPage(page - 1)}><ChevronLeft /></Button>
                {pageList(page, pages).map((p, i) => p < 0
                  ? <span key={"e" + i} className="px-1 text-ink-2">…</span>
                  : <Button key={p} variant={p === page ? "default" : "ghost"} size="icon" className="size-9" aria-current={p === page ? "page" : undefined} onClick={() => setPage(p)}>{p + 1}</Button>)}
                <Button variant="outline" size="icon" className="size-9" disabled={page >= pages - 1} aria-label={t("next")} onClick={() => setPage(page + 1)}><ChevronRight /></Button>
              </nav>
            </div>
          )}
        </Card>

        {/* Sidebar */}
        <aside className="grid gap-4">
          <Card className="p-4">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><Layers className="size-5 text-green-ink" />{t("mk_series_t")}</h2>
            {sum?.series.length ? (
              <ul className="mt-3 grid gap-2">
                {sum.series.map((s) => (
                  <li key={s.series}>
                    <button type="button" onClick={() => setF({ ...NOF, series: s.series })} className="flex w-full items-center gap-3 rounded-xl border border-line px-3 py-2.5 text-left hover:border-green/50">
                      <BookOpen className="size-5 shrink-0 text-green-ink" />
                      <span className="min-w-0 flex-1"><b className="block truncate text-sm">{s.series}</b><span className="text-xs text-ink-2">{t("mk_series_n", { d: s.done, n: s.tests })}</span></span>
                      <ChevronRight className="size-4 text-ink-2" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-2 text-sm text-ink-2">{sum ? t("mk_series_none") : t("loading")}</p>}
          </Card>

          <Card className="p-4">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><BarChart3 className="size-5 text-green-ink" />{t("mk_progress_t")}</h2>
            {sum ? (
              <>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <Stat k={t("mk_completed")} v={sum.completed} />
                  <Stat k={t("mk_in_progress")} v={sum.inProgress} />
                  <Stat k={t("mk_avg")} v={sum.average ?? "—"} />
                  <Stat k={t("mk_best")} v={sum.best ?? "—"} />
                </dl>
                <p className="mt-2 text-xs text-ink-2">{t("mk_scores_note", { n: sum.completedAi })}</p>
                <Link to="/analytics?tab=mocks" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-green-ink hover:underline">{t("mk_view_analytics")}<ArrowRight className="size-4" /></Link>
              </>
            ) : <p className="mt-2 text-sm text-ink-2">{t("loading")}</p>}
          </Card>

          {sum?.next && (
            <Card className="p-4">
              <h2 className="font-display text-lg font-extrabold">{t("mk_next_t")}</h2>
              <p className="mt-1 text-sm">{sum.next.title}</p>
              <Button className="mt-3 w-full" onClick={() => setPick({ id: sum.next!.id, title: sum.next!.title } as MockRow)}><PlayCircle />{t("mk_start")}</Button>
            </Card>
          )}

          <WeeklyGoal done={sum?.thisWeek ?? 0} />

          {!!sum?.recent.length && (
            <Card className="p-4">
              <h2 className="font-display text-lg font-extrabold">{t("mk_recent_t")}</h2>
              <ul className="mt-2 grid gap-1.5 text-sm">
                {sum.recent.map((r) => (
                  <li key={r.id}><Link to={`/mock/report/${r.id}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-mint">
                    <span className="min-w-0 flex-1 truncate">{mockTitle(t, r.title, r.part)}</span>
                    {r.mode === "ai" ? <Badge variant="purple">{t("mk_ai_short")}</Badge> : <b className="tabular-nums">{r.total ?? "—"}</b>}
                  </Link></li>
                ))}
              </ul>
            </Card>
          )}
        </aside>
      </div>

      <p className="text-xs text-ink-2">{t("mk_disclaimer")}</p>
      <MockModeDialog open={!!pick} title={pick ? mockTitle(t, pick.title, pick.part) : undefined} busy={starting} onClose={() => setPick(null)} onStart={start} />
    </>
  );
}

function pageList(p: number, n: number): number[] {
  if (n <= 7) return [...Array(n).keys()];
  const s = new Set([0, n - 1, p - 1, p, p + 1].filter((x) => x >= 0 && x < n));
  const a = [...s].sort((x, y) => x - y), out: number[] = [];
  a.forEach((x, i) => { if (i && x - a[i - 1] > 1) out.push(-1); out.push(x); });
  return out;
}

function FGroup({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <fieldset className="border-t border-line pt-3 first:border-0 first:pt-0">
      <legend className="contents">
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mb-2 flex w-full items-center justify-between font-bold">{title}<ChevronDown className={cn("size-4 transition", !open && "-rotate-90")} /></button>
      </legend>
      {open && children}
    </fieldset>
  );
}
function Radio({ name, v, set, opts }: { name: string; v: string; set: (v: string) => void; opts: [string, string][] }) {
  return (
    <div className="grid gap-1.5">
      {opts.map(([k, l]) => (
        <label key={k || "all"} className="flex cursor-pointer items-center gap-2">
          <input type="radio" name={"mkf-" + name} className="size-4 accent-[#078443]" checked={v === k} onChange={() => set(k)} /><span className="min-w-0 truncate">{l}</span>
        </label>
      ))}
    </div>
  );
}
function Stat({ k, v }: { k: string; v: ReactNode }) {
  return <div className="rounded-xl bg-canvas px-3 py-2"><dt className="text-xs text-ink-2">{k}</dt><dd className="font-display text-xl font-extrabold tabular-nums">{v}</dd></div>;
}

function WeeklyGoal({ done }: { done: number }) {
  const { t } = useT();
  const [goal, setGoal] = useState(() => { try { return Math.min(7, Math.max(1, Number(localStorage.getItem("sat1600.mockgoal")) || 1)); } catch { return 1; } });
  const set = (g: number) => { setGoal(g); try { localStorage.setItem("sat1600.mockgoal", String(g)); } catch { /* ignore */ } };
  return (
    <Card className="border-warn-line bg-warn-bg/60 p-4">
      <h2 className="font-display text-lg font-extrabold">{t("mk_goal_t")}</h2>
      <p className="mt-1 text-sm">{t("mk_goal_d", { d: Math.min(done, goal), n: goal })}</p>
      <Progress value={Math.min(100, (done / goal) * 100)} className="mt-2" aria-label={t("mk_goal_t")} />
      <label className="mt-3 flex items-center gap-2 text-xs text-ink-2">{t("mk_goal_set")}
        <select value={goal} onChange={(e) => set(+e.target.value)} className="h-8 rounded-lg border border-line bg-surface px-2 text-ink">{[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n}</option>)}</select>
      </label>
    </Card>
  );
}

function TestItem({ r, grid, hm, date, onStart, onResume, onReport, onFav, onAbandon }: {
  r: MockRow; grid: boolean; hm: (m: number) => string; date: (d: string | number | Date) => string;
  onStart: () => void; onResume: () => void; onReport: () => void; onFav: () => void; onAbandon: () => void;
}) {
  const { t } = useT();
  const icon = r.kind === "math" ? <Calculator /> : r.kind === "rw" ? <BookOpen /> : <Layers />;
  const tone = r.kind === "math" ? "bg-purple-bg text-purple" : r.kind === "rw" ? "bg-[#e9f1ff] text-[#2f6fe4]" : "bg-mint text-green-ink";
  const st = r.status === "in_progress"
    ? <Badge variant="purple"><PauseCircle className="size-3.5" />{t("mk_st_in_progress")}{r.openMode === "ai" && ` · ${t("mk_ai_short")}`}</Badge>
    : r.status === "completed" ? <Badge><CheckCircle2 className="size-3.5" />{t("mk_st_completed")}</Badge>
    : <Badge variant="muted"><CircleDashed className="size-3.5" />{t("mk_st_not_started")}</Badge>;
  const action = r.status === "in_progress"
    ? <Button onClick={onResume}>{t("mk_resume")}<ArrowRight /></Button>
    : r.status === "completed" ? <Button variant="outline" onClick={onReport}><FileText />{t("mk_report")}</Button>
    : <Button onClick={onStart}>{t("mk_start")}<ArrowRight /></Button>;
  return (
    <li className="flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-4 transition hover:border-green/40 hover:shadow-[0_6px_18px_rgba(6,69,47,.06)] max-sm:p-3">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl [&_svg]:size-6", tone)} aria-hidden>{icon}</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-1">
            <h3 className="min-w-0 flex-1 font-bold leading-snug">{mockTitle(t, r.title, r.part)}</h3>
            <button type="button" onClick={onFav} aria-pressed={r.favorite} aria-label={t(r.favorite ? "mk_unfav" : "mk_fav")} className="grid size-8 shrink-0 place-items-center rounded-lg hover:bg-mint">
              <Star className={cn("size-[18px]", r.favorite ? "fill-gold text-gold" : "text-ink-2")} />
            </button>
          </div>
          {r.description && <p className="line-clamp-2 text-sm text-ink-2">{r.description}</p>}
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Badge variant="solid">SAT</Badge>
            <Badge variant="outline">{t("mk_kind_" + r.kind)}</Badge>
            {r.difficulty && <Badge variant={r.difficulty === "hard" ? "err" : r.difficulty === "medium" ? "warn" : "default"}>{t(r.difficulty === "hard" ? "diff_h" : r.difficulty === "medium" ? "diff_m" : "diff_e")}</Badge>}
            {r.series && <Badge variant="muted" className="max-w-[180px] truncate">{r.series}</Badge>}
          </div>
        </div>
      </div>
      <div className={cn("mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3", grid && "mt-auto")}>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm [&_li]:flex [&_li]:items-center [&_li]:gap-1.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-ink-2">
        <li><Clock />{hm(r.minutes)}</li>
        <li><Layers />{t("modules_n", { n: r.modules })}</li>
        <li><FileText />{t("questions_n", { n: r.questions })}</li>
      </ul>
      <div className="flex min-w-[240px] flex-1 flex-wrap items-center justify-end gap-2 max-sm:min-w-0">
        <div className="min-w-0 flex-1 text-xs">
          {st}
          {r.best != null && <p className="mt-1">{t("mk_score_lbl")} <b className="tabular-nums">{r.best}</b> / {mockMax(r.part)}</p>}
          {r.lastAt && <p className="mt-0.5 text-ink-2">{t("mk_last", { d: date(r.lastAt) })}</p>}
        </div>
        {action}
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label={t("mk_more")}><MoreVertical /></Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {r.status !== "in_progress" && <DropdownMenuItem onSelect={onStart}><PlayCircle className="mr-2 size-4" />{t(r.status === "completed" ? "mk_retake" : "mk_start")}</DropdownMenuItem>}
            {r.lastDone && <DropdownMenuItem onSelect={onReport}><FileText className="mr-2 size-4" />{t("mk_report")}</DropdownMenuItem>}
            <DropdownMenuItem onSelect={onFav}><Star className="mr-2 size-4" />{t(r.favorite ? "mk_unfav" : "mk_fav")}</DropdownMenuItem>
            {r.openId && <DropdownMenuItem onSelect={onAbandon} className="text-err"><Trash2 className="mr-2 size-4" />{t("mk_abandon")}</DropdownMenuItem>}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      </div>
    </li>
  );
}
