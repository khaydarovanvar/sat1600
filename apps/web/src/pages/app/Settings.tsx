/* W-S39 Settings */
import { setTheme, useTheme } from "@/lib/theme";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Accessibility, Bell, BookOpen, Check, Download, Globe, Info, Link2, Lock, Monitor, RefreshCw, Shield, Sun, Trash2, User } from "lucide-react";
import { okNick, PREFIX, pwRules, type Lang } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { applyPrefs, kv, useEngine } from "@/lib/store";
import { setLang } from "@/lib/i18n";
import { Note, PageHeader } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioCard, RadioGroup } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { privacy } from "./Profile";

const SECS: [string, JSX.Element, string][] = [["acc", <User />, "se_acc"], ["ui", <Globe />, "se_ui"], ["ct", <BookOpen />, "se_ct"], ["app", <Sun />, "se_app"], ["not", <Bell />, "se_not"],
  ["priv", <Shield />, "se_priv"], ["a11y", <Accessibility />, "se_a11y"], ["pw", <Lock />, "se_pw"], ["con", <Link2 />, "se_con"], ["data", <Download />, "se_data"]];
interface Prefs { study: boolean; exam: boolean; week: boolean; time: string; largeText: boolean; reduceMotion: boolean }
const LANG_OPTS: [Lang, string][] = [["en", "English"], ["ru", "Русский"], ["uz", "Oʻzbekcha (Lotin)"]];

