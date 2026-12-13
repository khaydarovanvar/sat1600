/* W-A04 Question editor: EN/RU/UZ tabs, answer choices, explanation steps, metadata, validation, preview and version history. */
import { useEffect, useMemo, useState } from "react";
import { Link, useBlocker, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, CheckCircle2, Circle, History, Plus, RotateCcw, Save, Send, TriangleAlert, Upload, X } from "lucide-react";
import { DOMAINS, duplicates, emptyQuestion, getQuestion, ID_RE, nextQuestionId, saveQuestion, SKILL, validateQuestion, type CStatus, type QData, type QSource } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { SafeMathText } from "@/components/MathText";
import { LETTERS } from "@/components/common";
import { CS_V, PreviewQ } from "./AdminQuestions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Loc = "en" | "ru" | "uz";

export default function QuestionEditor() {
  const { t, date } = useT();
  const { id = "new" } = useParams();
  const { E, can } = useAdmin();
  const nav = useNavigate();
  const isNew = id === "new";
  const rec = isNew ? null : getQuestion(E, id);
  const init = useMemo(() => (rec ? JSON.parse(JSON.stringify(rec.data)) as QData : emptyQuestion(nextQuestionId(E))), [id, rec?.v]); // eslint-disable-line react-hooks/exhaustive-deps
  const [d, setD] = useState<QData>(init), [loc, setLoc] = useState<Loc>("en"), [note, setNote] = useState(""), [saved, setSaved] = useState(false);
  const [restore, setRestore] = useState<number | null>(null), [tag, setTag] = useState("");
  useEffect(() => { setD(init); setSaved(false); }, [init]);
  useTitle(isNew ? t("qe_new") : t("qe_t", { id }));
  const ro = !can("content.edit");
  const dirty = !saved && JSON.stringify(d) !== JSON.stringify(init);
  const blocker = useBlocker(({ currentLocation, nextLocation }) => dirty && currentLocation.pathname !== nextLocation.pathname);
  useEffect(() => { const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } }; window.addEventListener("beforeunload", h); return () => window.removeEventListener("beforeunload", h); }, [dirty]);

  if (!isNew && !rec) return <Guard perm="content.view"><Card className="p-10 text-center"><p className="mb-4 font-semibold">{t("qe_missing", { id })}</p><Button asChild variant="outline"><Link to="/admin/questions">{t("qe_back")}</Link></Button></Card></Guard>;

  const set = (p: Partial<QData>) => { setD({ ...d, ...p }); setSaved(false); };
  const v = validateQuestion(d);
  const idTaken = isNew && !!getQuestion(E, d.id);
  const idOk = ID_RE.test(d.id) && !idTaken;
  const dups = d.stem.trim() ? duplicates(E, d.stem, isNew ? undefined : id, d.passage) : [];
  const allOk = idOk && Object.values(v).every(Boolean);
  const steps = loc === "en" ? d.steps : d.stepsT?.[loc] || [];
  const setSteps = (s: string[]) => (loc === "en" ? set({ steps: s }) : set({ stepsT: { ...d.stepsT, [loc]: s } }));
  const locDone = (l: Loc) => l === "en" ? v.solution : (d.stepsT?.[l] || []).filter((x) => x.trim()).length >= d.steps.filter((x) => x.trim()).length && d.steps.some((x) => x.trim());
  const sk = DOMAINS[d.sub].flatMap((x) => x.skills.map((k) => ({ ...k, dom: x.id }))).filter((k) => k.dom === d.domain);

  const save = (st: CStatus) => {
    if (st !== "draft" && !allOk) { toast.error(t("qe_fix_first")); return; }
    if (!idOk) { toast.error(t("qe_e_id")); document.getElementById("qid")?.focus(); return; }
    const clean: QData = { ...d, steps: d.steps.filter((x) => x.trim()), stepsT: Object.fromEntries(Object.entries(d.stepsT || {}).map(([k, a]) => [k, (a || []).filter((x) => x.trim())])) };
    saveQuestion(E, clean, st, note.trim() || undefined);
    setSaved(true); setNote("");
    toast.success(t("qe_saved_" + st));
    if (isNew) setTimeout(() => nav(`/admin/questions/${d.id}`, { replace: true }), 0);
  };
  const checks: [boolean, string][] = [[idOk, "qe_c_id"], [v.stem, "qe_c_stem"], [v.choices, "qe_c_choices"], [v.answer, "qe_c_answer"], [v.solution, "qe_c_solution"], [v.meta, "qe_c_meta"], [v.format, "qe_c_format"]];

  return (
    <Guard perm="content.view">
      <AdminHead title={isNew ? t("qe_new") : t("qe_t", { id })} sub={t("qe_s")} crumb={t("adn_questions")}>
        <div className="flex flex-wrap items-center gap-2">
          {rec && <Badge variant={CS_V[rec.status]}>{t("cs_" + rec.status)} · v{rec.v}</Badge>}
          {dirty && <Badge variant="warn">{t("qe_unsaved")}</Badge>}
          <Button variant="outline" asChild><Link to="/admin/questions">{t("qe_back")}</Link></Button>
        </div>
      </AdminHead>
      {ro && <p className="rounded-xl bg-warn-bg px-4 py-2.5 text-sm text-warn-ink">{t("qe_readonly")}</p>}

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="grid min-w-0 content-start gap-4">
          <Card className="min-w-0"><CardContent className="grid gap-4 pt-5">
            <div className="grid gap-3 sm:grid-cols-[200px_minmax(0,1fr)]">
              <div className="grid gap-1.5"><Label htmlFor="qid">{t("qe_id")}</Label>
                <Input id="qid" value={d.id} disabled={!isNew || ro} onChange={(e) => set({ id: e.target.value.trim() })} aria-invalid={!idOk} className="font-mono" />
                {!idOk && <small className="text-err">{idTaken ? t("qe_e_id_taken") : t("qe_e_id")}</small>}</div>
              <div className="grid min-w-0 gap-1.5"><Label>{t("qe_lang")}</Label>
                <Tabs value={loc} onValueChange={(x) => setLoc(x as Loc)}><TabsList className="max-w-full">{(["en", "ru", "uz"] as Loc[]).map((l) => (
                  <TabsTrigger key={l} value={l} className="gap-1.5">{l.toUpperCase()}{locDone(l) ? <CheckCircle2 className="size-3.5 text-green-ink" /> : <Circle className="size-3.5 text-ink-2" />}</TabsTrigger>))}</TabsList></Tabs></div>
            </div>
            {loc !== "en" && <p className="rounded-lg bg-mint px-3 py-2 text-sm text-deep-ink">{t("qe_loc_note")}</p>}
            {d.sub === "rw" && <div className="grid gap-1.5"><Label htmlFor="qpas">{t("qe_passage")}</Label>
              <Textarea id="qpas" rows={4} value={d.passage || ""} disabled={ro || loc !== "en"} onChange={(e) => set({ passage: e.target.value || undefined })} /></div>}
            <div className="grid gap-1.5"><Label htmlFor="qstem">{t("qe_stem")}</Label>
              <Textarea id="qstem" rows={3} value={d.stem} disabled={ro || loc !== "en"} onChange={(e) => set({ stem: e.target.value })} aria-invalid={!v.stem} />
              <small className="text-ink-2">{t("qe_math_hint")}</small></div>
            <fieldset className="grid gap-2" disabled={ro || loc !== "en"}>
              <legend className="mb-1.5 text-sm font-semibold">{t("qe_choices")}</legend>
              {d.choices.map((c, i) => (
                <div key={i} className={cn("flex items-center gap-2 rounded-xl border p-2", d.answer === i ? "border-green bg-mint" : "border-line")}>
                  <input type="radio" name="qans" checked={d.answer === i} onChange={() => set({ answer: i })} className="size-4 accent-[#078443]" aria-label={t("qe_correct", { l: LETTERS[i] })} />
                  <b className="w-5 text-center">{LETTERS[i]}</b>
                  <Input value={c} onChange={(e) => { const n = [...d.choices]; n[i] = e.target.value; set({ choices: n }); }} aria-label={t("qe_choice", { l: LETTERS[i] })} className="h-10 min-w-0 flex-1" />
                  {d.answer === i && <Badge variant="solid" className="max-sm:hidden">{t("qe_answer")}</Badge>}
                </div>))}
            </fieldset>
            <div className="grid gap-2">
              <div className="flex items-center justify-between gap-2"><span className="text-sm font-semibold">{t("qe_steps", { l: loc.toUpperCase() })}</span>
                {!ro && <Button size="sm" variant="outline" onClick={() => setSteps([...steps, ""])}><Plus />{t("qe_add_step")}</Button>}</div>
              {loc !== "en" && !steps.length && <p className="text-sm text-ink-2">{t("qe_no_tr")}</p>}
              {steps.map((s, i) => (
                <div key={i} className="grid gap-1.5 rounded-xl border border-line p-2.5">
                  {loc !== "en" && d.steps[i] && <small className="text-ink-2">EN: {d.steps[i]}</small>}
                  <div className="flex items-start gap-2"><span className="mt-2.5 grid size-6 shrink-0 place-items-center rounded-full bg-mint text-xs font-bold text-deep-ink">{i + 1}</span>
                    <Textarea rows={2} value={s} disabled={ro} onChange={(e) => { const n = [...steps]; n[i] = e.target.value; setSteps(n); }} aria-label={t("qe_step_n", { n: i + 1 })} className="min-w-0 flex-1" />
                    {!ro && <div className="flex flex-col gap-0.5">
                      <Button size="icon-sm" variant="ghost" disabled={i === 0} onClick={() => { const n = [...steps]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; setSteps(n); }} aria-label={t("qe_up")}><ArrowUp /></Button>
                      <Button size="icon-sm" variant="ghost" disabled={i === steps.length - 1} onClick={() => { const n = [...steps]; [n[i + 1], n[i]] = [n[i], n[i + 1]]; setSteps(n); }} aria-label={t("qe_down")}><ArrowDown /></Button>
                      <Button size="icon-sm" variant="ghost" onClick={() => setSteps(steps.filter((_, j) => j !== i))} aria-label={t("qe_rm_step", { n: i + 1 })}><X /></Button></div>}</div>
                </div>))}
            </div>
          </CardContent></Card>

          <Card className="min-w-0"><CardHeader><CardTitle>{t("qe_preview")}</CardTitle></CardHeader><CardContent className="grid gap-3">
            <PreviewQ r={{ id: d.id, v: 0, status: "draft", at: 0, data: d, versions: [] }} />
            {steps.some((x) => x.trim()) && <div className="rounded-xl bg-canvas p-3.5"><b className="mb-1.5 block text-sm">{t("qe_expl", { l: loc.toUpperCase() })}</b>
              <ol className="grid list-decimal gap-1 pl-5 text-sm">{steps.filter((x) => x.trim()).map((s, i) => <li key={i}><SafeMathText text={s} /></li>)}</ol></div>}
          </CardContent></Card>
        </div>

        <div className="grid min-w-0 content-start gap-4">
          <Card><CardHeader><CardTitle>{t("qe_meta")}</CardTitle></CardHeader><CardContent className="grid gap-3">
            <div className="grid gap-1.5"><Label>{t("aq_f_sub")}</Label>
              <Select value={d.sub} disabled={ro} onValueChange={(x) => { const s = x as QData["sub"], dm = DOMAINS[s][0]; set({ sub: s, domain: dm.id, skill: dm.skills[0].id, passage: s === "math" ? undefined : d.passage }); }}>
                <SelectTrigger aria-label={t("aq_f_sub")}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="math">{t("math")}</SelectItem><SelectItem value="rw">{t("rw")}</SelectItem></SelectContent></Select></div>
            <div className="grid gap-1.5"><Label>{t("aq_f_dom")}</Label>
              <Select value={d.domain} disabled={ro} onValueChange={(x) => set({ domain: x, skill: DOMAINS[d.sub].find((y) => y.id === x)!.skills[0].id })}>
                <SelectTrigger aria-label={t("aq_f_dom")}><SelectValue /></SelectTrigger><SelectContent>{DOMAINS[d.sub].map((x) => <SelectItem key={x.id} value={x.id}>{t("d_" + x.id)}</SelectItem>)}</SelectContent></Select></div>
            <div className="grid gap-1.5"><Label>{t("aq_f_skill")}</Label>
              <Select value={d.skill} disabled={ro} onValueChange={(x) => set({ skill: x })}>
                <SelectTrigger aria-label={t("aq_f_skill")}><SelectValue /></SelectTrigger><SelectContent>{sk.map((k) => <SelectItem key={k.id} value={k.id}>{SKILL[k.id]?.name || k.name}</SelectItem>)}</SelectContent></Select></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5"><Label>{t("aq_f_diff")}</Label>
                <Select value={d.difficulty} disabled={ro} onValueChange={(x) => set({ difficulty: x as QData["difficulty"] })}>
                  <SelectTrigger aria-label={t("aq_f_diff")}><SelectValue /></SelectTrigger><SelectContent>{(["e", "m", "h"] as const).map((x) => <SelectItem key={x} value={x}>{t("diff_" + x)}</SelectItem>)}</SelectContent></Select></div>
              <div className="grid gap-1.5"><Label>{t("aq_f_src")}</Label>
                <Select value={d.source} disabled={ro} onValueChange={(x) => set({ source: x as QSource })}>
                  <SelectTrigger aria-label={t("aq_f_src")}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="sat1600">SAT1600</SelectItem><SelectItem value="internal">{t("aq_src_internal")}</SelectItem><SelectItem value="partner">{t("aq_src_partner")}</SelectItem></SelectContent></Select></div>
            </div>
            <div className="grid gap-1.5"><Label htmlFor="qtag">{t("qe_tags")}</Label>
              <div className="flex flex-wrap gap-1.5">{d.tags.map((x) => <Badge key={x} variant="outline" className="gap-1">{x}{!ro && <button type="button" onClick={() => set({ tags: d.tags.filter((y) => y !== x) })} aria-label={t("qe_rm_tag", { x })}><X className="size-3" /></button>}</Badge>)}</div>
              {!ro && <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const x = tag.trim().toLowerCase().slice(0, 24); if (x && !d.tags.includes(x) && d.tags.length < 8) set({ tags: [...d.tags, x] }); setTag(""); }}>
                <Input id="qtag" value={tag} onChange={(e) => setTag(e.target.value)} placeholder={t("qe_tag_ph")} className="h-9" /><Button size="sm" variant="outline" type="submit">{t("qe_add")}</Button></form>}</div>
          </CardContent></Card>

          <Card><CardHeader><CardTitle>{t("qe_checks")}</CardTitle></CardHeader><CardContent className="grid gap-2 text-sm">
            {checks.map(([ok, k]) => <p key={k} className="flex items-center gap-2">{ok ? <CheckCircle2 className="size-4 shrink-0 text-green-ink" /> : <Circle className="size-4 shrink-0 text-err" />}<span className={cn(!ok && "font-semibold")}>{t(k)}</span></p>)}
            {(["ru", "uz"] as Loc[]).map((l) => <p key={l} className="flex items-center gap-2 text-ink-2">{locDone(l) ? <CheckCircle2 className="size-4 shrink-0 text-green-ink" /> : <Circle className="size-4 shrink-0" />}{t("qe_c_tr", { l: l.toUpperCase() })}</p>)}
            {dups.length > 0 && <p className="flex items-start gap-2 rounded-lg bg-warn-bg p-2.5 text-warn-ink"><TriangleAlert className="mt-0.5 size-4 shrink-0" />{t("qe_dup", { ids: dups.join(", ") })}</p>}
          </CardContent></Card>

          {!ro && <Card><CardContent className="grid gap-3 pt-5">
            <div className="grid gap-1.5"><Label htmlFor="qnote">{t("qe_note")}</Label><Input id="qnote" value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("qe_note_ph")} /></div>
            <Button variant="outline" onClick={() => save("draft")}><Save />{t("qe_save_draft")}</Button>
            <Button variant="outline" onClick={() => save("review")} disabled={!allOk}><Send />{t("qe_send_review")}</Button>
            <Button onClick={() => save("published")} disabled={!allOk || !can("content.publish")}><Upload />{t("qe_publish")}</Button>
            {!can("content.publish") && <small className="text-ink-2">{t("qe_no_publish")}</small>}
            <small className="text-ink-2">{t("qe_local")}</small>
          </CardContent></Card>}

          {rec && <Card><CardHeader><CardTitle className="flex items-center gap-2"><History className="size-4" />{t("qe_history")}</CardTitle></CardHeader><CardContent>
            <ol className="grid gap-2 text-sm">{[...rec.versions].reverse().map((x) => (
              <li key={x.v} className="flex items-center gap-2 rounded-lg border border-line p-2.5">
                <b className="w-8">v{x.v}</b><span className="min-w-0 flex-1"><Badge variant={CS_V[x.status]}>{t("cs_" + x.status)}</Badge> <small className="text-ink-2">{date(x.at)} · {x.by === "seed" ? "SAT1600" : t("adm_r_" + x.by)}</small>
                  {x.note && <small className="block truncate text-ink-2">“{x.note}”</small>}</span>
                {!ro && x.v !== rec.v && <Button size="sm" variant="ghost" onClick={() => setRestore(x.v)}><RotateCcw />{t("qe_restore")}</Button>}
              </li>))}</ol>
          </CardContent></Card>}
        </div>
      </div>

      <Dialog open={restore !== null} onOpenChange={(o) => !o && setRestore(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("qe_restore_t", { v: restore ?? 0 })}</DialogTitle><DialogDescription>{t("qe_restore_d")}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => setRestore(null)}>{t("cancel")}</Button>
            <Button onClick={() => { const x = rec?.versions.find((y) => y.v === restore); if (x) { setD(JSON.parse(JSON.stringify(x.data))); setSaved(false); toast.success(t("qe_restored", { v: x.v })); } setRestore(null); }}>{t("qe_restore")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={blocker.state === "blocked"} onOpenChange={(o) => !o && blocker.reset?.()}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ep_leave_t")}</DialogTitle><DialogDescription>{t("ep_leave_d")}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => blocker.reset?.()}>{t("ep_stay")}</Button><Button variant="destructive" onClick={() => blocker.proceed?.()}>{t("ep_discard")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
