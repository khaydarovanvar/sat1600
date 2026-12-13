/* AI-A05 Mistake taxonomy & skill map: stable IDs for subjects, domains, skills and mistake categories, with definitions in
   three languages, evidence rules, remediation links and versioned publishing. Duplicate or orphaned IDs block publishing. */
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, ChevronDown, ChevronRight, GitBranch, Plus, Save, Trash2, Upload, XCircle } from "lucide-react";
import {
  addTaxNode, catId, discardTaxDraft, publishTax, remediation, saveTaxDraft, skillName, taxChecks, taxDraft, taxLive, taxVersions, taxWorking,
  type Lang, type TaxData, type TaxNode,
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
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const LANGS: Lang[] = ["en", "ru", "uz"];

export default function AdminTaxonomy() {
  const { t, date } = useT();
  useTitle(t("tx_t"));
  const { E, can } = useAdmin();
  const edit = can("content.edit"), pub = can("content.publish");
  const live = taxLive(E), hasDraft = !!taxDraft(E);
  const [d, setD] = useState<TaxData>(() => taxWorking(E));
  const [sel, setSel] = useState("a1"), [open, setOpen] = useState<Record<string, boolean>>({ MT: true, alg: true, cats: true });
  const [add, setAdd] = useState<null | "skill" | "cat">(null), [nf, setNf] = useState({ id: "", label: "", parent: "alg" }), [nErr, setNErr] = useState("");
  const [pubOpen, setPubOpen] = useState(false), [note, setNote] = useState("");
  useEffect(() => { setD(taxWorking(E)); }, [hasDraft, live.v]); // eslint-disable-line react-hooks/exhaustive-deps
  const base = JSON.stringify(taxWorking(E)), dirty = JSON.stringify(d) !== base;
  const checks = taxChecks(d), fails = checks.filter((c) => c.lv === "fail").length;
  const node = d.nodes.find((n) => n.id === sel) || d.nodes[0];
  const kids = (p: string | null, kind?: string) => d.nodes.filter((n) => n.parent === p && (!kind || n.kind === kind));
  const cats = d.nodes.filter((n) => n.kind === "cat");
  const label = (n: TaxNode) => n.label || (n.kind === "subject" ? t(n.id === "MT" ? "math" : "rw") : n.kind === "domain" ? t("d_" + n.id) : n.kind === "skill" ? skillName(n.id) || n.id : t("mc_" + n.id.slice(3).toLowerCase()));
  const setNode = (p: Partial<TaxNode>) => setD({ nodes: d.nodes.map((n) => (n.id === node.id ? { ...n, ...p } : n)) });
  const ro = !edit;
  const loc = (n: TaxNode) => LANGS.filter((l) => n.def[l].trim());

  const save = () => { saveTaxDraft(E, d); toast.success(t("tx_saved")); };
  const doAdd = () => {
    try { const n = addTaxNode(d, { id: add === "cat" ? nf.id.toUpperCase().startsWith("MC-") ? nf.id.toUpperCase() : catId(nf.id) : nf.id, kind: add!, parent: add === "skill" ? nf.parent : null, label: nf.label });
      setD(n); setSel(n.nodes[n.nodes.length - 1].id); setAdd(null); toast.success(t("tx_added")); }
    catch (e) { setNErr("tx_e_" + (e as Error).message); }
  };
  const remove = () => { setD({ nodes: d.nodes.filter((n) => n.id !== node.id).map((n) => ({ ...n, cats: n.cats.filter((c) => c !== node.id) })) }); setSel("a1"); };
  const publish = () => {
    try { if (dirty) saveTaxDraft(E, d); const v = publishTax(E, note); setPubOpen(false); setNote(""); toast.success(t("tx_published", { v })); }
    catch (e) { toast.error(t("tx_e_" + (e as Error).message)); }
  };

  const row = (n: TaxNode, depth: number) => {
    const ch = n.kind === "subject" ? kids(n.id, "domain") : n.kind === "domain" ? kids(n.id, "skill") : [];
    const isOpen = !!open[n.id];
    return (
      <li key={n.id}>
        <div className={cn("flex items-center gap-1 rounded-md pr-2 text-sm", sel === n.id ? "bg-mint font-semibold text-green-ink" : "hover:bg-canvas")} style={{ paddingLeft: depth * 14 }}>
          {ch.length ? <button type="button" className="grid size-6 place-items-center" aria-label={t(isOpen ? "tx_collapse" : "tx_expand", { x: label(n) })} aria-expanded={isOpen} onClick={() => setOpen({ ...open, [n.id]: !isOpen })}>{isOpen ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}</button> : <span className="w-6" />}
          <button type="button" className="flex min-w-0 flex-1 items-center gap-2 py-1.5 text-left" onClick={() => setSel(n.id)} aria-current={sel === n.id}>
            <span className={cn("size-2 shrink-0 rounded-full", n.kind === "cat" ? "bg-purple" : n.kind === "skill" ? "bg-green" : "bg-ink")} aria-hidden />
            <span className="font-mono text-xs text-ink-2">{n.id}</span><span className="truncate">{label(n)}</span>{n.custom && <Badge variant="purple" className="ml-auto">{t("tx_new")}</Badge>}
          </button>
        </div>
        {isOpen && ch.length > 0 && <ul>{ch.map((c) => row(c, depth + 1))}</ul>}
      </li>
    );
  };
  const rem = node.kind === "skill" ? remediation(node.id) : null;

  return (
    <Guard perm="content.view">
      <AdminHead title={t("tx_t")} sub={t("tx_s")} crumb={t("adn_taxonomy")}>
        {edit && <><Button variant="outline" onClick={() => { setNf({ id: "", label: "", parent: node.kind === "skill" ? node.parent || "alg" : node.kind === "domain" ? node.id : "alg" }); setNErr(""); setAdd("skill"); }}><Plus />{t("tx_add_skill")}</Button>
          <Button variant="outline" onClick={() => { setNf({ id: "", label: "", parent: "" }); setNErr(""); setAdd("cat"); }}><Plus />{t("tx_add_cat")}</Button></>}
      </AdminHead>
      <div className="flex flex-wrap items-center gap-2 text-sm"><Badge variant="solid">{t("tx_live", { v: live.v })}</Badge>{(hasDraft || dirty) && <Badge variant="warn">{t("tx_draft_open")}</Badge>}</div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[320px_minmax(0,1fr)_340px]">
        <Card className="min-w-0"><CardContent className="grid content-start gap-2 p-4">
          <b>{t("tx_tree")}</b>
          <ul className="grid max-h-[640px] gap-0.5 overflow-auto">{kids(null, "subject").map((n) => row(n, 0))}
            <li className="mt-2"><button type="button" className="flex items-center gap-1 text-sm font-semibold" aria-expanded={!!open.cats} onClick={() => setOpen({ ...open, cats: !open.cats })}>{open.cats ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}{t("tx_cats")}</button>
              {open.cats && <ul>{cats.map((c) => row(c, 1))}</ul>}</li></ul>
          <div className="flex flex-wrap gap-3 border-t border-line pt-2 text-xs text-ink-2"><span className="flex items-center gap-1"><span className="size-2 rounded-full bg-ink" />{t("tx_k_domain")}</span><span className="flex items-center gap-1"><span className="size-2 rounded-full bg-green" />{t("tx_k_skill")}</span><span className="flex items-center gap-1"><span className="size-2 rounded-full bg-purple" />{t("tx_k_cat")}</span></div>
        </CardContent></Card>

        <Card className="min-w-0"><CardContent className="grid content-start gap-4 p-5">
          <div className="flex flex-wrap items-center gap-2"><b className="text-lg">{label(node)}</b><Badge variant="outline">{t("tx_k_" + node.kind)}</Badge></div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm">
            <dt className="text-ink-2">{t("tx_id")}</dt><dd className="font-mono">{node.id}</dd>
            <dt className="text-ink-2">{t("tx_parent")}</dt><dd>{node.parent ? <button type="button" className="font-mono text-green-ink underline" onClick={() => setSel(node.parent!)}>{node.parent}</button> : "—"}</dd>
            {node.kind !== "cat" && <><dt className="text-ink-2">{t("tx_children")}</dt><dd>{kids(node.id).length || "—"}</dd></>}
          </dl>
          {(node.kind === "skill" || node.kind === "cat") && <>
            {node.custom && <div className="grid gap-1"><Label htmlFor="tx-label">{t("tx_label")}</Label><Input id="tx-label" value={node.label || ""} disabled={ro} onChange={(e) => setNode({ label: e.target.value })} /></div>}
            <fieldset className="grid gap-2" disabled={ro}><legend className="mb-1 text-sm font-bold">{t("tx_def")}</legend>
              {LANGS.map((l) => <div key={l} className="grid gap-1"><Label htmlFor={"tx-def-" + l} className="text-xs">{t("tx_def_l", { l: l.toUpperCase() })}</Label>
                <Textarea id={"tx-def-" + l} rows={2} value={node.def[l]} onChange={(e) => setNode({ def: { ...node.def, [l]: e.target.value } })} /></div>)}
            </fieldset>
          </>}
          {node.kind === "cat" && <div className="grid gap-1"><Label htmlFor="tx-rule">{t("tx_rule")}</Label><Textarea id="tx-rule" rows={2} disabled={ro} value={node.rule} onChange={(e) => setNode({ rule: e.target.value })} />
            <small className="text-xs text-ink-2">{t("tx_rule_d")}</small></div>}
          {node.kind === "skill" && <>
            <fieldset className="grid gap-1.5" disabled={ro}><legend className="mb-1 text-sm font-bold">{t("tx_linked")}</legend>
              <div className="grid gap-1.5 sm:grid-cols-2">{cats.map((c) => <label key={c.id} className="flex items-center gap-2 text-sm"><Checkbox checked={node.cats.includes(c.id)} onCheckedChange={(v) => setNode({ cats: v ? [...node.cats, c.id] : node.cats.filter((x) => x !== c.id) })} /><span className="font-mono text-xs text-ink-2">{c.id}</span>{label(c)}</label>)}</div></fieldset>
            <section className="grid gap-1.5 rounded-xl bg-canvas p-3 text-sm"><b>{t("tx_remed")}</b>
              {rem && rem.lessons.length ? <ul className="grid gap-1">{rem.lessons.map((l) => <li key={l.id} className="flex items-center gap-2"><span className="font-mono text-xs">{l.id}</span>{l.title.en}{l.soon && <Badge variant="muted">{t("tx_soon")}</Badge>}</li>)}</ul> : <p className="text-ink-2">{t("tx_no_lessons")}</p>}
              <p>{t("tx_qcount", { n: rem?.questions || 0 })}</p><small className="text-xs text-ink-2">{t("tx_remed_d")}</small></section>
          </>}
          {node.kind !== "skill" && node.kind !== "cat" && <p className="text-sm text-ink-2">{t("tx_group_d")}</p>}
          {node.custom && edit && <Button variant="ghost" className="justify-self-start text-err" onClick={remove}><Trash2 />{t("tx_remove")}</Button>}
        </CardContent></Card>

        <div className="grid min-w-0 content-start gap-4">
          {(node.kind === "skill" || node.kind === "cat") && <Card><CardContent className="grid gap-2 p-5"><b>{t("tx_loc")}</b>
            {LANGS.map((l) => <div key={l} className="flex items-center justify-between text-sm"><span>{t("atc_l_" + l)}</span>{loc(node).includes(l) ? <Badge><CheckCircle2 className="size-3" />{t("tx_loc_ok")}</Badge> : <Badge variant="warn">{t("tx_loc_missing")}</Badge>}</div>)}</CardContent></Card>}
          <Card><CardContent className="grid gap-3 p-5"><div className="flex items-center justify-between"><b>{t("bpb_validation")}</b>{fails ? <Badge variant="err"><XCircle className="size-3.5" />{t("bpb_fails", { n: fails })}</Badge> : <Badge><CheckCircle2 className="size-3.5" />{t("bpb_valid")}</Badge>}</div>
            <Checks items={checks} label={t("bpb_validation")} /></CardContent></Card>
          <Card><CardContent className="grid gap-2 p-5"><b className="flex items-center gap-2"><GitBranch className="size-4" />{t("bpb_history")}</b>
            <ul className="grid gap-1.5 text-sm">{[...taxVersions(E)].reverse().map((v) => (
              <li key={v.v} className="rounded-lg border border-line px-3 py-2"><span className="flex items-center gap-2"><b className="font-mono">v{v.v}</b><span className="flex-1 text-ink-2">{date(v.at, { month: "short", day: "numeric", year: "numeric" })}</span><span className="text-xs">{v.by === "seed" ? t("tx_seed") : t("adm_r_" + v.by)}</span></span>
                {v.note && <p className="mt-1 break-words text-ink-2">{v.note}</p>}</li>))}</ul></CardContent></Card>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        {edit && (hasDraft || dirty) && <Button variant="ghost" onClick={() => { discardTaxDraft(E); setD(JSON.parse(JSON.stringify(live.data))); toast.success(t("tx_discarded")); }}>{t("tx_discard")}</Button>}
        {edit && <Button variant="outline" disabled={!dirty} onClick={save}><Save />{t("bpb_save")}</Button>}
        {pub && <Button disabled={fails > 0 || (!hasDraft && !dirty)} onClick={() => setPubOpen(true)}><Upload />{t("tx_publish", { v: live.v + 1 })}</Button>}
        {!edit && <p className="text-sm text-ink-2">{t("bpb_readonly")}</p>}
      </div>
      <Note>{t("tx_note")}</Note>

      <Dialog open={!!add} onOpenChange={(o) => !o && setAdd(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t(add === "cat" ? "tx_add_cat" : "tx_add_skill")}</DialogTitle><DialogDescription>{t("tx_add_d")}</DialogDescription></DialogHeader>
          {add === "skill" && <div className="grid gap-1"><Label htmlFor="tx-np">{t("tx_parent")}</Label>
            <Select value={nf.parent} onValueChange={(v) => setNf({ ...nf, parent: v })}><SelectTrigger id="tx-np"><SelectValue /></SelectTrigger>
              <SelectContent>{d.nodes.filter((n) => n.kind === "domain").map((n) => <SelectItem key={n.id} value={n.id}>{n.id} · {label(n)}</SelectItem>)}</SelectContent></Select></div>}
          <div className="grid gap-1"><Label htmlFor="tx-nid">{t("tx_id")}</Label><Input id="tx-nid" value={nf.id} placeholder={add === "cat" ? "MC-UNITS" : "a6"} onChange={(e) => { setNf({ ...nf, id: e.target.value }); setNErr(""); }} aria-invalid={!!nErr} className="font-mono" /></div>
          <div className="grid gap-1"><Label htmlFor="tx-nl">{t("tx_label")}</Label><Input id="tx-nl" value={nf.label} onChange={(e) => { setNf({ ...nf, label: e.target.value }); setNErr(""); }} /></div>
          {nErr && <p className="text-sm text-err" role="alert">{t(nErr)}</p>}
          <DialogFooter><Button variant="outline" onClick={() => setAdd(null)}>{t("cancel")}</Button><Button onClick={doAdd}>{t("tx_add")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={pubOpen} onOpenChange={setPubOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("tx_publish", { v: live.v + 1 })}</DialogTitle><DialogDescription>{t("tx_publish_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1"><Label htmlFor="tx-note">{t("bpb_note_opt")}</Label><Textarea id="tx-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></div>
          <DialogFooter><Button variant="outline" onClick={() => setPubOpen(false)}>{t("cancel")}</Button><Button onClick={publish}>{t("bpb_publish")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
