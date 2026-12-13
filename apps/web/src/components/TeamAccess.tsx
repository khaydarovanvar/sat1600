/* Live admin team: real accounts and roles stored in Supabase (list_admins / set_admin_role).
   The database decides who may change what; this card only shows its answers. */
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Loader2, RefreshCw, ShieldCheck, Trash2, UserPlus } from "lucide-react";
import { ROLES, type AdminRole } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { listTeam, setTeamRole, teamErr, useCloud, type TeamMember } from "@/lib/cloud";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const who = (m: TeamMember) => m.email || (m.telegram ? "@" + m.telegram : m.name || m.user_id.slice(0, 8));

export function TeamAccess() {
  const { t, date } = useT();
  const { role: me, session } = useCloud();
  const manage = me === "super" || me === "admin";
  const grantable = ROLES.filter((r) => me === "super" || (r !== "super" && r !== "admin"));
  const [list, setList] = useState<TeamMember[] | null>(null), [loadErr, setLoadErr] = useState(false);
  const [w, setW] = useState(""), [r, setR] = useState<AdminRole>("editor"), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const [rm, setRm] = useState<TeamMember | null>(null);
  const load = async () => { setLoadErr(false); try { setList(await listTeam()); } catch { setLoadErr(true); } };
  useEffect(() => { if (manage) void load(); }, [manage]);
  const save = async (target: string, role: AdminRole | null) => {
    setBusy(true);
    try { await setTeamRole(target, role); toast.success(t(role ? "tma_saved" : "tma_removed")); await load(); return true; }
    catch (e) { const k = teamErr(e); setErr(t(k)); toast.error(t(k)); return false; }
    finally { setBusy(false); }
  };
  const add = async (e: FormEvent) => {
    e.preventDefault(); setErr("");
    const v = w.trim();
    if (!/^@[A-Za-z0-9_]{3,32}$/.test(v) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { setErr(t("tma_e_who")); document.getElementById("tmw")?.focus(); return; }
    if (await save(v, r)) setW("");
  };
  const editable = (m: TeamMember) => manage && m.user_id !== session?.user.id && (me === "super" || (m.role !== "super" && m.role !== "admin"));
  return (
    <Card>
      <CardContent className="grid gap-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 text-lg font-extrabold"><ShieldCheck className="size-5 text-green-ink" />{t("tma_t")} <Badge>{t("tma_live")}</Badge></h2>
            <p className="text-sm text-ink-2">{t("tma_d")}</p>
          </div>
          {manage && <Button variant="outline" size="sm" onClick={() => void load()}><RefreshCw />{t("tma_retry")}</Button>}
        </div>
        {!manage && <p className="rounded-xl bg-mint p-3 text-sm">{t("tma_only")}</p>}
        {manage && <form onSubmit={add} noValidate className="grid gap-3 rounded-xl border border-line p-3 md:grid-cols-[minmax(0,1fr)_200px_auto] md:items-end">
          <div className="grid gap-1.5"><Label htmlFor="tmw">{t("tma_who")}</Label>
            <Input id="tmw" value={w} placeholder={t("tma_who_ph")} autoComplete="off" onChange={(e) => { setW(e.target.value); setErr(""); }} aria-invalid={!!err || undefined} aria-describedby="tmh" /></div>
          <div className="grid gap-1.5"><Label htmlFor="tmr">{t("tma_role")}</Label>
            <Select value={r} onValueChange={(v) => setR(v as AdminRole)}><SelectTrigger id="tmr"><SelectValue /></SelectTrigger>
              <SelectContent>{grantable.map((x) => <SelectItem key={x} value={x}>{t("adm_r_" + x)}</SelectItem>)}</SelectContent></Select></div>
          <Button type="submit" disabled={busy}>{busy ? <Loader2 className="animate-spin" /> : <UserPlus />}{t("tma_add")}</Button>
          <p id="tmh" className={err ? "text-sm text-err md:col-span-3" : "text-xs text-ink-2 md:col-span-3"} role={err ? "alert" : undefined}>{err || t("tma_hint")}</p>
        </form>}
        {manage && loadErr && <p role="alert" className="text-sm text-err">{t("tma_load_fail")}</p>}
        {manage && !list && !loadErr && <p role="status" className="text-sm text-ink-2">{t("busy")}</p>}
        {manage && list && <ul className="grid divide-y divide-line rounded-xl border border-line">
          {list.map((m) => (
            <li key={m.user_id} className="flex flex-wrap items-center gap-3 p-3">
              <div className="min-w-0 flex-1">
                <b className="block truncate">{m.name || who(m)}{m.user_id === session?.user.id && <span className="ml-2 text-xs font-semibold text-green-ink">{t("tma_you")}</span>}</b>
                <span className="block truncate text-sm text-ink-2">{who(m)} · {t("tma_last")}: {m.last_sign_in ? date(new Date(m.last_sign_in).getTime()) : t("tma_never")}</span>
              </div>
              {editable(m)
                ? <>
                    <Select value={m.role} onValueChange={(v) => void save(m.email || "@" + m.telegram, v as AdminRole)}>
                      <SelectTrigger className="w-44" aria-label={`${t("tma_change")}: ${who(m)}`}><SelectValue /></SelectTrigger>
                      <SelectContent>{grantable.map((x) => <SelectItem key={x} value={x}>{t("adm_r_" + x)}</SelectItem>)}</SelectContent>
                    </Select>
                    <Button variant="ghost" size="icon" aria-label={`${t("tma_remove")}: ${who(m)}`} onClick={() => setRm(m)}><Trash2 /></Button>
                  </>
                : <Badge variant="muted">{t("adm_r_" + m.role)}</Badge>}
            </li>
          ))}
        </ul>}
      </CardContent>
      <Dialog open={!!rm} onOpenChange={(o) => !o && setRm(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("tma_remove")}</DialogTitle><DialogDescription>{rm && t("tma_remove_q", { who: who(rm) })}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => setRm(null)}>{t("cancel")}</Button>
            <Button variant="destructive" disabled={busy} onClick={() => { const m = rm!; void save(m.email || "@" + m.telegram, null).then(() => setRm(null)); }}>{t("tma_remove")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
