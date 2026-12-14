/* Admin Connect console: overview, reports, students, groups, battles, question pool and the
 * moderation log. Uses the existing staff roles; the server checks every call again and logs changes. */
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, EyeOff, Flag, Info, MessagesSquare, Search, ShieldCheck, ShieldOff, Swords, Users, UserCheck, UsersRound } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { acnHideMessage, acnOverview, acnReport, acnReports, acnReportSet, acnUnrestrict, acnUsers, type CnPerson, type CnReport, type ReportStatus } from "@/lib/cnadmin";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { acnErr, Loading, Person, RestrictDialog, useLoad } from "@/components/connect/admin";
import { BattlesTab, GroupsTab, LogTab, QuestionsTab } from "./AdminConnectMore";
import { cn } from "@/lib/utils";

const RS_V: Record<ReportStatus, "warn" | "default" | "muted" | "outline"> = { open: "warn", reviewing: "default", resolved: "muted", dismissed: "outline" };

function Overview() {
  const { t } = useT();
  const { data, err, reload } = useLoad(acnOverview, []);
  if (!data) return <Loading err={err} onRetry={reload} />;
  const tiles: [string, number, JSX.Element, boolean?][] = [
    ["acn_o_reports", data.reports_open, <Flag />, data.reports_open > 0], ["acn_o_restricted", data.restricted, <ShieldOff />],
    ["acn_o_profiles", data.profiles, <Users />], ["acn_o_friendships", data.friendships, <UserCheck />],
    ["acn_o_messages", data.messages_7d, <MessagesSquare />], ["acn_o_groups", data.groups, <UsersRound />],
    ["acn_o_battles", data.battles_7d, <Swords />], ["acn_o_questions", data.questions, <ShieldCheck />],
  ];
  const reasons = Object.entries(data.by_reason).sort((a, b) => b[1] - a[1]);
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map(([k, v, icon, hot]) => (
          <Card key={k} className={cn("p-4", hot && "border-warn-line bg-warn-bg")}>
            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink-2 [&_svg]:size-4">{icon}{t(k)}</div>
            <div className="mt-1 font-display text-[28px] font-extrabold tabular-nums">{v.toLocaleString()}</div>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5 text-sm">
          <b className="font-display text-base">{t("acn_o_open_by")}</b>
          {!reasons.length ? <p className="mt-2 text-ink-2">{t("acn_o_none_open")}</p> : (
            <ul className="mt-2 grid gap-1.5">{reasons.map(([r, n]) => <li key={r} className="flex justify-between"><span>{t("cn_rr_" + r)}</span><b className="tabular-nums">{n}</b></li>)}</ul>)}
        </Card>
        <Card className="p-5 text-sm">
          <b className="font-display text-base">{t("acn_o_activity")}</b>
          <ul className="mt-2 grid gap-1.5">
            <li className="flex justify-between"><span>{t("acn_o_pending")}</span><b className="tabular-nums">{data.pending}</b></li>
            <li className="flex justify-between"><span>{t("acn_o_reports7")}</span><b className="tabular-nums">{data.reports_7d}</b></li>
            <li className="flex justify-between"><span>{t("acn_o_bopen")}</span><b className="tabular-nums">{data.battles_open}</b></li>
            <li className="flex justify-between"><span>{t("acn_o_bdone")}</span><b className="tabular-nums">{data.battles_done}</b></li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function ReportDetail({ id, canForever, onClose, onChanged }: { id: string | null; canForever: boolean; onClose: () => void; onChanged: () => void }) {
  const { t, date } = useT();
  const { data, err, reload } = useLoad(() => (id ? acnReport(id) : Promise.resolve(null)), [id]);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [restrict, setRestrict] = useState<CnPerson | null>(null);
  const set = async (s: ReportStatus) => {
    if (!id) return;
    setBusy(true);
    try { await acnReportSet(id, s, note || undefined); toast.success(t("acn_saved")); onChanged(); onClose(); } catch (e) { acnErr(t, e); } finally { setBusy(false); }
  };
  const hide = async (mid: number) => { try { await acnHideMessage(mid, id || undefined); toast.success(t("acn_hidden")); reload(); } catch (e) { acnErr(t, e); } };
  const lift = async (u: string) => { try { await acnUnrestrict(u); toast.success(t("acn_lifted")); reload(); onChanged(); } catch (e) { acnErr(t, e); } };
  const when = (s: string) => date(s, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  return (
    <Dialog open={!!id} onOpenChange={(o) => { if (!o) { setNote(""); onClose(); } }}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogTitle>{t("acn_rep_t")}</DialogTitle>
        <DialogDescription>{t("acn_rep_d")}</DialogDescription>
        {!data ? <Loading err={err} onRetry={reload} /> : (
          <div className="grid gap-4 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line p-3"><span className="text-xs font-semibold text-ink-2">{t("acn_reported")}</span><div className="mt-1"><Person p={data.target} /></div></div>
              <div className="rounded-xl border border-line p-3"><span className="text-xs font-semibold text-ink-2">{t("acn_reporter")}</span><div className="mt-1"><Person p={data.reporter} /></div></div>
            </div>
            <div className="rounded-xl bg-canvas p-3">
              <div className="flex flex-wrap items-center gap-2"><Badge variant="warn">{t("cn_rr_" + data.reason)}</Badge><Badge variant={RS_V[data.status]}>{t("acn_st_" + data.status)}</Badge><span className="text-xs text-ink-2">{when(data.at)}</span></div>
              {data.detail && <p className="mt-2 whitespace-pre-wrap">{data.detail}</p>}
            </div>
            {data.restriction ? (
              <Note tone="warn"><ShieldOff className="mt-0.5 size-4 shrink-0" /><span>{data.restriction.until ? t("acn_restr_until", { d: when(data.restriction.until) }) : t("acn_restr_forever")} — {data.restriction.reason}
                {data.target && <Button size="sm" variant="ghost" className="ml-1" onClick={() => lift(data.target!.id)}>{t("acn_lift")}</Button>}</span></Note>
            ) : null}
            {data.history.length > 0 && <p className="text-ink-2">{t("acn_prev_reports", { n: data.history.length })}</p>}
            <section className="grid gap-2">
              <b>{t("acn_chat_t")}</b>
              <p className="text-xs text-ink-2">{t("acn_chat_note")}</p>
              {!data.has_chat ? <p className="text-ink-2">{t("acn_chat_none")}</p> : (
                <ol className="grid max-h-72 gap-1.5 overflow-y-auto rounded-xl border border-line p-3">
                  {data.messages.map((m) => (
                    <li key={m.id} className={cn("flex items-start gap-2 rounded-lg px-2.5 py-1.5", m.from === "target" ? "bg-warn-bg" : "bg-canvas")}>
                      <span className="min-w-0 flex-1">
                        <span className="text-[11px] font-semibold text-ink-2">{t(m.from === "target" ? "acn_from_target" : "acn_from_reporter")} · {when(m.at)}</span>
                        <span className={cn("block whitespace-pre-wrap break-words", m.deleted && "text-ink-2 line-through")}>{m.body}</span>
                      </span>
                      {m.from === "target" && !m.deleted && <Button size="sm" variant="ghost" onClick={() => hide(m.id)}><EyeOff />{t("acn_hide")}</Button>}
                      {m.deleted && <Badge variant="muted">{t("acn_hidden_b")}</Badge>}
                    </li>
                  ))}
                </ol>)}
            </section>
            <label className="grid gap-1.5 font-semibold">{t("acn_note")}
              <Textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} rows={2} placeholder={t("acn_note_ph")} /></label>
            <div className="flex flex-wrap gap-2">
              {data.target && !data.target.staff && !data.restriction && <Button variant="destructive" onClick={() => setRestrict(data.target)}><ShieldOff />{t("acn_restrict")}</Button>}
              <Button disabled={busy} onClick={() => set("resolved")}>{t("acn_resolve")}</Button>
              <Button variant="outline" disabled={busy} onClick={() => set("dismissed")}>{t("acn_dismiss")}</Button>
            </div>
            <RestrictDialog user={restrict} canForever={canForever} onClose={() => setRestrict(null)} onDone={() => { reload(); onChanged(); }} />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ReportsTab({ canForever }: { canForever: boolean }) {
  const { t, date } = useT();
  const [st, setSt] = useState<"open" | "resolved" | "dismissed" | "all">("open");
  const { data, err, reload } = useLoad(() => acnReports(st), [st]);
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("status")}>
        {(["open", "resolved", "dismissed", "all"] as const).map((s) => (
          <button key={s} type="button" role="radio" aria-checked={st === s} onClick={() => setSt(s)}
            className={cn("rounded-full border px-3 py-1 text-sm font-semibold", st === s ? "border-green bg-green text-white" : "border-line-2 hover:bg-mint")}>{t("acn_f_" + s)}</button>
        ))}
      </div>
      {!data ? <Loading err={err} onRetry={reload} /> : !data.length ? <Card className="p-8 text-center text-sm text-ink-2">{t("acn_no_reports")}</Card> : (
        <Card className="overflow-hidden">
          <ul className="divide-y divide-line">
            {data.map((r: CnReport) => (
              <li key={r.id} className="flex flex-wrap items-center gap-3 p-3.5">
                <div className="min-w-[180px] flex-1"><Person p={r.target} sub={r.against > 1 ? " · " + t("acn_n_reports", { n: r.against }) : undefined} /></div>
                <div className="min-w-[160px] flex-1 text-sm"><Badge variant="warn">{t("cn_rr_" + r.reason)}</Badge>
                  <span className="mt-1 block truncate text-xs text-ink-2">{r.detail || t("acn_no_detail")}</span></div>
                <span className="text-xs text-ink-2">{date(r.at, { month: "short", day: "numeric" })}</span>
                <Badge variant={RS_V[r.status]}>{t("acn_st_" + r.status)}</Badge>
                <Button size="sm" variant="outline" onClick={() => setOpen(r.id)}>{t("acn_review")}</Button>
              </li>
            ))}
          </ul>
        </Card>)}
      <ReportDetail id={open} canForever={canForever} onClose={() => setOpen(null)} onChanged={reload} />
    </div>
  );
}

function StudentsTab({ canForever }: { canForever: boolean }) {
  const { t, date } = useT();
  const [q, setQ] = useState(""), [qq, setQq] = useState("");
  const [f, setF] = useState<"all" | "reported" | "restricted">("all");
  const { data, err, reload } = useLoad(() => acnUsers(qq, f), [qq, f]);
  const [restrict, setRestrict] = useState<CnPerson | null>(null);
  const lift = async (u: string) => { try { await acnUnrestrict(u); toast.success(t("acn_lifted")); reload(); } catch (e) { acnErr(t, e); } };
  return (
    <div className="grid gap-3">
      <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setQq(q.trim()); }}>
        <div className="relative min-w-[200px] flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("acn_search_st")} aria-label={t("acn_search_st")} className="pl-9" /></div>
        <Button type="submit" variant="outline">{t("search")}</Button>
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={t("acn_filter")}>
          {(["all", "reported", "restricted"] as const).map((x) => (
            <button key={x} type="button" role="radio" aria-checked={f === x} onClick={() => setF(x)}
              className={cn("rounded-full border px-3 py-1.5 text-sm font-semibold", f === x ? "border-green bg-green text-white" : "border-line-2 hover:bg-mint")}>{t("acn_sf_" + x)}</button>
          ))}
        </div>
      </form>
      <p className="flex items-start gap-2 text-xs text-ink-2"><Info className="mt-0.5 size-3.5 shrink-0" />{t("acn_st_note")}</p>
      {!data ? <Loading err={err} onRetry={reload} /> : !data.length ? <Card className="p-8 text-center text-sm text-ink-2">{t("acn_no_students")}</Card> : (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead><tr className="border-b border-line bg-canvas text-left text-xs font-bold uppercase tracking-wide text-ink-2">
              <th className="px-4 py-2.5">{t("acn_c_student")}</th><th className="py-2.5 text-right">{t("acn_c_friends")}</th><th className="py-2.5 text-right">{t("acn_c_reports")}</th>
              <th className="py-2.5 text-right">{t("acn_c_msgs")}</th><th className="py-2.5 text-right">{t("acn_c_battles")}</th><th className="px-4 py-2.5 text-right">{t("acn_c_action")}</th></tr></thead>
            <tbody>
              {data.map((u) => (
                <tr key={u.id} className="border-b border-line/70 last:border-0">
                  <td className="px-4 py-2.5"><Person p={u} sub={" · " + t("acn_joined", { d: date(u.joined, { month: "short", year: "numeric" }) })} />
                    {u.restricted && <span className="mt-1 block text-xs text-err">{u.until ? t("acn_restr_until", { d: date(u.until, { month: "short", day: "numeric" }) }) : t("acn_restr_forever")} — {u.restricted_reason}</span>}</td>
                  <td className="py-2.5 text-right tabular-nums">{u.friends}</td>
                  <td className={cn("py-2.5 text-right tabular-nums", u.open_reports > 0 && "font-bold text-err")}>{u.open_reports}/{u.reports}</td>
                  <td className="py-2.5 text-right tabular-nums">{u.messages_7d}</td>
                  <td className="py-2.5 text-right tabular-nums">{u.battles}</td>
                  <td className="px-4 py-2.5 text-right">
                    {u.staff ? <span className="text-xs text-ink-2">{t("acn_staff_note")}</span>
                      : u.restricted ? <Button size="sm" variant="outline" onClick={() => lift(u.id)}><ShieldCheck />{t("acn_lift")}</Button>
                      : <Button size="sm" variant="outline" className="border-err/40 text-err" onClick={() => setRestrict(u)}><ShieldOff />{t("acn_restrict")}</Button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>)}
      <RestrictDialog user={restrict} canForever={canForever} onClose={() => setRestrict(null)} onDone={reload} />
    </div>
  );
}

export default function AdminConnect() {
  const { t } = useT();
  useTitle(t("cnx_t"));
  const { can, role } = useAdmin();
  const cloud = useCloud();
  const [sp, setSp] = useSearchParams();
  const live = cloudOn && !!cloud.session && !isSample();
  const tabs = [
    ["overview", "connect.view"], ["reports", "connect.moderate"], ["students", "connect.moderate"], ["groups", "connect.moderate"],
    ["battles", "connect.moderate"], ["questions", "connect.manage"], ["log", "connect.moderate"],
  ].filter(([, p]) => can(p as "connect.view")).map(([k]) => k);
  const tab = tabs.includes(sp.get("tab") || "") ? sp.get("tab")! : tabs[0] || "overview";
  const canForever = role === "super" || role === "admin";
  return (
    <Guard perm="connect.view">
      <AdminHead title={t("cnx_t")} sub={t("cnx_s")} crumb={t("adn_connect")} />
      {!live ? (
        <Note tone="warn"><AlertTriangle className="mt-0.5 size-4 shrink-0" /><span>{t("acn_offline")}</span></Note>
      ) : (
        <>
          <Note><Info className="mt-0.5 size-4 shrink-0" /><span>{t("acn_note_top")}</span></Note>
          <Tabs value={tab} onValueChange={(v) => setSp({ tab: v }, { replace: true })}>
            <TabsList className="max-w-full flex-wrap justify-start">
              {tabs.map((k) => <TabsTrigger key={k} value={k}>{t("acn_tab_" + k)}</TabsTrigger>)}
            </TabsList>
            <TabsContent value="overview" className="mt-4"><Overview /></TabsContent>
            <TabsContent value="reports" className="mt-4"><ReportsTab canForever={canForever} /></TabsContent>
            <TabsContent value="students" className="mt-4"><StudentsTab canForever={canForever} /></TabsContent>
            <TabsContent value="groups" className="mt-4"><GroupsTab canClose={canForever} /></TabsContent>
            <TabsContent value="battles" className="mt-4"><BattlesTab /></TabsContent>
            <TabsContent value="questions" className="mt-4"><QuestionsTab /></TabsContent>
            <TabsContent value="log" className="mt-4"><LogTab /></TabsContent>
          </Tabs>
        </>
      )}
    </Guard>
  );
}
