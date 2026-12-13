/* W-A19 Notification management: campaigns, composer, audience, schedule, preview and delivery.
   No email or push service is connected, so sends are queued and delivery figures stay empty.
   Test sends are real: they arrive as an in-app notification for this browser's student account. */
import { useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Bell, CalendarClock, Copy, Lock, Mail, Megaphone, Pause, Play, Plus, Search, Send, ShieldCheck, Smartphone, Users, X } from "lucide-react";
import {
  audienceOf, CHANNELS, campaignChecks, campaigns, CMP_STATUS, needsConsent, NCATS, newCampaign, platform, saveCampaign, testSend, testsLeft, audit,
  type Campaign, type Channel, type CmpStatus, type Lang, type NCat, type Plan,
} from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Checks, Pager } from "@/components/admin";
import { EmptyState, Note, StatCard } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const PER = 8, LARGE = 100;
const SV: Record<CmpStatus, "default" | "warn" | "err" | "purple" | "muted" | "outline"> = { draft: "muted", scheduled: "purple", queued: "warn", sent: "default", paused: "warn", canceled: "outline" };
const CH_ICON: Record<Channel, ReactNode> = { inapp: <Bell />, email: <Mail />, push: <Smartphone /> };
const PLANS: Plan[] = ["free", "plus", "pro"];
const LS: Lang[] = ["en", "ru", "uz"];
const toLocal = (at?: number) => { if (!at) return ""; const d = new Date(at); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };

