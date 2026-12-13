/* W-A06 Lesson editor: block outline, EN/RU/UZ editing, live preview, autosave, validation and version history. */
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, CheckCircle2, Circle, Clapperboard, FileQuestion, Film, Heading, History, Link2, ListChecks, Plus, RotateCcw, Send, Sigma, Trash2, Type, Upload } from "lucide-react";
import { adminQuestions, LESSONS, lessonDoc, saveLessonDoc, videoAssets, type Block, type BlockKind, type CStatus, type L3, type LessonDoc } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { SafeMathText, texOk } from "@/components/MathText";
import { CS_V } from "./AdminQuestions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Loc = "en" | "ru" | "uz";
const ICON: Record<BlockKind, typeof Type> = { objective: ListChecks, text: Type, equation: Sigma, example: Heading, video: Film, question: FileQuestion, resource: Link2 };
const KINDS: BlockKind[] = ["objective", "text", "equation", "example", "video", "question", "resource"];
const E3 = (): L3 => ({ en: "", ru: "", uz: "" });
const full = (x?: L3) => !!(x && x.en.trim() && x.ru.trim() && x.uz.trim());

export function lessonChecks(d: LessonDoc, vids: Set<string>, qs: Set<string>) {
  const texts = d.blocks.filter((b) => ["objective", "text", "example", "resource"].includes(b.kind));
  return {
    title: full(d.title),
    blocks: d.blocks.length > 0 && d.blocks.some((b) => b.kind === "objective"),
    tr: texts.every((b) => (b.kind === "example" ? full(b.solution) : full(b.text))),
    tex: d.blocks.every((b) => b.kind !== "equation" || (!!b.tex?.trim() && texOk(b.tex))),
    refs: d.blocks.every((b) => (b.kind !== "video" || vids.has(b.ref || "")) && (b.kind !== "question" || qs.has(b.ref || ""))),
    urls: d.blocks.every((b) => b.kind !== "resource" || /^https:\/\/[^\s/]+\.[^\s]+$/.test(b.url || "")),
  };
}

