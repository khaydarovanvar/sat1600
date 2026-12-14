/* Small pieces shared by the admin Connect console tabs. */
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, RefreshCw, ShieldOff } from "lucide-react";
import { useT } from "@/lib/hooks";
import { cErrCode } from "@/lib/connect";
import { acnRestrict, type CnPerson } from "@/lib/cnadmin";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { CAvatar } from "@/components/connect/ui";
import { Badge } from "@/components/ui/badge";

export function acnErr(t: (k: string) => string, e: unknown) {
  const c = cErrCode(e instanceof Error ? e.message : "");
  toast.error(t(["forbidden", "not_found", "not_allowed", "reason", "bad_days", "closed", "self", "bad_status"].includes(c) ? "acn_err_" + c : "cn_err_error"));
}

/** Loads one list; `reload` refetches, errors show a retry card. */
export function useLoad<T>(fn: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null);
  const [err, setErr] = useState(false);
  const [n, setN] = useState(0);
  const reload = useCallback(() => setN((x) => x + 1), []);
  useEffect(() => {
    let off = false;
    setErr(false);
    fn().then((d) => { if (!off) setData(d); }).catch(() => { if (!off) setErr(true); });
    return () => { off = true; };
  }, [n, ...deps]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data, err, reload };
}

export function Loading({ err, onRetry }: { err: boolean; onRetry: () => void }) {
  const { t } = useT();
  return (
    <Card className="grid place-items-center gap-2 p-8 text-center text-sm text-ink-2">
      {err ? <><span>{t("acn_load_err")}</span><Button size="sm" variant="outline" onClick={onRetry}><RefreshCw />{t("retry_t")}</Button></>
        : <Loader2 className="size-5 animate-spin" aria-label={t("loading")} />}
    </Card>
  );
}

export function Person({ p, sub }: { p: CnPerson | null; sub?: string }) {
  const { t } = useT();
  if (!p) return <span className="text-ink-2">{t("acn_deleted")}</span>;
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <CAvatar card={{ id: p.id, name: p.name, username: p.username, avatar: p.avatar }} size={32} />
      <span className="min-w-0">
        <b className="block truncate text-sm">{p.name || (p.username ? "@" + p.username : t("acn_no_name"))}</b>
        <span className="flex flex-wrap items-center gap-1 text-xs text-ink-2">{p.username && <span className="truncate">@{p.username}</span>}
          {p.restricted && <Badge variant="err">{t("acn_restricted")}</Badge>}{p.staff && <Badge variant="purple">{t("acn_staff")}</Badge>}{sub}</span>
      </span>
    </span>
  );
}

/** Ask for a short reason before a change that affects students (it goes into the audit log). */
export function ReasonDialog({ open, title, desc, cta, danger, onClose, onOk }: {
  open: boolean; title: string; desc: string; cta: string; danger?: boolean; onClose: () => void; onOk: (reason: string) => Promise<void>;
}) {
  const { t } = useT();
  const [why, setWhy] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (open) setWhy(""); }, [open]);
  const ok = why.trim().length >= 3;
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{desc}</DialogDescription>
        <label className="grid gap-1.5 text-sm font-semibold">{t("acn_reason")}
          <Textarea value={why} onChange={(e) => setWhy(e.target.value)} maxLength={300} rows={3} placeholder={t("acn_reason_ph")} /></label>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>{t("cancel")}</Button>
          <Button variant={danger ? "destructive" : "default"} disabled={!ok || busy} onClick={async () => { setBusy(true); try { await onOk(why.trim()); onClose(); } catch (e) { acnErr(t, e); } finally { setBusy(false); } }}>
            {busy && <Loader2 className="animate-spin" />}{cta}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const DAYS: (number | null)[] = [1, 3, 7, 30, null];
export function RestrictDialog({ user, canForever, onClose, onDone }: { user: CnPerson | null; canForever: boolean; onClose: () => void; onDone: () => void }) {
  const { t } = useT();
  const [days, setDays] = useState<number | null>(7);
  const [why, setWhy] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (user) { setDays(7); setWhy(""); } }, [user]);
  return (
    <Dialog open={!!user} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogTitle>{t("acn_restrict_t", { n: user?.name || (user?.username ? "@" + user.username : "") })}</DialogTitle>
        <DialogDescription>{t("acn_restrict_d")}</DialogDescription>
        <fieldset className="grid gap-2">
          <legend className="mb-1 text-sm font-semibold">{t("acn_for")}</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("acn_for")}>
            {DAYS.filter((d) => d !== null || canForever).map((d) => (
              <button key={String(d)} type="button" role="radio" aria-checked={days === d} onClick={() => setDays(d)}
                className={"rounded-lg border px-3 py-1.5 text-sm font-semibold " + (days === d ? "border-green bg-green text-white" : "border-line-2 hover:bg-mint")}>
                {d === null ? t("acn_until_lifted") : t("acn_days", { n: d })}
              </button>
            ))}
          </div>
          {!canForever && <p className="text-xs text-ink-2">{t("acn_forever_note")}</p>}
        </fieldset>
        <label className="grid gap-1.5 text-sm font-semibold">{t("acn_reason")}
          <Textarea value={why} onChange={(e) => setWhy(e.target.value)} maxLength={300} rows={3} placeholder={t("acn_reason_ph")} /></label>
        <p className="text-xs text-ink-2">{t("acn_restrict_shown")}</p>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>{t("cancel")}</Button>
          <Button variant="destructive" disabled={why.trim().length < 3 || busy} onClick={async () => {
            if (!user) return;
            setBusy(true);
            try { await acnRestrict(user.id, days, why.trim()); toast.success(t("acn_restricted_ok")); onDone(); onClose(); } catch (e) { acnErr(t, e); } finally { setBusy(false); }
          }}>{busy ? <Loader2 className="animate-spin" /> : <ShieldOff />}{t("acn_restrict")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
