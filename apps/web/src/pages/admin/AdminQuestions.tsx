/* W-A03 Question bank: real SAT1600 questions with versions, filters, bulk status changes and duplicate detection. */
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Archive, ChevronLeft, ChevronRight, Copy, Eye, Pencil, Plus, RotateCcw, Search, ShieldCheck, Trash2, TriangleAlert, X } from "lucide-react";
import { adminQuestions, CSTATUS, DOMAINS, duplicates, nextQuestionId, saveQuestion, setQuestionStatus, SKILL, type CStatus, type QRec } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { SafeMathText, plainText } from "@/components/MathText";
import { DiffBadge, LETTERS, SubjectBadge } from "@/components/common";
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

export const CS_V: Record<CStatus, "default" | "warn" | "purple" | "solid" | "muted"> = { draft: "muted", review: "warn", approved: "purple", published: "solid", archived: "muted" };
const PER = 10;

export function PreviewQ({ r }: { r: QRec }) {
  const d = r.data;
  return (
    <div className="grid gap-3 text-[15px]">
      {d.passage && <div className="rounded-xl bg-canvas p-3.5"><SafeMathText text={d.passage} as="div" /></div>}
      <SafeMathText text={d.stem} as="p" className="font-semibold" />
      <ul className="grid gap-2">{d.choices.map((c, i) => (
        <li key={i} className={cn("flex items-center gap-2.5 rounded-xl border px-3 py-2", i === d.answer ? "border-green bg-mint" : "border-line")}>
          <span className="grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] border-current text-xs font-bold">{LETTERS[i]}</span><SafeMathText text={c} /></li>))}</ul>
    </div>
  );
}

