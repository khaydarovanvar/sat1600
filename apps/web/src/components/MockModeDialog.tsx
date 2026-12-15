/* "Choose Test Mode" before a mock test: Exam Mode (timed, no help) or AI Companion Mode (untimed, hints,
 * check each answer). Exam Mode is the default; the choice is remembered only if the student asks. */
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { useT } from "@/lib/hooks";
import { rememberedMode, rememberMode, type MockMode } from "@/lib/mocks";
import { Mascot } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function MockModeDialog({ open, title, busy, onClose, onStart }: {
  open: boolean; title?: string; busy?: boolean; onClose: () => void; onStart: (m: MockMode) => void;
}) {
  const { t } = useT();
  const [mode, setMode] = useState<MockMode>("exam"), [keep, setKeep] = useState(false);
  useEffect(() => { if (open) { const r = rememberedMode(); setMode(r ?? "exam"); setKeep(!!r); } }, [open]);
  const start = () => { rememberMode(keep ? mode : null); onStart(mode); };
  const opts: { k: MockMode; m: string; tag: string; feats: string[]; tone: string }[] = [
    { k: "exam", m: "mk-take", tag: t("mk_exam_tag"), tone: "from-[#e9f1ff] to-surface",
      feats: [t("mk_exam_f1"), t("mk_exam_f2"), t("mk_exam_f3"), t("mk_exam_f4"), t("mk_exam_f5")] },
    { k: "ai", m: "mk-ai", tag: t("mk_ai_tag"), tone: "from-mint to-surface",
      feats: [t("mk_ai_f1"), t("mk_ai_f2"), t("mk_ai_f3"), t("mk_ai_f4"), t("mk_ai_f5")] },
  ];
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent hideClose className="max-h-[92dvh] max-w-[760px] overflow-y-auto p-0">
        <div className="relative flex items-end gap-4 bg-gradient-to-r from-mint via-surface to-surface px-7 pb-4 pt-6 max-sm:px-4">
          <Mascot name="mk-choose" w={220} h={194} className="-mb-4 h-[96px] w-auto max-sm:h-[72px]" />
          <div className="min-w-0 flex-1 pb-2">
            <DialogTitle className="font-display text-[26px] font-extrabold max-sm:text-xl">{t("mk_mode_t")}</DialogTitle>
            <DialogDescription className="text-ink-2">{t("mk_mode_s")}{title && <><br /><b className="text-ink">{title}</b></>}</DialogDescription>
          </div>
          <DialogClose asChild><Button variant="ghost" size="icon" aria-label={t("close")} className="absolute right-3 top-3"><X /></Button></DialogClose>
        </div>
        <div role="radiogroup" aria-label={t("mk_mode_t")} className="grid gap-4 px-7 py-5 sm:grid-cols-2 max-sm:px-4">
          {opts.map((o) => {
            const on = mode === o.k;
            return (
              <button key={o.k} type="button" role="radio" aria-checked={on} onClick={() => setMode(o.k)}
                className={cn("relative flex flex-col rounded-2xl border-2 bg-gradient-to-b p-4 text-left transition focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-green-soft/60",
                  o.tone, on ? (o.k === "exam" ? "border-[#2f6fe4] shadow-[0_8px_24px_rgba(47,111,228,.15)]" : "border-green shadow-[0_8px_24px_rgba(7,132,67,.15)]") : "border-line hover:border-green/50")}>
                <span className={cn("absolute right-3 top-3 grid size-6 place-items-center rounded-full border-2", on ? (o.k === "exam" ? "border-[#2f6fe4]" : "border-green") : "border-line")}>
                  {on && <span className={cn("size-3 rounded-full", o.k === "exam" ? "bg-[#2f6fe4]" : "bg-green")} />}
                </span>
                <span className={cn("mb-2 w-fit rounded-full px-2.5 py-0.5 text-xs font-bold text-white", o.k === "exam" ? "bg-[#2f6fe4]" : "bg-green")}>{o.tag}</span>
                <Mascot name={o.m} w={240} h={200} className="mx-auto h-[110px] w-auto" />
                <b className="mt-3 font-display text-xl">{t(o.k === "exam" ? "mk_exam" : "mk_ai")}</b>
                <span className="mt-1 text-sm text-ink-2">{t(o.k === "exam" ? "mk_exam_d" : "mk_ai_d")}</span>
                <ul className="mt-3 grid gap-1.5 text-sm">
                  {o.feats.map((f) => <li key={f} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{f}</li>)}
                </ul>
              </button>
            );
          })}
        </div>
        <p className="px-7 text-xs text-ink-2 max-sm:px-4">{t(mode === "exam" ? "mk_exam_note" : "mk_ai_note")}</p>
        <div className="flex flex-wrap items-center gap-3 px-7 pb-6 pt-4 max-sm:px-4">
          <label className="flex flex-1 basis-[220px] cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} className="size-4 accent-[#078443]" />{t("mk_remember")}
          </label>
          <Button variant="outline" onClick={onClose}>{t("cancel")}</Button>
          <Button onClick={start} disabled={busy}>{t("mk_start")}<ArrowRight /></Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
