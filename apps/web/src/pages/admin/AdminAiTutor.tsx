/* W-A20 AI tutor configuration: model tier, languages, behaviour, availability, quotas, fallback, prompt versions and a test console.
   No AI provider is connected: the key lives on the server and is reported as not configured, and the test console shows the
   request that would be sent plus what students see from the fallback. Changes are drafts until tested and published. */
import { useState } from "react";
import { toast } from "sonner";
import { Bot, FlaskConical, History, KeyRound, Lock, Plug, RotateCcw, Save, ShieldAlert, Sparkles, Upload } from "lucide-react";
import { AI_MODES, AI_SOURCES, aiActive, aiChecks, aiDraft, aiTestRun, aiVersions, markAiTested, publishAi, rollbackAi, saveAiDraft, type AiConf, type AiTier, type Lang, type Plan } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Checks } from "@/components/admin";
import { Note } from "@/components/common";
import { MathText } from "@/components/MathText";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const TIERS: AiTier[] = ["best", "balanced", "fast"];
const LS: Lang[] = ["en", "ru", "uz"];

export default function AdminAiTutor() {
  const { t, date, lang } = useT();
  useTitle(t("atc_t"));
  const { E, can, role } = useAdmin();
  const edit = can("settings.edit");
  const active = aiActive(E), draft = aiDraft(E), versions = aiVersions(E);
  const [cfg, setCfg] = useState<AiConf>(() => (draft || active).cfg);
  const [fl, setFl] = useState<Lang>("en"), [input, setInput] = useState("Solve for x: 2(x − 3) = 10"), [tl, setTl] = useState<Lang>(lang);
  const [run, setRun] = useState<ReturnType<typeof aiTestRun> | null>(null), [pub, setPub] = useState(false), [note, setNote] = useState(""), [rb, setRb] = useState<number | null>(null);
  const base = (draft || active).cfg;
  const dirty = JSON.stringify(cfg) !== JSON.stringify(base);
  const checks = aiChecks(cfg), invalid = checks.some((c) => c.lv === "fail");
  const tested = !!draft?.tested && !dirty;
  const set = <K extends keyof AiConf>(k: K, v: AiConf[K]) => { setCfg((o) => ({ ...o, [k]: v })); setRun(null); };
  const when = (at: number) => date(at, { month: "short", day: "numeric", year: "numeric" });

  const saveDraft = () => { saveAiDraft(E, cfg, role); toast.success(t("atc_draft_saved")); };
  const test = () => {
    if (dirty || !draft) saveAiDraft(E, cfg, role);
    setRun(aiTestRun(cfg, input, tl)); markAiTested(E); toast.success(t("atc_tested"));
  };
  const publish = () => {
    if (note.trim().length < 5) return;
    try { const v = publishAi(E, note.trim()); setPub(false); setNote(""); toast.success(t("atc_published", { v: v.v })); }
    catch (e) { toast.error(t("atc_pub_" + (e as Error).message)); }
  };

  const sel = (id: string, label: string, value: string, opts: string[], onChange: (v: string) => void, pre: string) => (
    <div className="grid gap-1"><Label htmlFor={id} className="text-xs text-ink-2">{label}</Label>
      <Select value={value} onValueChange={onChange} disabled={!edit}><SelectTrigger id={id} className="h-9"><SelectValue /></SelectTrigger>
        <SelectContent>{opts.map((o) => <SelectItem key={o} value={o}>{t(pre + o)}</SelectItem>)}</SelectContent></Select></div>
  );

  return (
    <Guard perm="settings.view">
      <AdminHead title={t("atc_t")} sub={t("atc_s")} crumb={t("adn_ai")}>
        <Badge variant="outline" className="gap-1"><ShieldAlert className="size-3.5" />{t("atc_gated")}</Badge>
      </AdminHead>

      <Card><CardContent className="grid gap-4 p-5 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] md:items-end">
        <div className="grid gap-1.5"><Label htmlFor="at-on">{t("atc_enabled")}</Label>
          <span className="flex items-center gap-2"><Switch id="at-on" checked={cfg.enabled} disabled={!edit} onCheckedChange={(v) => set("enabled", v)} /><b className={cfg.enabled ? "text-green-ink" : "text-ink-2"}>{t(cfg.enabled ? "atc_on" : "atc_off")}</b></span></div>
        <div className="grid gap-1.5"><Label htmlFor="at-tier">{t("atc_tier")}</Label>
          <Select value={cfg.tier} onValueChange={(v) => set("tier", v as AiTier)} disabled={!edit}><SelectTrigger id="at-tier"><SelectValue /></SelectTrigger>
            <SelectContent>{TIERS.map((x) => <SelectItem key={x} value={x}>{t("atc_tier_" + x)}</SelectItem>)}</SelectContent></Select></div>
        <div className="grid gap-1 text-sm">
          <span className="flex items-center gap-2"><Plug className="size-4 text-gold" /><b>{t("atc_provider")}</b><Badge variant="warn">{t("atc_not_conn")}</Badge></span>
          <span className="flex items-center gap-2 text-ink-2"><KeyRound className="size-4" />{t("atc_key")}</span>
        </div>
      </CardContent></Card>

      <Note tone="warn"><Lock className="mr-1 inline size-4" /><b>{t("atc_block_t")}</b> {t("atc_block")}</Note>

      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        <Card className="min-w-0"><CardContent className="grid gap-2 p-5"><b>{t("atc_langs")}</b>
          {LS.map((l) => (
            <label key={l} className="flex items-center gap-2 text-sm"><Checkbox checked={cfg.langs.includes(l)} disabled={!edit || l === "en"}
              onCheckedChange={(v) => set("langs", v ? LS.filter((x) => x === l || cfg.langs.includes(x)) : cfg.langs.filter((x) => x !== l))} />{t("atc_l_" + l)}{l === "en" && <small className="text-xs text-ink-2">({t("atc_required")})</small>}</label>))}
          <small className="text-xs text-ink-2">{t("atc_langs_d")}</small></CardContent></Card>

        <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><b>{t("atc_behavior")}</b>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {sel("at-tone", t("atc_tone"), cfg.tone, ["supportive", "neutral", "concise"], (v) => set("tone", v as AiConf["tone"]), "atc_tone_")}
            {sel("at-style", t("atc_style"), cfg.style, ["socratic", "direct"], (v) => set("style", v as AiConf["style"]), "atc_style_")}
            {sel("at-depth", t("atc_depth"), String(cfg.hintDepth), ["1", "2", "3"], (v) => set("hintDepth", +v as 1 | 2 | 3), "atc_depth_")}
          </div>
          <label className="flex items-center gap-2 text-sm"><Checkbox checked={cfg.steps} disabled={!edit} onCheckedChange={(v) => set("steps", !!v)} />{t("atc_steps")}</label>
          <label className="flex items-center gap-2 text-sm"><Checkbox checked={cfg.independent} disabled={!edit} onCheckedChange={(v) => set("independent", !!v)} />{t("atc_indep")}</label>
        </CardContent></Card>

        <Card className="min-w-0"><CardContent className="grid gap-2 p-5"><b>{t("atc_avail")}</b>
          <div role="radiogroup" aria-label={t("atc_avail")} className="grid gap-2">{(["practice", "post", "both"] as const).map((a) => (
            <label key={a} className="flex items-start gap-2 text-sm"><input type="radio" name="at-avail" className="mt-0.5 size-4 accent-[#078443]" disabled={!edit} checked={cfg.avail === a} onChange={() => set("avail", a)} />
              <span><b className="block">{t("atc_av_" + a)}</b><small className="text-ink-2">{t("atc_av_" + a + "_d")}</small></span></label>))}</div>
          <small className="flex items-center gap-1 text-xs text-ink-2"><Lock className="size-3" />{t("atc_av_exam")}</small>
        </CardContent></Card>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><b>{t("atc_quota")}</b>
          <div className="grid gap-1"><Label htmlFor="at-daily">{t("atc_daily")}</Label><Input id="at-daily" type="number" inputMode="numeric" min={1} max={500} disabled={!edit} value={cfg.daily} onChange={(e) => set("daily", Math.round(+e.target.value))} aria-describedby="at-daily-h" />
            <small id="at-daily-h" className="text-xs text-ink-2">{t("atc_daily_d")}</small></div>
          <div className="grid gap-1"><Label htmlFor="at-rpm">{t("atc_rpm")}</Label><Input id="at-rpm" type="number" inputMode="numeric" min={1} max={10000} disabled={!edit} value={cfg.rpm} onChange={(e) => set("rpm", Math.round(+e.target.value))} aria-describedby="at-rpm-h" />
            <small id="at-rpm-h" className="text-xs text-ink-2">{t("atc_rpm_d")}</small></div>
        </CardContent></Card>

        <Card className="min-w-0"><CardContent className="grid gap-2 p-5"><b className="flex items-center gap-2"><History className="size-4" />{t("atc_versions")}</b>
          <ul className="grid gap-1.5 text-sm">{versions.slice(0, 6).map((v) => (
            <li key={v.v} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2">
              <b className="w-9 font-mono">v{v.v}</b><span className="min-w-0 flex-1"><span className="block">{when(v.at)}</span><small className="block truncate text-ink-2">{v.note || t("atc_no_note")}</small></span>
              {v.status === "active" ? <Badge>{t("atc_active")}</Badge> : v.status === "draft" ? <Badge variant="warn">{t("atc_draft")}</Badge>
                : edit ? <Button variant="ghost" size="sm" onClick={() => setRb(v.v)} aria-label={t("atc_rollback_v", { v: v.v })}><RotateCcw />{t("atc_rollback")}</Button> : <Badge variant="muted">{t("atc_archived")}</Badge>}
            </li>))}</ul>
        </CardContent></Card>

        <Card className="min-w-0"><CardContent className="grid gap-2 p-5">
          <div className="flex items-center justify-between gap-2"><Label htmlFor="at-fb" className="text-base font-bold">{t("atc_fallback")}</Label><Switch id="at-fb" checked={cfg.fallback} disabled={!edit} onCheckedChange={(v) => set("fallback", v)} /></div>
          {sel("at-fbm", t("atc_fb_mode"), cfg.fbMode, ["hint", "message"], (v) => set("fbMode", v as AiConf["fbMode"]), "atc_fbm_")}
          <div className="flex items-center justify-between"><Label className="text-xs text-ink-2">{t("atc_fb_msg")}</Label>
            <div role="tablist" aria-label={t("atc_fb_msg")} className="flex gap-1">{cfg.langs.map((l) => (
              <button key={l} type="button" role="tab" aria-selected={fl === l} onClick={() => setFl(l)} className={cn("rounded-md px-2 py-0.5 text-xs font-bold", fl === l ? "bg-green text-white" : "bg-canvas text-ink-2")}>{l.toUpperCase()}</button>))}</div></div>
          <Textarea rows={3} disabled={!edit || !cfg.fallback} aria-label={t("atc_fb_msg_l", { l: fl.toUpperCase() })} value={cfg.fbMsg[fl]} maxLength={300} onChange={(e) => set("fbMsg", { ...cfg.fbMsg, [fl]: e.target.value })} />
        </CardContent></Card>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        <Card className="min-w-0"><CardContent className="grid gap-2 p-5"><b>{t("atc_modes")}</b>
          {AI_MODES.map((m) => (
            <label key={m} className="flex items-center gap-2 text-sm"><Checkbox checked={cfg.modes.includes(m)} disabled={!edit}
              onCheckedChange={(v) => set("modes", v ? AI_MODES.filter((x) => x === m || cfg.modes.includes(x)) : cfg.modes.filter((x) => x !== m))} />{t("atc_mode_" + m)}</label>))}
          <b className="mt-2">{t("atc_sources")}</b>
          {AI_SOURCES.map((m) => (
            <label key={m} className="flex items-center gap-2 text-sm"><Checkbox checked={cfg.sources.includes(m)} disabled={!edit}
              onCheckedChange={(v) => set("sources", v ? AI_SOURCES.filter((x) => x === m || cfg.sources.includes(x)) : cfg.sources.filter((x) => x !== m))} />{t("atc_src_" + m)}</label>))}
          <small className="text-xs text-ink-2">{t("atc_sources_d")}</small>
        </CardContent></Card>

        <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><b>{t("atc_plan_quota")}</b>
          <div className="grid grid-cols-3 gap-2">{(["free", "plus", "pro"] as Plan[]).map((pl) => (
            <div key={pl} className="grid gap-1"><Label htmlFor={"atc-pq-" + pl} className="text-xs text-ink-2">{t("sb_p_" + pl)}</Label>
              <Input id={"atc-pq-" + pl} type="number" inputMode="numeric" min={0} max={cfg.daily} disabled={!edit} value={cfg.planQuota[pl]} onChange={(e) => set("planQuota", { ...cfg.planQuota, [pl]: Math.round(+e.target.value) })} /></div>))}</div>
          <small className="text-xs text-ink-2">{t("atc_plan_quota_d")}</small>
          <div className="grid gap-1"><Label htmlFor="atc-ret">{t("atc_retention")}</Label>
            <Input id="atc-ret" type="number" inputMode="numeric" min={30} max={730} disabled={!edit} value={cfg.retention} onChange={(e) => set("retention", Math.round(+e.target.value))} className="w-36" />
            <small className="text-xs text-ink-2">{t("atc_retention_d")}</small></div>
        </CardContent></Card>

        <Card className="min-w-0"><CardContent className="grid gap-2 p-5"><b>{t("atc_safety")}</b>
          {(["blockFinal", "scope", "log"] as const).map((k) => (
            <label key={k} className="flex items-start gap-2 text-sm"><Checkbox className="mt-0.5" checked={cfg.safety[k]} disabled={!edit} onCheckedChange={(v) => set("safety", { ...cfg.safety, [k]: !!v })} />{t("atc_safe_" + k)}</label>))}
          <label className="flex items-start gap-2 text-sm"><Checkbox className="mt-0.5" checked={cfg.backup} disabled={!edit} onCheckedChange={(v) => set("backup", !!v)} />{t("atc_backup")}</label>
          <small className="text-xs text-ink-2">{t("atc_safety_d")}</small>
        </CardContent></Card>
      </div>

      <Card><CardContent className="grid gap-2 p-5"><Label htmlFor="at-prompt" className="text-base font-bold">{t("atc_prompt")}</Label>
        <Textarea id="at-prompt" rows={4} disabled={!edit} value={cfg.prompt} maxLength={4000} onChange={(e) => set("prompt", e.target.value)} aria-describedby="at-prompt-h" />
        <small id="at-prompt-h" className="text-xs text-ink-2">{t("atc_prompt_d")} · {cfg.prompt.length}/4000</small></CardContent></Card>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><b className="flex items-center gap-2"><FlaskConical className="size-4" />{t("atc_console")}</b>
          <div className="grid gap-1"><Label htmlFor="at-in">{t("atc_input")}</Label><Textarea id="at-in" rows={3} value={input} maxLength={500} onChange={(e) => setInput(e.target.value)} /></div>
          <div className="flex flex-wrap items-end gap-2">
            <div className="grid gap-1"><Label htmlFor="at-tl" className="text-xs text-ink-2">{t("atc_test_lang")}</Label>
              <Select value={tl} onValueChange={(v) => setTl(v as Lang)}><SelectTrigger id="at-tl" className="h-9 w-32"><SelectValue /></SelectTrigger>
                <SelectContent>{cfg.langs.map((l) => <SelectItem key={l} value={l}>{l.toUpperCase()}</SelectItem>)}</SelectContent></Select></div>
            <Button onClick={test} disabled={!input.trim() || invalid || !edit}><Sparkles />{t("atc_generate")}</Button>
          </div>
          {!edit && <small className="text-xs text-ink-2">{t("atc_test_perm")}</small>}
        </CardContent></Card>
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5" aria-live="polite"><b className="flex items-center gap-2"><Bot className="size-4" />{t("atc_output")}</b>
          {run ? <>
            <p className="rounded-lg bg-warn-bg p-3 text-sm">{t("atc_out_none")}</p>
            {run.fallback === "hint" && run.q ? <div className="grid gap-1.5 text-sm"><b>{t("atc_out_hint", { id: run.q.id })}</b>
              <ol className="ml-5 list-decimal">{run.hints.map((h, i) => <li key={i}><MathText text={h} /></li>)}</ol></div>
              : run.fallback === "off" ? <p className="text-sm text-ink-2">{t("atc_out_off")}</p> : <p className="text-sm">{cfg.fbMsg[tl] || cfg.fbMsg.en}</p>}
            {run.fallback === "hint" && !run.q && <p className="text-sm">{cfg.fbMsg[tl] || cfg.fbMsg.en}<small className="block text-xs text-ink-2">{t("atc_out_nomatch")}</small></p>}
            <details className="text-xs"><summary className="cursor-pointer font-semibold">{t("atc_request")}</summary>
              <pre className="mt-2 max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-canvas p-3 font-mono">{JSON.stringify(run.request, null, 2)}</pre></details>
          </> : <p className="text-sm text-ink-2">{t("atc_out_empty")}</p>}
        </CardContent></Card>
      </div>

      <Card><CardContent className="grid gap-3 p-5"><b>{t("atc_checks")}</b><Checks items={checks} label={t("atc_checks")} />
        <p className="text-sm text-ink-2">{draft ? t(tested ? "atc_st_tested" : "atc_st_untested", { v: draft.v }) : t("atc_st_nodraft", { v: active.v })}{dirty && " · " + t("atc_unsaved")}</p></CardContent></Card>

      {edit ? (
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="outline" onClick={saveDraft} disabled={!dirty}><Save />{t("atc_save_draft")}</Button>
          <Button variant="outline" onClick={test} disabled={invalid || !input.trim()}><FlaskConical />{t("atc_test")}</Button>
          <Button onClick={() => setPub(true)} disabled={!tested || invalid}><Upload />{t("atc_publish")}</Button>
        </div>
      ) : <p className="flex items-center gap-2 text-sm text-ink-2"><Lock className="size-4" />{t("atc_readonly")}</p>}

      <Dialog open={pub} onOpenChange={setPub}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("atc_pub_t", { v: draft?.v ?? "" })}</DialogTitle><DialogDescription>{t("atc_pub_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1.5"><Label htmlFor="at-note">{t("atc_note")}</Label><Input id="at-note" value={note} maxLength={120} onChange={(e) => setNote(e.target.value)} placeholder={t("atc_note_ph")} /></div>
          <DialogFooter><Button variant="outline" onClick={() => setPub(false)}>{t("cancel")}</Button><Button disabled={note.trim().length < 5} onClick={publish}>{t("atc_publish")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={rb != null} onOpenChange={(o) => !o && setRb(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("atc_rb_t", { v: rb ?? "" })}</DialogTitle><DialogDescription>{t("atc_rb_d", { v: rb ?? "" })}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => setRb(null)}>{t("cancel")}</Button>
            <Button onClick={() => { if (rb != null) { rollbackAi(E, rb, role); setCfg(aiActive(E).cfg); toast.success(t("atc_rb_done", { v: rb })); setRb(null); } }}>{t("atc_rollback")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
