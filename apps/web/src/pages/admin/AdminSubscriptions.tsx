/* W-A11 Subscription management. Plans are the real product design; subscribers are the labelled sample students.
   No payment provider is connected, so there are no payments, invoices, transactions or webhook events, and nothing is invented.
   Cancellation requests are idempotent and wait for the provider, which is the source of truth. */
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Ban, ChevronLeft, ChevronRight, CreditCard, Info, Inbox, Minus, Plug, Receipt, RotateCcw, Search, ShieldCheck, Webhook, X } from "lucide-react";
import { maskEmail, PLAN_LIST, PLAN_MOCK_LIMIT, PLAN_ROWS, requestSub, subRequests, subscribers, type Subscriber, type SubStatus } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, SaveViewButton, useAdmin } from "@/layouts/AdminShell";
import { EmptyState, Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const PER = 10;
const SUBS: SubStatus[] = ["active", "past_due", "canceling", "canceled", "none"];
const SV: Record<SubStatus, "default" | "warn" | "err" | "muted" | "purple"> = { active: "default", past_due: "warn", canceling: "purple", canceled: "err", none: "muted" };

export default function AdminSubscriptions() {
  const { t, date } = useT();
  useTitle(t("asb_t"));
  const { E, can } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const tab = sp.get("tab") || "subscribers", plan = sp.get("plan") || "all", st = sp.get("st") || "all";
  const [q, setQ] = useState(""), [page, setPage] = useState(0), [selId, setSel] = useState<string | null>(null);
  const [cancel, setCancel] = useState(false), [why, setWhy] = useState(""), [err, setErr] = useState("");
  const setP = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v === "all" || (k === "tab" && v === "subscribers")) n.delete(k); else n.set(k, v); setSp(n, { replace: true }); setPage(0); };
  const S = subscribers(E), pii = can("students.pii"), reqs = subRequests(E);
  const s = q.trim().toLowerCase();
  const list = S.filter((x) => (plan === "all" || x.plan === plan) && (st === "all" || x.sub === st) && (!s || x.name.toLowerCase().includes(s) || x.id.toLowerCase().includes(s) || (pii && x.email.includes(s))));
  const pages = Math.max(1, Math.ceil(list.length / PER)), pg = Math.min(page, pages - 1), shown = list.slice(pg * PER, pg * PER + PER);
  const sel: Subscriber | null = S.find((x) => x.id === selId) || null;
  const em = (x: Subscriber) => (pii ? x.email : maskEmail(x.email));
  const renewal = (x: Subscriber) => (x.renewal ? date(x.renewal, { dateStyle: "medium" }) : "—");
  const doCancel = () => {
    if (!sel) return;
    if (why.trim().length < 10) { setErr(t("as_reason_err")); return; }
    const r = requestSub(E, sel, "cancel", why.trim());
    setCancel(false); toast[r.dup ? "info" : "success"](t(r.dup ? "asb_dup" : "asb_cancel_sent", { s: sel.id }));
  };
  const count = (p: string) => S.filter((x) => x.plan === p).length;
  const paid = S.filter((x) => x.plan !== "free");

  const details = sel && (
    <Card className="min-w-0 self-start lg:sticky lg:top-[84px]"><CardContent className="grid gap-4 p-5">
      <div className="flex items-start justify-between gap-2"><div className="min-w-0"><b className="block text-lg">{sel.name}</b><small className="block truncate text-ink-2">{em(sel)}</small></div>
        <Button variant="ghost" size="icon-sm" aria-label={t("close")} onClick={() => setSel(null)}><X /></Button></div>
      <div className="flex flex-wrap gap-2"><Badge variant={SV[sel.sub]}>{t("asb_s_" + sel.sub)}</Badge><Badge variant="warn">{t("adm_sample")}</Badge></div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
        <dt className="text-ink-2">{t("asb_plan")}</dt><dd className="font-semibold">{t("sb_p_" + sel.plan)}{sel.period ? ` · ${t(sel.period === "year" ? "sb_yearly" : "sb_monthly")}` : ""}</dd>
        <dt className="text-ink-2">{t("asb_renewal")}</dt><dd className="font-semibold">{sel.sub === "canceled" || sel.sub === "canceling" ? t("asb_ends", { d: renewal(sel) }) : renewal(sel)}</dd>
        <dt className="text-ink-2">{t("asb_amount")}</dt><dd className="text-ink-2">{t("asb_from_provider")}</dd>
        <dt className="text-ink-2">{t("asb_id")}</dt><dd className="font-mono">{sel.id}</dd>
      </dl>
      <div><b className="text-sm">{t("asb_ent")}</b>
        <ul className="mt-2 grid gap-1.5 text-sm">{PLAN_ROWS.map(([k, ...v]) => { const x = v[PLAN_LIST.indexOf(sel.plan)]; return (
          <li key={k} className="flex items-center justify-between gap-3"><span className="text-ink-2">{t(k)}</span><b className="text-right">{x === "-" ? t("sb_none") : t(x)}</b></li>); })}</ul>
        <p className="mt-2 text-xs text-ink-2">{t("asb_usage", { n: sel.mocks, l: PLAN_MOCK_LIMIT[sel.plan] ?? "∞" })}</p></div>
      <div><b className="text-sm">{t("asb_payments")}</b>
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-dashed border-line-2 p-3 text-sm text-ink-2"><Receipt className="size-4 shrink-0" aria-hidden />{t("asb_no_pay")}</div></div>
      {sel.pending && <Note tone="warn"><b>{t("asb_pending_t")}</b> {t("asb_pending_d", { d: date(sel.pending.at, { dateStyle: "medium", timeStyle: "short" }), k: sel.pending.key })}</Note>}
      {can("billing.manage") ? (
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" disabled={sel.plan === "free" || sel.sub === "canceled"} onClick={() => { setWhy(""); setErr(""); setCancel(true); }}><Ban />{t(sel.pending ? "asb_cancel_again" : "asb_cancel")}</Button>
          <Button variant="outline" className="border-err/40 text-err" disabled title={t("asb_refund_off")}><RotateCcw />{t("asb_refund")}</Button>
          <small className="col-span-2 text-xs text-ink-2">{t("asb_refund_off")}</small>
        </div>) : <Note>{t("asb_readonly")}</Note>}
    </CardContent></Card>
  );

  return (
    <Guard perm="billing.view">
      <AdminHead title={t("asb_t")} sub={t("asb_s")} crumb={t("adn_subs")}><SaveViewButton /></AdminHead>
      <Note tone="warn"><b>{t("asb_noprov_t")}</b> {t("asb_noprov_d")}</Note>

      <Tabs value={tab} onValueChange={(v) => setP("tab", v)}>
        <TabsList className="max-w-full flex-wrap justify-start">
          {["plans", "subscribers", "transactions", "webhooks", "settings"].map((x) => <TabsTrigger key={x} value={x}>{t("asb_tab_" + x)}</TabsTrigger>)}
        </TabsList>

        <TabsContent value="plans" className="mt-4">
          <div className="grid min-w-0 gap-4 md:grid-cols-3">{PLAN_LIST.map((p, i) => (
            <Card key={p} className={cn("min-w-0", p === "plus" && "border-green")}><CardHeader><div className="flex items-center justify-between"><CardTitle>{t("sb_p_" + p)}</CardTitle><Badge variant="outline">v1</Badge></div>
              <p className="text-sm text-ink-2">{p === "free" ? t("asb_price_free") : t("asb_price_prov")}</p></CardHeader>
              <CardContent className="grid gap-3">
                <div className="flex items-baseline gap-2"><b className="font-display text-3xl font-extrabold">{count(p)}</b><span className="text-sm text-ink-2">{t("asb_n_students")}</span><Badge variant="warn" className="ml-auto text-[10px]">{t("adm_sample")}</Badge></div>
                <ul className="grid gap-1.5 text-sm">{PLAN_ROWS.map(([k, ...v]) => (
                  <li key={k} className="flex items-center justify-between gap-3 border-t border-line pt-1.5"><span className="text-ink-2">{t(k)}</span>{v[i] === "-" ? <Minus className="size-4 text-ink-2" aria-label={t("sb_none")} /> : <b className="text-right">{t(v[i])}</b>}</li>))}</ul>
                <Button variant="outline" size="sm" onClick={() => { setSp(new URLSearchParams({ plan: p }), { replace: true }); setPage(0); }}>{t("asb_view_subs")}</Button>
              </CardContent></Card>))}</div>
          <p className="mt-3 text-xs text-ink-2">{t("asb_plans_note")}</p>
        </TabsContent>

        <TabsContent value="subscribers" className="mt-4 grid gap-4">
          <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_200px_200px]">
            <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
              <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={t(pii ? "as_search" : "as_search_np")} aria-label={t("as_search")} className="pl-9" /></div>
            <Select value={plan} onValueChange={(v) => setP("plan", v)}><SelectTrigger aria-label={t("asb_plan")}><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">{t("asb_all_plans")}</SelectItem>{PLAN_LIST.map((p) => <SelectItem key={p} value={p}>{t("sb_p_" + p)}</SelectItem>)}</SelectContent></Select>
            <Select value={st} onValueChange={(v) => setP("st", v)}><SelectTrigger aria-label={t("status")}><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">{t("as_all_status")}</SelectItem>{SUBS.map((x) => <SelectItem key={x} value={x}>{t("asb_s_" + x)}</SelectItem>)}</SelectContent></Select>
          </div>
          <div className={cn("grid min-w-0 gap-4", sel && "lg:grid-cols-[minmax(0,1fr)_340px]")}>
            <Card className="min-w-0 overflow-hidden">
              <table className="w-full text-sm max-lg:hidden">
                <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-2"><th className="px-4 py-3">{t("as_student")}</th><th className="px-3 py-3">{t("asb_plan")}</th><th className="px-3 py-3">{t("status")}</th><th className="px-3 py-3">{t("asb_renewal")}</th><th className="px-3 py-3 text-right">{t("view")}</th></tr></thead>
                <tbody>{shown.map((x) => (
                  <tr key={x.id} className={cn("border-b border-line last:border-0", sel?.id === x.id && "bg-mint")}>
                    <td className="px-4 py-2.5"><b className="block">{x.name}</b><small className="text-ink-2">{em(x)}</small></td>
                    <td className="px-3 py-2.5">{t("sb_p_" + x.plan)}{x.period ? <small className="block text-ink-2">{t(x.period === "year" ? "sb_yearly" : "sb_monthly")}</small> : null}</td>
                    <td className="px-3 py-2.5"><Badge variant={SV[x.sub]}>{t("asb_s_" + x.sub)}</Badge></td>
                    <td className="px-3 py-2.5">{renewal(x)}</td>
                    <td className="px-3 py-2.5 text-right"><Button variant="outline" size="sm" onClick={() => setSel(x.id)} aria-label={t("asb_open", { s: x.name })}>{t("view")}</Button></td>
                  </tr>))}</tbody>
              </table>
              <ul className="grid gap-0 lg:hidden">{shown.map((x) => (
                <li key={x.id} className="border-b border-line last:border-0"><button type="button" onClick={() => setSel(x.id)} className={cn("flex w-full items-center gap-3 px-4 py-3 text-left", sel?.id === x.id && "bg-mint")}>
                  <span className="min-w-0 flex-1"><b className="block truncate">{x.name}</b><small className="block truncate text-ink-2">{t("sb_p_" + x.plan)} · {renewal(x)}</small></span><Badge variant={SV[x.sub]}>{t("asb_s_" + x.sub)}</Badge></button></li>))}</ul>
              {!shown.length && <p className="px-4 py-10 text-center text-sm text-ink-2">{t("asb_none")}</p>}
              <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-2.5 text-xs text-ink-2">
                <span>{t("as_showing", { a: list.length ? pg * PER + 1 : 0, b: Math.min(list.length, pg * PER + PER), n: list.length })}</span>
                <span className="flex items-center gap-1">
                  <Button variant="outline" size="icon-sm" aria-label={t("as_prev")} disabled={pg === 0} onClick={() => setPage(pg - 1)}><ChevronLeft /></Button>
                  <span className="px-1">{t("as_page", { a: pg + 1, b: pages })}</span>
                  <Button variant="outline" size="icon-sm" aria-label={t("as_next")} disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}><ChevronRight /></Button>
                </span>
              </div>
            </Card>
            {details}
          </div>
          <p className="text-xs text-ink-2">{t("asb_sample_note", { n: paid.length })}</p>
        </TabsContent>

        <TabsContent value="transactions" className="mt-4">
          <Card><CardContent className="py-4"><EmptyState icon={<CreditCard />} title={t("asb_tx_none")} desc={t("asb_tx_none_d")} /></CardContent></Card>
        </TabsContent>

        <TabsContent value="webhooks" className="mt-4 grid gap-4">
          <Card><CardContent className="py-4"><EmptyState icon={<Webhook />} title={t("asb_wh_none")} desc={t("asb_wh_none_d")} /></CardContent></Card>
          <Card className="min-w-0"><CardHeader><CardTitle>{t("asb_queue")}</CardTitle><p className="text-xs text-ink-2">{t("asb_queue_d")}</p></CardHeader>
            <CardContent>{reqs.length ? <ul className="grid gap-2 text-sm">{reqs.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-2 rounded-xl border border-line p-3"><Inbox className="size-4 text-gold" aria-hidden /><b>{t("asb_req_" + r.kind)}</b><span className="font-mono">{r.sid}</span>
                <Badge variant="warn">{t("asb_waiting")}</Badge><small className="min-w-0 basis-full break-all text-ink-2">{t("asb_key", { k: r.key })} · {t("adm_r_" + r.role)} · {date(r.at, { dateStyle: "medium", timeStyle: "short" })}</small></li>))}</ul>
              : <p className="py-6 text-center text-sm text-ink-2">{t("asb_queue_none")}</p>}</CardContent></Card>
        </TabsContent>

        <TabsContent value="settings" className="mt-4">
          <Card className="min-w-0"><CardContent className="grid gap-3 p-5 text-sm">
            {[["prov", <Plug key="i" />, "asb_set_prov_v"], ["wh", <Webhook key="i" />, "asb_set_wh_v"], ["idem", <ShieldCheck key="i" />, "asb_set_idem_v"], ["cur", <Info key="i" />, "asb_set_cur_v"]].map(([k, icon, v]) => (
              <div key={k as string} className="flex flex-wrap items-center gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                <span className="grid size-9 place-items-center rounded-xl bg-mint text-green-ink [&_svg]:size-4">{icon}</span>
                <span className="min-w-0 flex-1"><b className="block">{t("asb_set_" + k)}</b><small className="text-ink-2">{t(v as string)}</small></span>
                {k === "prov" && <Badge variant="err">{t("asb_not_conn")}</Badge>}
              </div>))}
          </CardContent></Card>
        </TabsContent>
      </Tabs>

      <Dialog open={cancel} onOpenChange={setCancel}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("asb_cancel_t", { s: sel?.name || "" })}</DialogTitle><DialogDescription>{t("asb_cancel_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1.5"><Label htmlFor="asbr">{t("as_reason")}</Label>
            <Textarea id="asbr" value={why} onChange={(e) => { setWhy(e.target.value); setErr(""); }} rows={3} aria-invalid={!!err} aria-describedby="asbrh" />
            <small id="asbrh" className={cn("text-xs", err ? "text-err" : "text-ink-2")}>{err || t("as_reason_h")}</small></div>
          <DialogFooter><Button variant="outline" onClick={() => setCancel(false)}>{t("cancel")}</Button><Button onClick={doCancel}><Ban />{t("asb_cancel_send")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
