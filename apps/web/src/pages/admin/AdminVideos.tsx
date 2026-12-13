/* W-A07 Video management: upload checks, filters, captions per language, rights confirmation and replacement versions.
   No video storage is connected, so uploads are checked and listed but the file itself is not kept. */
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { CheckCircle2, Circle, CloudUpload, Film, Info, RefreshCw, Search, Subtitles, Upload, X } from "lucide-react";
import { addUpload, CAPTION_RE, saveVideo, videoAssets, VIDEO_MAX, VIDEO_TYPES, type CStatus, type Subject, type VideoAsset } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { fmtBytes } from "@/lib/offline";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { SafeMathText } from "@/components/MathText";
import { SubjectBadge } from "@/components/common";
import { CS_V } from "./AdminQuestions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogTitle, SheetContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const LANGS = ["en", "ru", "uz"] as const;
const PROC_V = { ready: "default", waiting: "warn", failed: "err" } as const;
const mmss = (s: number) => (s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}` : "—");

function Thumb({ v, className }: { v: VideoAsset; className?: string }) {
  return (
    <span className={cn("grid aspect-video place-items-center overflow-hidden rounded-lg bg-deep px-1.5 text-white", className)}>
      {v.tex ? <SafeMathText text={v.tex} className="max-w-full truncate text-xs [&_.katex]:text-white" /> : <Film className="size-5 opacity-80" />}
    </span>
  );
}

export default function AdminVideos() {
  const { t, l3, date } = useT();
  useTitle(t("av_t"));
  const { E, can } = useAdmin();
  const ed = can("content.edit");
  const all = videoAssets(E);
  const [q, setQ] = useState(""), [f, setF] = useState({ sub: "all", st: "all", proc: "all", cap: "all" }), [sel, setSel] = useState<string | null>(null);
  const [drag, setDrag] = useState(false), [errs, setErrs] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null), repRef = useRef<HTMLInputElement>(null), capRef = useRef<HTMLInputElement>(null), capLang = useRef<(typeof LANGS)[number]>("en");
  const s = q.trim().toLowerCase();
  const list = all.filter((v) => (f.sub === "all" || v.sub === f.sub) && (f.st === "all" || v.status === f.st) && (f.proc === "all" || v.processing === f.proc)
    && (f.cap === "all" || (f.cap === "missing" ? v.captions.length < 3 : v.captions.length === 3)) && (!s || v.id.toLowerCase().includes(s) || l3(v.title).toLowerCase().includes(s)));
  const cur = all.find((v) => v.id === sel) || null;

  const checkFile = (file: File) => {
    const ok = VIDEO_TYPES.includes(file.type) || /\.(mp4|mov|mkv|webm)$/i.test(file.name);
    if (!ok) return t("av_e_type", { f: file.name });
    if (file.size > VIDEO_MAX) return t("av_e_size", { f: file.name });
    if (file.size === 0) return t("av_e_empty", { f: file.name });
    return "";
  };
  const upload = (files: FileList | null) => {
    if (!files?.length) return;
    const e: string[] = []; let n = 0;
    for (const file of Array.from(files).slice(0, 10)) {
      const m = checkFile(file); if (m) { e.push(m); continue; }
      const title = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").slice(0, 80);
      addUpload(E, { title: { en: title, ru: "", uz: "" }, sub: "math", dur: 0, langs: ["en"], captions: [], processing: "waiting", status: "draft", v: 1, rights: false, kind: "upload", file: file.name, size: file.size });
      n++;
    }
    setErrs(e); if (n) toast.success(t("av_added", { n }));
  };
  const publishOk = (v: VideoAsset) => v.rights && v.processing === "ready" && v.captions.length === 3;
  const setStatus = (v: VideoAsset, st: CStatus) => { saveVideo(E, v.id, { status: st }, "v_" + st); toast.success(t("ac_status_done", { s: t("cs_" + st) })); };

  return (
    <Guard perm="content.view">
      <AdminHead title={t("av_t")} sub={t("av_s")} crumb={t("adn_videos")} />
      <p className="flex items-start gap-2 rounded-xl bg-warn-bg px-4 py-2.5 text-sm text-warn-ink"><Info className="mt-0.5 size-4 shrink-0" />{t("av_storage")}</p>

      {ed && <Card className="min-w-0"><CardContent className="pt-5">
        <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files); }}
          className={cn("grid place-items-center gap-2 rounded-2xl border-2 border-dashed px-4 py-8 text-center", drag ? "border-green bg-mint" : "border-line-2")}>
          <CloudUpload className="size-9 text-green-ink" />
          <p className="font-semibold">{t("av_drop")}</p>
          <p className="text-sm text-ink-2">{t("av_limits")}</p>
          <Button variant="outline" onClick={() => fileRef.current?.click()}><Upload />{t("av_choose")}</Button>
          <input ref={fileRef} type="file" multiple accept="video/mp4,video/quicktime,video/x-matroska,video/webm,.mp4,.mov,.mkv,.webm" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => { upload(e.target.files); e.target.value = ""; }} />
        </div>
        {errs.length > 0 && <ul className="mt-3 grid gap-1 text-sm text-err" role="alert">{errs.map((x) => <li key={x}>{x}</li>)}</ul>}
      </CardContent></Card>}

      <Card className="min-w-0"><CardContent className="grid gap-3 pt-5">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_repeat(4,210px)]">
          <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
            <Label htmlFor="avq" className="sr-only">{t("av_search")}</Label><Input id="avq" type="search" className="pl-9" placeholder={t("av_search")} value={q} onChange={(e) => setQ(e.target.value)} /></div>
          {([["sub", t("aq_f_sub"), [["all", t("all")], ["math", t("math")], ["rw", t("rw")]]], ["st", t("status"), [["all", t("as_all_status")], ...(["draft", "review", "published", "archived"] as const).map((x) => [x, t("cs_" + x)])]],
            ["proc", t("av_proc"), [["all", t("av_all_proc")], ["ready", t("av_p_ready")], ["waiting", t("av_p_waiting")], ["failed", t("av_p_failed")]]], ["cap", t("av_captions"), [["all", t("av_all_cap")], ["missing", t("av_cap_missing")], ["full", t("av_cap_full")]]]] as [keyof typeof f, string, string[][]][]).map(([k, label, opts]) => (
            <Select key={k} value={f[k]} onValueChange={(x) => setF({ ...f, [k]: x })}><SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
              <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select>))}
        </div>
        {list.length ? <>
          <div className="overflow-x-auto max-lg:hidden">
            <table className="w-full min-w-[900px] border-collapse text-sm">
              <thead><tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink-2">{["", t("av_video"), t("av_lesson"), t("av_dur"), t("av_captions"), t("av_proc"), t("status"), t("aq_ver"), ""].map((h, i) => <th key={i} className="border-b border-line px-3 py-3">{h}</th>)}</tr></thead>
              <tbody>{list.map((v) => (
                <tr key={v.id} className="border-b border-line last:border-0">
                  <td className="w-28 px-3 py-2.5"><Thumb v={v} className="w-24" /></td>
                  <td className="px-3 py-2.5"><b className="block">{l3(v.title) || v.title.en}</b><small className="font-mono text-ink-2">{v.id}{v.file && ` · ${v.file}`}</small></td>
                  <td className="px-3 py-2.5">{v.lesson ? <Link to={`/admin/lessons/${v.lesson}`} className="font-semibold text-green-ink hover:underline">{v.lesson}</Link> : <span className="text-ink-2">{t("av_unlinked")}</span>}</td>
                  <td className="px-3 py-2.5">{mmss(v.dur)}</td>
                  <td className="px-3 py-2.5"><div className="flex gap-1">{LANGS.map((g) => <Badge key={g} variant={v.captions.includes(g) ? "default" : "outline"}>{g.toUpperCase()}</Badge>)}</div></td>
                  <td className="px-3 py-2.5"><Badge variant={PROC_V[v.processing]}>{t("av_p_" + v.processing)}</Badge></td>
                  <td className="px-3 py-2.5"><Badge variant={CS_V[v.status]}>{t("cs_" + v.status)}</Badge></td>
                  <td className="px-3 py-2.5">v{v.v}</td>
                  <td className="px-3 py-2.5"><Button size="sm" variant="outline" onClick={() => setSel(v.id)}>{t("av_details")}</Button></td>
                </tr>))}</tbody>
            </table>
          </div>
          <ul className="grid gap-3 lg:hidden">{list.map((v) => (
            <li key={v.id}><button type="button" onClick={() => setSel(v.id)} className="flex w-full items-center gap-3 rounded-xl border border-line p-3 text-left text-sm hover:bg-canvas">
              <Thumb v={v} className="w-24 shrink-0" />
              <span className="grid min-w-0 flex-1 gap-1"><b className="truncate">{l3(v.title) || v.title.en}</b>
                <span className="flex flex-wrap gap-1"><Badge variant={CS_V[v.status]}>{t("cs_" + v.status)}</Badge><Badge variant={PROC_V[v.processing]}>{t("av_p_" + v.processing)}</Badge></span>
                <small className="text-ink-2">{t("av_cap_n", { n: v.captions.length })} · {mmss(v.dur)}</small></span></button></li>))}</ul>
        </> : <p className="py-10 text-center text-ink-2">{t("av_none")}</p>}
      </CardContent></Card>

      <Dialog open={!!cur} onOpenChange={(o) => !o && setSel(null)}>
        <SheetContent className="left-auto right-0 w-[420px] overflow-y-auto data-[state=open]:slide-in-from-right" aria-describedby={undefined}>
          {cur && <>
            <div className="flex items-center justify-between border-b border-line px-5 py-4"><DialogTitle className="text-lg font-extrabold">{t("av_details")}</DialogTitle>
              <Button size="icon-sm" variant="ghost" onClick={() => setSel(null)} aria-label={t("close")}><X /></Button></div>
            <div className="grid gap-4 p-5 text-sm">
              <Thumb v={cur} className="w-full text-base" />
              <div><b className="block text-base">{l3(cur.title) || cur.title.en}</b><small className="font-mono text-ink-2">{cur.id} · v{cur.v}</small></div>
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
                <dt className="text-ink-2">{t("aq_f_sub")}</dt><dd>{ed ? <Select value={cur.sub} onValueChange={(x) => saveVideo(E, cur.id, { sub: x as Subject }, "v_edit")}><SelectTrigger className="h-9" aria-label={t("aq_f_sub")}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="math">{t("math")}</SelectItem><SelectItem value="rw">{t("rw")}</SelectItem></SelectContent></Select> : <SubjectBadge sub={cur.sub} />}</dd>
                <dt className="text-ink-2">{t("av_kind")}</dt><dd>{t("av_k_" + cur.kind)}</dd>
                {cur.size !== undefined && <><dt className="text-ink-2">{t("av_size")}</dt><dd>{fmtBytes(cur.size)}</dd></>}
                <dt className="text-ink-2">{t("av_proc")}</dt><dd><Badge variant={PROC_V[cur.processing]}>{t("av_p_" + cur.processing)}</Badge></dd>
                <dt className="text-ink-2">{t("status")}</dt><dd><Badge variant={CS_V[cur.status]}>{t("cs_" + cur.status)}</Badge></dd>
                <dt className="text-ink-2">{t("aq_updated")}</dt><dd>{date(cur.at)}</dd>
              </dl>
              {cur.processing === "waiting" && <p className="rounded-lg bg-warn-bg p-2.5 text-warn-ink">{t("av_waiting_note")}</p>}
              <div className="grid gap-2"><b className="flex items-center gap-2"><Subtitles className="size-4" />{t("av_captions")}</b>
                {LANGS.map((g) => (
                  <div key={g} className="flex items-center gap-2 rounded-lg border border-line p-2">
                    {cur.captions.includes(g) ? <CheckCircle2 className="size-4 text-green-ink" /> : <Circle className="size-4 text-err" />}
                    <span className="flex-1">{g.toUpperCase()} · {t(cur.captions.includes(g) ? "av_cap_ok" : "av_cap_no")}</span>
                    {ed && cur.kind === "upload" && <Button size="sm" variant="ghost" onClick={() => { capLang.current = g; capRef.current?.click(); }}>{t(cur.captions.includes(g) ? "av_replace" : "av_add_cap")}</Button>}
                  </div>))}
                {cur.kind === "animation" && <small className="text-ink-2">{t("av_anim_caps")}</small>}
                <input ref={capRef} type="file" accept=".vtt,.srt" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => {
                  const file = e.target.files?.[0]; e.target.value = ""; if (!file) return;
                  if (!CAPTION_RE.test(file.name)) { toast.error(t("av_e_cap")); return; }
                  saveVideo(E, cur.id, { captions: [...new Set([...cur.captions, capLang.current])] }, "v_caption"); toast.success(t("av_cap_added", { l: capLang.current.toUpperCase() }));
                }} />
              </div>
              {ed && <>
                <label className="flex items-start gap-2.5 rounded-lg border border-line p-3">
                  <Checkbox checked={cur.rights} onCheckedChange={(x) => saveVideo(E, cur.id, { rights: !!x }, "v_rights")} className="mt-0.5" />
                  <span>{t("av_rights")}</span></label>
                <div className="grid gap-2">
                  {cur.status !== "published" ? <Button disabled={!publishOk(cur) || !can("content.publish")} onClick={() => setStatus(cur, "published")}><Upload />{t("qe_publish")}</Button>
                    : <Button variant="outline" onClick={() => setStatus(cur, "draft")}>{t("ac_unpublish")}</Button>}
                  {!publishOk(cur) && <small className="text-ink-2">{t("av_pub_needs")}</small>}
                  <Button variant="outline" onClick={() => repRef.current?.click()}><RefreshCw />{t("av_replace_ver")}</Button>
                  <input ref={repRef} type="file" accept="video/*,.mp4,.mov,.mkv,.webm" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => {
                    const file = e.target.files?.[0]; e.target.value = ""; if (!file) return;
                    const m = checkFile(file); if (m) { toast.error(m); return; }
                    saveVideo(E, cur.id, { v: cur.v + 1, file: file.name, size: file.size, processing: "waiting", status: "draft", at: Date.now() }, "v_replace"); toast.success(t("av_replaced", { v: cur.v + 1 }));
                  }} />
                  {cur.status !== "archived" && <Button variant="outline" className="text-err" onClick={() => setStatus(cur, "archived")}>{t("aq_archive")}</Button>}
                </div>
                <small className="text-ink-2">{t("qe_local")}</small>
              </>}
            </div>
          </>}
        </SheetContent>
      </Dialog>
    </Guard>
  );
}