export default function LessonEditor() {
  const { t, l3, date } = useT();
  const { id = LESSONS[0].id } = useParams();
  const { E, can } = useAdmin();
  const nav = useNavigate();
  const [d, setD] = useState<LessonDoc | null>(() => lessonDoc(E, id));
  const [loc, setLoc] = useState<Loc>("en"), [sel, setSel] = useState(0), [savedAt, setSavedAt] = useState<number | null>(null), [pending, setPending] = useState(false);
  const timer = useRef<number>(), pend = useRef<LessonDoc | null>(null), eRef = useRef(E);
  eRef.current = E;
  /** Writes an edit that is still waiting for the autosave timer, so leaving or reloading never loses it. */
  const flush = () => { window.clearTimeout(timer.current); if (pend.current) { saveLessonDoc(eRef.current, pend.current); pend.current = null; } };
  useEffect(() => { setD(lessonDoc(E, id)); setSel(0); setSavedAt(null); return flush; }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { window.addEventListener("pagehide", flush); return () => window.removeEventListener("pagehide", flush); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useTitle(t("le_t"));
  const ro = !can("content.edit");
  if (!d) return <Guard perm="content.view"><Card className="p-10 text-center"><p className="mb-4 font-semibold">{t("le_missing", { id })}</p><Button asChild variant="outline"><Link to="/admin/lessons">{t("le_first")}</Link></Button></Card></Guard>;

  const vids = new Set(videoAssets(E).filter((v) => v.status !== "archived").map((v) => v.id));
  const qs = new Set(adminQuestions(E).filter((q) => q.status !== "archived").map((q) => q.id));
  const ck = lessonChecks(d, vids, qs), allOk = Object.values(ck).every(Boolean);
  const change = (n: LessonDoc) => {
    setD(n); setPending(true); pend.current = n;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { pend.current = null; const s = saveLessonDoc(E, n); setSavedAt(s.saved); setPending(false); }, 1200);
  };
  const setB = (i: number, p: Partial<Block>) => change({ ...d, blocks: d.blocks.map((b, j) => (j === i ? { ...b, ...p } : b)) });
  const addB = (k: BlockKind) => {
    const b: Block = { id: "b" + Date.now().toString(36), kind: k, ...(k === "equation" ? { tex: "" } : k === "video" || k === "question" ? { ref: "" } : k === "example" ? { problem: "", solution: E3() } : k === "resource" ? { url: "https://", text: E3() } : { text: E3() }) };
    const at = Math.min(sel + 1, d.blocks.length);
    change({ ...d, blocks: [...d.blocks.slice(0, at), b, ...d.blocks.slice(at)] }); setSel(at);
  };
  const move = (i: number, dir: -1 | 1) => { const n = [...d.blocks]; [n[i], n[i + dir]] = [n[i + dir], n[i]]; change({ ...d, blocks: n }); setSel(i + dir); };
  const version = (st: CStatus) => {
    if (st !== "draft" && !allOk) { toast.error(t("qe_fix_first")); return; }
    window.clearTimeout(timer.current); pend.current = null;
    const s = saveLessonDoc(E, d, { status: st }); setD(s); setSavedAt(s.saved); setPending(false); toast.success(t("le_ver_done", { v: s.v, s: t("cs_" + st) }));
  };
  const b = d.blocks[sel];
  const l3In = ({ x, on, label, rows = 2 }: { x?: L3; on: (v: L3) => void; label: string; rows?: number }) => (
    <div className="grid gap-1.5"><Label htmlFor={"lb" + sel + label}>{label} · {loc.toUpperCase()}</Label>
      {loc !== "en" && x?.en && <small className="text-ink-2">EN: {x.en}</small>}
      <Textarea id={"lb" + sel + label} rows={rows} value={x?.[loc] || ""} disabled={ro} onChange={(e) => on({ ...(x || E3()), [loc]: e.target.value })} /></div>
  );
  const blockLabel = (x: Block) => x.kind === "equation" ? x.tex || "—" : x.kind === "video" || x.kind === "question" ? x.ref || "—" : x.kind === "example" ? x.problem || "—" : x.kind === "resource" ? x.url || "—" : x.text?.[loc] || x.text?.en || "—";
  const missing = (x: Block) => (x.kind === "equation" && !(x.tex && texOk(x.tex))) || (x.kind === "video" && !vids.has(x.ref || "")) || (x.kind === "question" && !qs.has(x.ref || ""))
    || (x.kind === "resource" && !/^https:\/\/[^\s/]+\.[^\s]+$/.test(x.url || "")) || (["objective", "text"].includes(x.kind) && !full(x.text)) || (x.kind === "example" && !full(x.solution));

  return (
    <Guard perm="content.view">
      <AdminHead title={t("le_t")} sub={t("le_s")} crumb={t("adn_lessons")}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={CS_V[d.status]}>{t("cs_" + d.status)} · v{d.v}</Badge>
          <span className="text-sm text-ink-2" aria-live="polite">{pending ? t("le_saving") : savedAt ? t("le_autosaved", { t: new Date(savedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }) : ""}</span>
        </div>
      </AdminHead>

      <Card className="min-w-0"><CardContent className="grid gap-3 pt-5 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)_auto] md:items-end">
        <div className="grid min-w-0 gap-1.5"><Label>{t("le_pick")}</Label>
          <Select value={id} onValueChange={(x) => nav(`/admin/lessons/${x}`)}><SelectTrigger aria-label={t("le_pick")}><SelectValue /></SelectTrigger>
            <SelectContent>{LESSONS.map((l) => <SelectItem key={l.id} value={l.id}>{l3(l.title)}</SelectItem>)}</SelectContent></Select></div>
        <div className="grid min-w-0 gap-1.5"><Label htmlFor="ltitle">{t("le_title")} · {loc.toUpperCase()}</Label>
          <Input id="ltitle" value={d.title[loc]} disabled={ro} onChange={(e) => change({ ...d, title: { ...d.title, [loc]: e.target.value } })} /></div>
        <Tabs value={loc} onValueChange={(x) => setLoc(x as Loc)}><TabsList>{(["en", "ru", "uz"] as Loc[]).map((l) => <TabsTrigger key={l} value={l}>{l.toUpperCase()}</TabsTrigger>)}</TabsList></Tabs>
      </CardContent></Card>
      {ro && <p className="rounded-xl bg-warn-bg px-4 py-2.5 text-sm text-warn-ink">{t("qe_readonly")}</p>}

      <div className="grid min-w-0 gap-4 xl:grid-cols-[300px_minmax(0,1fr)_minmax(0,1fr)]">
        <Card className="min-w-0"><CardHeader className="flex-row items-center justify-between gap-2"><CardTitle>{t("le_outline")}</CardTitle>
          {!ro && <DropdownMenu><DropdownMenuTrigger asChild><Button size="sm" variant="outline"><Plus />{t("le_add")}</Button></DropdownMenuTrigger>
            <DropdownMenuContent align="end">{KINDS.map((k) => { const I = ICON[k]; return <DropdownMenuItem key={k} onSelect={() => addB(k)}><I />{t("le_k_" + k)}</DropdownMenuItem>; })}</DropdownMenuContent></DropdownMenu>}
        </CardHeader><CardContent>
          <ol className="grid max-h-[560px] grid-cols-[minmax(0,1fr)] gap-1 overflow-y-auto p-0.5">{d.blocks.map((x, i) => { const I = ICON[x.kind]; return (
            <li key={x.id}><button type="button" onClick={() => setSel(i)} aria-current={i === sel}
              className={cn("flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-sm", i === sel ? "border-green bg-mint" : "border-transparent hover:bg-canvas")}>
              <I className="size-4 shrink-0 text-green-ink" /><span className="min-w-0 flex-1"><small className="block text-xs font-semibold text-ink-2">{t("le_k_" + x.kind)}</small><span className="block truncate">{blockLabel(x)}</span></span>
              {missing(x) && <Circle className="size-3 shrink-0 fill-err text-err" aria-label={t("le_needs_work")} />}</button></li>); })}</ol>
          {!d.blocks.length && <p className="py-6 text-center text-sm text-ink-2">{t("le_no_blocks")}</p>}
        </CardContent></Card>

        <Card className="min-w-0"><CardHeader><CardTitle>{b ? t("le_k_" + b.kind) : t("le_block")}</CardTitle></CardHeader><CardContent className="grid gap-3">
          {!b ? <p className="text-sm text-ink-2">{t("le_no_blocks")}</p> : <>
            {(b.kind === "objective" || b.kind === "text") && l3In({ x: b.text, on: (v) => setB(sel, { text: v }), label: t("le_text"), rows: b.kind === "text" ? 4 : 2 })}
            {b.kind === "equation" && <div className="grid gap-1.5"><Label htmlFor="ltex">{t("le_tex")}</Label>
              <Input id="ltex" className="font-mono" value={b.tex || ""} disabled={ro} onChange={(e) => setB(sel, { tex: e.target.value })} aria-invalid={!texOk(b.tex || "")} />
              {b.tex && !texOk(b.tex) ? <small className="text-err">{t("le_tex_bad")}</small> : <small className="text-ink-2">{t("le_tex_hint")}</small>}</div>}
            {b.kind === "example" && <><div className="grid gap-1.5"><Label htmlFor="lprob">{t("le_problem")}</Label><Textarea id="lprob" rows={2} value={b.problem || ""} disabled={ro} onChange={(e) => setB(sel, { problem: e.target.value })} /></div>
              {l3In({ x: b.solution, on: (v) => setB(sel, { solution: v }), label: t("le_solution"), rows: 3 })}</>}
            {b.kind === "video" && <div className="grid gap-1.5"><Label>{t("le_video")}</Label>
              <Select value={b.ref || ""} disabled={ro} onValueChange={(x) => setB(sel, { ref: x })}><SelectTrigger aria-label={t("le_video")}><SelectValue placeholder={t("le_pick_video")} /></SelectTrigger>
                <SelectContent>{[...vids].map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select>
              <Link to="/admin/videos" className="text-sm font-semibold text-green-ink hover:underline"><Clapperboard className="mr-1 inline size-4" />{t("le_manage_videos")}</Link></div>}
            {b.kind === "question" && <div className="grid gap-1.5"><Label htmlFor="lq">{t("le_question")}</Label>
              <Input id="lq" className="font-mono" value={b.ref || ""} disabled={ro} onChange={(e) => setB(sel, { ref: e.target.value.trim() })} aria-invalid={!qs.has(b.ref || "")} />
              {qs.has(b.ref || "") ? <Link to={`/admin/questions/${b.ref}`} className="text-sm font-semibold text-green-ink hover:underline">{t("le_open_q", { id: b.ref })}</Link> : <small className="text-err">{t("le_q_bad")}</small>}</div>}
            {b.kind === "resource" && <><div className="grid gap-1.5"><Label htmlFor="lurl">{t("le_url")}</Label>
              <Input id="lurl" type="url" value={b.url || ""} disabled={ro} onChange={(e) => setB(sel, { url: e.target.value.trim() })} />
              {!/^https:\/\/[^\s/]+\.[^\s]+$/.test(b.url || "") && <small className="text-err">{t("le_url_bad")}</small>}</div>
              {l3In({ x: b.text, on: (v) => setB(sel, { text: v }), label: t("le_link_text") })}</>}
            {!ro && <div className="flex flex-wrap gap-2 border-t border-line pt-3">
              <Button size="sm" variant="outline" disabled={sel === 0} onClick={() => move(sel, -1)}><ArrowUp />{t("qe_up")}</Button>
              <Button size="sm" variant="outline" disabled={sel === d.blocks.length - 1} onClick={() => move(sel, 1)}><ArrowDown />{t("qe_down")}</Button>
              <Button size="sm" variant="outline" className="text-err" onClick={() => { change({ ...d, blocks: d.blocks.filter((_, j) => j !== sel) }); setSel(Math.max(0, sel - 1)); }}><Trash2 />{t("le_remove")}</Button></div>}
          </>}
        </CardContent></Card>

        <Card className="min-w-0"><CardHeader><CardTitle>{t("le_preview", { l: loc.toUpperCase() })}</CardTitle></CardHeader><CardContent>
          <article className="grid max-h-[560px] gap-3 overflow-y-auto text-[15px]">
            <h2 className="text-xl font-extrabold">{d.title[loc] || <span className="text-err">{t("le_no_title")}</span>}</h2>
            {d.blocks.some((x) => x.kind === "objective") && <ul className="grid gap-1 rounded-xl bg-mint p-3 text-sm">{d.blocks.filter((x) => x.kind === "objective").map((x) => <li key={x.id} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" /><SafeMathText text={x.text?.[loc] || "…"} /></li>)}</ul>}
            {d.blocks.filter((x) => x.kind !== "objective").map((x) => (
              <div key={x.id} className={cn(d.blocks[sel]?.id === x.id && "rounded-lg outline outline-2 outline-offset-4 outline-green/40")}>
                {x.kind === "text" && <SafeMathText text={x.text?.[loc] || "…"} as="p" />}
                {x.kind === "equation" && <SafeMathText text={`\\(${x.tex || ""}\\)`} as="div" className="text-center text-lg" />}
                {x.kind === "example" && <div className="rounded-xl border border-line p-3"><SafeMathText text={x.problem || "…"} as="p" className="font-semibold" /><SafeMathText text={x.solution?.[loc] || "…"} as="p" className="mt-1 text-sm text-ink-2" /></div>}
                {x.kind === "video" && <p className="flex items-center gap-2 rounded-xl bg-deep p-4 text-white"><Film className="size-5" />{t("le_video_ph", { id: x.ref || "—" })}</p>}
                {x.kind === "question" && <p className="flex items-center gap-2 rounded-xl border border-dashed border-line-2 p-3 text-sm"><FileQuestion className="size-4 text-green-ink" />{t("le_q_ph", { id: x.ref || "—" })}</p>}
                {x.kind === "resource" && <p className="flex items-center gap-2 text-sm font-semibold text-green-ink"><Link2 className="size-4" />{x.text?.[loc] || x.url}</p>}
              </div>))}
          </article>
        </CardContent></Card>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        <Card><CardHeader><CardTitle>{t("qe_checks")}</CardTitle></CardHeader><CardContent className="grid gap-2 text-sm">
          {(Object.entries(ck) as [string, boolean][]).map(([k, ok]) => <p key={k} className="flex items-center gap-2">{ok ? <CheckCircle2 className="size-4 shrink-0 text-green-ink" /> : <Circle className="size-4 shrink-0 text-err" />}<span className={cn(!ok && "font-semibold")}>{t("le_c_" + k)}</span></p>)}
        </CardContent></Card>
        {!ro && <Card><CardHeader><CardTitle>{t("le_versions_t")}</CardTitle></CardHeader><CardContent className="grid gap-2">
          <Button variant="outline" onClick={() => version("draft")}><History />{t("le_save_ver")}</Button>
          <Button variant="outline" disabled={!allOk} onClick={() => version("review")}><Send />{t("qe_send_review")}</Button>
          <Button disabled={!allOk || !can("content.publish")} onClick={() => version("published")}><Upload />{t("qe_publish")}</Button>
          <small className="text-ink-2">{t("le_local")}</small>
        </CardContent></Card>}
        <Card><CardHeader><CardTitle className="flex items-center gap-2"><History className="size-4" />{t("qe_history")}</CardTitle></CardHeader><CardContent>
          <ol className="grid max-h-64 gap-2 overflow-y-auto text-sm">{[...d.versions].reverse().map((x) => (
            <li key={x.v} className="flex items-center gap-2 rounded-lg border border-line p-2.5"><b className="w-8">v{x.v}</b>
              <span className="min-w-0 flex-1"><Badge variant={CS_V[x.status]}>{t("cs_" + x.status)}</Badge> <small className="text-ink-2">{date(x.at)} · {x.by === "seed" ? "SAT1600" : t("adm_r_" + x.by)}</small></span>
              {!ro && x.v !== d.v && <Button size="sm" variant="ghost" onClick={() => { change({ ...d, title: JSON.parse(JSON.stringify(x.title)), blocks: JSON.parse(JSON.stringify(x.blocks)) }); setSel(0); toast.success(t("qe_restored", { v: x.v })); }}><RotateCcw />{t("qe_restore")}</Button>}</li>))}</ol>
        </CardContent></Card>
      </div>
    </Guard>
  );
}