export default function AdminNotifications() {
  const { t, date, lang } = useT();
  useTitle(t("nm_t"));
  const { E, can, role } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const tab = sp.get("tab") || "campaigns";
  const setTab = (v: string) => { const n = new URLSearchParams(sp); if (v === "campaigns") n.delete("tab"); else n.set("tab", v); setSp(n, { replace: true }); };
  const [st, setSt] = useState<"all" | CmpStatus>("all"), [cat, setCat] = useState<"all" | NCat>("all"), [q, setQ] = useState(""), [page, setPage] = useState(0);
  const [c, setC] = useState<Campaign>(() => newCampaign(role)), [el, setEl] = useState<Lang>("en"), [pv, setPv] = useState<Channel>("inapp");
  const [mode, setMode] = useState<"now" | "later">("now"), [confirm, setConfirm] = useState(false);
  const send = can("notify.send");
  const cap = platform(E).cur.notif.cap;
  const all = campaigns(E);
  const s = q.trim().toLowerCase();
  const list = all.filter((x) => (st === "all" || x.status === st) && (cat === "all" || x.cat === cat) && (!s || (x.name + " " + x.id).toLowerCase().includes(s)));
  const pg = Math.min(page, Math.max(0, Math.ceil(list.length / PER) - 1)), shown = list.slice(pg * PER, pg * PER + PER);
  const when = (at?: number) => (at ? date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "—");
  const aud = useMemo(() => audienceOf(E, c.aud, c.cat), [E, c.aud, c.cat]);
  const checks = campaignChecks(E, c, cap);
  if (mode === "later") checks.splice(checks.length - 1, 0, { k: "nm_ck_when", lv: c.when && c.when > Date.now() + 5 * 60e3 ? "ok" : "fail" });
  const blocked = checks.some((x) => x.lv === "fail");
  const locked = !send || ["sent", "queued", "canceled"].includes(c.status);
  const upd = (p: Partial<Campaign>) => setC((o) => ({ ...o, ...p, tested: undefined }));
  const open = (x: Campaign) => { setC(x); setMode(x.when ? "later" : "now"); setEl("en"); setTab("compose"); };
  const fresh = () => { setC(newCampaign(role)); setMode("now"); setEl("en"); setTab("compose"); };

  const saveDraft = () => {
    if (c.name.trim().length < 3) { toast.error(t("nm_ck_name")); return; }
    const x = saveCampaign(E, { ...c, status: c.status === "scheduled" || c.status === "paused" ? c.status : "draft" });
    setC(x); audit(E, { action: "nm_save", target: x.name }); toast.success(t("nm_saved"));
  };
  const doTest = () => {
    if (!c.title.en.trim() || !c.body.en.trim()) { toast.error(t("nm_ck_en")); return; }
    try { const x = testSend(E, c.name.trim() ? c : { ...c, name: c.title.en }, lang); setC(x); toast.success(t("nm_test_ok")); }
    catch { toast.error(t("nm_test_rate")); }
  };
  const go = () => {
    const later = mode === "later";
    const x = saveCampaign(E, { ...c, status: later ? "scheduled" : "queued", sentAt: later ? undefined : Date.now(), when: later ? c.when : undefined, n: aud.reach, tested: c.tested });
    audit(E, { action: later ? "nm_schedule" : "nm_send", target: x.name, after: { audience: String(aud.reach), channels: x.channels.join("+"), category: x.cat } });
    setC(x); setConfirm(false); toast.success(t(later ? "nm_sched_ok" : "nm_queued_ok", { n: aud.reach }));
  };
  const submit = () => { if (blocked) return; if (aud.reach > LARGE) setConfirm(true); else go(); };
  const setStatus = (x: Campaign, status: CmpStatus) => {
    saveCampaign(E, { ...x, status, tested: x.tested });
    audit(E, { action: "nm_" + status, target: x.name, before: { status: x.status }, after: { status } });
    toast.success(t("nm_st_" + status));
  };
  const dup = (x: Campaign) => { const n = newCampaign(role); setC({ ...x, id: n.id, name: x.name + " (copy)", status: "draft", created: n.created, edited: n.edited, sample: false, tested: undefined, sentAt: undefined, when: undefined, n: undefined, by: role }); setMode("now"); setTab("compose"); };

  const counts = (k: "all" | CmpStatus) => all.filter((x) => k === "all" || x.status === k).length;
  const sent = all.filter((x) => ["sent", "queued"].includes(x.status));

  const table = (
    <Card className="min-w-0 overflow-hidden">
      {shown.length ? <>
        <table className="w-full text-sm max-lg:hidden">
          <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-2">
            <th className="px-4 py-3">{t("nm_campaign")}</th><th className="px-3 py-3">{t("nm_channel")}</th><th className="px-3 py-3">{t("nm_audience")}</th>
            <th className="px-3 py-3">{t("nm_schedule")}</th><th className="px-3 py-3">{t("status")}</th><th className="px-3 py-3"><span className="sr-only">{t("ac_actions")}</span></th></tr></thead>
          <tbody>{shown.map((x) => (
            <tr key={x.id} className="border-b border-line last:border-0 hover:bg-mint/40">
              <td className="px-4 py-2.5"><button type="button" onClick={() => open(x)} className="text-left font-semibold text-green-ink hover:underline">{x.name}</button>
                <small className="block text-ink-2">{x.id} · {t("nm_c_" + x.cat)}{x.sample && <> · <Badge variant="outline" className="py-0">{t("adm_sample")}</Badge></>}</small></td>
              <td className="px-3 py-2.5"><span className="flex gap-1.5 text-ink-2 [&_svg]:size-4">{x.channels.map((ch) => <span key={ch} title={t("nm_ch_" + ch)} aria-label={t("nm_ch_" + ch)}>{CH_ICON[ch]}</span>)}</span></td>
              <td className="px-3 py-2.5">{x.n != null ? t("nm_n_students", { n: x.n }) : t("nm_n_students", { n: audienceOf(E, x.aud, x.cat).reach })}</td>
              <td className="whitespace-nowrap px-3 py-2.5">{when(x.when || x.sentAt)}</td>
              <td className="px-3 py-2.5"><Badge variant={SV[x.status]}>{t("nm_s_" + x.status)}</Badge></td>
              <td className="px-3 py-2.5 text-right">{rowActions(x)}</td>
            </tr>))}</tbody>
        </table>
        <ul className="lg:hidden">{shown.map((x) => (
          <li key={x.id} className="grid gap-1.5 border-b border-line px-4 py-3 last:border-0">
            <div className="flex items-start justify-between gap-2"><button type="button" onClick={() => open(x)} className="min-w-0 text-left font-semibold text-green-ink">{x.name}</button><Badge variant={SV[x.status]}>{t("nm_s_" + x.status)}</Badge></div>
            <small className="text-ink-2">{t("nm_c_" + x.cat)} · {x.channels.map((ch) => t("nm_ch_" + ch)).join(", ")} · {when(x.when || x.sentAt)}{x.sample && " · " + t("adm_sample")}</small>
            <div>{rowActions(x)}</div>
          </li>))}</ul>
        <Pager n={list.length} pg={pg} per={PER} setPage={setPage} />
      </> : <EmptyState icon={<Megaphone />} title={t("nm_empty")} desc={t("nm_empty_d")} />}
    </Card>
  );
  function rowActions(x: Campaign) {
    if (!send) return null;
    return (
      <span className="inline-flex gap-1">
        {x.status === "scheduled" && <Button variant="ghost" size="icon-sm" aria-label={t("nm_pause_x", { x: x.name })} onClick={() => setStatus(x, "paused")}><Pause /></Button>}
        {x.status === "paused" && <Button variant="ghost" size="icon-sm" aria-label={t("nm_resume_x", { x: x.name })} onClick={() => setStatus(x, "scheduled")}><Play /></Button>}
        {["scheduled", "paused", "draft"].includes(x.status) && <Button variant="ghost" size="icon-sm" aria-label={t("nm_cancel_x", { x: x.name })} onClick={() => setStatus(x, "canceled")}><X /></Button>}
        <Button variant="ghost" size="icon-sm" aria-label={t("nm_dup_x", { x: x.name })} onClick={() => dup(x)}><Copy /></Button>
      </span>
    );
  }

  const preview = (
    <Card className="min-w-0"><CardContent className="grid gap-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><b>{t("nm_preview")}</b>
        <div role="tablist" aria-label={t("nm_preview")} className="flex gap-1">{CHANNELS.map((ch) => (
          <button key={ch} type="button" role="tab" aria-selected={pv === ch} onClick={() => setPv(ch)}
            className={cn("inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold [&_svg]:size-3.5", pv === ch ? "bg-green text-white" : "bg-canvas text-ink-2")}>{CH_ICON[ch]}{t("nm_ch_" + ch)}</button>))}</div></div>
      {(() => {
        const ti = c.title[el].trim() || c.title.en || t("nm_pv_title"), bo = c.body[el].trim() || c.body.en || t("nm_pv_body");
        if (pv === "email") return (<div className="overflow-hidden rounded-xl border border-line text-sm"><div className="bg-deep px-4 py-2 font-display font-bold text-white">SAT1600</div>
          <div className="grid gap-1 p-4"><b className="text-base">{ti}</b><p className="text-ink-2">{bo}</p><small className="mt-2 text-xs text-ink-2">{t("nm_pv_unsub")}</small></div></div>);
        if (pv === "push") return (<div className="flex gap-3 rounded-2xl bg-ink/90 p-3 text-white"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-green font-bold">S</span>
          <div className="min-w-0 text-sm"><b className="block truncate">{ti}</b><span className="line-clamp-2 opacity-90">{bo}</span></div></div>);
        return (<div className="flex gap-3 rounded-xl border border-line bg-mint/30 p-3"><Megaphone className="mt-0.5 size-5 shrink-0 text-green-ink" /><div className="min-w-0 text-sm"><b className="block">{ti}</b><span className="text-ink-2">{bo}</span></div></div>);
      })()}
      {!c.channels.includes(pv) && <small className="text-xs text-ink-2">{t("nm_pv_off")}</small>}
      {pv !== "inapp" && <small className="text-xs text-ink-2">{t("nm_pv_noservice")}</small>}
    </CardContent></Card>
  );

  const compose = (
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
      <Card className="min-w-0"><CardContent className="grid gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2"><b className="text-lg">{c.sample || all.some((x) => x.id === c.id) ? t("nm_edit") : t("nm_new")}</b>
          <span className="flex items-center gap-2"><Badge variant={SV[c.status]}>{t("nm_s_" + c.status)}</Badge>{c.sample && <Badge variant="outline">{t("adm_sample")}</Badge>}</span></div>
        {locked && <Note>{send ? t("nm_locked") : t("nm_readonly")}</Note>}
        <fieldset disabled={locked} className="grid min-w-0 gap-4">
          <div className="grid gap-1.5"><Label htmlFor="nm-name">{t("nm_name")}</Label><Input id="nm-name" value={c.name} maxLength={80} onChange={(e) => upd({ name: e.target.value })} placeholder={t("nm_name_ph")} /></div>
          <div className="grid gap-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2"><Label>{t("nm_message")}</Label>
              <div role="tablist" aria-label={t("nm_msg_lang")} className="flex gap-1">{LS.map((l) => (
                <button key={l} type="button" role="tab" aria-selected={el === l} onClick={() => setEl(l)}
                  className={cn("rounded-lg px-3 py-1 text-xs font-bold", el === l ? "bg-green text-white" : "bg-canvas text-ink-2")}>{l.toUpperCase()}{l !== "en" && !(c.title[l] && c.body[l]) && " •"}</button>))}</div></div>
            <Input aria-label={t("nm_title_l", { l: el.toUpperCase() })} value={c.title[el]} maxLength={90} onChange={(e) => upd({ title: { ...c.title, [el]: e.target.value } })} placeholder={t("nm_title_ph")} />
            <Textarea aria-label={t("nm_body_l", { l: el.toUpperCase() })} value={c.body[el]} maxLength={400} rows={3} onChange={(e) => upd({ body: { ...c.body, [el]: e.target.value } })} placeholder={t("nm_body_ph")} />
            <small className="text-xs text-ink-2">{el === "en" ? t("nm_en_req") : t("nm_fallback_en")} · {c.title[el].length}/65</small>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5"><Label>{t("nm_category")}</Label>
              <Select value={c.cat} onValueChange={(v) => upd({ cat: v as NCat })}><SelectTrigger aria-label={t("nm_category")}><SelectValue /></SelectTrigger>
                <SelectContent>{NCATS.map((x) => <SelectItem key={x} value={x}>{t("nm_c_" + x)}</SelectItem>)}</SelectContent></Select>
              <small className="text-xs text-ink-2">{needsConsent(c.cat) ? t("nm_cat_mk") : t("nm_cat_svc")}</small></div>
            <fieldset className="grid gap-1.5"><legend className="mb-1.5 text-sm font-semibold">{t("nm_channels")}</legend>
              <div className="flex flex-wrap gap-3">{CHANNELS.map((ch) => (
                <label key={ch} className="flex items-center gap-2 text-sm"><Checkbox checked={c.channels.includes(ch)} onCheckedChange={(v) => upd({ channels: v ? [...c.channels, ch] : c.channels.filter((x) => x !== ch) })} />{t("nm_ch_" + ch)}</label>))}</div></fieldset>
          </div>
          <fieldset className="grid gap-2 rounded-xl border border-line p-4"><legend className="px-1 text-sm font-semibold">{t("nm_audience")}</legend>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"><span className="text-ink-2">{t("asb_plan")}:</span>{PLANS.map((p) => (
              <label key={p} className="flex items-center gap-2"><Checkbox checked={c.aud.plans.includes(p)} onCheckedChange={(v) => upd({ aud: { ...c.aud, plans: v ? [...c.aud.plans, p] : c.aud.plans.filter((x) => x !== p) } })} />{t("sb_p_" + p)}</label>))}</div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"><span className="text-ink-2">{t("nm_lang")}:</span>{LS.map((l) => (
              <label key={l} className="flex items-center gap-2"><Checkbox checked={c.aud.langs.includes(l)} onCheckedChange={(v) => upd({ aud: { ...c.aud, langs: v ? [...c.aud.langs, l] : c.aud.langs.filter((x) => x !== l) } })} />{l.toUpperCase()}</label>))}</div>
            <label className="flex items-center gap-2 text-sm"><Checkbox checked={c.aud.active} onCheckedChange={(v) => upd({ aud: { ...c.aud, active: !!v } })} />{t("nm_active_only")}</label>
            <p className="flex flex-wrap items-center gap-2 rounded-lg bg-mint/50 px-3 py-2 text-sm" aria-live="polite"><Users className="size-4 text-green-ink" /><b>{t("nm_reach", { n: aud.reach })}</b>
              {needsConsent(c.cat) && <span className="text-ink-2">{t("nm_no_consent", { n: aud.noConsent })}</span>}<Badge variant="outline">{t("adm_sample")}</Badge></p>
          </fieldset>
          <fieldset className="grid gap-2"><legend className="mb-1.5 text-sm font-semibold">{t("nm_schedule")}</legend>
            <div className="flex flex-wrap gap-4 text-sm">{(["now", "later"] as const).map((m) => (
              <label key={m} className="flex items-center gap-2"><input type="radio" name="nm-when" className="size-4 accent-[#078443]" checked={mode === m} onChange={() => { setMode(m); if (m === "now") upd({ when: undefined }); }} />{t("nm_when_" + m)}</label>))}</div>
            {mode === "later" && <Input type="datetime-local" aria-label={t("nm_when_at")} className="w-60" value={toLocal(c.when)} min={toLocal(Date.now())} onChange={(e) => upd({ when: e.target.value ? new Date(e.target.value).getTime() : undefined })} />}
            <small className="text-xs text-ink-2">{t("nm_quiet", { a: platform(E).cur.notif.quietFrom, b: platform(E).cur.notif.quietTo })}</small>
          </fieldset>
        </fieldset>
      </CardContent></Card>
      <div className="grid min-w-0 content-start gap-4">
        {preview}
        <Card><CardContent className="grid gap-3 p-4"><b>{t("nm_checks")}</b><Checks items={checks} label={t("nm_checks")} />
          {send && !locked && <small className="text-xs text-ink-2">{t("nm_tests_left", { n: testsLeft(E) })}</small>}</CardContent></Card>
        {send && !locked && (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={doTest}><Send />{t("nm_test")}</Button>
            <Button variant="outline" onClick={saveDraft}>{t("nm_save")}</Button>
            <Button className="col-span-2" disabled={blocked} onClick={submit}>{mode === "later" ? <><CalendarClock />{t("nm_do_schedule")}</> : <><Send />{t("nm_do_send")}</>}</Button>
          </div>)}
        {!send && <p className="flex items-center gap-2 text-sm text-ink-2"><Lock className="size-4" />{t("nm_readonly")}</p>}
      </div>
    </div>
  );

  return (
    <Guard perm="notify.view">
      <AdminHead title={t("nm_t")} sub={t("nm_s")} crumb={t("adn_notif")}>
        {send && <Button onClick={fresh}><Plus />{t("nm_new")}</Button>}
      </AdminHead>
      <Note tone="warn"><b>{t("nm_noservice_t")}</b> {t("nm_noservice")}</Note>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="max-w-full flex-wrap justify-start">
          <TabsTrigger value="campaigns">{t("nm_tab_c")} ({all.length})</TabsTrigger><TabsTrigger value="compose">{t("nm_tab_compose")}</TabsTrigger><TabsTrigger value="delivery">{t("nm_tab_d")}</TabsTrigger>
        </TabsList>
        <TabsContent value="campaigns" className="mt-4 grid gap-4">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("status")}>{(["all", ...CMP_STATUS] as const).map((k) => (
            <button key={k} type="button" aria-pressed={st === k} onClick={() => { setSt(k); setPage(0); }}
              className={cn("rounded-full border px-3 py-1 text-xs font-semibold", st === k ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2")}>{k === "all" ? t("all") : t("nm_s_" + k)} ({counts(k)})</button>))}</div>
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_200px]">
            <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
              <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={t("nm_search")} aria-label={t("nm_search")} className="pl-9" /></div>
            <Select value={cat} onValueChange={(v) => { setCat(v as NCat | "all"); setPage(0); }}><SelectTrigger aria-label={t("nm_category")}><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">{t("nm_all_cat")}</SelectItem>{NCATS.map((x) => <SelectItem key={x} value={x}>{t("nm_c_" + x)}</SelectItem>)}</SelectContent></Select>
          </div>
          {table}
        </TabsContent>
        <TabsContent value="compose" className="mt-4">{compose}</TabsContent>
        <TabsContent value="delivery" className="mt-4 grid gap-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={<Megaphone />} label={t("nm_m_campaigns")} value={sent.length} sub={t("nm_m_campaigns_d")} />
            <StatCard icon={<Users />} label={t("nm_m_targeted")} value={sent.reduce((a, x) => a + (x.n ?? audienceOf(E, x.aud, x.cat).reach), 0)} sub={t("nm_m_targeted_d")} />
            <StatCard icon={<Send />} label={t("nm_m_delivered")} value="—" sub={t("nm_m_none")} />
            <StatCard icon={<Mail />} label={t("nm_m_opened")} value="—" sub={t("nm_m_none")} />
          </div>
          <Card><CardContent className="grid gap-2 p-5 text-sm"><b className="flex items-center gap-2"><ShieldCheck className="size-4 text-green-ink" />{t("nm_rules")}</b>
            <ul className="ml-5 list-disc text-ink-2"><li>{t("nm_rule_consent")}</li><li>{t("nm_rule_cap", { n: cap })}</li><li>{t("nm_rule_test")}</li><li>{t("nm_rule_large", { n: LARGE })}</li><li>{t("nm_rule_rate", { n: 5 })}</li></ul></CardContent></Card>
        </TabsContent>
      </Tabs>

      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("nm_large_t")}</DialogTitle><DialogDescription>{t("nm_large_d", { n: aud.reach })}</DialogDescription></DialogHeader>
          <p className="text-sm text-ink-2">{c.channels.map((ch) => t("nm_ch_" + ch)).join(", ")} · {t("nm_c_" + c.cat)}{mode === "later" && c.when ? " · " + when(c.when) : ""}</p>
          <DialogFooter><Button variant="outline" onClick={() => setConfirm(false)}>{t("cancel")}</Button><Button onClick={go}>{t("nm_large_ok", { n: aud.reach })}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
