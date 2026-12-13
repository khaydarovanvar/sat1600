/* W-S40 Plans & Subscription. Plans and limits are the product design; prices, tax and renewal come from the payment provider. */
import { useState } from "react";
import { Ban, Bot, Calendar, Check, ClipboardList, Crown, Lock, Minus, Receipt, RefreshCw, Sparkles, Wallet } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { EmptyState, IconBox, Note, PageHeader } from "@/components/common";
import { Bar } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type Plan = "free" | "plus" | "pro";
const PLANS: Plan[] = ["free", "plus", "pro"];
/** Feature rows: [label key, free, plus, pro]. Values are translation keys, or "-" for not included. */
const ROWS: [string, string, string, string][] = [
  ["sb_f_bank", "sb_v_limited", "sb_v_full", "sb_v_full"],
  ["sb_f_mock", "sb_v_2m", "sb_v_20m", "sb_v_unl"],
  ["sb_f_ai", "sb_v_limited", "sb_v_200m", "sb_v_unl"],
  ["sb_f_an", "sb_v_basic", "sb_v_adv", "sb_v_advi"],
  ["sb_f_off", "-", "sb_v_lessons", "sb_v_all"],
];
const MOCK_LIMIT: Record<Plan, number | null> = { free: 2, plus: 20, pro: null };

