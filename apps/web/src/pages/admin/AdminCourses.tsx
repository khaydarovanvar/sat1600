/* W-A05 Course management: course tree, ordering, status, publish checks and archive with a dependency check. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Archive, ArrowDown, ArrowUp, BookOpen, CheckCircle2, ChevronDown, ChevronRight, Circle, FolderTree, Pencil, Plus, Upload } from "lucide-react";
import { addCourse, courseChecks, courseTree, lessonsIn, saveCourse, type CourseNode, type CStatus, type L3, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { SubjectBadge } from "@/components/common";
import { CS_V } from "./AdminQuestions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export default function AdminCourses() {
  const { t, l3, date } = useT();
  useTitle(t("ac_t"));
  const { E, can } = useAdmin();
  const list = courseTree(E);
  const [selId, setSel] = useState(list[0]?.meta.id), [open, setOpen] = useState<Record<string, boolean>>({ alg: true, ii: true });
  const [add, setAdd] = useState(false), [nt, setNt] = useState<L3>({ en: "", ru: "", uz: "" }), [ns, setNs] = useState<Subject>("math"), [err, setErr] = useState("");
  const [edit, setEdit] = useState<L3 | null>(null), [arch, setArch] = useState(false), [reason, setReason] = useState("");
  const sel = list.find((c) => c.meta.id === selId) || list[0];
  const ck = sel ? courseChecks(sel.node) : null;
  const name = (n: CourseNode) => (n.kind === "unit" ? t("d_" + n.id) : l3(n.title));
  const ed = can("content.edit");

  const move = (i: number, dir: -1 | 1) => {
    const a = list[i], b = list[i + dir]; if (!a || !b) return;
    saveCourse(E, a.meta.id, { order: b.meta.order }, "course_order"); saveCourse(E, b.meta.id, { order: a.meta.order }, "course_order");
  };
  const status = (st: CStatus, why?: string) => { if (!sel) return; saveCourse(E, sel.meta.id, { status: st }, "course_" + st, why); toast.success(t("ac_status_done", { s: t("cs_" + st) })); };
  const Tree = ({ n, depth }: { n: CourseNode; depth: number }) => {
    const ls = lessonsIn(n), isOpen = open[n.id];
    if (n.kind === "lesson") return (
      <li><Link to={`/admin/lessons/${n.id}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-mint" style={{ paddingLeft: depth * 16 + 8 }}>
        <BookOpen className="size-3.5 shrink-0 text-green-ink" /><span className="min-w-0 flex-1 truncate">{l3(n.title)}</span>
        <Badge variant={n.lesson?.soon ? "muted" : "solid"}>{t(n.lesson?.soon ? "cs_draft" : "cs_published")}</Badge></Link></li>);
    return (
      <li>
        <button type="button" onClick={() => setOpen({ ...open, [n.id]: !isOpen })} aria-expanded={!!isOpen}
          className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-canvas" style={{ paddingLeft: depth * 16 + 8 }}>
          {n.children.length ? (isOpen ? <ChevronDown className="size-4 shrink-0" /> : <ChevronRight className="size-4 shrink-0" />) : <span className="size-4 shrink-0" />}
          <span className={cn("min-w-0 flex-1 truncate", n.kind === "unit" && "font-semibold")}>{name(n)}</span>
          <small className="shrink-0 text-ink-2">{t("ac_n_lessons", { n: ls.length })}</small></button>
        {isOpen && n.children.length > 0 && <ul>{n.children.map((c) => <Tree key={c.id} n={c} depth={depth + 1} />)}</ul>}
      </li>);
  };

  return (
    <Guard perm="content.view">
      <AdminHead title={t("ac_t")} sub={t("ac_s")} crumb={t("adn_courses")}>
        {ed && <Button onClick={() => { setAdd(true); setNt({ en: "", ru: "", uz: "" }); setErr(""); }}><Plus />{t("ac_create")}</Button>}
      </AdminHead>

      <Card className="min-w-0"><CardContent className="pt-5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead><tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink-2">{[t("ac_order"), t("ac_course"), t("aq_f_sub"), t("ac_units"), t("ac_lessons"), t("ac_locales"), t("status"), t("aq_updated")].map((h) => <th key={h} className="border-b border-line px-3 py-3">{h}</th>)}</tr></thead>
            <tbody>{list.map((c, i) => {
              const ls = lessonsIn(c.node), live = ls.filter((l) => !l.soon).length;
              return (
                <tr key={c.meta.id} onClick={() => setSel(c.meta.id)} className={cn("cursor-pointer border-b border-line last:border-0 hover:bg-canvas", sel?.meta.id === c.meta.id && "bg-mint/60 hover:bg-mint/60")}>
                  <td className="px-3 py-3"><div className="flex items-center gap-1"><b className="w-5">{i + 1}</b>{ed && <>
                    <Button size="icon-sm" variant="ghost" disabled={i === 0} onClick={(e) => { e.stopPropagation(); move(i, -1); }} aria-label={t("ac_up", { c: l3(c.meta.title) })}><ArrowUp /></Button>
                    <Button size="icon-sm" variant="ghost" disabled={i === list.length - 1} onClick={(e) => { e.stopPropagation(); move(i, 1); }} aria-label={t("ac_down", { c: l3(c.meta.title) })}><ArrowDown /></Button></>}</div></td>
                  <td className="px-3 py-3"><button type="button" className="text-left font-semibold hover:underline" onClick={() => setSel(c.meta.id)}>{l3(c.meta.title)}</button></td>
                  <td className="px-3 py-3"><SubjectBadge sub={c.meta.sub} /></td>
                  <td className="px-3 py-3">{c.node.children.length}</td>
                  <td className="px-3 py-3">{t("ac_live_of", { a: live, b: ls.length })}</td>
                  <td className="px-3 py-3">{(["en", "ru", "uz"] as const).filter((g) => c.meta.title[g]?.trim()).map((g) => g.toUpperCase()).join(" · ")}</td>
                  <td className="px-3 py-3"><Badge variant={CS_V[c.meta.status]}>{t("cs_" + c.meta.status)}</Badge></td>
                  <td className="whitespace-nowrap px-3 py-3 text-ink-2">{date(c.meta.at)}</td>
                </tr>);
            })}</tbody>
          </table>
        </div>
      </CardContent></Card>

      {sel && ck && <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card className="min-w-0"><CardHeader><CardTitle className="flex items-center gap-2"><FolderTree className="size-4" />{t("ac_tree", { c: l3(sel.meta.title) })}</CardTitle></CardHeader><CardContent>
          {sel.node.children.length ? <ul className="grid grid-cols-[minmax(0,1fr)] gap-0.5">{sel.node.children.map((u) => <Tree key={u.id} n={u} depth={0} />)}</ul>
            : <p className="py-6 text-center text-ink-2">{t("ac_empty")}</p>}
        </CardContent></Card>
        <div className="grid min-w-0 content-start gap-4">
          <Card><CardHeader><CardTitle>{t("ac_checks")}</CardTitle></CardHeader><CardContent className="grid gap-2 text-sm">
            {([[ck.ready, t("ac_c_ready", { a: ck.live, b: ck.lessons })], [ck.titles, t("ac_c_titles")], [ck.captions, t("ac_c_captions")], [ck.media, t("ac_c_media")]] as [boolean, string][]).map(([ok, s]) => (
              <p key={s} className="flex items-center gap-2">{ok ? <CheckCircle2 className="size-4 shrink-0 text-green-ink" /> : <Circle className="size-4 shrink-0 text-err" />}{s}</p>))}
            <p className="mt-1 text-ink-2">{t("ac_checks_note")}</p>
          </CardContent></Card>
          {ed && <Card><CardHeader><CardTitle>{t("ac_actions")}</CardTitle></CardHeader><CardContent className="grid gap-2">
            <Button variant="outline" onClick={() => setEdit({ ...sel.meta.title })}><Pencil />{t("ac_edit")}</Button>
            {sel.meta.status !== "published" && <Button onClick={() => status("published")} disabled={!can("content.publish") || !(ck.ready && ck.titles && ck.captions && ck.media)}><Upload />{t("qe_publish")}</Button>}
            {sel.meta.status === "published" && <Button variant="outline" onClick={() => status("draft")}>{t("ac_unpublish")}</Button>}
            {sel.meta.status !== "archived" ? <Button variant="outline" className="text-err" onClick={() => { setArch(true); setReason(""); }}><Archive />{t("aq_archive")}</Button>
              : <Button variant="outline" onClick={() => status("draft")}>{t("ac_restore")}</Button>}
            <small className="text-ink-2">{t("qe_local")}</small>
          </CardContent></Card>}
        </div>
      </div>}

      <Dialog open={add} onOpenChange={setAdd}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ac_create")}</DialogTitle><DialogDescription>{t("ac_create_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-3">
            {(["en", "ru", "uz"] as const).map((g) => <div key={g} className="grid gap-1.5"><Label htmlFor={"act" + g}>{t("ac_title_l", { l: g.toUpperCase() })}</Label><Input id={"act" + g} value={nt[g]} onChange={(e) => setNt({ ...nt, [g]: e.target.value })} /></div>)}
            <div className="grid gap-1.5"><Label>{t("aq_f_sub")}</Label><Select value={ns} onValueChange={(x) => setNs(x as Subject)}><SelectTrigger aria-label={t("aq_f_sub")}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="math">{t("math")}</SelectItem><SelectItem value="rw">{t("rw")}</SelectItem></SelectContent></Select></div>
            {err && <p className="text-sm text-err" role="alert">{err}</p>}
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setAdd(false)}>{t("cancel")}</Button>
            <Button onClick={() => { if (nt.en.trim().length < 3) { setErr(t("ac_e_title")); return; } const id = addCourse(E, { en: nt.en.trim(), ru: nt.ru.trim(), uz: nt.uz.trim() }, ns); setSel(id); setAdd(false); toast.success(t("ac_created")); }}>{t("ac_create")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={!!edit} onOpenChange={(o) => !o && setEdit(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ac_edit")}</DialogTitle><DialogDescription>{t("ac_edit_d")}</DialogDescription></DialogHeader>
          {edit && <div className="grid gap-3">{(["en", "ru", "uz"] as const).map((g) => <div key={g} className="grid gap-1.5"><Label htmlFor={"ace" + g}>{t("ac_title_l", { l: g.toUpperCase() })}</Label><Input id={"ace" + g} value={edit[g]} onChange={(e) => setEdit({ ...edit, [g]: e.target.value })} /></div>)}</div>}
          <DialogFooter><Button variant="outline" onClick={() => setEdit(null)}>{t("cancel")}</Button>
            <Button onClick={() => { if (!edit || edit.en.trim().length < 3) { toast.error(t("ac_e_title")); return; } saveCourse(E, sel!.meta.id, { title: edit }, "course_edit"); setEdit(null); toast.success(t("ac_saved")); }}>{t("save")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={arch} onOpenChange={setArch}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ac_arch_t", { c: sel ? l3(sel.meta.title) : "" })}</DialogTitle><DialogDescription>{t("ac_arch_d")}</DialogDescription></DialogHeader>
          {sel && ck && <ul className="grid gap-1.5 rounded-xl bg-canvas p-3 text-sm">
            <li>{t("ac_dep_units", { n: sel.node.children.length })}</li><li>{t("ac_dep_lessons", { n: ck.lessons, a: ck.live })}</li>
            <li>{t("ac_dep_students")}</li></ul>}
          <div className="grid gap-1.5"><Label htmlFor="acr">{t("ac_reason")}</Label><Textarea id="acr" rows={2} value={reason} onChange={(e) => setReason(e.target.value)} /></div>
          <DialogFooter><Button variant="outline" onClick={() => setArch(false)}>{t("cancel")}</Button>
            <Button variant="destructive" disabled={reason.trim().length < 3} onClick={() => { status("archived", reason.trim()); setArch(false); }}>{t("aq_archive")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
