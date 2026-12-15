/* SAT question bank in Supabase: import a prepared bank file, browse and switch questions on or off,
 * and manage the mock tests built from them. Uses the existing staff roles; the server checks every
 * call again (content staff may change things, analysts and instructors may look) and logs imports. */
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Database, Download, Eye, FileUp, Flag, Loader2, Paperclip, RotateCcw, Search, Upload, XCircle } from "lucide-react";
import { admReports, admReportSet, bankErr, reportFileUrl, type ReportRow } from "@/lib/bank";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, useCloud } from "@/lib/cloud";
import {
  admBankActive, admBankGet, admBankImport, admBankList, admTestActive, admTestList, admTestUpsert, mockErr, readImport,
  type AdmTest, type BankRow, type ImportFile,
} from "@/lib/mocks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { download, Pager } from "@/components/admin";
import { BankQuestion, BankText } from "@/components/BankText";
import { Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const errT = (t: (k: string, o?: Record<string, unknown>) => string, e: unknown) => t("mk_err_" + mockErr(e), { defaultValue: t("mk_err_error") });

export default function AdminBank() {
  const { t } = useT();
  useTitle(t("ab_t"));
  const { session } = useCloud();
  return (
    <Guard perm="content.view">
      <AdminHead title={t("ab_t")} sub={t("ab_s")} crumb={t("adn_bank")} />
      {!cloudOn || !session ? <Note>{t("ab_signin")}</Note> : (
        <Tabs defaultValue="import">
          <TabsList><TabsTrigger value="import"><Upload />{t("ab_tab_import")}</TabsTrigger><TabsTrigger value="questions"><Database />{t("ab_tab_q")}</TabsTrigger><TabsTrigger value="tests"><CheckCircle2 />{t("ab_tab_tests")}</TabsTrigger><TabsTrigger value="reports"><Flag />{t("ab_tab_reports")}</TabsTrigger></TabsList>
          <TabsContent value="import" className="mt-4"><ImportTab /></TabsContent>
          <TabsContent value="questions" className="mt-4"><QuestionsTab /></TabsContent>
          <TabsContent value="tests" className="mt-4"><TestsTab /></TabsContent>
          <TabsContent value="reports" className="mt-4"><ReportsTab /></TabsContent>
        </Tabs>
      )}
    </Guard>
  );
}

/** Groups rows into requests of at most 200 rows and about 1.5 MB, so large figures don't make one request too big. */
function batches(rows: BankRow[]): BankRow[][] {
  const out: BankRow[][] = []; let cur: BankRow[] = [], size = 0;
  for (const r of rows) {
    const n = JSON.stringify(r).length;
    if (cur.length && (cur.length >= 200 || size + n > 1_500_000)) { out.push(cur); cur = []; size = 0; }
    cur.push(r); size += n;
  }
  if (cur.length) out.push(cur);
  return out;
}

type Run = { phase: "idle" | "questions" | "tests" | "done"; done: number; total: number; ins: number; upd: number; tests: number; errors: { id: string; reason: string }[] };

function ImportTab() {
  const { t } = useT();
  const { can } = useAdmin();
  const [file, setFile] = useState<{ name: string; d: ImportFile } | null>(null), [bad, setBad] = useState("");
  const [run, setRun] = useState<Run>({ phase: "idle", done: 0, total: 0, ins: 0, upd: 0, tests: 0, errors: [] });
  const stop = useRef(false);
  const pick = async (f: File | undefined) => {
    setBad(""); setFile(null); setRun({ phase: "idle", done: 0, total: 0, ins: 0, upd: 0, tests: 0, errors: [] });
    if (!f) return;
    if (f.size > 60 * 1024 * 1024) { setBad("size"); return; }
    const d = readImport(await f.text());
    if (typeof d === "string") setBad(d); else setFile({ name: f.name, d });
  };
  const start = async () => {
    if (!file) return;
    stop.current = false;
    const bs = batches(file.d.questions), tests = file.d.tests ?? [];
    const r: Run = { phase: "questions", done: 0, total: file.d.questions.length + tests.length, ins: 0, upd: 0, tests: 0, errors: [] };
    setRun({ ...r });
    for (const b of bs) {
      if (stop.current) break;
      try {
        const x = await admBankImport(b);
        r.ins += x.inserted; r.upd += x.updated; r.errors.push(...x.errors);
      } catch (e) {
        const why = mockErr(e);
        if (why === "forbidden" || why === "signin") { toast.error(errT(t, e)); r.phase = "done"; setRun({ ...r }); return; }
        r.errors.push(...b.map((q) => ({ id: q.id, reason: why })));
      }
      r.done += b.length; setRun({ ...r });
    }
    r.phase = "tests"; setRun({ ...r });
    for (const tt of tests) {
      if (stop.current) break;
      try { await admTestUpsert(tt); r.tests++; } catch (e) { r.errors.push({ id: "test:" + tt.id, reason: (e as Error).message }); }
      r.done++; setRun({ ...r });
    }
    r.phase = "done"; setRun({ ...r });
    toast.success(t("ab_done_toast"));
  };
  const q = file?.d.questions ?? [];
  const busy = run.phase === "questions" || run.phase === "tests";
  return (
    <div className="grid gap-4">
      <Card className="p-5">
        <h2 className="font-display text-lg font-extrabold">{t("ab_imp_t")}</h2>
        <p className="mt-1 text-sm text-ink-2">{t("ab_imp_d")}</p>
        <label className="mt-4 flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line px-6 py-8 text-center hover:border-green/50">
          <FileUp className="size-8 text-green-ink" />
          <b>{file ? file.name : t("ab_pick")}</b>
          <span className="text-xs text-ink-2">{t("ab_pick_d")}</span>
          <input type="file" accept="application/json,.json" className="sr-only" disabled={busy} onChange={(e) => void pick(e.target.files?.[0])} />
        </label>
        {bad && <p className="mt-3 text-sm font-semibold text-err" role="alert">{t("ab_bad_" + bad)}</p>}
        {file && (
          <div className="mt-4 grid gap-3">
            <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              {([["ab_n_q", q.length], ["ab_n_rw", q.filter((x) => x.section === "rw").length], ["ab_n_math", q.filter((x) => x.section === "math").length], ["ab_n_tests", file.d.tests?.length ?? 0]] as const).map(([k, v]) => (
                <li key={k} className="rounded-xl bg-canvas px-3 py-2"><span className="block text-xs text-ink-2">{t(k)}</span><b className="font-display text-xl tabular-nums">{v}</b></li>
              ))}
            </ul>
            <Note>{t("ab_safe")}</Note>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => void start()} disabled={busy || !can("content.edit")}>{busy ? <Loader2 className="animate-spin" /> : <Upload />}{t("ab_start")}</Button>
              {busy && <Button variant="outline" onClick={() => { stop.current = true; }}>{t("ab_stop")}</Button>}
            </div>
            {!can("content.edit") && <p className="text-xs text-ink-2">{t("ab_view_only")}</p>}
          </div>
        )}
      </Card>
      {run.phase !== "idle" && (
        <Card className="p-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <b>{t(run.phase === "done" ? "ab_finished" : run.phase === "tests" ? "ab_phase_tests" : "ab_phase_q")}</b>
            <span className="text-sm tabular-nums text-ink-2">{run.done} / {run.total}</span>
          </div>
          <Progress className="mt-2" value={(run.done / Math.max(1, run.total)) * 100} aria-label={t("ab_progress")} />
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
            <li className="rounded-xl bg-canvas px-3 py-2"><span className="block text-xs text-ink-2">{t("ab_new")}</span><b className="tabular-nums">{run.ins}</b></li>
            <li className="rounded-xl bg-canvas px-3 py-2"><span className="block text-xs text-ink-2">{t("ab_updated")}</span><b className="tabular-nums">{run.upd}</b></li>
            <li className="rounded-xl bg-canvas px-3 py-2"><span className="block text-xs text-ink-2">{t("ab_tests_saved")}</span><b className="tabular-nums">{run.tests}</b></li>
            <li className="rounded-xl bg-canvas px-3 py-2"><span className="block text-xs text-ink-2">{t("ab_problems")}</span><b className="tabular-nums">{run.errors.length}</b></li>
          </ul>
          {!!run.errors.length && (
            <div className="mt-3">
              <ul className="max-h-48 overflow-y-auto rounded-xl border border-line text-xs">
                {run.errors.slice(0, 200).map((e, k) => <li key={k} className="flex gap-3 border-b border-line px-3 py-1.5 last:border-0"><code className="min-w-0 flex-1 truncate">{e.id}</code><span className="text-err">{e.reason}</span></li>)}
              </ul>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => download("bank-import-problems.csv", "id,reason\n" + run.errors.map((e) => `"${e.id.replace(/"/g, '""')}","${e.reason.replace(/"/g, '""')}"`).join("\n"))}><Download />{t("ab_dl_problems")}</Button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

function QuestionsTab() {
  const { t } = useT();
  const { can } = useAdmin();
  const [sec, setSec] = useState(""), [q, setQ] = useState(""), [dq, setDq] = useState(""), [pg, setPg] = useState(0);
  const [data, setData] = useState<{ total: number; rows: (BankRow & { hasFigure?: boolean })[] } | null>(null), [err, setErr] = useState("");
  const [view, setView] = useState<BankRow | null>(null);
  const per = 50;
  useEffect(() => { const h = setTimeout(() => setDq(q.trim()), 350); return () => clearTimeout(h); }, [q]);
  useEffect(() => { setPg(0); }, [dq, sec]);
  const load = () => { setErr(""); admBankList(sec || null, dq || null, per, pg * per).then(setData, (e) => setErr(errT(t, e))); };
  useEffect(load, [dq, sec, pg]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = async (id: string, on: boolean) => {
    try { await admBankActive(id, on); setData((d) => d && { ...d, rows: d.rows.map((r) => (r.id === id ? { ...r, active: on } : r)) }); }
    catch (e) { toast.error(errT(t, e)); }
  };
  const open = async (id: string) => { try { setView(await admBankGet(id)); } catch (e) { toast.error(errT(t, e)); } };
  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
          <Input type="search" aria-label={t("search")} placeholder={t("ab_q_search")} value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" /></div>
        <select aria-label={t("ab_section")} value={sec} onChange={(e) => setSec(e.target.value)} className="h-10 rounded-xl border border-line bg-surface px-3 text-sm">
          <option value="">{t("all")}</option><option value="rw">{t("rw_long")}</option><option value="math">{t("math")}</option>
        </select>
      </div>
      {err && <p className="mt-3 text-sm text-err" role="alert">{err}</p>}
      {!data ? <div className="grid place-items-center py-10"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div> : (
        <>
          <p className="mt-3 text-sm text-ink-2">{t("ab_q_n", { n: data.total })}</p>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead><tr className="border-b border-line text-left text-xs text-ink-2"><th className="py-2 pr-3">ID</th><th className="pr-3">{t("ab_skill")}</th><th className="pr-3">{t("ab_stem")}</th><th className="pr-3">{t("ab_diff")}</th><th className="pr-3">{t("ab_active")}</th><th /></tr></thead>
              <tbody>
                {data.rows.map((r) => (
                  <tr key={r.id} className="border-b border-line last:border-0 align-top">
                    <td className="py-2 pr-3"><code className="text-xs">{r.id}</code><Badge variant="outline" className="ml-1">{r.qtype === "spr" ? t("ab_gridin") : "MC"}</Badge></td>
                    <td className="max-w-[180px] pr-3 text-xs">{r.skill || r.domain || "—"}</td>
                    <td className="max-w-[320px] pr-3 text-xs text-ink-2"><span className="line-clamp-2">{r.stem}</span></td>
                    <td className="pr-3 text-xs">{r.difficulty ? t(r.difficulty === "hard" ? "diff_h" : r.difficulty === "medium" ? "diff_m" : "diff_e") : "—"}</td>
                    <td className="pr-3"><Switch checked={!!r.active} disabled={!can("content.edit")} onCheckedChange={(v) => void toggle(r.id, v)} aria-label={t("ab_active") + " " + r.id} /></td>
                    <td><Button variant="ghost" size="icon" aria-label={t("ab_view") + " " + r.id} onClick={() => void open(r.id)}><Eye /></Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pager n={data.total} pg={pg} per={per} setPage={setPg} />
        </>
      )}
      <Dialog open={!!view} onOpenChange={(o) => !o && setView(null)}>
        <DialogContent className="max-h-[90dvh] max-w-3xl overflow-y-auto">
          {view && <>
            <DialogTitle className="font-mono text-base">{view.id}</DialogTitle>
            <DialogDescription>{[view.section === "math" ? t("math") : t("rw_long"), view.domain, view.skill].filter(Boolean).join(" · ")}</DialogDescription>
            <BankQuestion q={{ id: view.id, qtype: view.qtype, section: view.section, stimulus: view.stimulus ?? null, stem: view.stem, choices: view.choices ?? null, figure: view.figure ?? null, figure_alt: view.figure_alt ?? null }}
              value={view.qtype === "mc" ? view.answer : null} result={{ correct: true, answer: view.answer ?? null, answerDisp: view.answer_disp ?? null, accept: view.accept }} />
            <div className="rounded-xl bg-canvas p-4"><h3 className="mb-1 text-sm font-bold">{t("mk_expl")}</h3>{view.rationale ? <BankText text={view.rationale} className="text-sm" /> : <p className="text-sm text-ink-2">{t("mk_no_expl")}</p>}</div>
          </>}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function TestsTab() {
  const { t } = useT();
  const { can } = useAdmin();
  const [rows, setRows] = useState<AdmTest[] | null>(null), [err, setErr] = useState("");
  useEffect(() => { admTestList().then(setRows, (e) => setErr(errT(t, e))); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = async (id: string, on: boolean) => {
    try { await admTestActive(id, on); setRows((r) => r && r.map((x) => (x.id === id ? { ...x, active: on } : x))); }
    catch (e) { toast.error(errT(t, e)); }
  };
  if (err) return <Card className="p-4 text-sm text-err">{err}</Card>;
  if (!rows) return <div className="grid place-items-center py-10"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  return (
    <Card className="p-4">
      <p className="text-sm text-ink-2">{t("ab_tests_d", { n: rows.length })}</p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead><tr className="border-b border-line text-left text-xs text-ink-2"><th className="py-2 pr-3">{t("ab_test")}</th><th className="pr-3">{t("ab_series")}</th><th className="pr-3">{t("ab_n_q")}</th><th className="pr-3">{t("ab_attempts")}</th><th>{t("ab_visible")}</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0">
                <td className="py-2 pr-3"><b>{r.title}</b><code className="ml-2 text-xs text-ink-2">{r.id}</code></td>
                <td className="pr-3 text-xs">{r.series || "—"}</td>
                <td className="pr-3 tabular-nums">{r.questions}</td>
                <td className="pr-3 tabular-nums">{r.attempts}</td>
                <td><Switch checked={r.active} disabled={!can("exams.edit")} onCheckedChange={(v) => void toggle(r.id, v)} aria-label={t("ab_visible") + " " + r.title} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

/** Problems students reported with questions (0016): read them, open attachments, mark fixed or rejected. */
function ReportsTab() {
  const { t } = useT();
  const { can } = useAdmin();
  const [st, setSt] = useState<"open" | "fixed" | "rejected" | "all">("open");
  const [page, setPage] = useState(0);
  const [data, setData] = useState<{ total: number; open: number; rows: ReportRow[] } | null>(null), [err, setErr] = useState("");
  const [busy, setBusy] = useState("");
  const load = () => { setData(null); setErr(""); admReports(st, 25, page * 25).then(setData, (e) => setErr(t("mk_err_" + bankErr(e), { defaultValue: t("mk_err_error") }))); };
  useEffect(load, [st, page]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = async (id: string, status: "open" | "fixed" | "rejected") => {
    setBusy(id);
    try { await admReportSet(id, status); toast.success(t("ab_rep_saved")); load(); }
    catch (e) { toast.error(t("mk_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); } finally { setBusy(""); }
  };
  const open = async (path: string) => {
    try { window.open(await reportFileUrl(path), "_blank", "noopener"); } catch { toast.error(t("mk_err_error")); }
  };
  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-center gap-2">
        {(["open", "fixed", "rejected", "all"] as const).map((k) => (
          <Button key={k} size="sm" variant={st === k ? "default" : "outline"} onClick={() => { setSt(k); setPage(0); }}>
            {t("ab_rep_" + k)}{k === "open" && data ? ` (${data.open})` : ""}</Button>
        ))}
      </div>
      {err ? <p className="mt-3 text-sm text-err">{err}</p> : !data ? (
        <div className="grid place-items-center py-10"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>
      ) : !data.rows.length ? <p className="mt-4 text-sm text-ink-2">{t("ab_rep_none")}</p> : (
        <ul className="mt-3 grid gap-3">
          {data.rows.map((r) => (
            <li key={r.id} className="rounded-xl border border-line p-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <b className="text-[15px]">{r.title}</b>
                <Badge variant="outline">{t("rq_c_" + r.category)}</Badge>
                <Badge variant={r.status === "open" ? "warn" : r.status === "fixed" ? "default" : "muted"}>{t("ab_rep_" + r.status)}</Badge>
                <span className="ml-auto text-xs text-ink-2">{new Date(r.created_at).toLocaleString()}</span>
              </div>
              <p className="mt-1 text-xs text-ink-2">{r.who || "—"} · {t(r.place === "mock" ? "rq_src_mock" : "rq_src_bank")}{r.num ? ` · Q${r.num}` : ""} · <code>{r.qid}</code></p>
              {r.stem && <p className="mt-1 line-clamp-2 text-xs text-ink-2">{r.stem}</p>}
              {r.details && <p className="mt-2 whitespace-pre-wrap text-sm">{r.details}</p>}
              {!!r.files.length && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {r.files.map((f, i) => <Button key={f} size="sm" variant="outline" onClick={() => void open(f)}><Paperclip />{t("ab_rep_file", { n: i + 1 })}</Button>)}
                </div>
              )}
              {can("content.edit") && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {r.status === "open" ? (<>
                    <Button size="sm" disabled={busy === r.id} onClick={() => void set(r.id, "fixed")}><CheckCircle2 />{t("ab_rep_mark_fixed")}</Button>
                    <Button size="sm" variant="outline" disabled={busy === r.id} onClick={() => void set(r.id, "rejected")}><XCircle />{t("ab_rep_mark_rejected")}</Button>
                  </>) : <Button size="sm" variant="outline" disabled={busy === r.id} onClick={() => void set(r.id, "open")}><RotateCcw />{t("ab_rep_reopen")}</Button>}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {data && data.total > 25 && <Pager n={data.total} pg={page} per={25} setPage={setPage} />}
    </Card>
  );
}
