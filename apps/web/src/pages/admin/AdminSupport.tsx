/* W-A17 Support tickets: triage queue with SLA, assignment and a conversation panel.
   Tickets opened by this browser's student are real, and a reply here reaches their support chat; internal notes never do.
   The rest of the queue is a labelled sample. Attachments are only ever served after a virus scan, through the server. */
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, Clock, FileText, Headphones, Inbox, Lock, PauseCircle, Search, Send, ShieldCheck, StickyNote, X } from "lucide-react";
import { maskEmail, PRIOS, SLA_H, slaLeft, slaOnTime, supportAgents, supportQueue, tkReply, tkSet, TK_STATUS, type Prio, type QTicket, type TkStatus } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Pager } from "@/components/admin";
import { EmptyState, Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { fmtBytes } from "@/lib/offline";
import { cn } from "@/lib/utils";

const PER = 10;
const SV: Record<TkStatus, "default" | "warn" | "purple" | "muted"> = { open: "default", pending: "warn", progress: "purple", resolved: "muted" };
const PV: Record<Prio, "muted" | "outline" | "warn" | "err"> = { low: "muted", medium: "outline", high: "warn", urgent: "err" };
const CATS = ["account", "billing", "content", "tech"];

export default function AdminSupport() {
  const { t, date } = useT();
  useTitle(t("tq_t"));
  const { E, can } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const tab = sp.get("tab") || "all", pr = sp.get("prio") || "all", cat = sp.get("cat") || "all", asg = sp.get("asg") || "all", sla = sp.get("sla") || "all";
  const [q, setQ] = useState(""), [page, setPage] = useState(0), [selId, setSel] = useState<string | null>(sp.get("id"));
  const [mode, setMode] = useState<"agent" | "note">("agent"), [msg, setMsg] = useState(""), [mErr, setMErr] = useState("");
  const [esc, setEsc] = useState(false), [why, setWhy] = useState(""), [err, setErr] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const setP = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v === "all") n.delete(k); else n.set(k, v); setSp(n, { replace: true }); setPage(0); };
  const act = can("support.reply"), pii = can("students.pii");
  const all = supportQueue(E), agents = supportAgents(E);
  const agentName = (id?: string) => (id ? agents.find((a) => a.id === id)?.name || id : "—");
  const s = q.trim().toLowerCase();
  const slaOf = (x: QTicket) => slaLeft(x);
  const list = all.filter((x) => (tab === "all" || x.status === tab) && (pr === "all" || x.prio === pr) && (cat === "all" || x.cat === cat)
    && (asg === "all" || (asg === "none" ? !x.assignee : x.assignee === asg))
    && (sla === "all" || (sla === "breached" ? (slaOf(x) ?? 1) < 0 : sla === "risk" ? (slaOf(x) ?? 999) >= 0 && (slaOf(x) ?? 999) < 120 : true))
    && (!s || [x.id, x.subject, x.requester.name, pii ? x.requester.email : ""].some((v) => v.toLowerCase().includes(s))));
  const pg = Math.min(page, Math.max(0, Math.ceil(list.length / PER) - 1)), shown = list.slice(pg * PER, pg * PER + PER);
  const sel = all.find((x) => x.id === selId) || null;
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [selId, sel?.msgs.length]);
  const when = (at: number) => date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const ago = (at: number) => { const m = Math.max(1, Math.round((Date.now() - at) / 60000)); return m < 60 ? t("tq_m_ago", { n: m }) : m < 1440 ? t("tq_h_ago", { n: Math.round(m / 60) }) : t("tq_d_ago", { n: Math.round(m / 1440) }); };
  const slaTxt = (x: QTicket) => { const l = slaOf(x); if (l == null) return x.status === "resolved" ? t("tq_sla_done") : t("tq_sla_met"); if (l < 0) return t("tq_sla_breached", { h: Math.floor(-l / 60), m: -l % 60 }); return t("tq_sla_left", { h: Math.floor(l / 60), m: l % 60 }); };
  const slaTone = (x: QTicket) => { const l = slaOf(x); return l == null ? "text-ink-2" : l < 0 ? "text-err" : l < 120 ? "text-warn-ink" : "text-green-ink"; };
  const onTime = slaOnTime(all);
  const count = (k: string) => all.filter((x) => k === "all" || x.status === k).length;
  const em = (e: string) => (pii || !e ? e : maskEmail(e));

  const send = () => {
    if (!sel) return;
    if (msg.trim().length < 2) { setMErr(t("tq_e_msg")); return; }
    tkReply(E, sel, msg, mode === "agent" ? t("tq_team") : t("tq_you"), mode);
    setMsg(""); toast.success(t(mode === "agent" ? (sel.sample ? "tq_replied_sample" : "tq_replied") : "tq_noted"));
  };
  const set = (p: Parameters<typeof tkSet>[2], ok: string) => { if (!sel) return; tkSet(E, sel, p); toast.success(t(ok, { id: sel.id })); };
  const doEsc = () => { if (!sel) return; if (why.trim().length < 10) { setErr(t("as_reason_err")); return; } tkSet(E, sel, { prio: "urgent", escalated: true, status: sel.status === "open" ? "progress" : undefined }, why.trim()); tkReply(E, sel, t("tq_esc_note", { r: why.trim() }), t("tq_you"), "note"); setEsc(false); toast.success(t("tq_escalated", { id: sel.id })); };

  const panel = sel && (
    <Card className="flex min-w-0 flex-col self-start lg:sticky lg:top-[84px] lg:max-h-[calc(100dvh-100px)]">
      <div className="border-b border-line p-4">
        <div className="flex items-start justify-between gap-2"><b className="min-w-0 text-[15px] leading-snug">{sel.id} — {sel.subject}</b>
          <Button variant="ghost" size="icon-sm" aria-label={t("close")} onClick={() => setSel(null)}><X /></Button></div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
          <Badge variant={SV[sel.status]}>{t("tq_s_" + sel.status)}</Badge><Badge variant={PV[sel.prio]}>{t("tq_p_" + sel.prio)}</Badge><Badge variant="outline">{t("tq_c_" + sel.cat)}</Badge>
          {sel.escalated && <Badge variant="err"><AlertTriangle />{t("tq_esc")}</Badge>}{sel.sample ? <Badge variant="warn">{t("adm_sample")}</Badge> : <Badge variant="solid">{t("tq_real")}</Badge>}
          <span className={cn("ml-auto flex items-center gap-1 font-semibold", slaTone(sel))}><Clock className="size-3.5" />{slaTxt(sel)}</span>
        </div>
        <p className="mt-2 text-xs text-ink-2">{sel.requester.name} · {em(sel.requester.email) || t("tq_no_email")} · {t("tq_assignee")}: <b className="text-ink">{agentName(sel.assignee)}</b></p>
      </div>
      <ol className="grid min-h-0 flex-1 gap-3 overflow-y-auto p-4" aria-label={t("tq_conv")}>
        {sel.msgs.map((m, i) => (
          <li key={i} className={cn("rounded-xl p-3 text-sm", m.from === "student" ? "bg-canvas" : m.from === "agent" ? "ml-6 bg-mint" : m.from === "note" ? "border border-dashed border-gold bg-warn-bg/60" : "bg-surface text-ink-2")}>
            <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-xs"><b className="flex items-center gap-1">{m.from === "note" && <StickyNote className="size-3.5" />}{m.from === "student" ? sel.requester.name : m.from === "note" ? t("tq_internal", { n: m.by || "" }) : m.from === "agent" ? t("sc_agent", { n: m.by && m.by.startsWith("ADM-") ? agentName(m.by) : m.by || "" }) : t("sc_system")}</b><time className="text-ink-2">{when(m.at)}</time></div>
            <p className="whitespace-pre-wrap break-words">{m.text}</p>
            {m.files?.map((f) => <p key={f.name} className="mt-2 flex items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs"><FileText className="size-4 text-green-ink" /><span className="min-w-0 flex-1 truncate">{f.name} ({fmtBytes(f.size)})</span><span className="flex items-center gap-1 text-green-ink"><ShieldCheck className="size-3.5" />{t("tq_scanned")}</span></p>)}
          </li>))}
        <div ref={endRef} />
      </ol>
      {sel.msgs.some((m) => m.files?.length) && <p className="border-t border-line px-4 py-2 text-[11px] text-ink-2"><Lock className="mr-1 inline size-3" />{t("tq_files_note")}</p>}
      {act ? (
        <div className="grid gap-2 border-t border-line p-4">
          <div role="tablist" className="flex gap-1">{(["agent", "note"] as const).map((k) => <button key={k} type="button" role="tab" aria-selected={mode === k} onClick={() => setMode(k)}
            className={cn("rounded-lg px-3 py-1.5 text-sm font-semibold", mode === k ? (k === "agent" ? "bg-green text-white" : "bg-gold text-ink") : "text-ink-2 hover:bg-mint")}>{t(k === "agent" ? "tq_reply" : "tq_note")}</button>)}</div>
          <Label htmlFor="tqmsg" className="sr-only">{t(mode === "agent" ? "tq_reply" : "tq_note")}</Label>
          <Textarea id="tqmsg" value={msg} onChange={(e) => { setMsg(e.target.value); setMErr(""); }} placeholder={t(mode === "agent" ? "tq_reply_ph" : "tq_note_ph")} disabled={sel.status === "resolved"} aria-invalid={!!mErr} className={cn("min-h-[80px]", mode === "note" && "border-gold")} />
          {mErr && <p className="text-sm text-err">{mErr}</p>}
          <p className="text-[11px] text-ink-2">{t(mode === "agent" ? (sel.sample ? "tq_reply_hint_sample" : "tq_reply_hint") : "tq_note_hint")}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={sel.assignee || "none"} onValueChange={(v) => v !== "none" && set({ assignee: v }, "tq_assigned")} disabled={sel.status === "resolved"}>
              <SelectTrigger className="h-9 w-40" aria-label={t("tq_assign")}><SelectValue placeholder={t("tq_assign")} /></SelectTrigger>
              <SelectContent><SelectItem value="none" disabled>{t("tq_unassigned")}</SelectItem>{agents.map((a) => <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>)}</SelectContent></Select>
            <Button variant="outline" size="sm" disabled={sel.status === "resolved" || sel.escalated} onClick={() => { setWhy(""); setErr(""); setEsc(true); }}><AlertTriangle />{t("tq_escalate")}</Button>
            <Button variant="outline" size="sm" disabled={sel.status === "resolved" || sel.status === "pending"} onClick={() => set({ status: "pending" }, "tq_pending_done")}><PauseCircle />{t("tq_mark_pending")}</Button>
            <span className="flex-1" />
            {sel.status === "resolved" ? <Button variant="outline" size="sm" onClick={() => set({ status: "open" }, "tq_reopened")}>{t("tq_reopen")}</Button>
              : <><Button variant="outline" size="sm" onClick={() => set({ status: "resolved" }, "tq_closed")}><CheckCircle2 />{t("tq_close")}</Button><Button size="sm" onClick={send}><Send />{t(mode === "agent" ? "tq_send" : "tq_add_note")}</Button></>}
          </div>
        </div>) : <div className="border-t border-line p-4"><Note>{t("tq_readonly")}</Note></div>}
    </Card>
  );

  return (
    <Guard perm="support.view">
      <AdminHead title={t("tq_t")} sub={t("tq_s")} crumb={t("adn_support")}>
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-2.5">
          <Headphones className="size-6 text-green-ink" />
          <div className="text-sm"><b className="block">{t("tq_sla_std", { h: SLA_H.medium })}</b><span className="text-ink-2">{onTime == null ? t("tq_ontime_none") : t("tq_ontime", { n: onTime })}</span></div>
        </div>
      </AdminHead>
      <Tabs value={tab} onValueChange={(v) => setP("tab", v)}>
        <TabsList className="max-w-full flex-wrap justify-start">{["all", ...TK_STATUS].map((x) => <TabsTrigger key={x} value={x}>{t(x === "all" ? "tq_all" : "tq_s_" + x)} ({count(x)})</TabsTrigger>)}</TabsList>
      </Tabs>
      <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_150px_150px_170px_150px]">
        <div className="relative sm:col-span-2 lg:col-span-1"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={t("tq_search")} aria-label={t("tq_search")} className="pl-9" /></div>
        <Select value={pr} onValueChange={(v) => setP("prio", v)}><SelectTrigger aria-label={t("tq_prio")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("tq_all_prio")}</SelectItem>{PRIOS.map((x) => <SelectItem key={x} value={x}>{t("tq_p_" + x)}</SelectItem>)}</SelectContent></Select>
        <Select value={cat} onValueChange={(v) => setP("cat", v)}><SelectTrigger aria-label={t("tq_cat")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("au_all_cats")}</SelectItem>{CATS.map((x) => <SelectItem key={x} value={x}>{t("tq_c_" + x)}</SelectItem>)}</SelectContent></Select>
        <Select value={asg} onValueChange={(v) => setP("asg", v)}><SelectTrigger aria-label={t("tq_assignee")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("tq_all_asg")}</SelectItem><SelectItem value="none">{t("tq_unassigned")}</SelectItem>{agents.map((a) => <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>)}</SelectContent></Select>
        <Select value={sla} onValueChange={(v) => setP("sla", v)}><SelectTrigger aria-label="SLA"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("tq_all_sla")}</SelectItem><SelectItem value="risk">{t("tq_sla_risk")}</SelectItem><SelectItem value="breached">{t("tq_sla_br")}</SelectItem></SelectContent></Select>
      </div>
      <div className={cn("grid min-w-0 gap-4", sel && "xl:grid-cols-[minmax(0,1fr)_440px]")}>
        <Card className="min-w-0 overflow-hidden">
          {shown.length ? <>
            <table className="w-full text-sm max-xl:hidden">
              <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-2"><th className="px-4 py-3">ID</th><th className="px-3 py-3">{t("tq_requester")}</th><th className="px-3 py-3">{t("tq_subject")}</th><th className="px-3 py-3">{t("tq_prio")}</th><th className="px-3 py-3">{t("status")}</th><th className="px-3 py-3">{t("tq_assignee")}</th><th className="px-3 py-3">SLA</th><th className="px-3 py-3">{t("tq_updated")}</th></tr></thead>
              <tbody>{shown.map((x) => (
                <tr key={x.id} onClick={() => setSel(x.id)} className={cn("cursor-pointer border-b border-line last:border-0 hover:bg-mint/40", sel?.id === x.id && "bg-mint")}>
                  <td className="px-4 py-2.5"><button type="button" onClick={(e) => { e.stopPropagation(); setSel(x.id); }} aria-label={t("tq_open", { id: x.id })} className="font-mono text-xs font-semibold text-green-ink hover:underline">{x.id}</button>{!x.sample && <Badge variant="solid" className="ml-1 text-[10px]">{t("tq_real")}</Badge>}</td>
                  <td className="px-3 py-2.5"><b className="block">{x.requester.name}</b><small className="text-ink-2">{em(x.requester.email)}</small></td>
                  <td className="max-w-[220px] px-3 py-2.5"><span className="line-clamp-2">{x.subject}</span><small className="text-ink-2">{t("tq_c_" + x.cat)}</small></td>
                  <td className="px-3 py-2.5"><Badge variant={PV[x.prio]}>{t("tq_p_" + x.prio)}</Badge></td>
                  <td className="px-3 py-2.5"><Badge variant={SV[x.status]}>{t("tq_s_" + x.status)}</Badge></td>
                  <td className="px-3 py-2.5">{agentName(x.assignee)}</td>
                  <td className={cn("px-3 py-2.5 text-xs font-semibold", slaTone(x))}>{slaTxt(x)}</td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-ink-2">{ago(x.updated)}</td>
                </tr>))}</tbody>
            </table>
            <ul className="xl:hidden">{shown.map((x) => (
              <li key={x.id} className="border-b border-line last:border-0"><button type="button" onClick={() => setSel(x.id)} className={cn("flex w-full items-start gap-3 px-4 py-3 text-left", sel?.id === x.id && "bg-mint")}>
                <span className="min-w-0 flex-1"><b className="block truncate">{x.subject}</b><small className="block truncate text-ink-2">{x.id} · {x.requester.name} · {ago(x.updated)}</small><small className={cn("block font-semibold", slaTone(x))}>{slaTxt(x)}</small></span>
                <span className="flex flex-col items-end gap-1"><Badge variant={SV[x.status]}>{t("tq_s_" + x.status)}</Badge><Badge variant={PV[x.prio]}>{t("tq_p_" + x.prio)}</Badge></span></button></li>))}</ul>
            <Pager n={list.length} pg={pg} per={PER} setPage={setPage} />
          </> : <EmptyState icon={<Inbox />} title={t("tq_none")} desc={t("tq_none_d")} />}
        </Card>
        {panel}
      </div>
      <p className="text-xs text-ink-2">{t("tq_note_sample")} <Link to="/help" className="font-semibold text-green-ink">{t("tq_try")}</Link></p>

      <Dialog open={esc} onOpenChange={setEsc}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("tq_esc_t", { id: sel?.id || "" })}</DialogTitle><DialogDescription>{t("tq_esc_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1.5"><Label htmlFor="tqwhy">{t("as_reason")}</Label>
            <Textarea id="tqwhy" value={why} onChange={(e) => { setWhy(e.target.value); setErr(""); }} aria-invalid={!!err} aria-describedby={err ? "tqwhye" : undefined} />
            {err && <p id="tqwhye" className="text-sm text-err">{err}</p>}</div>
          <DialogFooter><Button variant="outline" onClick={() => setEsc(false)}>{t("cancel")}</Button><Button variant="destructive" onClick={doEsc}>{t("tq_escalate")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
