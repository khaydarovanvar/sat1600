/* AI-A01 Exam blueprint builder: a visual timeline of sections, modules and breaks, rules, accommodations and the
   scoring map, with draft → review → approved → published states. Approval needs a different role from the submitter,
   and only an approved version can be published. Attempts already started keep the version they began on. */
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { BookOpen, Calculator, CheckCircle2, Coffee, GitBranch, Lock, Plus, Save, Send, ShieldCheck, Upload, XCircle } from "lucide-react";
import {
  blueprints, bpExt, bpFlow, bpFlowRec, bpLatest, bpPool, clearFlow, MOCK, newBpVersion, openAttempts, publishApproved, reviewBp, saveBpDraft, saveBpExt, submitBp, validateBlueprint,
  type BpData, type BpExt, type BpFlow,
} from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Checks } from "@/components/admin";
import { Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const FV: Record<BpFlow, "default" | "warn" | "purple" | "muted" | "outline" | "err" | "solid"> = { draft: "muted", review: "purple", changes: "err", approved: "default", published: "solid", retired: "outline" };

export default function AdminBlueprints() {
  const { t, date } = useT();
  useTitle(t("bpb_t"));
  const { E, can, role } = useAdmin();
  const edit = can("exams.edit"), pub = can("exams.publish");
  const [sp, setSp] = useSearchParams();
  const all = blueprints(E);
  const bp = all.find((b) => b.id === sp.get("id")) || all[0];
  const last = bpLatest(bp), flow = bpFlow(E, bp, last), rec = bpFlowRec(E, bp, last);
  const draft = last.status === "draft", locked = !draft || flow === "review" || flow === "approved";
  const [d, setD] = useState<BpData>(last.data), [ext, setExt] = useState<BpExt>(bpExt(E, bp, last));
  const [rv, setRv] = useState<null | "approve" | "changes">(null), [note, setNote] = useState("");
  useEffect(() => { setD(last.data); setExt(bpExt(E, bp, last)); }, [bp.id, last.v, last.at]); // eslint-disable-line react-hooks/exhaustive-deps
  const dirty = JSON.stringify(d) !== JSON.stringify(last.data) || JSON.stringify(ext) !== JSON.stringify(bpExt(E, bp, last));
  const checks = validateBlueprint(E, d), fails = checks.filter((c) => c.lv === "fail").length;
  const totalMin = d.modules.reduce((a, m) => a + m.min, 0) + (d.breakMin || 0), totalQ = d.modules.reduce((a, m) => a + m.q, 0);
  const pool = bpPool(E, d);
  const when = (at: number) => date(at, { month: "short", day: "numeric", year: "numeric" });
  const mod = (i: number, p: Partial<BpData["modules"][number]>) => setD({ ...d, modules: d.modules.map((m, j) => (j === i ? { ...m, ...p } : m)) });
  const firstMath = d.modules.findIndex((m) => m.sub === "math");

  const save = () => {
    let b = bp;
    if (JSON.stringify(d) !== JSON.stringify(last.data)) b = saveBpDraft(E, bp, d);
    saveBpExt(E, b, ext); toast.success(t("bpb_saved"));
  };
  const submit = () => {
    try { if (dirty) save(); submitBp(E, blueprints(E).find((x) => x.id === bp.id)!); toast.success(t("bpb_submitted")); }
    catch (e) { toast.error(t("bpb_e_" + (e as Error).message)); }
  };
  const review = () => {
    try { reviewBp(E, bp, rv === "approve", note); setRv(null); setNote(""); toast.success(t(rv === "approve" ? "bpb_approved" : "bpb_changes_sent")); }
    catch (e) { toast.error(t("bpb_e_" + (e as Error).message)); }
  };
  const publish = () => { try { publishApproved(E, bp); toast.success(t("bpb_published", { v: last.v })); } catch (e) { toast.error(t("bpb_e_" + (e as Error).message)); } };
  const version = () => { newBpVersion(E, bp); toast.success(t("mb_new_version", { v: last.v + 1 })); };
  const pick = (id: string) => { const n = new URLSearchParams(sp); n.set("id", id); setSp(n, { replace: true }); };

  const timeline = (
    <Card className="min-w-0"><CardContent className="grid gap-3 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2"><b>{t("bpb_timeline", { min: totalMin, q: totalQ })}</b>
        <small className="text-ink-2">{t("bpb_official", { min: MOCK[d.scope].min, q: MOCK[d.scope].q })}</small></div>
      <ol className="grid gap-2">
        {d.modules.map((m, i) => (
          <li key={m.id}>
            {i === firstMath && firstMath > 0 && (
              <div className="mb-2 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-line bg-canvas px-4 py-2.5 text-sm">
                <Coffee className="size-4 text-gold" /><b className="flex-1">{t("bpb_break")}</b>
                <Label htmlFor="bpb-break" className="sr-only">{t("bpb_break_min")}</Label>
                <Input id="bpb-break" type="number" min={0} max={30} disabled={locked || !edit} value={d.breakMin} onChange={(e) => setD({ ...d, breakMin: Math.max(0, Math.min(30, Math.round(+e.target.value))) })} className="h-8 w-20" />
                <span className="text-ink-2">{t("bpb_min")}</span></div>)}
            <div className={cn("grid gap-3 rounded-xl border p-3 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto_auto] sm:items-center", m.sub === "math" ? "border-purple/30 bg-purple-bg/40" : "border-green/30 bg-mint/40")}>
              <span className={cn("grid size-9 place-items-center rounded-lg text-white [&_svg]:size-5", m.sub === "math" ? "bg-purple" : "bg-green")}>{m.sub === "math" ? <Calculator /> : <BookOpen />}</span>
              <div className="min-w-0"><b className="block truncate">{m.name}</b><small className="text-ink-2">{t("bpb_step", { n: i + 1 })}</small></div>
              <label className="flex items-center gap-1.5 text-sm"><Input type="number" min={1} max={60} aria-label={t("bpb_q_of", { m: m.name })} disabled={locked || !edit} value={m.q} onChange={(e) => mod(i, { q: Math.round(+e.target.value) })} className="h-8 w-16" />{t("bpb_q")}</label>
              <label className="flex items-center gap-1.5 text-sm"><Input type="number" min={1} max={120} aria-label={t("bpb_min_of", { m: m.name })} disabled={locked || !edit} value={m.min} onChange={(e) => mod(i, { min: Math.round(+e.target.value) })} className="h-8 w-16" />{t("bpb_min")}</label>
              <label className="flex items-center gap-1.5 text-sm"><Switch checked={m.calc} disabled={locked || !edit} onCheckedChange={(v) => mod(i, { calc: v })} aria-label={t("bpb_calc_of", { m: m.name })} />{t("bpb_calc")}</label>
            </div>
          </li>))}
      </ol>
    </CardContent></Card>
  );

  return (
    <Guard perm="exams.view">
      <AdminHead title={t("bpb_t")} sub={t("bpb_s")} crumb={t("adn_blueprints")}>
        <Button variant="outline" asChild><Link to="/admin/mock-tests"><Plus />{t("bpb_new")}</Link></Button>
      </AdminHead>

      <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:items-end">
        <div className="grid gap-1"><Label htmlFor="bpb-pick">{t("bpb_pick")}</Label>
          <Select value={bp.id} onValueChange={pick}><SelectTrigger id="bpb-pick"><SelectValue /></SelectTrigger>
            <SelectContent>{all.map((b) => <SelectItem key={b.id} value={b.id}>{bpLatest(b).data.name} · {b.id}</SelectItem>)}</SelectContent></Select></div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Badge variant="outline">v{last.v}</Badge><Badge variant={FV[flow]}>{t("bpb_f_" + flow)}</Badge>
          {rec?.state === "review" && <span className="text-ink-2">{t("bpb_sub_by", { r: t("adm_r_" + rec.sub) })}</span>}
          {rec?.state === "changes" && rec.note && <span className="text-err">{t("bpb_changes_note", { n: rec.note })}</span>}
          {rec?.state === "approved" && <span className="text-ink-2">{t("bpb_appr_by", { r: t("adm_r_" + (rec.by || "")) })}</span>}
        </div>
      </div>

      {!draft && <Note>{t("bpb_locked_pub")}</Note>}
      {draft && locked && <Note>{t("bpb_locked_review")}</Note>}

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="grid min-w-0 content-start gap-4">
          <Card className="min-w-0"><CardContent className="grid gap-3 p-5 sm:grid-cols-2">
            <div className="grid gap-1 sm:col-span-2"><Label htmlFor="bpb-name">{t("bpb_name")}</Label><Input id="bpb-name" value={d.name} maxLength={80} disabled={locked || !edit} onChange={(e) => setD({ ...d, name: e.target.value })} /></div>
            <div className="text-sm"><span className="text-ink-2">{t("bpb_scope")}: </span><b>{t("bpb_scope_" + d.scope)}</b></div>
            <div className="text-sm"><span className="text-ink-2">{t("bpb_pool")}: </span><b>{t("bpb_pool_n", { n: pool.length })}</b></div>
          </CardContent></Card>
          {timeline}
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><b>{t("bpb_rules")}</b>
              <div className="flex items-center justify-between gap-2 text-sm"><span>{t("bpb_nav")}</span><Badge variant="outline">{t("bpb_nav_linear")}</Badge></div>
              <label className="flex items-center justify-between gap-2 text-sm"><span>{t("bpb_back")}</span><Switch checked={d.backNav} disabled={locked || !edit} onCheckedChange={(v) => setD({ ...d, backNav: v })} /></label>
              <div className="flex items-center justify-between gap-2 text-sm"><span>{t("bpb_switch")}</span><Badge variant="outline">{t("bpb_not_allowed")}</Badge></div>
              <label className="flex items-center justify-between gap-2 text-sm"><span>{t("bpb_show_breaks")}</span><Switch checked={d.showBreaks} disabled={locked || !edit} onCheckedChange={(v) => setD({ ...d, showBreaks: v })} /></label>
              <div className="flex items-center justify-between gap-2 text-sm"><span>{t("bpb_ai")}</span><Badge variant="err"><Lock className="size-3" />{t("bpb_blocked")}</Badge></div>
              <small className="text-xs text-ink-2">{t("bpb_adaptive")}</small>
            </CardContent></Card>
            <Card className="min-w-0"><CardContent className="grid gap-2 p-5"><b>{t("bpb_accom")}</b>
              {(["1.5", "2"] as const).map((x) => (
                <label key={x} className="flex items-center gap-2 text-sm"><Checkbox checked={ext.extra.includes(x)} disabled={locked || !edit} onCheckedChange={(v) => setExt({ ...ext, extra: v ? [...ext.extra, x].sort() as BpExt["extra"] : ext.extra.filter((y) => y !== x) })} />{t("bpb_extra", { x })}</label>))}
              <label className="flex items-center gap-2 text-sm"><Checkbox checked={ext.restBreaks} disabled={locked || !edit} onCheckedChange={(v) => setExt({ ...ext, restBreaks: !!v })} />{t("bpb_rest")}</label>
              <label className="flex items-center gap-2 text-sm"><Checkbox checked={ext.reader} disabled={locked || !edit} onCheckedChange={(v) => setExt({ ...ext, reader: !!v })} />{t("bpb_reader")}</label>
              <b className="mt-2">{t("bpb_scoring")}</b>
              <Select value={ext.scoring} onValueChange={(v) => setExt({ ...ext, scoring: v as BpExt["scoring"] })} disabled={locked || !edit}><SelectTrigger aria-label={t("bpb_scoring")}><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="estimate">{t("bpb_sc_estimate")}</SelectItem><SelectItem value="raw">{t("bpb_sc_raw")}</SelectItem></SelectContent></Select>
              <small className="text-xs text-ink-2">{t("bpb_scoring_d")}</small>
            </CardContent></Card>
          </div>
        </div>

        <div className="grid min-w-0 content-start gap-4">
          <Card><CardContent className="grid gap-3 p-5"><div className="flex items-center justify-between"><b>{t("bpb_validation")}</b>{fails ? <Badge variant="err"><XCircle className="size-3.5" />{t("bpb_fails", { n: fails })}</Badge> : <Badge><CheckCircle2 className="size-3.5" />{t("bpb_valid")}</Badge>}</div>
            <Checks items={checks.map((c) => ({ ...c, k: "mb_ck_" + c.k + (c.lv === "ok" ? "" : "_x") }))} label={t("bpb_validation")} /></CardContent></Card>
          <Card><CardContent className="grid gap-2 p-5 text-sm"><b className="flex items-center gap-2"><ShieldCheck className="size-4" />{t("bpb_attempts")}</b>
            <p>{t("bpb_attempts_d", { n: openAttempts(E) })}</p></CardContent></Card>
          <Card><CardContent className="grid gap-2 p-5"><b className="flex items-center gap-2"><GitBranch className="size-4" />{t("bpb_history")}</b>
            <ul className="grid gap-1.5 text-sm">{[...bp.versions].reverse().map((v) => { const fl = bpFlow(E, bp, v); return (
              <li key={v.v} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2"><b className="w-9 font-mono">v{v.v}</b><span className="flex-1">{when(v.at)}</span><Badge variant={FV[fl]}>{t("bpb_f_" + fl)}</Badge></li>); })}</ul></CardContent></Card>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        {!draft && edit && <Button variant="outline" onClick={version}><Plus />{t("bpb_new_version", { v: last.v + 1 })}</Button>}
        {draft && edit && !locked && <Button variant="outline" disabled={!dirty} onClick={save}><Save />{t("bpb_save")}</Button>}
        {draft && edit && (flow === "draft" || flow === "changes") && <Button variant="outline" disabled={fails > 0} onClick={submit}><Send />{t("bpb_submit")}</Button>}
        {draft && edit && flow === "review" && <Button variant="ghost" onClick={() => { clearFlow(E, bp); toast.success(t("bpb_withdrawn")); }}>{t("bpb_withdraw")}</Button>}
        {flow === "review" && pub && <>
          <Button variant="outline" onClick={() => { setNote(""); setRv("changes"); }}>{t("bpb_req_changes")}</Button>
          <Button onClick={() => { setNote(""); setRv("approve"); }}><CheckCircle2 />{t("bpb_approve")}</Button></>}
        {flow === "approved" && pub && <Button onClick={publish}><Upload />{t("bpb_publish")}</Button>}
        {!edit && <p className="flex items-center gap-2 text-sm text-ink-2"><Lock className="size-4" />{t("bpb_readonly")}</p>}
      </div>

      <Dialog open={!!rv} onOpenChange={(o) => !o && setRv(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t(rv === "approve" ? "bpb_approve_t" : "bpb_changes_t", { v: last.v })}</DialogTitle><DialogDescription>{t("bpb_four_eyes")}</DialogDescription></DialogHeader>
          <div className="grid gap-1"><Label htmlFor="bpb-note">{t(rv === "approve" ? "bpb_note_opt" : "bpb_note_req")}</Label><Textarea id="bpb-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></div>
          {rec && rec.sub === role && <p className="text-sm text-err" role="alert">{t("bpb_e_self")}</p>}
          <DialogFooter><Button variant="outline" onClick={() => setRv(null)}>{t("cancel")}</Button>
            <Button disabled={(rv === "changes" && note.trim().length < 10) || rec?.sub === role} onClick={review}>{t(rv === "approve" ? "bpb_approve" : "bpb_req_changes")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
