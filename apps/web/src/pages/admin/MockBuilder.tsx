/* W-A09 Mock test builder: versioned test blueprints built on the real question bank.
   Published versions are locked; changes go into a new draft version. Adaptive routing stays off until routing is verified. */
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, ArrowDown, ArrowUp, Calculator, CheckCircle2, Clock, Coffee, Copy, Eye, FileText, GitBranch, Lock, Plus, Save, Trash2, Upload, XCircle } from "lucide-react";
import {
  blueprints, bpActive, bpLatest, bpPool, createBlueprint, DOMAINS, MOCK, newBpData, newBpVersion, saveBpDraft, bpFlow, clearFlow, publishApproved, scopeSubs, SKILL, validateBlueprint,
  type BpData, type BpModule, type CheckLevel, type MockType, type Subject,
} from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { loadExam } from "@/lib/exam";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Donut } from "@/components/charts";
import { DiffBadge, Note, SubjectBadge } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioCard, RadioGroup } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const COLORS = ["#078443", "#3BC57B", "#E5A927", "#7C4DDB", "#2F80ED", "#C0362C", "#06452F", "#9AA8A0"];
const LV_ICON: Record<CheckLevel, React.ReactNode> = {
  ok: <CheckCircle2 className="size-4 shrink-0 text-green-ink" />, warn: <AlertTriangle className="size-4 shrink-0 text-gold" />, fail: <XCircle className="size-4 shrink-0 text-err" />,
};
const BV: Record<string, "default" | "warn" | "muted" | "solid"> = { draft: "warn", published: "solid", retired: "muted" };
const num = (v: string, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));

