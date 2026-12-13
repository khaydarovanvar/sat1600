/* W-A08 Translation management: every interface text and question explanation in English, Russian and Uzbek (Latin).
   The built-in Russian and Uzbek text was machine-written, so it starts as a machine draft that a person must review.
   Approved interface text is used in this browser right away; approved explanations are saved to the question as a new version. */
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, Bot, Check, CheckCircle2, ChevronLeft, ChevronRight, Download, History, Search, Send, X, XCircle } from "lucide-react";
import { audit, exportLocale, saveTranslation, STAFF, tChecks, TMODULES, translationItems, tState, tStoreOf, TSTATUS, type TItem, type TLang, type TStatus } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { applyApproved } from "@/lib/i18n";
import { AdminHead, Guard, SaveViewButton, useAdmin } from "@/layouts/AdminShell";
import { SafeMathText } from "@/components/MathText";
import { Note } from "@/components/common";
import { Bar } from "@/components/kit";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export const TS_V: Record<TStatus, "default" | "warn" | "purple" | "err" | "solid" | "muted"> = { missing: "err", machine: "purple", translating: "muted", review: "warn", approved: "default" };
const PER = 10;
type Draft = { text: string; translator: string; reviewer: string; note: string };
const NONE = "none";

export default function AdminTranslations() {
  const { t, date } = useT();
  useTitle(t("at_t"));
  const { E, can } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const lang = (["en", "ru", "uz"].includes(sp.get("lang") || "") ? sp.get("lang") : "ru") as "en" | TLang;
  const status = sp.get("status") || "all", mod = sp.get("mod") || "all";
  const [q, setQ] = useState(sp.get("q") || ""), [page, setPage] = useState(0), [selId, setSel] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, Draft>>({}), [showHist, setShowHist] = useState(false);
  const setP = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v === "all" || (k === "lang" && v === "ru")) n.delete(k); else n.set(k, v); setSp(n, { replace: true }); setPage(0); };

  const items = translationItems(E), store = tStoreOf(E);
  const tl: TLang = lang === "en" ? "ru" : lang;
  const rows = items.map((it) => ({ it, ru: tState(E, it, "ru", store), uz: tState(E, it, "uz", store) }));
  const st = (r: (typeof rows)[number]) => r[tl];
  const s = q.trim().toLowerCase();
  const base = rows.filter((r) => (mod === "all" || r.it.module === mod) && (!s || r.it.key.toLowerCase().includes(s) || r.it.source.toLowerCase().includes(s) || r.ru.text.toLowerCase().includes(s) || r.uz.text.toLowerCase().includes(s)));
  const counts = Object.fromEntries(TSTATUS.map((x) => [x, base.filter((r) => st(r).status === x).length])) as Record<TStatus, number>;
  const list = lang === "en" || status === "all" ? base : base.filter((r) => st(r).status === status);
  const pages = Math.max(1, Math.ceil(list.length / PER)), pg = Math.min(page, pages - 1), shown = list.slice(pg * PER, pg * PER + PER);
  const sel = rows.find((r) => r.it.id === selId) || shown[0] || null;
  const done = (l: TLang) => { const all = rows.length; const tr = rows.filter((r) => r[l].status !== "missing").length, ap = rows.filter((r) => r[l].status === "approved").length; return { tr: (tr / all) * 100, ap: (ap / all) * 100 }; };
  const comp = lang === "en" ? null : done(tl);

  const dk = sel ? `${sel.it.id}|${tl}` : "";
  const cur = sel ? sel[tl] : null;
  const d: Draft | null = sel && cur ? drafts[dk] || { text: cur.text, translator: cur.rec?.translator || NONE, reviewer: cur.rec?.reviewer || NONE, note: "" } : null;
  const dirty = !!(sel && cur && d && (d.text !== cur.text || d.translator !== (cur.rec?.translator || NONE) || d.reviewer !== (cur.rec?.reviewer || NONE)));
  const upd = (p: Partial<Draft>) => d && setDrafts({ ...drafts, [dk]: { ...d, ...p } });
  const ck = sel && d ? tChecks(sel.it.source, d.text) : null;
  const ckOk = !!ck && ck.filled && ck.vars && ck.math && ck.tags && ck.lines;
  const staff = (job: "translator" | "reviewer") => STAFF.filter((x) => x.langs.includes(tl) && (job === "translator" ? x.job === "translator" || x.job === "reviewer" : x.job === "reviewer"));

  const commit = (status: TStatus, msg: string) => {
    if (!sel || !d) return;
    saveTranslation(E, sel.it, tl, { text: d.text, status, translator: d.translator === NONE ? undefined : d.translator, reviewer: d.reviewer === NONE ? undefined : d.reviewer, note: d.note.trim() || undefined });
    const n = { ...drafts }; delete n[dk]; setDrafts(n);
    if (status === "approved" && sel.it.kind === "ui") applyApproved(E);
    toast.success(msg);
  };
  const why = (): string | null => {
    if (!ck?.filled) return t("at_e_empty");
    if (!ckOk) return t("at_e_checks");
    return null;
  };
  const sendReview = () => { const w = why(); if (w) { toast.error(w); return; } if (d?.translator === NONE) { toast.error(t("at_e_translator")); return; } commit("review", t("at_sent")); };
  const approve = () => {
    const w = why(); if (w) { toast.error(w); return; }
    if (cur?.status !== "review" || dirty) { toast.error(t("at_e_not_review")); return; }
    if (d?.reviewer === NONE) { toast.error(t("at_e_reviewer")); return; }
    if (d?.reviewer === d?.translator) { toast.error(t("at_e_same")); return; }
    commit("approved", t("at_approved"));
  };
  const reject = () => { if ((d?.note.trim().length || 0) < 3) { toast.error(t("at_e_note")); return; } commit("translating", t("at_rejected")); };
  const exportFile = (l: TLang) => {
    const blob = new Blob([JSON.stringify(exportLocale(E, l), null, 2) + "\n"], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${l}.json`; a.click(); URL.revokeObjectURL(a.href);
    audit(E, { action: "t_export", target: `${l}.json` }); toast.success(t("at_exported", { f: `${l}.json` }));
  };
  const staffName = (id?: string) => STAFF.find((x) => x.id === id)?.name || "—";
  const chip = (x: TStatus | "all", n: number) => (
    <button key={x} type="button" onClick={() => setP("status", x)} aria-pressed={status === x}
      className={cn("rounded-full border px-3 py-1.5 text-xs font-semibold transition", status === x ? "border-green bg-green text-white" : "border-line bg-surface text-ink hover:border-green/50")}>
      {t(x === "all" ? "all" : "at_s_" + x)} ({n.toLocaleString()})
    </button>
  );
  const ctxView = (it: TItem) => it.kind === "q"
    ? <p className="text-xs text-ink-2">{t("at_ctx_q", { id: it.key })}</p>
    : <p className="text-xs text-ink-2">{t("at_ctx_ui", { m: t("at_m_" + it.module) })}</p>;
  const render = (it: TItem, text: string) => it.kind === "q"
    ? <ol className="grid list-decimal gap-1 pl-5">{text.split("\n").filter((x) => x.trim()).map((x, i) => <li key={i}><SafeMathText text={x} /></li>)}</ol>
    : <SafeMathText text={text.replace(/\{([a-zA-Z0-9]+)\}/g, "<b>{$1}</b>")} />;

  return (
    <Guard perm="content.view">
      <AdminHead title={t("at_t")} sub={t("at_s")} crumb={t("adn_translations")}>
        {can("content.edit") && <><Button variant="outline" onClick={() => exportFile("ru")}><Download />{t("at_export", { l: "RU" })}</Button><Button variant="outline" onClick={() => exportFile("uz")}><Download />{t("at_export", { l: "UZ" })}</Button></>}
        <SaveViewButton />
      </AdminHead>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div role="tablist" aria-label={t("at_locale")} className="flex flex-wrap items-center gap-2 self-center">
          {(["en", "ru", "uz"] as const).map((l) => (
            <button key={l} role="tab" type="button" aria-selected={lang === l} onClick={() => { setP("lang", l); setSel(null); }}
              className={cn("rounded-xl border px-4 py-2 text-sm font-bold transition", lang === l ? "border-green bg-green text-white" : "border-line bg-surface text-ink hover:border-green/50")}>
              {t("at_l_" + l)}
            </button>))}
        </div>
        <Card><CardContent className="grid gap-1.5 p-4">
          {comp ? <>
            <div className="flex items-center justify-between text-sm"><b>{t("at_complete")}</b><b className="text-green-ink">{comp.tr.toFixed(1)}%</b></div>
            <Bar value={comp.tr / 100} />
            <small className="text-xs text-ink-2">{t("at_reviewed_pct", { p: comp.ap.toFixed(1) })}</small>
          </> : <small className="text-sm text-ink-2">{t("at_en_note")}</small>}
        </CardContent></Card>
      </div>

      <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_200px_220px]">
        <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={t("at_search")} aria-label={t("at_search")} className="pl-9" /></div>
        <Select value={lang === "en" ? "all" : status} onValueChange={(v) => setP("status", v)} disabled={lang === "en"}>
          <SelectTrigger aria-label={t("status")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("at_all_status")}</SelectItem>{TSTATUS.map((x) => <SelectItem key={x} value={x}>{t("at_s_" + x)}</SelectItem>)}</SelectContent>
        </Select>
        <Select value={mod} onValueChange={(v) => setP("mod", v)}>
          <SelectTrigger aria-label={t("at_module")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("at_all_mod")}</SelectItem>{TMODULES.map((m) => <SelectItem key={m} value={m}>{t("at_m_" + m)}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      {lang !== "en" && <div className="flex flex-wrap gap-2">{chip("all", base.length)}{TSTATUS.map((x) => chip(x, counts[x]))}</div>}

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
        <Card className="min-w-0 overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-ink-2"><span>{t("at_key")}</span><span>{lang === "en" ? "RU · UZ" : t("status")}</span></div>
          {shown.length ? <ul>{shown.map((r) => (
            <li key={r.it.id}>
              <button type="button" onClick={() => { setSel(r.it.id); setShowHist(false); }} aria-current={sel?.it.id === r.it.id}
                className={cn("flex w-full items-center gap-3 border-b border-line px-4 py-2.5 text-left hover:bg-mint/60", sel?.it.id === r.it.id && "bg-mint ring-2 ring-inset ring-green")}>
                <span className="min-w-0 flex-1"><b className="block truncate font-mono text-[13px]">{r.it.kind === "q" ? "question." + r.it.key : r.it.key}</b>
                  <small className="block truncate text-xs text-ink-2">{r.it.source}</small></span>
                {lang === "en" ? <span className="flex shrink-0 gap-1"><Badge variant={TS_V[r.ru.status]} className="text-[10px]">RU</Badge><Badge variant={TS_V[r.uz.status]} className="text-[10px]">UZ</Badge></span>
                  : <Badge variant={TS_V[st(r).status]} className="shrink-0">{t("at_s_" + st(r).status)}</Badge>}
              </button></li>))}</ul>
            : <p className="px-4 py-10 text-center text-sm text-ink-2">{t("at_none")}</p>}
          <div className="flex items-center justify-between gap-2 px-4 py-2.5 text-xs text-ink-2">
            <span>{t("as_showing", { a: list.length ? pg * PER + 1 : 0, b: Math.min(list.length, pg * PER + PER), n: list.length.toLocaleString() })}</span>
            <span className="flex items-center gap-1">
              <Button variant="outline" size="icon-sm" aria-label={t("as_prev")} disabled={pg === 0} onClick={() => setPage(pg - 1)}><ChevronLeft /></Button>
              <span className="px-1">{t("as_page", { a: pg + 1, b: pages })}</span>
              <Button variant="outline" size="icon-sm" aria-label={t("as_next")} disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}><ChevronRight /></Button>
            </span>
          </div>
        </Card>

        {sel && cur && d && ck ? (
          <Card className="min-w-0"><CardContent className="grid gap-4 p-5 max-md:p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0"><h2 className="break-all font-mono text-lg font-bold">{sel.it.kind === "q" ? "question." + sel.it.key : sel.it.key}</h2>{ctxView(sel.it)}</div>
              {lang !== "en" && <Badge variant={TS_V[cur.status]}>{t("at_s_" + cur.status)}{cur.rec ? ` · v${cur.rec.v}` : ""}</Badge>}
            </div>

            {lang === "en" ? (
              <div className="grid gap-3">
                <div><Label>{t("at_source")}</Label><div className="mt-1 whitespace-pre-wrap rounded-xl border border-line bg-canvas p-3 text-sm">{sel.it.source}</div></div>
                <div className="grid gap-2 sm:grid-cols-2">{(["ru", "uz"] as TLang[]).map((l) => (
                  <button key={l} type="button" onClick={() => setP("lang", l)} className="flex items-center justify-between gap-2 rounded-xl border border-line p-3 text-left text-sm hover:border-green/50">
                    <span><b>{t("at_l_" + l)}</b><small className="block text-xs text-ink-2">{t("at_open_l")}</small></span><Badge variant={TS_V[sel[l].status]}>{t("at_s_" + sel[l].status)}</Badge></button>))}</div>
              </div>
            ) : (<>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="min-w-0"><Label>{t("at_source")}</Label><div className="mt-1 min-h-[96px] whitespace-pre-wrap break-words rounded-xl border border-line bg-canvas p-3 text-sm">{sel.it.source}</div></div>
                <div className="min-w-0"><Label htmlFor="attx">{t("at_l_" + tl)}</Label>
                  <Textarea id="attx" value={d.text} rows={Math.min(10, Math.max(4, sel.it.source.split("\n").length + 2))} disabled={!can("content.edit")}
                    onChange={(e) => upd({ text: e.target.value })} className="mt-1" aria-describedby="atck" /></div>
              </div>

              {cur.status === "machine" && (
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-purple/25 bg-purple-bg/60 p-3 text-sm">
                  <Bot className="size-5 shrink-0 text-purple-ink" aria-hidden />
                  <span className="min-w-0 flex-1"><b>{t("at_machine_t")}</b> {t("at_machine_d")}</span>
                </div>)}
              {cur.status === "missing" && !d.text.trim() && <Note tone="warn">{t("at_missing_d")}</Note>}
              {cur.rec?.note && cur.status === "translating" && <Note tone="warn"><b>{t("at_reject_note")}</b> {cur.rec.note}</Note>}

              <div><Label>{t("at_preview")}</Label><div className="mt-1 rounded-xl border border-line p-3 text-sm">{d.text.trim() ? render(sel.it, d.text) : <span className="text-ink-2">{t("at_preview_empty")}</span>}</div></div>

              <ul id="atck" className="grid gap-1.5 text-sm sm:grid-cols-2" aria-label={t("at_checks")}>
                {([["filled", ck.filled], ["vars", ck.vars], ["math", ck.math], ["tags", ck.tags], ...(sel.it.source.includes("\n") ? [["lines", ck.lines]] : [])] as [string, boolean][]).map(([k, ok]) => (
                  <li key={k} className="flex items-center gap-2">{ok ? <CheckCircle2 className="size-4 shrink-0 text-green-ink" /> : <XCircle className="size-4 shrink-0 text-err" />}
                    <span>{t("at_ck_" + k)}{k === "vars" && !ok && ck.missingVars.length ? `: ${ck.missingVars.join(" ")}` : ""}</span></li>))}
              </ul>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="grid gap-1.5"><Label>{t("at_translator")}</Label>
                  <Select value={d.translator} onValueChange={(v) => upd({ translator: v })} disabled={!can("content.edit")}>
                    <SelectTrigger aria-label={t("at_translator")}><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value={NONE}>{t("at_unassigned")}</SelectItem>{staff("translator").map((x) => <SelectItem key={x.id} value={x.id}>{x.name} · {t("at_job_" + x.job)}</SelectItem>)}</SelectContent>
                  </Select></div>
                <div className="grid gap-1.5"><Label>{t("at_reviewer")}</Label>
                  <Select value={d.reviewer} onValueChange={(v) => upd({ reviewer: v })} disabled={!can("content.edit")}>
                    <SelectTrigger aria-label={t("at_reviewer")}><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value={NONE}>{t("at_unassigned")}</SelectItem>{staff("reviewer").map((x) => <SelectItem key={x.id} value={x.id}>{x.name} · {t("at_job_" + x.job)}</SelectItem>)}</SelectContent>
                  </Select></div>
              </div>
              <p className="-mt-2 text-xs text-ink-2">{t("at_staff_sample")}</p>

              {can("content.edit") && (
                <div className="grid gap-1.5"><Label htmlFor="atn">{t("at_note")}</Label>
                  <Input id="atn" value={d.note} maxLength={200} onChange={(e) => upd({ note: e.target.value })} placeholder={t("at_note_ph")} /></div>)}

              {can("content.edit") ? (
                <div className="flex flex-wrap items-center gap-2">
                  {can("content.publish") && <Button onClick={approve} disabled={cur.status !== "review" || dirty}><Check />{t("at_approve")}</Button>}
                  {can("content.publish") && <Button variant="outline" className="border-err/40 text-err hover:bg-err-bg" onClick={reject} disabled={cur.status !== "review" || dirty}><X />{t("at_reject")}</Button>}
                  <Button variant={cur.status === "review" ? "outline" : "default"} onClick={sendReview} disabled={cur.status === "review" && !dirty}><Send />{t("at_send_review")}</Button>
                  <Button variant="outline" onClick={() => { if (!ck.filled) { toast.error(t("at_e_empty")); return; } commit("translating", t("at_saved")); }} disabled={!dirty && cur.status !== "machine"}>{t("at_save_draft")}</Button>
                  {dirty && <Badge variant="warn">{t("at_unsaved")}</Badge>}
                </div>
              ) : <Note>{t("at_readonly")}</Note>}
              {cur.status === "review" && !dirty && can("content.publish") && <p className="-mt-2 text-xs text-ink-2">{t("at_review_rule")}</p>}
              {(cur.status === "machine" || cur.status === "translating") && <p className="-mt-2 text-xs text-ink-2"><AlertTriangle className="mr-1 inline size-3.5 text-gold" />{t("at_no_auto")}</p>}

              {cur.rec && (
                <div className="border-t border-line pt-3">
                  <Button variant="ghost" size="sm" onClick={() => setShowHist(!showHist)} aria-expanded={showHist}><History />{t("at_history", { n: cur.rec.history.length })}</Button>
                  {showHist && <ol className="mt-2 grid gap-2 text-sm">{[...cur.rec.history].reverse().map((h) => (
                    <li key={h.v} className="rounded-xl border border-line p-3">
                      <div className="flex flex-wrap items-center gap-2"><b>v{h.v}</b><Badge variant={TS_V[h.status]}>{t("at_s_" + h.status)}</Badge><small className="text-ink-2">{t("adm_r_" + h.by)} · {date(h.at, { dateStyle: "medium", timeStyle: "short" })}</small></div>
                      <p className="mt-1 whitespace-pre-wrap break-words text-ink-2">{h.text}</p>{h.note && <p className="mt-1 text-xs"><b>{t("at_note")}:</b> {h.note}</p>}
                    </li>))}</ol>}
                  <p className="mt-1 text-xs text-ink-2">{t("at_assigned", { a: staffName(cur.rec.translator), b: staffName(cur.rec.reviewer) })}</p>
                </div>)}
            </>)}
          </CardContent></Card>
        ) : <Card><CardContent className="py-14 text-center text-ink-2">{t("at_pick")}</CardContent></Card>}
      </div>
    </Guard>
  );
}