export default function Settings() {
  const { t, lang } = useT();
  const { theme } = useTheme();
  useTitle(t("st_t"));
  const E = useEngine();
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const cur = SECS.some((s) => s[0] === sp.get("s")) ? sp.get("s")! : "acc";
  const load = () => ({ name: E.user().name || "", nick: E.user().nick || "", vis: privacy().show, ui: lang, ct: (E.setup().contentLang as Lang) || lang,
    prefs: { study: true, exam: true, week: false, time: E.setup().reminderTime || "19:00", largeText: false, reduceMotion: false, ...kv.get<Partial<Prefs>>("prefs", {}) } as Prefs });
  const [F, setF] = useState(load), [dirty, setDirty] = useState(false), [nickErr, setNickErr] = useState("");
  const [pw, setPw] = useState({ p0: "", p1: "", p2: "" }), [pwErr, setPwErr] = useState(""), [pwOk, setPwOk] = useState(false);
  const [del, setDel] = useState(false), [delTxt, setDelTxt] = useState("");
  const headRef = useRef<HTMLHeadingElement>(null);
  const ch = (p: Partial<typeof F>) => { setF({ ...F, ...p }); setDirty(true); };
  const chP = (p: Partial<Prefs>) => ch({ prefs: { ...F.prefs, ...p } });
  useEffect(() => { const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } }; window.addEventListener("beforeunload", h); return () => window.removeEventListener("beforeunload", h); }, [dirty]);

  const save = () => {
    if (F.nick && !okNick(F.nick.trim())) { setNickErr(t("nick_err")); setSp({ s: "acc" }, { replace: true }); return; }
    const u = E.user(); kv.set("user", { ...u, name: F.name.trim(), ...(F.nick ? { nick: F.nick.trim() } : {}) });
    kv.set("privacy", { ...privacy(), show: F.vis });
    kv.set("prefs", { ...kv.get("prefs", {}), ...F.prefs }); applyPrefs();
    E.setup({ contentLang: F.ct, uiLang: F.ui, reminderTime: F.prefs.time });
    if (F.ui !== lang) setLang(F.ui);
    setDirty(false); toast.success(t("saved_t"));
  };
  const langSel = (id: string, v: Lang, on: (l: Lang) => void) => (
    <Select value={v} onValueChange={(x) => on(x as Lang)}><SelectTrigger id={id} className="max-w-[360px]"><SelectValue /></SelectTrigger>
      <SelectContent>{LANG_OPTS.map(([k, n]) => <SelectItem key={k} value={k}>{n}</SelectItem>)}</SelectContent></Select>
  );
  const tgl = (label: string, on: boolean, set: (v: boolean) => void, key: string) => (
    <label key={key} className="flex cursor-pointer items-center justify-between gap-3 border-b border-line py-3 text-sm last:border-0"><span>{label}</span><Switch checked={on} onCheckedChange={set} /></label>
  );
  const exportData = () => {
    const o: Record<string, unknown> = {};
    for (const k of kv.keys()) o[PREFIX + k] = kv.get(k, null);
    const b = new Blob([JSON.stringify({ exported: new Date().toISOString(), data: o }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "sat1600-data.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  let body: JSX.Element;
  switch (cur) {
    case "acc": { const ini = ((F.name || "S").trim()[0] || "S").toUpperCase(); body = <>
      <p className="text-sm text-ink-2">{t("se_acc_d")}</p>
      <div className="mt-4 flex flex-wrap items-start gap-6">
        <div className="grid min-w-[240px] flex-1 gap-4">
          <div className="grid gap-1.5"><Label htmlFor="fn">{t("display_name")}</Label><Input id="fn" maxLength={60} value={F.name} onChange={(e) => ch({ name: e.target.value })} /></div>
          <div className="grid gap-1.5"><Label htmlFor="fk">{t("nickname")}</Label><Input id="fk" maxLength={20} value={F.nick} aria-invalid={!!nickErr} aria-describedby="fk-h fk-e" onChange={(e) => { ch({ nick: e.target.value }); setNickErr(""); }} />
            <p id="fk-h" className="text-xs text-ink-2">{t("nick_tip")}</p><p id="fk-e" role="alert" className="text-sm font-semibold text-err">{nickErr}</p></div>
          <div className="grid gap-1.5"><Label htmlFor="fv">{t("pf_vis")}</Label>
            <Select value={F.vis ? "1" : "0"} onValueChange={(v) => ch({ vis: v === "1" })}><SelectTrigger id="fv"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="1">{t("vis_on")}</SelectItem><SelectItem value="0">{t("vis_off")}</SelectItem></SelectContent></Select></div>
        </div>
        <div className="grid size-[110px] place-items-center rounded-full bg-green font-display text-[44px] font-extrabold text-white" aria-hidden>{ini}</div>
      </div>
      <Note tone="warn" className="mt-4">{t("lang_note")}</Note></>; break; }
    case "ui": body = <><div className="mt-3">{langSel("fu", F.ui, (l) => ch({ ui: l }))}</div><Note tone="warn" className="mt-4">{t("lang_note")}</Note></>; break;
    case "ct": body = <><div className="mt-3">{langSel("fc", F.ct, (l) => ch({ ct: l }))}</div><p className="mt-3 text-sm text-ink-2">{t("ct_note")}</p><Note tone="warn" className="mt-3">{t("lang_note")}</Note></>; break;
    case "app": body = (
      <RadioGroup value="light" className="mt-3 grid gap-3 sm:grid-cols-2">
        <RadioCard value="light" className="flex items-center gap-3"><Sun className="size-5 text-green-ink" />{t("light")}</RadioCard>
        <RadioCard value="dark" disabled className="flex items-center gap-3 opacity-55"><Monitor className="size-5" />{t("dark_soon")}</RadioCard>
      </RadioGroup>); break;
    case "not": body = <>
      <div className="mt-2">{tgl(t("n_study"), F.prefs.study, (v) => chP({ study: v }), "s")}{tgl(t("n_exam"), F.prefs.exam, (v) => chP({ exam: v }), "e")}{tgl(t("n_week"), F.prefs.week, (v) => chP({ week: v }), "w")}</div>
      <Label htmlFor="ft" className="mt-3 block">{t("rem_at")}</Label><Input id="ft" type="time" className="mt-1.5 w-40" value={F.prefs.time} onChange={(e) => chP({ time: e.target.value })} />
      <p className="mt-3 text-xs text-ink-2">{t("n_note")}</p></>; break;
    case "priv": { const p = privacy(); body = <>
      <div className="mt-2">{([["show", "pv1"], ["prog", "pv2"], ["streak", "pv3"]] as const).map(([k, l]) => tgl(t(l), p[k], (v) => { kv.set("privacy", { ...privacy(), [k]: v }); if (k === "show") setF({ ...F, vis: v }); toast.success(t("saved_t")); }, k))}</div>
      <p className="mt-2.5 text-xs text-ink-2">{t("nick_tip")}</p></>; break; }
    case "a11y": body = <><fieldset className="mt-3"><legend className="text-sm font-semibold">{t("th_label")}</legend>
      <div className="mt-2 inline-flex flex-wrap gap-1 rounded-xl border border-line bg-canvas p-1">{(["light", "dark", "system"] as const).map((v) => <button key={v} type="button" aria-pressed={theme === v} onClick={() => setTheme(v)} className={cn("rounded-lg px-3.5 py-1.5 text-sm font-semibold", theme === v ? "bg-surface text-ink shadow-card" : "text-ink-2 hover:text-ink")}>{t("th_" + v)}</button>)}</div></fieldset>
      <div className="mt-2">{tgl(t("a_lg"), F.prefs.largeText, (v) => chP({ largeText: v }), "lg")}{tgl(t("a_rm"), F.prefs.reduceMotion, (v) => chP({ reduceMotion: v }), "rm")}</div><p className="mt-2.5 text-xs text-ink-2">{t("a_note")}</p></>; break;
    case "pw": body = (
      <form noValidate className="mt-3 grid max-w-[420px] gap-3" onSubmit={(e) => { e.preventDefault(); setPwOk(false);
        if (!pw.p0) return setPwErr(t("pw_cur")); if (!pwRules(pw.p1).every(Boolean)) return setPwErr(t("pw_weak")); if (pw.p1 !== pw.p2) return setPwErr(t("pw_mis"));
        setPwErr(""); setPwOk(true); setPw({ p0: "", p1: "", p2: "" }); }}>
        {([["p0", "cur_pw", "current-password"], ["p1", "new_pw", "new-password"], ["p2", "conf_pw", "new-password"]] as const).map(([id, l, ac]) => (
          <div key={id} className="grid gap-1.5"><Label htmlFor={id}>{t(l)}</Label>
            <div className="relative"><Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input id={id} type="password" autoComplete={ac} className="pl-9" value={pw[id]} onChange={(e) => setPw({ ...pw, [id]: e.target.value })} /></div></div>))}
        <p role="alert" className="text-sm font-semibold text-err">{pwErr}</p>
        <Button type="submit" className="justify-self-start">{t("pw_upd")}</Button>
        {pwOk && <Note>{t("pw_prev")}</Note>}
      </form>); break;
    case "con": body = (
      <div className="mt-3 grid gap-2.5">{["Google", "Apple"].map((n) => (
        <div key={n} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3"><span className="flex-1"><b className="block text-sm">{n}</b><small className="text-ink-2">{t("coming")}</small></span><Button size="sm" variant="outline" disabled>{t("connect")}</Button></div>))}</div>); break;
    default: body = (
      <div className="mt-3 grid gap-3">
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line px-4 py-3"><span className="min-w-0 flex-1"><b className="block text-sm">{t("export")}</b><small className="text-ink-2">{t("export_d")}</small></span><Button size="sm" variant="outline" onClick={exportData}><Download />{t("export")}</Button></div>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line px-4 py-3"><span className="min-w-0 flex-1"><b className="block text-sm">{t("reset_prog")}</b><small className="text-ink-2">{t("reset_d")}</small></span><Button size="sm" variant="outline" onClick={() => { E.clearProgress(); toast.success(t("reset_ok")); }}><RefreshCw />{t("reset_prog")}</Button></div>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-err-line px-4 py-3"><span className="min-w-0 flex-1"><b className="block text-sm text-err">{t("del_acc")}</b><small className="text-ink-2">{t("del_d")}</small></span><Button size="sm" variant="destructive" onClick={() => { setDelTxt(""); setDel(true); }}><Trash2 />{t("del_acc")}</Button></div>
      </div>);
  }

  return (
    <>
      <PageHeader title={t("st_t")} sub={t("st_s")} />
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Card className="p-2.5"><nav aria-label={t("st_t")} className="grid gap-0.5 max-lg:flex max-lg:overflow-x-auto">
          {SECS.map(([k, ic, l]) => (
            <button key={k} type="button" aria-current={k === cur ? "page" : undefined} onClick={() => { setSp({ s: k }, { replace: true }); setTimeout(() => headRef.current?.focus(), 0); }}
              className={cn("flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-left text-sm font-semibold [&_svg]:size-[18px]", k === cur ? "bg-mint text-deep-ink [&_svg]:text-green-ink" : "text-ink-2 hover:bg-canvas")}>{ic}{t(l)}</button>))}
        </nav></Card>
        <div className="grid min-w-0 gap-4">
          <Card className="p-6 max-sm:p-4" aria-live="polite"><h2 ref={headRef} tabIndex={-1} className="font-display text-xl font-bold outline-none">{t(SECS.find((s) => s[0] === cur)![2])}</h2>{body}</Card>
          <Card><CardHeader><CardTitle>{t("quick")}</CardTitle></CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <div className="grid gap-1.5"><Label htmlFor="qu" className="text-xs">{t("se_ui")}</Label>{langSel("qu", F.ui, (l) => ch({ ui: l }))}</div>
              <div className="grid gap-1.5"><Label htmlFor="qc" className="text-xs">{t("se_ct")}</Label>{langSel("qc", F.ct, (l) => ch({ ct: l }))}</div>
              <div className="grid gap-1.5"><Label htmlFor="qt" className="text-xs">{t("theme")}</Label>
                <Select value="light"><SelectTrigger id="qt"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="light">{t("light")}</SelectItem><SelectItem value="dark" disabled>{t("dark_soon")}</SelectItem></SelectContent></Select></div>
            </CardContent></Card>
          <div className="flex flex-wrap items-center gap-3">
            {dirty && <Badge variant="warn"><Info />{t("unsaved")}</Badge>}
            <span className="flex-1" />
            <Button variant="outline" onClick={() => { setF(load()); setDirty(false); setNickErr(""); }}>{t("cancel")}</Button>
            <Button onClick={save}>{t("save_ch")}<Check /></Button>
          </div>
        </div>
      </div>
      <Dialog open={del} onOpenChange={setDel}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("del_acc")}</DialogTitle><DialogDescription>{t("del_d")}</DialogDescription></DialogHeader>
          <Label htmlFor="dx">{t("del_type")}</Label><Input id="dx" autoComplete="off" value={delTxt} onChange={(e) => setDelTxt(e.target.value)} />
          <DialogFooter><Button variant="outline" onClick={() => setDel(false)}>{t("cancel")}</Button>
            <Button variant="destructive" disabled={delTxt.trim() !== "DELETE"} onClick={() => { for (const k of kv.keys()) kv.del(k); setDel(false); nav("/"); }}>{t("del_btn")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
