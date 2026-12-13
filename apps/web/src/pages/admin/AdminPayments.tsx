/* W-A18 Payment details: transactions, invoices, refunds and reconciliation.
   No payment provider is connected and no prices are set, so transactions are a labelled sample without amounts.
   Card numbers and CVV are never stored: only the card brand and last 4 digits from the provider.
   Refunds become audited requests that wait for the provider. */
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { CheckCircle2, Circle, CreditCard, Download, FileText, Lock, Plug, Receipt, RefreshCw, RotateCcw, Scale, Search, ShieldCheck, Undo2, X, XCircle } from "lucide-react";
import { audit, lastRecon, maskIf, PROVIDERS, reconcile, refundBlock, requestRefund, transactions, type Txn, type TxnStatus } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { csv, download, Pager } from "@/components/admin";
import { EmptyState, Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const PER = 10;
const SV: Record<TxnStatus, "default" | "warn" | "err" | "purple"> = { paid: "default", pending: "warn", failed: "err", refunded: "purple" };
const STS: TxnStatus[] = ["paid", "pending", "failed", "refunded"];
const PNAME: Record<string, string> = { stripe: "Stripe", click: "Click", payme: "Payme" };

export default function AdminPayments() {
  const { t, date } = useT();
  useTitle(t("py_t"));
  const { E, can } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const tab = sp.get("tab") || "transactions", st = sp.get("st") || "all", prov = sp.get("prov") || "all", cur = sp.get("cur") || "all", plan = sp.get("plan") || "all";
  const [q, setQ] = useState(""), [page, setPage] = useState(0), [selId, setSel] = useState<string | null>(null);
  const [rf, setRf] = useState(false), [why, setWhy] = useState(""), [err, setErr] = useState("");
  const setP = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v === "all" || (k === "tab" && v === "transactions")) n.delete(k); else n.set(k, v); setSp(n, { replace: true }); setPage(0); };
  const pii = can("students.pii");
  const all = transactions(E), recon = lastRecon(E);
  const s = q.trim().toLowerCase();
  const list = all.filter((x) => (st === "all" || x.status === st) && (prov === "all" || x.provider === prov) && (cur === "all" || x.currency === cur) && (plan === "all" || x.plan === plan)
    && (!s || [x.id, x.ref, x.customer, x.invoice || "", pii ? x.email : ""].some((v) => v.toLowerCase().includes(s))));
  const pg = Math.min(page, Math.max(0, Math.ceil(list.length / PER) - 1)), shown = list.slice(pg * PER, pg * PER + PER);
  const sel = all.find((x) => x.id === selId) || null;
  const when = (at: number) => date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const refunds = all.flatMap((x) => x.refunds.map((r) => ({ ...r, tx: x })) ).sort((a, b) => b.at - a.at);
  const invoices = all.filter((x) => x.invoice);
  const rb = sel ? refundBlock(E, sel) : "";
  const doRefund = () => {
    if (!sel) return;
    if (why.trim().length < 10) { setErr(t("as_reason_err")); return; }
    try { requestRefund(E, sel, why); setRf(false); toast.success(t("py_ref_sent", { id: sel.id })); } catch (e) { setErr(t("py_rb_" + (e as Error).message)); }
  };
  const doRecon = () => { const r = reconcile(E); toast.success(t("py_recon_done", { ok: r.ok, n: r.flagged.length })); };
  const exp = () => {
    const rows = [["transaction_id", "time_utc", "customer", "email", "plan", "period", "provider", "provider_ref", "currency", "status", "invoice", "refunds"],
      ...list.map((x) => [x.id, new Date(x.at).toISOString(), x.customer, maskIf(pii, x.email), x.plan, x.period, x.provider, x.ref, x.currency, x.status, x.invoice || "", x.refunds.length])];
    download(`sat1600-transactions-${new Date().toISOString().slice(0, 10)}.csv`, csv(rows));
    audit(E, { action: "pay_export", target: t("as_n_rows", { n: list.length }) }); toast.success(t("au_exported", { n: list.length }));
  };

  const details = sel && (
    <Card className="min-w-0 self-start lg:sticky lg:top-[84px]"><CardContent className="grid gap-4 p-5">
      <div className="flex items-start justify-between gap-2"><div><small className="text-ink-2">{t("py_txn")}</small><b className="block font-mono text-lg">{sel.id}</b></div>
        <div className="flex items-center gap-1"><Badge variant={SV[sel.status]}>{t("py_s_" + sel.status)}</Badge><Button variant="ghost" size="icon-sm" aria-label={t("close")} onClick={() => setSel(null)}><X /></Button></div></div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
        <dt className="text-ink-2">{t("py_customer")}</dt><dd><b>{sel.customer}</b><small className="block truncate text-ink-2">{maskIf(pii, sel.email)}</small></dd>
        <dt className="text-ink-2">{t("asb_plan")}</dt><dd>{t("sb_p_" + sel.plan)} · {t(sel.period === "year" ? "sb_yearly" : "sb_monthly")}</dd>
        <dt className="text-ink-2">{t("asb_amount")}</dt><dd className="text-ink-2">{t("py_no_amount")}</dd>
        <dt className="text-ink-2">{t("py_provider")}</dt><dd>{PNAME[sel.provider]}</dd>
        <dt className="text-ink-2">{t("py_ref")}</dt><dd className="break-all font-mono text-xs">{sel.ref}</dd>
        <dt className="text-ink-2">{t("py_method")}</dt><dd className="flex items-center gap-1.5"><CreditCard className="size-4 text-ink-2" />{sel.method}</dd>
        <dt className="text-ink-2">{t("py_date")}</dt><dd>{when(sel.at)}</dd>
        <dt className="text-ink-2">{t("py_invoice")}</dt><dd>{sel.invoice ? <span className="font-mono text-xs">{sel.invoice}</span> : "—"}</dd>
      </dl>
      <div><b className="text-sm">{t("py_timeline")}</b>
        <ol className="mt-2 grid gap-1.5 text-sm">{sel.events.map((e) => (
          <li key={e.k} className="flex items-center gap-2">{e.k === "failed" ? <XCircle className="size-4 text-err" /> : <CheckCircle2 className="size-4 text-green-ink" />}<span className="flex-1">{t("py_ev_" + e.k)}</span><small className="text-ink-2">{when(e.at)}</small></li>))}
          {sel.status === "pending" && <li className="flex items-center gap-2 text-ink-2"><Circle className="size-4" /><span className="flex-1">{t("py_ev_waiting")}</span></li>}</ol></div>
      <div><b className="text-sm">{t("py_ref_hist", { n: sel.refunds.length })}</b>
        {sel.refunds.length ? <ul className="mt-2 grid gap-1.5 text-sm">{sel.refunds.map((r) => (
          <li key={r.id} className="rounded-lg border border-line p-2.5"><div className="flex items-center justify-between gap-2"><b className="font-mono text-xs">{r.id}</b><Badge variant={r.state === "completed" ? "default" : "warn"}>{t("py_rs_" + r.state)}</Badge></div>
            <small className="block text-ink-2">{when(r.at)} · {r.reason}</small></li>))}</ul> : <p className="mt-1 text-sm text-ink-2">{t("py_no_refunds")}</p>}</div>
      <p className="flex items-start gap-2 rounded-lg bg-canvas p-2.5 text-xs text-ink-2"><Lock className="mt-0.5 size-3.5 shrink-0" />{t("py_pci")}</p>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" disabled title={t("py_inv_off")}><FileText />{t("py_inv_dl")}</Button>
        {can("billing.refund") ? <Button variant="outline" className="border-err/40 text-err" disabled={!!rb} onClick={() => { setWhy(""); setErr(""); setRf(true); }}><Undo2 />{t("py_refund")}</Button>
          : <Button variant="outline" disabled><Lock />{t("py_refund")}</Button>}
        {rb && rb !== "no_perm" && <small className="col-span-2 text-xs text-ink-2">{t("py_rb_" + rb)}</small>}
        {!can("billing.refund") && <small className="col-span-2 text-xs text-ink-2">{t("py_rb_no_perm")}</small>}
      </div>
    </CardContent></Card>
  );

  const filters = (
    <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_150px_150px_130px_130px]">
      <div className="relative sm:col-span-2 lg:col-span-1"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
        <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={t("py_search")} aria-label={t("py_search")} className="pl-9" /></div>
      <Select value={st} onValueChange={(v) => setP("st", v)}><SelectTrigger aria-label={t("status")}><SelectValue /></SelectTrigger>
        <SelectContent><SelectItem value="all">{t("as_all_status")}</SelectItem>{STS.map((x) => <SelectItem key={x} value={x}>{t("py_s_" + x)}</SelectItem>)}</SelectContent></Select>
      <Select value={prov} onValueChange={(v) => setP("prov", v)}><SelectTrigger aria-label={t("py_provider")}><SelectValue /></SelectTrigger>
        <SelectContent><SelectItem value="all">{t("py_all_prov")}</SelectItem>{PROVIDERS.map((x) => <SelectItem key={x} value={x}>{PNAME[x]}</SelectItem>)}</SelectContent></Select>
      <Select value={cur} onValueChange={(v) => setP("cur", v)}><SelectTrigger aria-label={t("py_currency")}><SelectValue /></SelectTrigger>
        <SelectContent><SelectItem value="all">{t("py_all_cur")}</SelectItem><SelectItem value="USD">USD</SelectItem><SelectItem value="UZS">UZS</SelectItem></SelectContent></Select>
      <Select value={plan} onValueChange={(v) => setP("plan", v)}><SelectTrigger aria-label={t("asb_plan")}><SelectValue /></SelectTrigger>
        <SelectContent><SelectItem value="all">{t("asb_all_plans")}</SelectItem><SelectItem value="plus">{t("sb_p_plus")}</SelectItem><SelectItem value="pro">{t("sb_p_pro")}</SelectItem></SelectContent></Select>
    </div>
  );

  return (
    <Guard perm="billing.view">
      <AdminHead title={t("py_t")} sub={t("py_s")} crumb={t("adn_payments")}>
        {can("billing.export") ? <Button variant="outline" onClick={exp} disabled={!list.length}><Download />{t("au_export")}</Button> : <Button variant="outline" disabled title={t("py_export_off")}><Lock />{t("au_export")}</Button>}
      </AdminHead>
      <Note tone="warn"><Plug className="mr-1 inline size-4" /><b>{t("asb_noprov_t")}</b> {t("py_noprov")}</Note>
      <Tabs value={tab} onValueChange={(v) => setP("tab", v)}>
        <TabsList className="max-w-full flex-wrap justify-start">
          <TabsTrigger value="transactions">{t("py_tab_tx")} ({all.length})</TabsTrigger><TabsTrigger value="invoices">{t("py_tab_inv")} ({invoices.length})</TabsTrigger>
          <TabsTrigger value="refunds">{t("py_tab_ref")} ({refunds.length})</TabsTrigger><TabsTrigger value="recon">{t("py_tab_recon")}</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="mt-4 grid gap-4">
          {filters}
          <div className={cn("grid min-w-0 gap-4", sel && "lg:grid-cols-[minmax(0,1fr)_360px]")}>
            <Card className="min-w-0 overflow-hidden">
              {shown.length ? <>
                <table className="w-full text-sm max-lg:hidden">
                  <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-2"><th className="px-4 py-3">{t("py_txn")}</th><th className="px-3 py-3">{t("py_customer")}</th><th className="px-3 py-3">{t("py_ref")}</th><th className="px-3 py-3">{t("status")}</th><th className="px-3 py-3">{t("py_date")}</th><th className="px-3 py-3">{t("py_invoice")}</th></tr></thead>
                  <tbody>{shown.map((x) => (
                    <tr key={x.id} onClick={() => setSel(x.id)} className={cn("cursor-pointer border-b border-line last:border-0 hover:bg-mint/40", sel?.id === x.id && "bg-mint")}>
                      <td className="px-4 py-2.5"><button type="button" onClick={(e) => { e.stopPropagation(); setSel(x.id); }} aria-label={t("py_open", { id: x.id })} className="font-mono text-xs font-semibold text-green-ink hover:underline">{x.id}</button></td>
                      <td className="px-3 py-2.5"><b className="block">{x.customer}</b><small className="text-ink-2">{maskIf(pii, x.email)}</small></td>
                      <td className="px-3 py-2.5"><span className="font-mono text-xs">{x.ref.slice(0, 9)}…</span><small className="block text-ink-2">{PNAME[x.provider]} · {x.currency}</small></td>
                      <td className="px-3 py-2.5"><Badge variant={SV[x.status]}>{x.status === "refunded" && <RotateCcw />}{t("py_s_" + x.status)}</Badge></td>
                      <td className="whitespace-nowrap px-3 py-2.5">{when(x.at)}</td>
                      <td className="px-3 py-2.5 font-mono text-xs">{x.invoice || "—"}</td>
                    </tr>))}</tbody>
                </table>
                <ul className="lg:hidden">{shown.map((x) => (
                  <li key={x.id} className="border-b border-line last:border-0"><button type="button" onClick={() => setSel(x.id)} className={cn("flex w-full items-center gap-3 px-4 py-3 text-left", sel?.id === x.id && "bg-mint")}>
                    <span className="min-w-0 flex-1"><b className="block truncate">{x.customer}</b><small className="block truncate text-ink-2">{x.id} · {PNAME[x.provider]} · {when(x.at)}</small></span><Badge variant={SV[x.status]}>{t("py_s_" + x.status)}</Badge></button></li>))}</ul>
                <Pager n={list.length} pg={pg} per={PER} setPage={setPage} />
              </> : <EmptyState icon={<Receipt />} title={t("py_none")} desc={t("py_none_d")} />}
            </Card>
            {details}
          </div>
        </TabsContent>

        <TabsContent value="invoices" className="mt-4">
          <Card className="min-w-0 overflow-hidden"><ul>{invoices.slice(0, 20).map((x) => (
            <li key={x.invoice} className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 text-sm last:border-0">
              <FileText className="size-5 text-green-ink" /><b className="font-mono text-xs">{x.invoice}</b><span className="min-w-0 flex-1 truncate">{x.customer} · {t("sb_p_" + x.plan)}</span>
              <span className="text-ink-2">{date(x.at, { dateStyle: "medium" })}</span><Badge variant={SV[x.status]}>{t("py_s_" + x.status)}</Badge>
              <Button variant="outline" size="sm" onClick={() => { setP("tab", "transactions"); setSel(x.id); }}>{t("view")}</Button></li>))}</ul>
            <p className="border-t border-line px-4 py-2.5 text-xs text-ink-2">{t("py_inv_off")}</p></Card>
        </TabsContent>

        <TabsContent value="refunds" className="mt-4">
          <Card className="min-w-0 overflow-hidden">{refunds.length ? <ul>{refunds.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 text-sm last:border-0">
              <Undo2 className="size-5 text-purple" /><b className="font-mono text-xs">{r.id}</b><span className="min-w-0 flex-1"><span className="block truncate">{r.tx.customer} · {r.tx.id}</span><small className="block truncate text-ink-2">{r.reason}</small></span>
              <span className="text-ink-2">{when(r.at)}</span><Badge variant={r.state === "completed" ? "default" : "warn"}>{t("py_rs_" + r.state)}</Badge>{r.sample && <Badge variant="warn">{t("adm_sample")}</Badge>}</li>))}</ul>
            : <EmptyState icon={<Undo2 />} title={t("py_no_refunds")} desc="" />}</Card>
        </TabsContent>

        <TabsContent value="recon" className="mt-4 grid gap-4 md:grid-cols-2">
          <Card><CardContent className="grid gap-3 p-5">
            <b className="flex items-center gap-2"><Plug className="size-5 text-green-ink" />{t("py_providers")}</b>
            <ul className="grid gap-2 text-sm">{PROVIDERS.map((p) => <li key={p} className="flex items-center justify-between rounded-lg border border-line px-3 py-2"><span className="font-semibold">{PNAME[p]}</span><Badge variant="muted">{t("py_not_conn")}</Badge></li>)}</ul>
            <p className="text-xs text-ink-2">{t("py_prov_note")}</p>
          </CardContent></Card>
          <Card><CardContent className="grid gap-3 p-5">
            <b className="flex items-center gap-2"><Scale className="size-5 text-green-ink" />{t("py_recon_t")}</b>
            <p className="text-sm text-ink-2">{t("py_recon_d")}</p>
            {recon ? <div className="grid grid-cols-2 gap-2 text-center"><div className="rounded-xl bg-mint p-3"><b className="block font-display text-2xl">{recon.ok}</b><small>{t("py_matched")}</small></div>
              <div className={cn("rounded-xl p-3", recon.flagged.length ? "bg-warn-bg" : "bg-mint")}><b className="block font-display text-2xl">{recon.flagged.length}</b><small>{t("py_flagged")}</small></div>
              <small className="col-span-2 text-ink-2">{t("py_recon_at", { d: when(recon.at) })}</small>
              {recon.flagged.length > 0 && <p className="col-span-2 text-left text-xs"><b>{t("py_flagged")}:</b> {recon.flagged.map((id) => <button key={id} type="button" className="mr-1.5 font-mono text-green-ink hover:underline" onClick={() => { setP("tab", "transactions"); setSel(id); }}>{id}</button>)}</p>}</div>
              : <p className="text-sm text-ink-2">{t("py_recon_never")}</p>}
            {can("billing.manage") ? <Button onClick={doRecon}><RefreshCw />{t("py_recon_run")}</Button> : <Note>{t("asb_readonly")}</Note>}
          </CardContent></Card>
        </TabsContent>
      </Tabs>
      <p className="flex items-start gap-2 text-xs text-ink-2"><ShieldCheck className="mt-0.5 size-3.5 shrink-0" />{t("py_sample_note", { n: all.length })}</p>

      <Dialog open={rf} onOpenChange={setRf}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("py_ref_t", { id: sel?.id || "" })}</DialogTitle><DialogDescription>{t("py_ref_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1.5"><Label htmlFor="pywhy">{t("as_reason")}</Label>
            <Textarea id="pywhy" value={why} onChange={(e) => { setWhy(e.target.value); setErr(""); }} aria-invalid={!!err} aria-describedby={err ? "pywhye" : undefined} />
            {err && <p id="pywhye" className="text-sm text-err">{err}</p>}</div>
          <DialogFooter><Button variant="outline" onClick={() => setRf(false)}>{t("cancel")}</Button><Button variant="destructive" onClick={doRefund}>{t("py_ref_send")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
