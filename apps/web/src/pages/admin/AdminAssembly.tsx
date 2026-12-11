/* AI-A02 Mock test assembly: build a test form from approved questions only, against a blueprint's question targets.
   Coverage, difficulty balance, duplicates and answer-key checks update live; a form can only be approved with no failing check. */
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, CheckCircle2, Plus, Save, Search, Sparkles, Trash2, X } from "lucide-react";
import {
  approvedPool, autoFill, blueprints, bpActive, bpLatest, DOMAINS, formChecks, forms, formStats, newForm, saveForm, SKILL,
  type Form, type Subject,
} from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Checks } from "@/components/admin";
import { DiffBadge, Note, SubjectBadge } from "@/components/common";
import { plainText } from "@/components/MathText";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const SUBS: Subject[] = ["rw", "math"];

export default function AdminAssembly() {
  const { t, date } = useT();
  useTitle(t("fa_t"));
  const { E, can } = useAdmin();
  const edit = can("exams.edit"), appr = can("exams.publish");
  const bps = blueprints(E);
  const targetOf = (id: string) => { const b = bps.find((x) => x.id === id); const d = (b && (bpActive(b) || bpLatest(b)).data); const o = { rw: 0, math: 0 } as Record<Subject, number>;
    d?.modules.forEach((m) => { o[m.sub] += m.q; }); return o; };
  const list = forms(E);
  const [f, setF] = useState<Form>(() => list[0] || newForm(E, bps[0]?.id || "", targetOf(bps[0]?.id || "")));
  const saved = list.find((x) => x.id === f.id);
  const dirty = !saved || JSON.stringify({ ...saved, v: 0, at: 0, by: "", status: "" }) !== JSON.stringify({ ...f, v: 0, at: 0, by: "", status: "" });
  const [flt, setFlt] = useState({ sub: "all", dom: "all", skill: "all", diff: "all" }), [q, setQ] = useState("");
  const pool = approvedPool(E);
  const stats = useMemo(() => formStats(E, f), [E, f]);
  const checks = useMemo(() => formChecks(E, f), [E, f]);
  const fails = checks.filter((c) => c.lv === "fail").length;
  const doms = flt.sub === "all" ? [...DOMAINS.rw, ...DOMAINS.math] : DOMAINS[flt.sub as Subject];
  const skills = Object.values(SKILL).filter((k) => (flt.sub === "all" || k.sub === flt.sub) && (flt.dom === "all" || k.dom === flt.dom));
  const avail = pool.filter((r) => !f.qids.includes(r.id) && (flt.sub === "all" || r.data.sub === flt.sub) && (flt.dom === "all" || r.data.domain === flt.dom)
    && (flt.skill === "all" || r.data.skill === flt.skill) && (flt.diff === "all" || r.data.difficulty === flt.diff)
    && (!q.trim() || (r.id + " " + plainText(r.data.stem)).toLowerCase().includes(q.trim().toLowerCase())));
  const byId = new Map(pool.map((r) => [r.id, r]));
  const bpMin = (() => { const b = bps.find((x) => x.id === f.bp); return b ? (bpActive(b) || bpLatest(b)).data.modules.reduce((a, m) => a + m.min, 0) : 0; })();
  const estMin = Math.round(stats.sec / 60);
  const ro = !edit;
  const upd = (p: Partial<Form>) => setF({ ...f, ...p });
  const move = (i: number, d: -1 | 1) => { const l = [...f.qids]; const j = i + d; if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; upd({ qids: l }); };
  const setFv = (k: keyof typeof flt, v: string) => setFlt({ ...flt, [k]: v, ...(k === "sub" ? { dom: "all", skill: "all" } : k === "dom" ? { skill: "all" } : {}) });

  const save = (approve = false) => {
    if (approve && fails) return toast.error(t("fa_e_fails", { n: fails }));
    const n = saveForm(E, f, approve ? "form_approve" : "form_save"); setF(n);
    toast.success(t(approve ? "fa_approved" : "fa_saved", { id: n.id, v: n.v }));
  };
  const fill = () => { const ids = autoFill(E, f); upd({ qids: ids }); toast.success(t("fa_filled", { n: ids.length - f.qids.length })); };
  const fresh = () => setF(newForm(E, f.bp, targetOf(f.bp)));
  const fSel = (k: keyof typeof flt, label: string, opts: [string, string][]) => (
    <div className="grid min-w-0 gap-1"><Label className="text-xs text-ink-2">{label}</Label>
      <Select value={flt[k]} onValueChange={(v) => setFv(k, v)}><SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
        <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select></div>
  );
  const maxDiff = Math.max(1, ...stats.diff.map((d) => d.n));

  return (
    <Guard perm="exams.view">
      <AdminHead title={t("fa_t")} sub={t("fa_s")} crumb={t("adn_assembly")}>
        {edit && <Button variant="outline" onClick={fresh}><Plus />{t("fa_new")}</Button>}
      </AdminHead>
      <Note>{t("fa_note")}</Note>

      <Card className="min-w-0"><CardContent className="grid gap-3 p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto] md:items-end">
        <div className="grid gap-1"><Label htmlFor="fa-name">{t("fa_name")}</Label><Input id="fa-name" value={f.name} maxLength={80} disabled={ro} onChange={(e) => upd({ name: e.target.value })} /></div>
        <div className="grid gap-1"><Label htmlFor="fa-bp">{t("fa_bp")}</Label>
          <Select value={f.bp} disabled={ro} onValueChange={(v) => upd({ bp: v, target: targetOf(v) })}><SelectTrigger id="fa-bp"><SelectValue /></SelectTrigger>
            <SelectContent>{bps.map((b) => <SelectItem key={b.id} value={b.id}>{bpLatest(b).data.name}</SelectItem>)}</SelectContent></Select></div>
        {SUBS.map((s) => (
          <div key={s} className="grid gap-1"><Label htmlFor={"fa-t-" + s}>{t("fa_target_" + s)}</Label>
            <Input id={"fa-t-" + s} type="number" min={0} max={60} className="w-24" disabled={ro} value={f.target[s]} onChange={(e) => upd({ target: { ...f.target, [s]: Math.max(0, Math.min(60, Math.round(+e.target.value) || 0)) } })} /></div>))}
      </CardContent></Card>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_340px]">
        {/* pool */}
        <Card className="min-w-0"><CardContent className="grid content-start gap-3 p-5">
          <div className="flex items-center justify-between gap-2"><b>{t("fa_pool")}</b><Badge variant="outline">{t("fa_pool_n", { n: avail.length })}</Badge></div>
          <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
            <Label htmlFor="fa-q" className="sr-only">{t("fa_search")}</Label>
            <Input id="fa-q" type="search" className="pl-9" placeholder={t("fa_search")} value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="grid gap-2 sm:grid-cols-2">
            {fSel("sub", t("aq_f_sub"), [["all", t("all")], ["math", t("math")], ["rw", t("rw")]])}
            {fSel("dom", t("aq_f_dom"), [["all", t("aq_all_dom")], ...doms.map((d) => [d.id, t("d_" + d.id)] as [string, string])])}
            {fSel("skill", t("aq_f_skill"), [["all", t("mi_all_skills")], ...skills.map((k) => [k.id, k.name] as [string, string])])}
            {fSel("diff", t("aq_f_diff"), [["all", t("all")], ["e", t("diff_e")], ["m", t("diff_m")], ["h", t("diff_h")]])}
          </div>
          <ul className="grid max-h-[520px] gap-1.5 overflow-auto pr-1">
            {avail.slice(0, 60).map((r) => (
              <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border border-line px-3 py-2">
                <div className="min-w-0"><div className="flex flex-wrap items-center gap-1.5 text-xs"><b className="font-mono">{r.id}</b><SubjectBadge sub={r.data.sub} /><DiffBadge f={r.data.difficulty} /></div>
                  <p className="truncate text-sm text-ink-2">{plainText(r.data.stem)}</p></div>
                {!ro && <Button size="sm" variant="outline" onClick={() => upd({ qids: [...f.qids, r.id] })} aria-label={t("fa_add_x", { id: r.id })}><Plus /></Button>}
              </li>))}
            {!avail.length && <li className="py-6 text-center text-sm text-ink-2">{t("fa_pool_empty")}</li>}
          </ul>
        </CardContent></Card>

        {/* form */}
        <Card className="min-w-0"><CardContent className="grid content-start gap-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <b>{t("fa_form", { id: f.id })}</b>
            <div className="flex items-center gap-2"><Badge variant={saved?.status === "approved" && !dirty ? "default" : "muted"}>{t(saved?.status === "approved" && !dirty ? "fa_st_approved" : "fa_st_draft")}</Badge>
              {!ro && <Button size="sm" variant="outline" onClick={fill}><Sparkles />{t("fa_autofill")}</Button>}</div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {SUBS.map((s) => { const n = stats[s], tg = f.target[s]; return (
              <div key={s} className="rounded-lg border border-line p-2.5"><div className="flex justify-between"><span>{t(s)}</span><b className={cn(tg && n !== tg && "text-err")}>{n} / {tg}</b></div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"><div className={cn("h-full rounded-full", s === "math" ? "bg-purple" : "bg-green")} style={{ width: `${tg ? Math.min(100, (n / tg) * 100) : 0}%` }} /></div></div>); })}
          </div>
          <ol className="grid max-h-[560px] gap-1.5 overflow-auto pr-1">
            {f.qids.map((id, i) => { const r = byId.get(id); return (
              <li key={id + i} className={cn("grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-2 rounded-lg border px-3 py-2", r ? "border-line" : "border-err/50 bg-err-bg")}>
                <span className="text-sm font-semibold text-ink-2">{i + 1}</span>
                <div className="min-w-0"><div className="flex flex-wrap items-center gap-1.5 text-xs"><b className="font-mono">{id}</b>{r && <><SubjectBadge sub={r.data.sub} /><DiffBadge f={r.data.difficulty} /><span className="text-ink-2">{t("d_" + r.data.domain)}</span></>}</div>
                  <p className="truncate text-sm text-ink-2">{r ? plainText(r.data.stem) : t("fa_missing")}</p></div>
                {!ro && <div className="flex gap-0.5">
                  <Button size="icon" variant="ghost" className="size-8" disabled={i === 0} onClick={() => move(i, -1)} aria-label={t("fa_up_x", { id })}><ArrowUp /></Button>
                  <Button size="icon" variant="ghost" className="size-8" disabled={i === f.qids.length - 1} onClick={() => move(i, 1)} aria-label={t("fa_down_x", { id })}><ArrowDown /></Button>
                  <Button size="icon" variant="ghost" className="size-8" onClick={() => upd({ qids: f.qids.filter((_, j) => j !== i) })} aria-label={t("fa_remove_x", { id })}><X /></Button></div>}
              </li>); })}
            {!f.qids.length && <li className="py-8 text-center text-sm text-ink-2">{t("fa_form_empty")}</li>}
          </ol>
          {!!f.qids.length && !ro && <Button variant="ghost" size="sm" className="justify-self-start" onClick={() => upd({ qids: [] })}><Trash2 />{t("fa_clear")}</Button>}
        </CardContent></Card>

        {/* checks */}
        <div className="grid min-w-0 content-start gap-4">
          <Card><CardContent className="grid gap-3 p-5"><div className="flex items-center justify-between gap-2"><b>{t("fa_quality")}</b>
            {fails ? <Badge variant="err">{t("bpb_fails", { n: fails })}</Badge> : <Badge><CheckCircle2 className="size-3.5" />{t("bpb_valid")}</Badge>}</div>
            <Checks items={checks} label={t("fa_quality")} /></CardContent></Card>
          <Card><CardContent className="grid gap-3 p-5"><b>{t("fa_diff")}</b>
            <div className="flex h-28 items-end gap-3" role="img" aria-label={stats.diff.map((d) => `${t("diff_" + d.d)}: ${d.n}`).join(", ")}>
              {stats.diff.map((d) => (<div key={d.d} className="grid flex-1 justify-items-center gap-1 text-xs"><b>{d.n}</b>
                <div className={cn("w-full rounded-t-md", d.d === "e" ? "bg-green" : d.d === "m" ? "bg-gold" : "bg-err")} style={{ height: `${(d.n / maxDiff) * 80}px` }} /><span className="text-ink-2">{t("diff_" + d.d)}</span></div>))}
            </div></CardContent></Card>
          <Card><CardContent className="grid gap-2 p-5 text-sm"><b>{t("fa_coverage")}</b>
            {SUBS.filter((s) => f.target[s]).map((s) => (
              <div key={s} className="grid gap-1"><small className="font-semibold text-ink-2">{t(s)}</small>
                {stats.domains.filter((d) => d.s === s).map((d) => (<div key={d.id} className="flex justify-between gap-2"><span className="truncate">{t("d_" + d.id)}</span><b className={cn(!d.n && "text-gold")}>{d.n}</b></div>))}</div>))}
            <div className="mt-2 flex justify-between border-t border-line pt-2"><span>{t("fa_est")}</span><b className={cn(bpMin && estMin > bpMin && "text-err")}>{t("fa_est_v", { m: estMin, b: bpMin })}</b></div>
            <small className="text-xs text-ink-2">{t("fa_est_d")}</small></CardContent></Card>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        {edit && <Button variant="outline" disabled={!dirty} onClick={() => save(false)}><Save />{t("fa_save")}</Button>}
        {appr && <Button disabled={fails > 0 || !f.qids.length} onClick={() => save(true)}><CheckCircle2 />{t("fa_approve")}</Button>}
        {!edit && <p className="text-sm text-ink-2">{t("bpb_readonly")}</p>}
      </div>

      <Card className="min-w-0"><CardContent className="grid gap-2 p-5"><b>{t("fa_forms")}</b>
        {list.length ? <ul className="grid gap-1.5 text-sm">{list.map((x) => (
          <li key={x.id}><button type="button" onClick={() => setF(x)} className={cn("flex w-full flex-wrap items-center gap-2 rounded-lg border px-3 py-2 text-left hover:bg-canvas", x.id === f.id ? "border-green" : "border-line")}>
            <b className="font-mono">{x.id}</b><span className="min-w-0 flex-1 truncate">{x.name}</span><span className="text-ink-2">{t("fa_qn", { n: x.qids.length })} · v{x.v} · {date(x.at, { month: "short", day: "numeric" })}</span>
            <Badge variant={x.status === "approved" ? "default" : "muted"}>{t("fa_st_" + x.status)}</Badge></button></li>))}</ul>
          : <p className="text-sm text-ink-2">{t("fa_no_forms")}</p>}
      </CardContent></Card>
    </Guard>
  );
}