export default function AdminQuestions() {
  const { t, date } = useT();
  useTitle(t("aq_t"));
  const { E, can } = useAdmin();
  const nav = useNavigate();
  const [sp] = useSearchParams(), st0 = sp.get("st");
  const [q, setQ] = useState(""), [page, setPage] = useState(0), [sel, setSel] = useState<Record<string, boolean>>({});
  const [f, setFs] = useState({ sub: "all", dom: "all", skill: "all", diff: "all", loc: "all", st: st0 && (CSTATUS as string[]).includes(st0) ? st0 : "all", src: "all", ver: "all" });
  const [bulk, setBulk] = useState<CStatus | null>(null), [note, setNote] = useState(""), [prev, setPrev] = useState<QRec | null>(null);
  const setF = (k: keyof typeof f, v: string) => { setFs({ ...f, [k]: v, ...(k === "sub" ? { dom: "all", skill: "all" } : k === "dom" ? { skill: "all" } : {}) }); setPage(0); };
  const all = adminQuestions(E), s = q.trim().toLowerCase();
  const dupMap: Record<string, string[]> = {}; for (const r of all) { const d = duplicates(E, r.data.stem, r.id, r.data.passage); if (d.length) dupMap[r.id] = d; }
  const hasLoc = (r: QRec, l: string) => l === "en" || !!r.data.stepsT?.[l as "ru" | "uz"]?.some((x) => x.trim());
  const list = all.filter((r) => (f.sub === "all" || r.data.sub === f.sub) && (f.dom === "all" || r.data.domain === f.dom) && (f.skill === "all" || r.data.skill === f.skill)
    && (f.diff === "all" || r.data.difficulty === f.diff) && (f.loc === "all" || hasLoc(r, f.loc)) && (f.st === "all" || r.status === f.st) && (f.src === "all" || r.data.source === f.src)
    && (f.ver === "all" || (f.ver === "v1" ? r.v === 1 : r.v > 1)) && (!s || r.id.toLowerCase().includes(s) || plainText(r.data.stem).toLowerCase().includes(s)));
  const pages = Math.max(1, Math.ceil(list.length / PER)), pg = Math.min(page, pages - 1), rows = list.slice(pg * PER, pg * PER + PER);
  const ids = Object.keys(sel).filter((k) => sel[k]);
  const doms = f.sub === "all" ? [...DOMAINS.math, ...DOMAINS.rw] : DOMAINS[f.sub as "math" | "rw"];
  const skills = Object.values(SKILL).filter((k) => (f.sub === "all" || k.sub === f.sub) && (f.dom === "all" || k.dom === f.dom));
  const copy = () => {
    let last = "";
    for (const id of ids) { const r = all.find((x) => x.id === id); if (!r) continue; const nid = nextQuestionId(E); saveQuestion(E, { ...r.data, id: nid, source: "internal" }, "draft", t("aq_copy_of", { id })); last = nid; }
    setSel({}); toast.success(t("aq_copied", { n: ids.length })); if (ids.length === 1) nav(`/admin/questions/${last}`);
  };
  const fSel = ({ k, label, opts }: { k: keyof typeof f; label: string; opts: [string, string][] }) => (
    <div className="grid min-w-0 gap-1"><Label className="text-xs text-ink-2">{label}</Label>
      <Select value={f[k]} onValueChange={(v) => setF(k, v)}><SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
        <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select></div>
  );

  return (
    <Guard perm="content.view">
      <AdminHead title={t("aq_t")} sub={t("aq_s")} crumb={t("adn_questions")}>
        {can("content.edit") && <Button onClick={() => nav("/admin/questions/new")}><Plus />{t("aq_create")}</Button>}
      </AdminHead>
      <Card className="min-w-0"><CardContent className="grid gap-3 pt-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Label htmlFor="aqq" className="sr-only">{t("aq_search")}</Label>
          <Input id="aqq" type="search" className="pl-9" placeholder={t("aq_search")} value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {fSel({ k: "sub", label: t("aq_f_sub"), opts: [["all", t("all")], ["math", t("math")], ["rw", t("rw")]] })}
          {fSel({ k: "dom", label: t("aq_f_dom"), opts: [["all", t("aq_all_dom")], ...doms.map((d) => [d.id, t("d_" + d.id)] as [string, string])] })}
          {fSel({ k: "skill", label: t("aq_f_skill"), opts: [["all", t("mi_all_skills")], ...skills.map((k) => [k.id, k.name] as [string, string])] })}
          {fSel({ k: "diff", label: t("aq_f_diff"), opts: [["all", t("all")], ["e", t("diff_e")], ["m", t("diff_m")], ["h", t("diff_h")]] })}
          {fSel({ k: "loc", label: t("aq_f_loc"), opts: [["all", t("aq_all_loc")], ["en", "EN"], ["ru", "RU"], ["uz", "UZ"]] })}
          {fSel({ k: "st", label: t("status"), opts: [["all", t("as_all_status")], ...CSTATUS.map((x) => [x, t("cs_" + x)] as [string, string])] })}
          {fSel({ k: "src", label: t("aq_f_src"), opts: [["all", t("aq_all_src")], ["sat1600", "SAT1600"], ["internal", t("aq_src_internal")], ["partner", t("aq_src_partner")]] })}
          {fSel({ k: "ver", label: t("aq_f_ver"), opts: [["all", t("aq_all_ver")], ["v1", t("aq_ver_orig")], ["edited", t("aq_ver_edited")]] })}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 rounded-lg bg-mint px-3 py-1.5 text-sm text-deep-ink"><ShieldCheck className="size-4 text-green-ink" />{t("aq_rules")}</p>
          <Button variant="ghost" size="sm" onClick={() => { setFs({ sub: "all", dom: "all", skill: "all", diff: "all", loc: "all", st: st0 && (CSTATUS as string[]).includes(st0) ? st0 : "all", src: "all", ver: "all" }); setQ(""); }}><RotateCcw />{t("aq_reset")}</Button>
        </div>
      </CardContent></Card>

      <Card className="min-w-0"><CardContent className="pt-5">
        {can("content.edit") && (
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
            <b className="mr-1">{t("aq_selected", { n: ids.length })}</b>
            <Select value="" onValueChange={(v) => { setBulk(v as CStatus); setNote(""); }} disabled={!ids.length}>
              <SelectTrigger className="h-9 w-48" aria-label={t("aq_change_status")}><SelectValue placeholder={t("aq_change_status")} /></SelectTrigger>
              <SelectContent>{CSTATUS.filter((x) => x !== "archived" && (x !== "published" || can("content.publish"))).map((x) => <SelectItem key={x} value={x}>{t("cs_" + x)}</SelectItem>)}</SelectContent>
            </Select>
            <Button size="sm" variant="outline" disabled={!ids.length} onClick={copy}><Copy />{t("aq_copy")}</Button>
            <Button size="sm" variant="outline" disabled={!ids.length} onClick={() => { setBulk("archived"); setNote(""); }}><Archive />{t("aq_archive")}</Button>
            <Button size="sm" variant="ghost" disabled title={t("aq_no_delete")}><Trash2 />{t("aq_delete")}</Button>
            {ids.length > 0 && <Button size="sm" variant="ghost" onClick={() => setSel({})}><X />{t("aq_clear_sel")}</Button>}
          </div>
        )}
        {rows.length ? <>
          <div className="overflow-x-auto max-lg:hidden">
            <table className="w-full min-w-[1000px] border-collapse text-sm">
              <thead><tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink-2">
                <th className="border-b border-line px-2 py-3">{can("content.edit") && <Checkbox aria-label={t("aq_sel_page")} checked={rows.every((r) => sel[r.id])} onCheckedChange={(v) => { const n = { ...sel }; rows.forEach((r) => (n[r.id] = !!v)); setSel(n); }} />}</th>
                {["ID", t("aq_preview"), t("aq_f_sub"), t("aq_f_dom"), t("aq_f_diff"), t("status"), t("aq_ver"), t("aq_updated"), ""].map((h, i) => <th key={i} className="border-b border-line px-3 py-3">{h}</th>)}</tr></thead>
              <tbody>{rows.map((r) => (
                <tr key={r.id} className={cn("border-b border-line last:border-0", sel[r.id] && "bg-mint/50")}>
                  <td className="px-2 py-3">{can("content.edit") && <Checkbox checked={!!sel[r.id]} onCheckedChange={(v) => setSel({ ...sel, [r.id]: !!v })} aria-label={t("aq_select", { id: r.id })} />}</td>
                  <td className="whitespace-nowrap px-3 py-3 font-mono text-xs">{r.id}</td>
                  <td className="max-w-[320px] px-3 py-3"><span className="line-clamp-2">{plainText(r.data.stem)}</span>
                    {dupMap[r.id] && <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-gold"><TriangleAlert className="size-3.5" />{t("aq_dup", { ids: dupMap[r.id].join(", ") })}</span>}</td>
                  <td className="px-3 py-3"><SubjectBadge sub={r.data.sub} /></td>
                  <td className="px-3 py-3">{t("d_" + r.data.domain)}</td>
                  <td className="px-3 py-3"><DiffBadge f={r.data.difficulty} /></td>
                  <td className="px-3 py-3"><Badge variant={CS_V[r.status]}>{t("cs_" + r.status)}</Badge></td>
                  <td className="px-3 py-3">v{r.v}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-ink-2">{date(r.at)}</td>
                  <td className="px-3 py-3"><div className="flex gap-1">
                    <Button size="icon-sm" variant="ghost" onClick={() => setPrev(r)} aria-label={t("aq_preview_q", { id: r.id })}><Eye /></Button>
                    <Button size="icon-sm" variant="ghost" asChild><Link to={`/admin/questions/${r.id}`} aria-label={t(can("content.edit") ? "aq_edit_q" : "aq_open_q", { id: r.id })}><Pencil /></Link></Button></div></td>
                </tr>))}</tbody>
            </table>
          </div>
          <ul className="grid gap-3 lg:hidden">{rows.map((r) => (
            <li key={r.id} className={cn("grid gap-2 rounded-xl border border-line p-3.5 text-sm", sel[r.id] && "border-green/50 bg-mint/50")}>
              <div className="flex items-center gap-2">{can("content.edit") && <Checkbox checked={!!sel[r.id]} onCheckedChange={(v) => setSel({ ...sel, [r.id]: !!v })} aria-label={t("aq_select", { id: r.id })} />}
                <b className="font-mono text-xs">{r.id}</b><span className="ml-auto"><Badge variant={CS_V[r.status]}>{t("cs_" + r.status)}</Badge></span></div>
              <p className="line-clamp-2">{plainText(r.data.stem)}</p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-ink-2"><SubjectBadge sub={r.data.sub} /><DiffBadge f={r.data.difficulty} />v{r.v} · {date(r.at)}</div>
              {dupMap[r.id] && <span className="text-xs font-semibold text-gold">{t("aq_dup", { ids: dupMap[r.id].join(", ") })}</span>}
              <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => setPrev(r)}><Eye />{t("aq_preview")}</Button><Button size="sm" variant="outline" asChild><Link to={`/admin/questions/${r.id}`}><Pencil />{t(can("content.edit") ? "aq_edit" : "view")}</Link></Button></div>
            </li>))}</ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-ink-2">{t("as_showing", { a: pg * PER + 1, b: pg * PER + rows.length, n: list.length })}</span>
            <div className="flex items-center gap-1.5">
              <Button size="icon-sm" variant="outline" disabled={pg === 0} onClick={() => setPage(pg - 1)} aria-label={t("as_prev")}><ChevronLeft /></Button>
              <span className="px-2 font-semibold">{t("as_page", { a: pg + 1, b: pages })}</span>
              <Button size="icon-sm" variant="outline" disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)} aria-label={t("as_next")}><ChevronRight /></Button>
            </div>
          </div>
        </> : <p className="py-10 text-center text-ink-2">{t("aq_none")}</p>}
      </CardContent></Card>

      <Dialog open={!!bulk} onOpenChange={(o) => !o && setBulk(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{bulk && t("aq_bulk_t", { n: ids.length, s: t("cs_" + bulk) })}</DialogTitle><DialogDescription>{t("aq_bulk_d")}</DialogDescription></DialogHeader>
          <p className="max-h-24 overflow-y-auto rounded-lg bg-canvas p-2.5 font-mono text-xs">{ids.join(", ")}</p>
          <div className="grid gap-1.5"><Label htmlFor="aqn">{t("aq_note")}</Label><Textarea id="aqn" rows={2} value={note} onChange={(e) => setNote(e.target.value)} /></div>
          <DialogFooter><Button variant="outline" onClick={() => setBulk(null)}>{t("cancel")}</Button>
            <Button variant={bulk === "archived" ? "destructive" : "default"} onClick={() => { if (!bulk) return; setQuestionStatus(E, ids, bulk, note.trim() || undefined); toast.success(t("aq_bulk_done", { n: ids.length })); setBulk(null); setSel({}); }}>{t("aq_confirm")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={!!prev} onOpenChange={(o) => !o && setPrev(null)}>
        <DialogContent className="max-w-xl">
          <DialogHeader><DialogTitle>{prev?.id} · v{prev?.v}</DialogTitle><DialogDescription>{t("aq_preview_d")}</DialogDescription></DialogHeader>
          {prev && <PreviewQ r={prev} />}
          <DialogFooter><Button variant="outline" onClick={() => setPrev(null)}>{t("close")}</Button>{prev && <Button asChild><Link to={`/admin/questions/${prev.id}`}>{t(can("content.edit") ? "aq_edit" : "view")}</Link></Button>}</DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
