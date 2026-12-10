/* New support ticket form, used by Help & Support (W-S45) and "Report an issue" buttons. */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { newTicket } from "@sat1600/shared";
import { logAi } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { Note } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const TCATS = ["account", "learning", "practice", "tech", "content"];

export function TicketDialog({ open, onOpenChange, cat = "account", subject = "", context, report, qid }: {
  open: boolean; onOpenChange: (o: boolean) => void; cat?: string; subject?: string; context?: string; report?: boolean; qid?: string;
}) {
  const { t } = useT();
  const E = useEngine();
  const nav = useNavigate();
  const [c, setC] = useState(cat), [s, setS] = useState(subject), [m, setM] = useState(""), [err, setErr] = useState<Record<string, boolean>>({});
  const reset = () => { setC(cat); setS(subject); setM(""); setErr({}); };
  useEffect(() => { if (open) reset(); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const send = () => {
    const e = { s: s.trim().length < 3, m: m.trim().length < 10 };
    setErr(e);
    if (e.s || e.m) return;
    const tk = newTicket(E, { subject: s.trim(), cat: c, text: (context ? `[${context}]\n` : "") + m.trim() });
    if (report && qid) logAi(E, { kind: "issue", qid, text: s.trim() });
    toast.success(t("hp_created", { id: tk.id }));
    onOpenChange(false); reset();
    nav(`/support/${tk.id}`);
  };
  return (
    <Dialog open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) reset(); }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t(report ? "hp_report" : "hp_contact")}</DialogTitle>
          <DialogDescription>{t("hp_form_d")}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="grid gap-1.5"><Label htmlFor="tc">{t("hp_cat")}</Label>
            <Select value={c} onValueChange={setC}><SelectTrigger id="tc"><SelectValue /></SelectTrigger>
              <SelectContent>{TCATS.map((k) => <SelectItem key={k} value={k}>{t("hp_c_" + k)}</SelectItem>)}</SelectContent></Select></div>
          <div className="grid gap-1.5"><Label htmlFor="ts">{t("hp_subject")}</Label>
            <Input id="ts" value={s} maxLength={120} onChange={(e) => setS(e.target.value)} aria-invalid={err.s} aria-describedby={err.s ? "ts-e" : undefined} />
            {err.s && <p id="ts-e" className="text-xs text-err" role="alert">{t("hp_e_subject")}</p>}</div>
          <div className="grid gap-1.5"><Label htmlFor="tm">{t("hp_msg")}</Label>
            <Textarea id="tm" rows={5} value={m} maxLength={4000} onChange={(e) => setM(e.target.value)} aria-invalid={err.m} aria-describedby={err.m ? "tm-e" : "tm-h"} />
            {err.m ? <p id="tm-e" className="text-xs text-err" role="alert">{t("hp_e_msg")}</p> : <p id="tm-h" className="text-xs text-ink-2">{t("hp_msg_h")}</p>}</div>
          {context && <p className="rounded-lg bg-canvas px-3 py-2 text-xs text-ink-2">{t("hp_ctx", { c: context })}</p>}
          <Note>{t("hp_desk_note")}</Note>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => onOpenChange(false)}>{t("cancel")}</Button><Button onClick={send}>{t("hp_create")}</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
