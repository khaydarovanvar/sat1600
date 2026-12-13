/* W-S42 Install SAT1600 & Offline Library */
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2, Download, HardDrive, Laptop, MonitorDown, Play, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { dlAll, fmtBytes, lastSync, markSync, needsUpdate, PACKS, swActive, useInstall, useOnline, useStorage } from "@/lib/offline";
import { EmptyState, IconBox, Note, PageHeader } from "@/components/common";
import { Bar, CheckList, Table } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const PACK_TO: Record<string, string> = { lessons: "/learn", practice: "/practice", vocab: "/vocabulary", plan: "/planner" };

export default function OfflineLibrary() {
  const { t, date } = useT();
  useTitle(t("ol_t"));
  useEngine();
  const ins = useInstall(), on = useOnline();
  const [how, setHow] = useState(false), [syncing, setSyncing] = useState(false);
  const dl = dlAll(), done = PACKS.filter((p) => dl[p.id]?.st === "done");
  const st = useStorage(JSON.stringify(dl)), ls = lastSync();

  const sync = async () => {
    setSyncing(true);
    const upd = (await Promise.all(done.map((p) => needsUpdate(p.id)))).filter(Boolean).length;
    markSync(); setSyncing(false);
    toast.success(upd ? t("ol_sync_upd", { n: upd }) : t("ol_sync_ok"));
  };
  const install = async () => { if (ins.canPrompt) { const ok = await ins.prompt(); if (ok) toast.success(t("ol_installed")); } else setHow(true); };

  return (
    <>
      <PageHeader title={t("ol_t")} sub={t("ol_s")} mascot="reading" />
      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Card className="flex gap-4 p-5 max-sm:flex-col">
          <IconBox size="lg"><Laptop /></IconBox>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg font-bold">{t("ol_pwa")}</h2>
            <p className="mt-1 text-sm text-ink-2">{t("ol_pwa_d")}</p>
            {ins.installed ? <Badge className="mt-3"><CheckCircle2 />{t("ol_installed")}</Badge>
              : <Button className="mt-3" onClick={install}><MonitorDown />{t("ol_install")}</Button>}
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="font-display text-lg font-bold">{t("ol_benefits")}</h2>
          <CheckList className="mt-3" items={["ol_b1", "ol_b2", "ol_b3", "ol_b4"].map((k) => ({ key: k, icon: <CheckCircle2 className="text-green-ink" />, body: t(k) }))} />
        </Card>
      </div>

      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-display text-lg font-bold">{t("ol_conn")}</h2>
          <p className={on ? "mt-2 flex items-center gap-2 font-bold text-green-ink" : "mt-2 flex items-center gap-2 font-bold text-err"} role="status">
            {on ? <Wifi className="size-5" /> : <WifiOff className="size-5" />}{t(on ? "ol_online" : "ol_offline")}
          </p>
          <p className="mt-1 text-sm text-ink-2">{t("ol_last", { d: ls ? date(ls, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }) : t("ol_never") })}</p>
          <Button variant="outline" size="sm" className="mt-3" disabled={!on || syncing} onClick={sync}><RefreshCw className={syncing ? "animate-spin" : ""} />{t("ol_sync")}</Button>
          <p className="mt-2 text-xs text-ink-2">{t("ol_sync_note")}</p>
        </Card>
        <Card className="p-5">
          <h2 className="font-display text-lg font-bold">{t("ol_storage")}</h2>
          {st && st.quota ? (
            <>
              <p className="mt-2 flex items-baseline gap-2"><HardDrive className="size-5 self-center text-green-ink" /><b className="font-display text-xl">{fmtBytes(st.usage)}</b><span className="text-sm text-ink-2">{t("ol_of", { q: fmtBytes(st.quota) })}</span></p>
              <Bar className="mt-2" value={st.usage / st.quota} tone={st.usage / st.quota > 0.9 ? "err" : "green"} />
              <p className="mt-1.5 text-xs text-ink-2">{t("ol_storage_d")}</p>
            </>
          ) : <p className="mt-2 text-sm text-ink-2">{t("ol_storage_na")}</p>}
        </Card>
      </div>

      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <Note>{<><b>{t("ol_avail")}</b> {t("ol_avail_d")}</>}</Note>
        <Note tone="warn">{<><b>{t("ol_needs")}</b> {t("ol_needs_d")}</>}</Note>
      </div>
      {!swActive() && <Note tone="warn">{t("ol_sw_off")}</Note>}

      <Card>
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle><Download />{t("ol_dl_t")}</CardTitle>
          <Link to="/downloads" className="flex items-center gap-1 text-sm font-semibold text-green-ink hover:underline">{t("ol_dl_more")}<ArrowRight className="size-4" /></Link>
        </CardHeader>
        <CardContent>
          {done.length ? (
            <Table head={[t("ol_c_content"), t("ol_c_type"), t("ol_c_size"), t("ol_c_upd"), t("ol_c_av"), t("ol_c_act")]}
              rows={done.map((p) => [
                <b key="n">{t(p.key)}</b>, t(p.type), fmtBytes(dl[p.id].got), dl[p.id].at ? date(dl[p.id].at!) : "—",
                <Badge key="b"><CheckCircle2 />{t("ol_offline_ok")}</Badge>,
                <Button key="o" size="sm" variant="outline" asChild><Link to={PACK_TO[p.id]}><Play />{t("open")}</Link></Button>,
              ])} />
          ) : (
            <EmptyState icon={<Download />} title={t("ol_none")} desc={t("ol_none_d")} action={<Button asChild><Link to="/downloads"><Download />{t("ol_dl_more")}</Link></Button>} />
          )}
        </CardContent>
      </Card>

      <Dialog open={how} onOpenChange={setHow}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ol_how_t")}</DialogTitle><DialogDescription>{t("ol_how_d")}</DialogDescription></DialogHeader>
          <ul className="grid gap-2.5 text-sm">
            {["ol_how_chrome", "ol_how_safari", "ol_how_ios", "ol_how_android"].map((k) => <li key={k} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{t(k)}</li>)}
          </ul>
          <DialogFooter><Button onClick={() => setHow(false)}>{t("close")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
