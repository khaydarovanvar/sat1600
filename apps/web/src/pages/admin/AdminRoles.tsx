/* W-A15 Role permissions: a permission matrix per role. Saved changes really change what each role can open in this
   admin preview. Super admin is locked, nobody edits their own role, and nobody grants a permission they don't hold. */
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, Check, CheckCircle2, Lock, Minus, RotateCcw, Save, ShieldCheck, Users } from "lucide-react";
import { isDefaultPerms, PERM_ACTIONS, PERM_GROUPS, permBlock, PERMS, permsOf, permStore, resetPerms, ROLES, savePerms, staffCount, togglePerm, type AdminRole, type Perm } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export default function AdminRoles() {
  const { t, date } = useT();
  useTitle(t("rp_t"));
  const { E, role: me } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const r = (ROLES.includes(sp.get("role") as AdminRole) ? sp.get("role") : "admin") as AdminRole;
  const saved = permsOf(E, r);
  const [draft, setDraft] = useState<Perm[]>(saved), [dlg, setDlg] = useState<"save" | "reset" | null>(null), [why, setWhy] = useState(""), [err, setErr] = useState("");
  useEffect(() => { setDraft(permsOf(E, r)); }, [r, permStore(E).v]); // eslint-disable-line react-hooks/exhaustive-deps
  const mine = permsOf(E, me), editBlock = permBlock(E, me, r, saved.filter((p) => mine.includes(p)));
  const ro = !!editBlock;
  const dirty = draft.length !== saved.length || draft.some((p) => !saved.includes(p));
  const added = draft.filter((p) => !saved.includes(p)), removed = saved.filter((p) => !draft.includes(p));
  const users = staffCount(E, r), st = permStore(E);
  const pickRole = (x: AdminRole) => { if (dirty && !window.confirm(t("rp_discard"))) return; setSp({ role: x }, { replace: true }); };
  const has = (p: Perm) => draft.includes(p);
  const go = () => {
    if (why.trim().length < 10) { setErr(t("as_reason_err")); return; }
    try { if (dlg === "reset") resetPerms(E, r, why.trim()); else savePerms(E, r, draft, why.trim()); setDlg(null); toast.success(t(dlg === "reset" ? "rp_reset_done" : "rp_saved", { r: t("adm_r_" + r) })); }
    catch (e) { setErr(t("rp_b_" + (e as Error).message)); }
  };
  const summary = PERM_GROUPS.map((g) => {
    const rows = g.rows.flatMap((row) => PERM_ACTIONS.filter((a) => row.cells[a] && has(row.cells[a]!)).map((a) => t(`rp_a_${a}`)));
    return { g: g.id, n: rows.length, txt: [...new Set(rows)].join(", ") };
  });
  const label = (p: Perm) => t("rp_p_" + p.replace(".", "_"));

  return (
    <Guard perm="staff.view">
      <AdminHead title={t("rp_t")} sub={t("rp_s")} crumb={t("adn_roles")} />
      <div role="tablist" aria-label={t("su_role")} className="flex max-w-full flex-wrap gap-1.5 rounded-xl border border-line bg-surface p-1.5">
        {ROLES.map((x) => <button key={x} type="button" role="tab" aria-selected={x === r} onClick={() => pickRole(x)}
          className={cn("rounded-lg px-3 py-1.5 text-sm font-semibold", x === r ? "bg-green text-white" : "text-ink hover:bg-mint")}>{t("adm_r_" + x)}</button>)}
      </div>
      {ro && <Note tone={r === "super" ? "default" : "warn"}><Lock className="mr-1 inline size-4" />{t("rp_b_" + editBlock, { r: t("adm_r_" + me) })}</Note>}

      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="min-w-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-2">
                <th className="px-4 py-3">{t("rp_group")}</th>{PERM_ACTIONS.map((a) => <th key={a} className="w-20 px-2 py-3 text-center">{t("rp_a_" + a)}</th>)}</tr></thead>
              {PERM_GROUPS.map((g) => (
                <tbody key={g.id} className="border-b border-line last:border-0">
                  <tr className="bg-canvas/60"><th colSpan={5} scope="rowgroup" className="px-4 py-2 text-left font-bold">{t("rp_g_" + g.id)}</th></tr>
                  {g.rows.map((row) => (
                    <tr key={row.key} className="border-t border-line/60">
                      <th scope="row" className="px-4 py-2.5 text-left font-normal"><span className="font-semibold">{t("rp_r_" + row.key)}</span><small className="block text-ink-2">{t("rp_rd_" + row.key)}</small></th>
                      {PERM_ACTIONS.map((a) => {
                        const p = row.cells[a];
                        if (!p) return <td key={a} className="px-2 py-2.5 text-center text-line-2"><Minus className="mx-auto size-4" aria-label={t("rp_na")} /></td>;
                        const on = has(p), lock = ro || (!on && !mine.includes(p));
                        return (
                          <td key={a} className="px-2 py-2.5 text-center">
                            <button type="button" role="checkbox" aria-checked={on} disabled={lock} onClick={() => setDraft(togglePerm(draft, p, !on))}
                              aria-label={`${label(p)}: ${t("rp_a_" + a)}`} title={!ro && lock ? t("rp_b_escalate") : label(p)}
                              className={cn("mx-auto grid size-7 place-items-center rounded-full border-2 transition-colors disabled:cursor-not-allowed",
                                on ? "border-green bg-green text-white" : "border-line-2 bg-surface text-transparent hover:border-green", lock && !on && "opacity-40",
                                (added.includes(p) || removed.includes(p)) && "ring-2 ring-gold ring-offset-1")}>
                              <Check className="size-4" strokeWidth={3} />
                            </button>
                          </td>);
                      })}
                    </tr>))}
                </tbody>))}
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3">
            <small className="text-ink-2">{t("rp_version", { v: st.v, d: st.at ? date(st.at, { dateStyle: "medium", timeStyle: "short" }) : t("rp_default") })}{isDefaultPerms(E, r) && ` · ${t("rp_is_default")}`}</small>
            {!ro && <div className="flex flex-wrap gap-2">
              <Button variant="outline" disabled={isDefaultPerms(E, r) && !dirty} onClick={() => { if (dirty && isDefaultPerms(E, r)) { setDraft(saved); return; } setWhy(""); setErr(""); setDlg("reset"); }}><RotateCcw />{t("rp_reset")}</Button>
              <Button disabled={!dirty} onClick={() => { setWhy(""); setErr(""); setDlg("save"); }}><Save />{t("rp_save")}</Button>
            </div>}
          </div>
        </Card>

        <div className="grid min-w-0 gap-4">
          <Card><CardContent className="grid gap-3 p-5">
            <div className="flex items-center gap-2"><Users className="size-5 text-green-ink" /><b className="text-lg">{t("rp_role_x", { r: t("adm_r_" + r) })}</b></div>
            <p className="text-sm text-ink-2">{t("rp_desc_" + r)}</p>
            <p className="text-sm">{t("rp_users", { n: users })}</p>
            <b className="mt-1 text-sm">{t("rp_effective")}{dirty && <Badge variant="warn" className="ml-2">{t("rp_unsaved")}</Badge>}</b>
            <ul className="grid gap-1.5 text-sm">{summary.map((x) => (
              <li key={x.g} className="flex items-start gap-2">{x.n ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" /> : <Minus className="mt-0.5 size-4 shrink-0 text-ink-2" />}
                <span><b>{t("rp_g_" + x.g)}</b>: <span className="text-ink-2">{x.n ? x.txt : t("rp_no_access")}</span></span></li>))}</ul>
            {dirty && <Note tone="warn"><AlertTriangle className="mr-1 inline size-4" />{t("rp_affects", { n: users })}</Note>}
          </CardContent></Card>
          <Card><CardContent className="grid gap-2 p-5 text-sm">
            <b className="flex items-center gap-2"><ShieldCheck className="size-5 text-green-ink" />{t("rp_safety")}</b>
            <ul className="grid list-disc gap-1 pl-5 text-ink-2"><li>{t("rp_rule_super")}</li><li>{t("rp_rule_own")}</li><li>{t("rp_rule_escalate")}</li><li>{t("rp_rule_server")}</li></ul>
          </CardContent></Card>
        </div>
      </div>

      <Dialog open={!!dlg} onOpenChange={(o) => !o && setDlg(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t(dlg === "reset" ? "rp_reset_t" : "rp_save_t", { r: t("adm_r_" + r) })}</DialogTitle><DialogDescription>{t("rp_affects", { n: users })}</DialogDescription></DialogHeader>
          {dlg === "save" ? <div className="grid gap-2 text-sm">
            {added.length > 0 && <p><b className="text-green-ink">{t("rp_adding")}</b> {added.map(label).join(", ")}</p>}
            {removed.length > 0 && <p><b className="text-err">{t("rp_removing")}</b> {removed.map(label).join(", ")}</p>}
          </div> : <p className="text-sm">{t("rp_reset_d", { n: PERMS[r].length })}</p>}
          <div className="grid gap-1.5"><Label htmlFor="rpwhy">{t("as_reason")}</Label>
            <Textarea id="rpwhy" value={why} onChange={(e) => { setWhy(e.target.value); setErr(""); }} aria-invalid={!!err} aria-describedby={err ? "rpwhye" : undefined} />
            {err && <p id="rpwhye" className="text-sm text-err">{err}</p>}</div>
          <DialogFooter><Button variant="outline" onClick={() => setDlg(null)}>{t("cancel")}</Button><Button onClick={go}>{t(dlg === "reset" ? "rp_reset" : "rp_save")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
