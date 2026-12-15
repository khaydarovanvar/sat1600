/* "Report this question": the student says what is wrong, may attach screenshots or a short recording,
 * and the report goes to the admins' Question Bank > Reports list (0016). */
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Film, ImagePlus, Loader2, Send, X } from "lucide-react";
import { useT } from "@/lib/hooks";
import { bankErr, bankReport, REPORT_CATS, REPORT_MAX_BYTES, REPORT_MAX_FILES, REPORT_TYPES, uploadReportFile, type ReportCat } from "@/lib/bank";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function ReportQuestion({ open, onOpenChange, qid, num, place = "bank" }: {
  open: boolean; onOpenChange: (o: boolean) => void; qid: string; num: number; place?: "bank" | "mock";
}) {
  const { t } = useT();
  const src = t(place === "mock" ? "rq_src_mock" : "rq_src_bank");
  const first = `${src.toUpperCase()} · Q${num}`;
  const [title, setTitle] = useState(first), [cat, setCat] = useState<ReportCat>("answer"), [details, setDetails] = useState("");
  const [files, setFiles] = useState<File[]>([]), [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const pick = useRef<HTMLInputElement>(null);
  useEffect(() => { if (open) { setTitle(first); setCat("answer"); setDetails(""); setFiles([]); setErr(""); } }, [open, qid]); // eslint-disable-line react-hooks/exhaustive-deps

  const add = (list: FileList | null) => {
    if (!list) return;
    const ok: File[] = [];
    for (const f of Array.from(list)) {
      if (!REPORT_TYPES.includes(f.type)) { toast.error(t("rq_bad_type", { f: f.name })); continue; }
      if (f.size > REPORT_MAX_BYTES) { toast.error(t("rq_too_big", { f: f.name })); continue; }
      ok.push(f);
    }
    setFiles((o) => [...o, ...ok].slice(0, REPORT_MAX_FILES));
    if (pick.current) pick.current.value = "";
  };

  const send = async () => {
    if (!title.trim()) { setErr("title"); return; }
    if (details.trim().length < 5) { setErr("details"); return; }
    setBusy(true); setErr("");
    try {
      const paths: string[] = [];
      for (const f of files) paths.push(await uploadReportFile(f));
      await bankReport({ qid, title: title.trim(), category: cat, details: details.trim(), files: paths, place, num });
      toast.success(t("rq_sent"));
      onOpenChange(false);
    } catch (e) {
      const c = bankErr(e);
      toast.error(t(c === "limit" ? "rq_limit" : c === "upload" ? "rq_upload_err" : "qb_err_" + c, { defaultValue: t("mk_err_error") }));
    } finally { setBusy(false); }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !busy && onOpenChange(o)}>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-[560px]">
        <DialogHeader>
          <DialogTitle>{t("rq_t")}</DialogTitle>
          <DialogDescription>{t("rq_d")}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <dl className="rounded-2xl border border-line bg-canvas px-4 py-3 text-[14px] leading-relaxed">
            <dt className="mb-1 text-[11px] font-bold uppercase tracking-wider text-ink-2">{t("rq_sent_with")}</dt>
            <dd>{t("rq_source")}: {src.toUpperCase()}</dd>
            <dd>{t("rq_question")}: {num}</dd>
            <dd className="break-all">{t("rq_qid")}: {qid}</dd>
          </dl>
          <div className="grid gap-1.5">
            <div className="flex items-center justify-between"><Label htmlFor="rq-title">{t("rq_title")}</Label><span className="text-xs tabular-nums text-ink-2">{title.length}/200</span></div>
            <Input id="rq-title" value={title} maxLength={200} onChange={(e) => setTitle(e.target.value)} aria-invalid={err === "title"} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="rq-cat">{t("rq_cat")}</Label>
            <Select value={cat} onValueChange={(v) => setCat(v as ReportCat)}>
              <SelectTrigger id="rq-cat"><SelectValue /></SelectTrigger>
              <SelectContent>{REPORT_CATS.map((c) => <SelectItem key={c} value={c}>{t("rq_c_" + c)}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <div className="flex items-center justify-between"><Label htmlFor="rq-det">{t("rq_details")}</Label><span className="text-xs tabular-nums text-ink-2">{details.length}/5000</span></div>
            <Textarea id="rq-det" rows={5} value={details} maxLength={5000} placeholder={t("rq_details_ph")} onChange={(e) => setDetails(e.target.value)}
              aria-invalid={err === "details"} aria-describedby={err === "details" ? "rq-det-e" : undefined} />
            {err === "details" && <p id="rq-det-e" role="alert" className="text-xs text-err">{t("rq_need_details")}</p>}
          </div>
          <div className="grid gap-1.5">
            <Label>{t("rq_files")}</Label>
            <input ref={pick} type="file" multiple accept={REPORT_TYPES.join(",")} className="sr-only" onChange={(e) => add(e.target.files)} tabIndex={-1} aria-hidden="true" />
            <Button type="button" variant="outline" className="w-full rounded-full" disabled={files.length >= REPORT_MAX_FILES || busy} onClick={() => pick.current?.click()}>
              <ImagePlus />{t("rq_add")}</Button>
            <p className="text-xs text-ink-2">{t("rq_files_h", { n: REPORT_MAX_FILES })}</p>
            {!!files.length && (
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2">
                {files.map((f, i) => <Thumb key={i + f.name} f={f} onRemove={() => setFiles((o) => o.filter((_, j) => j !== i))} label={t("rq_remove", { f: f.name })} />)}
              </ul>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={busy}>{t("cancel")}</Button>
          <Button onClick={() => void send()} disabled={busy} className="bg-[#324DC7] hover:bg-[#2a41a8]">{busy ? <Loader2 className="animate-spin" /> : <Send />}{t("rq_send")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Thumb({ f, onRemove, label }: { f: File; onRemove: () => void; label: string }) {
  const [url, setUrl] = useState("");
  useEffect(() => { if (!f.type.startsWith("image/")) return; const u = URL.createObjectURL(f); setUrl(u); return () => URL.revokeObjectURL(u); }, [f]);
  return (
    <li className="relative aspect-square overflow-hidden rounded-xl border border-line bg-canvas">
      {url ? <img src={url} alt={f.name} className="size-full object-cover" /> : <span className="grid size-full place-items-center p-2 text-center text-[11px] text-ink-2"><Film className="mb-1 size-5" />{f.name}</span>}
      <button type="button" onClick={onRemove} aria-label={label} className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"><X className="size-3.5" /></button>
    </li>
  );
}