export default function MockBuilder() {
  const { t, date } = useT();
  useTitle(t("mb_t"));
  const { E, can } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const nav = useNavigate();
  const all = blueprints(E);
  const bp = all.find((b) => b.id === sp.get("bp")) || all[0];
  const last = bpLatest(bp), active = bpActive(bp), locked = last.status !== "draft" || !can("exams.edit");
  const [d, setD] = useState<BpData>(last.data), [tab, setTab] = useState("bp");
  const [add, setAdd] = useState(false), [nn, setNn] = useState(""), [ns, setNs] = useState<MockType>("full"), [err, setErr] = useState("");
  useEffect(() => { setD(JSON.parse(JSON.stringify(last.data))); }, [bp.id, last.v, last.at]); // eslint-disable-line react-hooks/exhaustive-deps
  const dirty = JSON.stringify(d) !== JSON.stringify(last.data);
  const pool = bpPool(E, d), checks = validateBlueprint(E, d), fails = checks.filter((c) => c.lv === "fail").length;
  const subs = scopeSubs(d.scope);
  const exam = loadExam(), attempts = exam && bp.base && exam.t === bp.base ? 1 : 0;
  const setM = (i: number, p: Partial<BpModule>) => setD({ ...d, modules: d.modules.map((m, j) => (j === i ? { ...m, ...p } : m)) });
  const move = (i: number, k: number) => { const m = [...d.modules]; [m[i], m[i + k]] = [m[i + k], m[i]]; setD({ ...d, modules: m }); };
  const addMod = (s: Subject) => { const n = d.modules.filter((m) => m.sub === s).length + 1; setD({ ...d, modules: [...d.modules, { id: s + Date.now().toString(36), name: `${s === "rw" ? "Reading & Writing" : "Math"} — Module ${n}`, sub: s, q: 10, min: 15, calc: s === "math" }] }); };
  const pick = (id: string) => { const n = new URLSearchParams(sp); n.set("bp", id); setSp(n, { replace: true }); setTab("bp"); };
  const save = () => { clearFlow(E, saveBpDraft(E, bp, d)); toast.success(t("mb_saved")); };
  /* Publishing goes through the blueprint review (AI-A01): a second role must approve a version before it goes live. */
  const publish = () => {
    if (fails) { toast.error(t("mb_e_fails", { n: fails })); setTab("bp"); return; }
    let b = bp; if (dirty) { b = saveBpDraft(E, bp, d); clearFlow(E, b); }
    if (bpFlow(E, b, bpLatest(b)) === "approved") { publishApproved(E, b); toast.success(t("mb_published", { v: last.v })); }
    else { toast.info(t("mb_needs_review")); nav(`/admin/blueprints?id=${b.id}`); }
  };
  const version = (from?: number) => { newBpVersion(E, bp, from); toast.success(t("mb_new_version", { v: last.v + 1 })); setTab("bp"); };
  const create = () => {
    if (nn.trim().length < 3) { setErr(t("mb_e_name")); return; }
    const b = createBlueprint(E, ns, nn.trim()); setAdd(false); pick(b.id); toast.success(t("mb_created"));
  };
  const domains = subs.flatMap((s) => DOMAINS[s]);
  const dist = domains.map((dm, i) => ({ l: t("d_" + dm.id), v: pool.filter((r) => r.data.domain === dm.id).length, c: COLORS[i % COLORS.length] }));
  const totQ = d.modules.reduce((a, m) => a + m.q, 0), totMin = d.modules.reduce((a, m) => a + m.min, 0) + (subs.length > 1 && d.showBreaks ? d.breakMin : 0);

  const poolCard = (
    <Card className="min-w-0"><CardHeader><CardTitle>{t("mb_pool")}</CardTitle><p className="text-xs text-ink-2">{t("mb_pool_n", { n: pool.length })}</p></CardHeader>
      <CardContent className="grid gap-3">
        <div className="grid gap-1.5"><Label>{t("mb_scope")}</Label>
          <Select value={d.scope} disabled={locked} onValueChange={(v) => { const s = v as MockType; setD({ ...newBpData(s, d.name), nav: d.nav, backNav: d.backNav, pool: { ...d.pool, domain: "all" } }); }}>
            <SelectTrigger aria-label={t("mb_scope")}><SelectValue /></SelectTrigger>
            <SelectContent>{(["full", "math", "rw"] as MockType[]).map((s) => <SelectItem key={s} value={s}>{t("mb_sc_" + s)}</SelectItem>)}</SelectContent>
          </Select></div>
        <div className="grid gap-1.5"><Label>{t("mb_domain")}</Label>
          <Select value={d.pool.domain} disabled={locked} onValueChange={(v) => setD({ ...d, pool: { ...d.pool, domain: v } })}>
            <SelectTrigger aria-label={t("mb_domain")}><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">{t("all")}</SelectItem>{domains.map((dm) => <SelectItem key={dm.id} value={dm.id}>{t("d_" + dm.id)}</SelectItem>)}</SelectContent>
          </Select></div>
        <div className="grid gap-1.5"><Label>{t("mb_diff")}</Label>
          <Select value={d.pool.diff} disabled={locked} onValueChange={(v) => setD({ ...d, pool: { ...d.pool, diff: v as BpData["pool"]["diff"] } })}>
            <SelectTrigger aria-label={t("mb_diff")}><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">{t("all")}</SelectItem>{(["e", "m", "h"] as const).map((x) => <SelectItem key={x} value={x}>{t("diff_" + x)}</SelectItem>)}</SelectContent>
          </Select></div>
        {([["approved", "mb_only_pub"], ["ru", "mb_has_ru"], ["uz", "mb_has_uz"]] as const).map(([k, l]) => (
          <label key={k} className="flex items-center gap-2 text-sm"><Checkbox checked={d.pool[k]} disabled={locked} onCheckedChange={(x) => setD({ ...d, pool: { ...d.pool, [k]: !!x } })} />{t(l)}</label>))}
      </CardContent></Card>
  );

  const structure = (
    <Card className="min-w-0"><CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0"><div><CardTitle>{t("mb_structure")}</CardTitle><p className="text-xs text-ink-2">{t("mb_totals", { q: totQ, m: totMin })}</p></div>
      {!locked && <div className="flex flex-wrap gap-2">{subs.map((s) => <Button key={s} variant="outline" size="sm" onClick={() => addMod(s)}><Plus />{t(subs.length > 1 ? "mb_add_" + s : "mb_add")}</Button>)}</div>}</CardHeader>
      <CardContent><ol className="grid gap-2.5">{d.modules.map((m, i) => (
        <li key={m.id} className="rounded-xl border border-line p-3">
          <div className="flex items-center gap-2">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-mint text-xs font-bold text-green-ink">{i + 1}</span>
            <Input value={m.name} disabled={locked} onChange={(e) => setM(i, { name: e.target.value })} aria-label={t("mb_mod_name", { n: i + 1 })} className="h-9 min-w-0 flex-1 font-semibold" />
            {!locked && <span className="flex shrink-0">
              <Button variant="ghost" size="icon-sm" aria-label={t("mb_up")} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp /></Button>
              <Button variant="ghost" size="icon-sm" aria-label={t("mb_down")} disabled={i === d.modules.length - 1} onClick={() => move(i, 1)}><ArrowDown /></Button>
              <Button variant="ghost" size="icon-sm" aria-label={t("mb_remove")} disabled={d.modules.length <= 1} onClick={() => setD({ ...d, modules: d.modules.filter((_, j) => j !== i) })}><Trash2 /></Button></span>}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 pl-9 text-sm">
            <SubjectBadge sub={m.sub} />
            <label className="flex items-center gap-1.5"><FileText className="size-4 text-ink-2" aria-hidden /><Input type="number" min={1} max={60} value={m.q} disabled={locked} onChange={(e) => setM(i, { q: num(e.target.value, 0, 60) })} className="h-8 w-16" aria-label={t("mb_q_in", { n: i + 1 })} />{t("mb_qs")}</label>
            <label className="flex items-center gap-1.5"><Clock className="size-4 text-ink-2" aria-hidden /><Input type="number" min={1} max={120} value={m.min} disabled={locked} onChange={(e) => setM(i, { min: num(e.target.value, 0, 120) })} className="h-8 w-16" aria-label={t("mb_min_in", { n: i + 1 })} />{t("mb_mins")}</label>
            {m.sub === "math" ? <label className="flex items-center gap-1.5"><Checkbox checked={m.calc} disabled={locked} onCheckedChange={(x) => setM(i, { calc: !!x })} /><Calculator className="size-4 text-ink-2" aria-hidden />{t("mb_calc")}</label>
              : <span className="text-xs text-ink-2">{t("mb_calc_na")}</span>}
          </div>
        </li>))}</ol></CardContent></Card>
  );

  const distCard = (
    <Card className="min-w-0"><CardHeader><CardTitle>{t("mb_dist")}</CardTitle><p className="text-xs text-ink-2">{t("mb_dist_d")}</p></CardHeader>
      <CardContent className="flex min-w-0 flex-col items-center gap-3">
        <Donut parts={dist.filter((x) => x.v)} center={String(pool.length)} sub={t("mb_questions")} size={150} />
        <ul className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)] gap-1 self-stretch text-[13px]">{dist.map((x) => (
          <li key={x.l} className="flex items-center gap-2"><span className="size-2.5 shrink-0 rounded-full" style={{ background: x.c }} /><span className="min-w-0 flex-1 truncate">{x.l}</span><b className="shrink-0">{x.v}</b><small className="w-9 shrink-0 text-right text-ink-2">{pool.length ? Math.round((x.v / pool.length) * 100) : 0}%</small></li>))}</ul>
      </CardContent></Card>
  );

  const report = (
    <Card className="min-w-0"><CardHeader className="flex flex-row items-center justify-between space-y-0"><CardTitle>{t("mb_report")}</CardTitle>
      <Badge variant={fails ? "err" : checks.some((c) => c.lv === "warn") ? "warn" : "default"}>{fails ? t("mb_n_fail", { n: fails }) : t("mb_ready")}</Badge></CardHeader>
      <CardContent><ul className="grid gap-1.5 text-sm">{checks.map((c) => (
        <li key={c.k} className="flex items-start gap-2">{LV_ICON[c.lv]}<span>{t("mb_ck_" + c.k + (c.lv === "ok" ? "" : "_x"), c.p)}</span></li>))}</ul></CardContent></Card>
  );

  return (
    <Guard perm="exams.view">
      <AdminHead title={t("mb_t")} sub={t("mb_s")} crumb={t("adn_mocks")}>
        <Select value={bp.id} onValueChange={pick}>
          <SelectTrigger className="w-72 max-sm:w-full" aria-label={t("mb_blueprint")}><SelectValue /></SelectTrigger>
          <SelectContent>{all.map((b) => <SelectItem key={b.id} value={b.id}>{bpLatest(b).data.name} · v{bpLatest(b).v}</SelectItem>)}</SelectContent>
        </Select>
        {can("exams.edit") && <Button onClick={() => { setNn(""); setNs("full"); setErr(""); setAdd(true); }}><Plus />{t("mb_new")}</Button>}
      </AdminHead>

      <div className="flex flex-wrap items-center gap-2 text-sm">
        <b className="font-mono">{bp.id}</b><Badge variant={BV[last.status]}>{t("mb_st_" + last.status)} (v{last.v})</Badge>
        {active && active.v !== last.v && <Badge variant="solid">{t("mb_live", { v: active.v })}</Badge>}
        <span className="text-ink-2">{t("mb_updated", { d: date(last.at, { dateStyle: "medium", timeStyle: "short" }), r: last.by === "seed" ? "SAT1600" : t("adm_r_" + last.by) })}</span>
        {dirty && <Badge variant="warn">{t("at_unsaved")}</Badge>}
      </div>

      {last.status !== "draft" && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-warn-line bg-warn-bg p-4 text-sm text-warn-ink">
          <Lock className="size-5 shrink-0" aria-hidden />
          <span className="min-w-0 flex-[1_1_16rem]"><b>{t("mb_locked_t", { v: last.v })}</b> {t("mb_locked_d")} {attempts ? t("mb_attempts", { n: attempts }) : ""}</span>
          {can("exams.edit") && <Button onClick={() => version()}><GitBranch />{t("mb_make_version", { v: last.v + 1 })}</Button>}
        </div>)}
      {!can("exams.edit") && <Note>{t("mb_readonly")}</Note>}

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="max-w-full flex-wrap justify-start">
          <TabsTrigger value="bp">{t("mb_tab_bp")}</TabsTrigger><TabsTrigger value="pool">{t("mb_tab_pool")}</TabsTrigger>
          <TabsTrigger value="preview">{t("mb_tab_preview")}</TabsTrigger><TabsTrigger value="versions">{t("mb_tab_versions")}</TabsTrigger>
        </TabsList>

        <TabsContent value="bp" className="mt-4 grid gap-4">
          <div className="grid gap-1.5 sm:max-w-md"><Label htmlFor="mbn">{t("mb_name")}</Label><Input id="mbn" value={d.name} disabled={locked} maxLength={80} onChange={(e) => setD({ ...d, name: e.target.value })} /></div>
          <div className="grid min-w-0 gap-4 xl:grid-cols-[250px_minmax(0,1fr)_280px] lg:grid-cols-[250px_minmax(0,1fr)]">
            {poolCard}{structure}<div className="lg:col-span-2 xl:col-span-1">{distCard}</div>
          </div>
          <div className="grid min-w-0 gap-4 lg:grid-cols-3">
            <Card className="min-w-0"><CardHeader><CardTitle>{t("mb_nav")}</CardTitle></CardHeader>
              <CardContent className="grid gap-2">
                <RadioGroup value={d.nav} onValueChange={(v) => setD({ ...d, nav: v as BpData["nav"] })} disabled={locked} aria-label={t("mb_nav")}>
                  <RadioCard value="linear"><span><b className="block text-sm">{t("mb_linear")}</b><small className="text-xs text-ink-2">{t("mb_linear_d")}</small></span></RadioCard>
                  <RadioCard value="adaptive" disabled><span><b className="block text-sm">{t("mb_adaptive")}</b><small className="text-xs text-ink-2">{t("mb_adaptive_d")}</small></span></RadioCard>
                </RadioGroup>
                <label className="mt-1 flex items-center gap-2 text-sm"><Checkbox checked={d.backNav} disabled={locked} onCheckedChange={(x) => setD({ ...d, backNav: !!x })} />{t("mb_back")}</label>
              </CardContent></Card>
            <Card className="min-w-0"><CardHeader><CardTitle>{t("mb_settings")}</CardTitle></CardHeader>
              <CardContent className="grid gap-3 text-sm">
                <label className="flex items-center gap-2"><Checkbox checked={d.showBreaks} disabled={locked || subs.length < 2} onCheckedChange={(x) => setD({ ...d, showBreaks: !!x })} />{t("mb_breaks")}</label>
                <label className="flex items-center gap-2"><Coffee className="size-4 text-ink-2" aria-hidden />{t("mb_break_len")}
                  <Input type="number" min={0} max={30} value={d.breakMin} disabled={locked || subs.length < 2 || !d.showBreaks} onChange={(e) => setD({ ...d, breakMin: num(e.target.value, 0, 30) })} className="h-8 w-16" aria-label={t("mb_break_len")} />{t("mb_mins")}</label>
                {subs.length < 2 && <small className="text-xs text-ink-2">{t("mb_break_na")}</small>}
                <small className="text-xs text-ink-2">{t("mb_dsat", { q: MOCK[d.scope].q, m: MOCK[d.scope].min })}</small>
              </CardContent></Card>
            {report}
          </div>
        </TabsContent>

        <TabsContent value="pool" className="mt-4 grid gap-4">
          <Card className="min-w-0"><CardHeader><CardTitle>{t("mb_matrix")}</CardTitle><p className="text-xs text-ink-2">{t("mb_matrix_d")}</p></CardHeader>
            <CardContent className="overflow-x-auto"><table className="w-full min-w-[460px] text-sm">
              <thead><tr className="text-left text-xs uppercase tracking-wide text-ink-2"><th className="py-2 pr-3">{t("mb_domain")}</th>{(["e", "m", "h"] as const).map((x) => <th key={x} className="px-2 py-2 text-center">{t("diff_" + x)}</th>)}<th className="px-2 py-2 text-center">{t("mb_total")}</th></tr></thead>
              <tbody>{domains.map((dm) => { const rs = pool.filter((r) => r.data.domain === dm.id); return (
                <tr key={dm.id} className="border-t border-line"><td className="py-2 pr-3 font-semibold">{t("d_" + dm.id)}</td>
                  {(["e", "m", "h"] as const).map((x) => { const n = rs.filter((r) => r.data.difficulty === x).length; return <td key={x} className="px-2 py-2 text-center"><span className={cn("inline-grid min-w-8 place-items-center rounded-lg px-2 py-1 font-bold", n ? "bg-mint text-deep-ink" : "bg-err-bg text-err")}>{n}</span></td>; })}
                  <td className="px-2 py-2 text-center font-bold">{rs.length}</td></tr>); })}</tbody>
            </table></CardContent></Card>
          <Card className="min-w-0"><CardHeader><CardTitle>{t("mb_pool_list", { n: pool.length })}</CardTitle></CardHeader>
            <CardContent>{pool.length ? <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{pool.map((r) => (
              <li key={r.id} className="flex min-w-0 items-center gap-2 rounded-xl border border-line p-2.5 text-sm"><b className="shrink-0 font-mono">{r.id}</b><span className="min-w-0 flex-1 truncate text-ink-2">{SKILL[r.data.skill]?.name || r.data.skill}</span><DiffBadge f={r.data.difficulty} /></li>))}</ul>
              : <p className="py-8 text-center text-sm text-ink-2">{t("mb_pool_empty")}</p>}</CardContent></Card>
        </TabsContent>

        <TabsContent value="preview" className="mt-4">
          <Card className="min-w-0"><CardHeader><CardTitle>{d.name}</CardTitle><p className="text-sm text-ink-2">{t("mb_prev_d", { q: totQ, m: totMin })}</p></CardHeader>
            <CardContent><ol className="grid gap-2.5">{d.modules.map((m, i) => (
              <li key={m.id} className="contents">
                {i > 0 && d.modules[i - 1].sub !== m.sub && subs.length > 1 && d.showBreaks && d.breakMin > 0 && (
                  <div className="flex items-center gap-3 rounded-xl border border-dashed border-line-2 bg-canvas p-3 text-sm"><Coffee className="size-5 text-gold" aria-hidden />{t("mb_prev_break", { n: d.breakMin })}</div>)}
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3.5">
                  <span className="grid size-9 place-items-center rounded-xl bg-green font-bold text-white">{i + 1}</span>
                  <span className="min-w-0 flex-1"><b className="block">{m.name}</b><small className="text-ink-2">{t("mb_prev_mod", { q: m.q, m: m.min })} · {m.sub === "math" ? t(m.calc ? "mb_prev_calc" : "mb_prev_nocalc") : t("mb_prev_rw")}</small></span>
                  <SubjectBadge sub={m.sub} />
                </div></li>))}</ol>
              <ul className="mt-4 grid gap-1.5 text-sm text-ink-2">
                <li>• {t(d.nav === "linear" ? "mb_rule_linear" : "mb_adaptive")}</li>
                <li>• {t(d.backNav ? "mb_rule_back" : "mb_rule_noback")}</li>
                <li>• {t("mb_rule_lock")}</li>
              </ul></CardContent></Card>
        </TabsContent>

        <TabsContent value="versions" className="mt-4">
          <Card className="min-w-0"><CardHeader><CardTitle>{t("mb_tab_versions")}</CardTitle><p className="text-xs text-ink-2">{t("mb_versions_d")}</p></CardHeader>
            <CardContent><ol className="grid gap-2">{[...bp.versions].reverse().map((v) => (
              <li key={v.v} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3 text-sm">
                <b>v{v.v}</b><Badge variant={BV[v.status]}>{t("mb_st_" + v.status)}</Badge>
                <span className="min-w-0 flex-1 text-ink-2">{v.data.name} · {t("mb_totals", { q: v.data.modules.reduce((a, m) => a + m.q, 0), m: v.data.modules.reduce((a, m) => a + m.min, 0) })} · {date(v.at, { dateStyle: "medium" })}{v.note ? ` · ${v.note}` : ""}</span>
                {can("exams.edit") && <Button variant="outline" size="sm" disabled={last.status === "draft"} onClick={() => version(v.v)}><Copy />{t("mb_from_version")}</Button>}
              </li>))}</ol>
              {last.status === "draft" && can("exams.edit") && <p className="mt-3 text-xs text-ink-2">{t("mb_draft_open")}</p>}</CardContent></Card>
        </TabsContent>
      </Tabs>

      {!locked && (
        <div className="sticky bottom-3 z-10 flex flex-wrap items-center justify-end gap-2 rounded-2xl border border-line bg-surface/95 p-3 shadow-lift backdrop-blur">
          <span className="mr-auto text-sm text-ink-2">{t("mb_footer", { v: last.v })}</span>
          <Button variant="outline" onClick={save} disabled={!dirty}><Save />{t("mb_save")}</Button>
          <Button variant="outline" onClick={() => setTab("preview")}><Eye />{t("mb_preview")}</Button>
          {can("exams.publish") && <Button onClick={publish} disabled={fails > 0}><Upload />{t("mb_publish")}</Button>}
        </div>)}

      <Dialog open={add} onOpenChange={setAdd}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("mb_new")}</DialogTitle><DialogDescription>{t("mb_new_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1.5"><Label htmlFor="mbnn">{t("mb_name")}</Label>
            <Input id="mbnn" value={nn} maxLength={80} onChange={(e) => { setNn(e.target.value); setErr(""); }} aria-invalid={!!err} aria-describedby={err ? "mbne" : undefined} />
            {err && <p id="mbne" className="text-sm text-err">{err}</p>}</div>
          <div className="grid gap-1.5"><Label>{t("mb_scope")}</Label>
            <Select value={ns} onValueChange={(v) => setNs(v as MockType)}><SelectTrigger aria-label={t("mb_scope")}><SelectValue /></SelectTrigger>
              <SelectContent>{(["full", "math", "rw"] as MockType[]).map((s) => <SelectItem key={s} value={s}>{t("mb_sc_" + s)}</SelectItem>)}</SelectContent></Select></div>
          <DialogFooter><Button variant="outline" onClick={() => setAdd(false)}>{t("cancel")}</Button><Button onClick={create}>{t("mb_create")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