export default function Subscription() {
  const { t } = useT();
  useTitle(t("sb_t"));
  const E = useEngine();
  const [iv, setIv] = useState<"m" | "y">("m"), [up, setUp] = useState<Plan | null>(null), [cancel, setCancel] = useState(false);
  const cur: Plan = "free";
  const m0 = new Date(); m0.setDate(1); m0.setHours(0, 0, 0, 0);
  const mocksMonth = E.mockResults().filter((m) => m.at >= m0.getTime()).length, lim = MOCK_LIMIT[cur]!;
  const val = (v: string) => (v === "-" ? <Minus className="mx-auto size-4 text-ink-2" aria-label={t("sb_none")} /> : t(v));

  return (
    <>
      <PageHeader title={t("sb_t")} sub={t("sb_s")} mascot="cheer" />
      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card className="flex flex-wrap items-center gap-4 border-mint-2 bg-mint/50 p-5">
          <IconBox size="lg"><Crown /></IconBox>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-ink-2">{t("sb_cur")}</p>
            <p className="flex flex-wrap items-center gap-2 font-display text-[22px] font-extrabold">SAT1600 {t("sb_p_free")}<Badge variant="solid">{t("sb_active")}</Badge></p>
            <p className="text-sm text-ink-2">{t("sb_norenew")}</p>
          </div>
        </Card>
        <Card className="grid gap-3 p-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-sm"><span className="flex items-center gap-2 font-semibold"><ClipboardList className="size-4 text-green-ink" />{t("sb_f_mock")}</span><b>{t("sb_used", { n: mocksMonth, m: lim })}</b></div>
            <Bar className="mt-1.5" value={mocksMonth / lim} tone={mocksMonth >= lim ? "warn" : "green"} />
          </div>
          <div>
            <div className="flex items-center justify-between gap-2 text-sm"><span className="flex items-center gap-2 font-semibold"><Bot className="size-4 text-purple" />{t("sb_f_ai")}</span><b>{t("sb_ai_off")}</b></div>
            <Bar className="mt-1.5" value={0} tone="purple" />
          </div>
          {mocksMonth >= lim && <p className="text-xs text-warn-ink">{t("sb_limit_note")}</p>}
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle><Sparkles />{t("sb_compare")}</CardTitle>
          <Tabs value={iv} onValueChange={(v) => setIv(v as "m" | "y")}>
            <TabsList aria-label={t("sb_interval")}><TabsTrigger value="m">{t("sb_monthly")}</TabsTrigger><TabsTrigger value="y">{t("sb_yearly")}</TabsTrigger></TabsList>
          </Tabs>
        </div>
        {/* Table on wide screens */}
        <div className="mt-4 overflow-x-auto max-md:hidden">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead><tr>
              <th className="w-[28%] px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-2">{t("sb_features")}</th>
              {PLANS.map((p) => (
                <th key={p} className={cn("px-3 py-3 text-center", p === cur && "rounded-t-xl bg-mint")}>
                  {p === cur && <Badge variant="solid" className="mb-1">{t("sb_current")}</Badge>}
                  <span className="flex items-center justify-center gap-1.5 font-display text-[17px] font-extrabold">{p === "pro" && <Crown className="size-4 text-gold" />}{t("sb_p_" + p)}</span>
                </th>
              ))}
            </tr></thead>
            <tbody>
              {ROWS.map(([k, ...v]) => (
                <tr key={k} className="border-t border-line">
                  <th scope="row" className="px-3 py-3 text-left font-semibold">{t(k)}</th>
                  {v.map((x, i) => <td key={i} className={cn("px-3 py-3 text-center", PLANS[i] === cur && "bg-mint")}>{val(x)}</td>)}
                </tr>
              ))}
              <tr className="border-t border-line">
                <th scope="row" className="px-3 py-3 text-left font-semibold">{t("sb_price")}</th>
                {PLANS.map((p) => <td key={p} className={cn("px-3 py-3 text-center", p === cur && "bg-mint")}>{p === "free" ? t("sb_p_free") : t("sb_at_checkout")}</td>)}
              </tr>
              <tr>
                <td />
                {PLANS.map((p) => (
                  <td key={p} className={cn("px-3 pb-3 pt-1 text-center", p === cur && "rounded-b-xl bg-mint")}>
                    {p === cur ? <Button size="sm" variant="outline" disabled>{t("sb_current")}</Button> : <Button size="sm" onClick={() => setUp(p)}>{t("sb_upgrade_to", { p: t("sb_p_" + p) })}</Button>}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        {/* Cards on phones */}
        <div className="mt-4 grid gap-3 md:hidden">
          {PLANS.map((p, pi) => (
            <div key={p} className={cn("rounded-2xl border p-4", p === cur ? "border-green bg-mint/60" : "border-line")}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 font-display text-lg font-extrabold">{p === "pro" && <Crown className="size-4 text-gold" />}{t("sb_p_" + p)}</h3>
                {p === cur && <Badge variant="solid">{t("sb_current")}</Badge>}
              </div>
              <dl className="mt-2 grid gap-1.5 text-sm">
                {ROWS.map(([k, ...v]) => <div key={k} className="flex justify-between gap-3"><dt className="text-ink-2">{t(k)}</dt><dd className="text-right font-semibold">{val(v[pi])}</dd></div>)}
                <div className="flex justify-between gap-3"><dt className="text-ink-2">{t("sb_price")}</dt><dd className="text-right font-semibold">{p === "free" ? t("sb_p_free") : t("sb_at_checkout")}</dd></div>
              </dl>
              {p !== cur && <Button size="sm" className="mt-3 w-full" onClick={() => setUp(p)}>{t("sb_upgrade_to", { p: t("sb_p_" + p) })}</Button>}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Card>
          <CardHeader><CardTitle><Calendar />{t("sb_renew_t")}</CardTitle></CardHeader>
          <CardContent>
            <dl className="grid gap-2.5 text-sm [&>div]:flex [&>div]:justify-between [&>div]:gap-3 [&_dt]:text-ink-2 [&_dd]:text-right [&_dd]:font-semibold">
              <div><dt>{t("sb_next")}</dt><dd>{t("sb_no_renew")}</dd></div>
              <div><dt>{t("sb_interval")}</dt><dd>—</dd></div>
              <div><dt>{t("sb_amount")}</dt><dd>{t("sb_at_checkout")}</dd></div>
              <div><dt>{t("sb_tax")}</dt><dd>{t("sb_tax_v")}</dd></div>
            </dl>
            <Button variant="outline" size="sm" className="mt-4 text-err" onClick={() => setCancel(true)}><Ban />{t("sb_cancel")}</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle><Receipt />{t("sb_hist")}</CardTitle></CardHeader>
          <CardContent>
            <EmptyState icon={<Wallet />} title={t("sb_hist_none")} desc={t("sb_hist_none_d")} />
            <p className="flex items-start gap-2 border-t border-line pt-3 text-xs text-ink-2"><Lock className="mt-0.5 size-3.5 shrink-0" />{t("sb_card_note")}</p>
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!up} onOpenChange={(o) => !o && setUp(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{up && t("sb_upgrade_to", { p: t("sb_p_" + up) })}</DialogTitle>
            <DialogDescription>{t(iv === "m" ? "sb_billed_m" : "sb_billed_y")}</DialogDescription>
          </DialogHeader>
          {up && (
            <ul className="grid gap-2 text-sm">
              {ROWS.map(([k, ...v]) => <li key={k} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-green-ink" /><span><b>{t(k)}:</b> {v[PLANS.indexOf(up)] === "-" ? t("sb_none") : t(v[PLANS.indexOf(up)])}</span></li>)}
            </ul>
          )}
          <Note>{t("sb_checkout_note")}</Note>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUp(null)}>{t("cancel")}</Button>
            <Button disabled><RefreshCw />{t("sb_checkout_off")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={cancel} onOpenChange={setCancel}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("sb_cancel")}</DialogTitle><DialogDescription>{t("sb_cancel_free")}</DialogDescription></DialogHeader>
          <DialogFooter><Button onClick={() => setCancel(false)}>{t("close")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
