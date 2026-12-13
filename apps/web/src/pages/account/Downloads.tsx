/* W-S44 Offline downloads manager */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, CheckCircle2, Download, HardDrive, Loader2, Pause, Play, RefreshCw, Trash2, Wifi, WifiOff, X, XCircle, CircleDashed, ListOrdered } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { cacheOk, dlAll, download, fmtBytes, lastSync, needsUpdate, PACKS, packVersion, pause, remove, useOnline, useStorage, type DlState, type PackId } from "@/lib/offline";
import { EmptyState, Note, PageHeader, StatCard } from "@/components/common";
import { Bar } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PACK_TO } from "./OfflineLibrary";

type Row = { id: PackId; key: string; type: string; s?: DlState };

export default function Downloads() {
  const { t, date } = useT();
  useTitle(t("dl_t"));
  useEngine();
  const on = useOnline();
  const dl = dlAll(), st = useStorage(JSON.stringify(dl)), ls = lastSync();
  const [tab, setTab] = useState("all"), [upd, setUpd] = useState<Record<string, boolean>>({});
  const doneSig = PACKS.map((p) => dl[p.id]?.st === "done" ? p.id + dl[p.id].files.join() : "").join();
  useEffect(() => { Promise.all(PACKS.map(async (p) => [p.id, await needsUpdate(p.id)] as const)).then((r) => setUpd(Object.fromEntries(r))); }, [doneSig]);

  const rows: Row[] = PACKS.map((p) => ({ id: p.id, key: p.key, type: p.type, s: dl[p.id] }));
  const is = (r: Row, k: string) => k === "all" || (k === "downloading" ? r.s && ["queued", "downloading", "paused"].includes(r.s.st) : k === "completed" ? r.s?.st === "done" : r.s?.st === "failed");
  const n = (k: string) => rows.filter((r) => is(r, k)).length;
  const list = rows.filter((r) => is(r, tab));
  const done = rows.filter((r) => r.s?.st === "done"), queued = rows.filter((r) => r.s && ["queued", "downloading"].includes(r.s.st)).length;
  const used = done.reduce((a, r) => a + (r.s?.got || 0), 0);
  const full = st && st.quota ? st.usage / st.quota : 0;

  const status = (r: Row) => {
    const s = r.s;
    if (!s) return <span className="flex items-center gap-1.5 text-ink-2"><CircleDashed className="size-4" />{t("dl_s_none")}</span>;
    if (s.st === "done") return upd[r.id] ? <span className="flex items-center gap-1.5 font-semibold text-warn-ink"><Download className="size-4" />{t("dl_s_upd")}</span>
      : <span className="flex items-center gap-1.5 font-semibold text-green-ink"><CheckCircle2 className="size-4" />{t("dl_s_done")}</span>;
    if (s.st === "failed") return <span className="flex items-center gap-1.5 font-semibold text-err"><XCircle className="size-4" />{t("dl_s_fail")}{s.err && <small className="font-normal">· {t("dl_e_" + s.err, { defaultValue: t("dl_e_other") })}</small>}</span>;
    const p = s.total ? (s.n || 0) / s.total : 0;
    return (
      <div className="min-w-[150px]">
        <span className="flex items-center gap-1.5 font-semibold">{s.st === "paused" ? <Pause className="size-4 text-gold" /> : s.st === "queued" ? <ListOrdered className="size-4 text-ink-2" /> : <Loader2 className="size-4 animate-spin text-green-ink" />}
          {t("dl_s_" + s.st)}{s.st !== "queued" && ` ${Math.round(p * 100)}%`}</span>
        <Bar className="mt-1" value={p} tone={s.st === "paused" ? "warn" : "green"} />
      </div>
    );
  };
  const actions = (r: Row) => {
    const s = r.s, b = "h-8 px-2.5";
    if (!s) return <Button size="sm" className={b} disabled={!on || !cacheOk()} onClick={() => download(r.id)}><Download />{t("dl_get")}</Button>;
    if (s.st === "downloading" || s.st === "queued") return <><Button size="sm" variant="outline" className={b} onClick={() => pause(r.id)}><Pause />{t("pause")}</Button><Button size="sm" variant="ghost" className={b + " text-err"} onClick={() => remove(r.id)}><X />{t("cancel")}</Button></>;
    const rm = <Button size="sm" variant="ghost" className={b + " text-err"} onClick={() => remove(r.id)}><Trash2 />{t("remove")}</Button>;
    if (s.st === "paused") return <><Button size="sm" variant="outline" className={b} disabled={!on} onClick={() => download(r.id)}><Play />{t("resume")}</Button>{rm}</>;
    if (s.st === "failed") return <><Button size="sm" variant="outline" className={b} disabled={!on} onClick={() => download(r.id)}><RefreshCw />{t("dl_retry")}</Button>{rm}</>;
    return <>{upd[r.id] ? <Button size="sm" variant="outline" className={b} disabled={!on} onClick={() => download(r.id)}><RefreshCw />{t("dl_update")}</Button>
      : <Button size="sm" variant="outline" className={b} asChild><Link to={PACK_TO[r.id]}><Play />{t("open")}</Link></Button>}{rm}</>;
  };

  return (
    <>
      <PageHeader title={t("dl_t")} sub={t("dl_s")} />
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<HardDrive />} label={t("dl_used")} value={fmtBytes(used)} sub={st?.quota ? t("dl_used_d", { u: fmtBytes(st.usage), q: fmtBytes(st.quota) }) : undefined} />
        <StatCard icon={<Download />} label={t("dl_items")} value={done.length} sub={t("dl_items_d", { n: PACKS.length })} />
        <StatCard icon={<ListOrdered />} label={t("dl_queued")} value={queued} />
        <StatCard icon={on ? <Wifi /> : <WifiOff />} label={t("dl_sync")} value={<span className={on ? "text-green-ink" : "text-err"}>{t(on ? "ol_online" : "ol_offline")}</span>}
          sub={t("ol_last", { d: ls ? date(ls, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : t("ol_never") })} />
      </div>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>{["all", "downloading", "completed", "failed"].map((k) => <TabsTrigger key={k} value={k}>{t("dl_tab_" + k)} ({n(k)})</TabsTrigger>)}</TabsList>
      </Tabs>
      {!cacheOk() && <Note tone="warn">{t("dl_unsupported")}</Note>}
      {!on && <Note tone="warn">{t("dl_offline_note")}</Note>}
      <Card>
        {list.length ? (
          <>
            <div className="overflow-x-auto max-md:hidden">
              <table className="w-full min-w-[820px] border-collapse text-sm">
                <thead><tr>{["ol_c_content", "ol_c_type", "dl_c_status", "ol_c_size", "dl_c_ver", "ol_c_upd", "ol_c_act"].map((k) => <th key={k} className="border-b border-line px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-2">{t(k)}</th>)}</tr></thead>
                <tbody>{list.map((r) => (
                  <tr key={r.id} className="border-b border-line last:border-0">
                    <td className="px-4 py-3 font-semibold">{t(r.key)}</td><td className="px-4 py-3">{t(r.type)}</td><td className="px-4 py-3">{status(r)}</td>
                    <td className="px-4 py-3">{r.s?.got ? fmtBytes(r.s.got) : "—"}</td><td className="px-4 py-3 font-mono text-xs">{r.s?.files.length ? "v" + packVersion(r.s.files) : "—"}</td>
                    <td className="px-4 py-3">{r.s?.at ? date(r.s.at) : "—"}</td><td className="px-4 py-3"><div className="flex flex-wrap gap-1">{actions(r)}</div></td>
                  </tr>))}</tbody>
              </table>
            </div>
            <ul className="md:hidden">
              {list.map((r) => (
                <li key={r.id} className="grid gap-2 border-b border-line p-4 last:border-0">
                  <div className="flex justify-between gap-2"><b>{t(r.key)}</b><span className="shrink-0 text-xs text-ink-2">{t(r.type)}</span></div>
                  <div className="text-sm">{status(r)}</div>
                  <p className="text-xs text-ink-2">{r.s?.got ? fmtBytes(r.s.got) : "—"}{r.s?.at ? ` · ${date(r.s.at)}` : ""}</p>
                  <div className="flex flex-wrap gap-1">{actions(r)}</div>
                </li>
              ))}
            </ul>
          </>
        ) : <EmptyState icon={<Download />} title={t("dl_empty")} desc={t("dl_empty_d")} />}
      </Card>
      {full > 0.8 && (
        <p className="flex flex-wrap items-center gap-3 rounded-xl border border-warn-line bg-warn-bg px-4 py-3 text-sm" role="alert">
          <AlertTriangle className="size-5 shrink-0 text-gold" /><span className="flex-1"><b>{t("dl_full")}</b> {t("dl_full_d", { p: Math.round(full * 100) })}</span>
        </p>
      )}
      <p className="text-xs text-ink-2">{t("dl_note")}</p>
    </>
  );
}
