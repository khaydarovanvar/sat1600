/* AI-08 AI practice setup. Not a timed mock: the student picks subject, skills and coaching style. */
import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, BookOpen, Calculator, CheckCircle2, Info, Layers, Play, Sparkles } from "lucide-react";
import { AI_DEFAULT, BANK, DOMAINS, planAi, SKILL, newAiSession, type AiCfg, type AiSession, type Difficulty, type Lang, type Subject } from "@sat1600/shared";
import { logAi } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { engine, kv } from "@/lib/store";
import { Mascot } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const COUNTS = [10, 20, 30, 40, 50];
const inBank: Record<string, number> = {};
for (const q of Object.values(BANK)) inBank[q.skill] = (inBank[q.skill] || 0) + 1;

function Chip({ on, onClick, children, className }: { on: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={cn("rounded-xl border-[1.5px] px-3.5 py-2 text-sm font-semibold transition-colors", on ? "border-green bg-mint text-deep-ink" : "border-line bg-surface hover:border-green/50", className)}>{children}</button>;
}

export default function AiSetup() {
  const { t, lang } = useT();
  useTitle(t("ap_t"));
  const nav = useNavigate();
  const [sp] = useSearchParams();
  const [c, setC] = useState<AiCfg>(() => {
    const saved = kv.get<AiCfg | null>("aicfg", null);
    const base = { ...AI_DEFAULT, ...(saved || {}), lang: (saved?.lang || lang) as Lang };
    const sk = sp.get("skills")?.split(",").filter((k) => SKILL[k]);
    const sub = sp.get("sub") as AiCfg["sub"] | null;
    return { ...base, ...(sk?.length ? { skills: sk, diff: ["e", "m", "h"] as Difficulty[] } : {}), ...(sub && ["math", "rw", "both"].includes(sub) ? { sub } : {}) };
  });
  const [custom, setCustom] = useState(!COUNTS.includes(c.n));
  const upd = (p: Partial<AiCfg>) => setC((x) => ({ ...x, ...p }));
  const subs: Subject[] = c.sub === "both" ? ["math", "rw"] : [c.sub];
  const plan = useMemo(() => planAi(c, 1), [c]);
  const live = kv.get<AiSession | null>("aisess", null);
  const toggleSkill = (id: string) => upd({ skills: c.skills.includes(id) ? c.skills.filter((x) => x !== id) : [...c.skills, id] });
  const toggleDiff = (d: Difficulty) => upd({ diff: c.diff.includes(d) ? c.diff.filter((x) => x !== d) : [...c.diff, d] });
  const start = () => { kv.set("aicfg", c); kv.set("aisess", newAiSession(c)); logAi(engine, { kind: "session", sub: c.sub, n: c.n }); nav("/ai-session"); };
  const skillNames = (s: Subject) => { const ids = c.skills.filter((k) => SKILL[k]?.sub === s); return ids.length ? ids.map((k) => SKILL[k].name).join(", ") : t("ap_all_skills"); };

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="flex flex-wrap items-center gap-3 text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight"><Sparkles className="size-7 text-purple" />{t("ap_t")}<Badge variant="warn">{t("ap_not_mock")}</Badge></h1>
          <p className="mt-1.5 text-ink-2">{t("ap_s")}</p>
        </div>
        <Mascot name="pencil" className="h-[120px] w-auto max-md:hidden" />
      </div>
      {live && !live.finished && (
        <Card className="flex flex-wrap items-center gap-3 border-green/40 bg-mint/50 p-4 text-sm">
          <Play className="size-5 text-green-ink" /><span className="flex-1">{t("ap_resume_d", { a: Object.keys(live.done).length, n: live.ids.length })}</span>
          <Button size="sm" asChild><Link to="/ai-session">{t("ap_resume")}<ArrowRight /></Link></Button>
        </Card>
      )}
      <div className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 gap-4">
          <Card className="min-w-0">
            <CardHeader><CardTitle>1. {t("ap_subject")}</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-3 gap-3 max-sm:grid-cols-1">
              {([["math", <Calculator key="m" />, "math"], ["rw", <BookOpen key="r" />, "rw_long"], ["both", <Layers key="b" />, "both"]] as const).map(([k, ic, l]) => (
                <button key={k} type="button" aria-pressed={c.sub === k} onClick={() => upd({ sub: k })}
                  className={cn("flex flex-col items-center gap-2 rounded-2xl border-2 p-5 font-display text-lg font-bold [&_svg]:size-8", c.sub === k ? "border-green bg-mint text-deep-ink" : "border-line bg-surface hover:border-green/50")}>
                  <span className="text-green-ink">{ic}</span>{t(l)}{c.sub === k && <CheckCircle2 className="!size-5 text-green-ink" />}
                </button>
              ))}
              {c.sub === "both" && <p className="col-span-full text-sm text-ink-2">{t("ap_both_d")}</p>}
            </CardContent>
          </Card>
          <Card className="min-w-0">
            <CardHeader><CardTitle>2. {t("ap_skills")}</CardTitle><p className="text-sm text-ink-2">{t("ap_skills_d")}</p></CardHeader>
            <CardContent className={cn("grid gap-5", subs.length > 1 && "md:grid-cols-2")}>
              {subs.map((s) => (
                <div key={s} className="min-w-0">
                  <b className={cn("text-sm", s === "math" ? "text-green-ink" : "text-purple-ink")}>{t(s === "math" ? "math" : "rw_long")} <span className="font-normal text-ink-2">({t("ap_sel", { n: c.skills.filter((k) => SKILL[k]?.sub === s).length })})</span></b>
                  <div className="mt-2 grid gap-3">
                    {DOMAINS[s].map((d) => (
                      <fieldset key={d.id} className="min-w-0"><legend className="mb-1 text-xs font-bold uppercase tracking-wide text-ink-2">{t("d_" + d.id)}</legend>
                        <div className="grid gap-1">{d.skills.map((k) => (
                          <label key={k.id} className={cn("flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-canvas", !inBank[k.id] && "opacity-60")}>
                            <Checkbox checked={c.skills.includes(k.id)} onCheckedChange={() => toggleSkill(k.id)} /><span className="min-w-0 flex-1">{k.name}</span><small className="text-xs text-ink-2">{inBank[k.id] || 0}</small>
                          </label>))}</div>
                      </fieldset>))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            <Card className="min-w-0"><CardHeader><CardTitle>3. {t("ap_diff")}</CardTitle></CardHeader><CardContent className="flex flex-wrap gap-2">
              {(["e", "m", "h"] as Difficulty[]).map((d) => <Chip key={d} on={c.diff.includes(d)} onClick={() => toggleDiff(d)}>{t("diff_" + d)}</Chip>)}
              {!c.diff.length && <p className="w-full text-xs text-ink-2">{t("ap_diff_any")}</p>}
            </CardContent></Card>
            <Card className="min-w-0"><CardHeader><CardTitle>4. {t("ap_count")}</CardTitle></CardHeader><CardContent className="flex flex-wrap items-center gap-2">
              {COUNTS.map((n) => <Chip key={n} on={!custom && c.n === n} onClick={() => { setCustom(false); upd({ n }); }}>{n}</Chip>)}
              <Chip on={custom} onClick={() => setCustom(true)}>{t("ap_custom")}</Chip>
              {custom && <Input type="number" min={1} max={50} value={c.n} aria-label={t("ap_count")} className="w-24" onChange={(e) => upd({ n: Math.max(1, Math.min(50, Number(e.target.value) || 1)) })} />}
            </CardContent></Card>
            <Card className="min-w-0"><CardHeader><CardTitle>5. {t("ap_dur")}</CardTitle></CardHeader><CardContent>
              <Select value={String(c.min)} onValueChange={(v) => upd({ min: Number(v) })}><SelectTrigger aria-label={t("ap_dur")}><SelectValue /></SelectTrigger>
                <SelectContent>{[0, 15, 30, 45, 60].map((m) => <SelectItem key={m} value={String(m)}>{m ? t("h_only", { m }) : t("ap_untimed")}</SelectItem>)}</SelectContent></Select>
            </CardContent></Card>
            <Card className="min-w-0"><CardHeader><CardTitle>6. {t("ap_lang")}</CardTitle></CardHeader><CardContent className="flex flex-wrap gap-2">
              {(["en", "ru", "uz"] as Lang[]).map((l) => <Chip key={l} on={c.lang === l} onClick={() => upd({ lang: l })}>{l === "en" ? "English" : l === "ru" ? "Русский" : "O‘zbekcha"}</Chip>)}
              <p className="w-full text-xs text-ink-2">{t("ap_lang_d")}</p>
            </CardContent></Card>
            <Card className="min-w-0"><CardHeader><CardTitle>7. {t("ap_mode")}</CardTitle></CardHeader><CardContent className="grid grid-cols-3 gap-2 max-sm:grid-cols-1">
              {(["guided", "balanced", "indep"] as const).map((m) => <Chip key={m} on={c.mode === m} onClick={() => upd({ mode: m })} className="text-center">{t("ap_m_" + m)}<small className="block text-[11px] font-normal text-ink-2">{t("ap_m_" + m + "_d")}</small></Chip>)}
            </CardContent></Card>
            <Card className="min-w-0"><CardHeader><CardTitle>8. {t("ap_hints")}</CardTitle></CardHeader><CardContent>
              <Select value={c.hints} onValueChange={(v) => upd({ hints: v as AiCfg["hints"] })}><SelectTrigger aria-label={t("ap_hints")}><SelectValue /></SelectTrigger>
                <SelectContent>{(["need", "wrong", "off"] as const).map((h) => <SelectItem key={h} value={h}>{t("ap_h_" + h)}</SelectItem>)}</SelectContent></Select>
            </CardContent></Card>
            <Card className="min-w-0 md:col-span-2"><CardHeader><CardTitle>9. {t("calc")}</CardTitle></CardHeader><CardContent>
              <label className="flex cursor-pointer items-center justify-between gap-3 text-sm"><span>{t("ap_calc_d")}</span><Switch checked={c.calc} disabled={c.sub === "rw"} onCheckedChange={(v) => upd({ calc: v })} aria-label={t("calc")} /></label>
              {c.sub === "rw" && <p className="mt-1 text-xs text-ink-2">{t("ec_no_tools")}</p>}
            </CardContent></Card>
          </div>
        </div>

        <Card className="min-w-0 border-green/40 xl:sticky xl:top-[88px]">
          <CardHeader><CardTitle>{t("ap_summary")}</CardTitle></CardHeader>
          <CardContent className="grid gap-2 text-sm">
            {[["ap_subject", t(c.sub === "math" ? "math" : c.sub === "rw" ? "rw_long" : "both")], ...subs.map((s) => [t(s === "math" ? "math" : "rw_long"), skillNames(s)]),
              ["ap_diff", c.diff.length ? c.diff.map((d) => t("diff_" + d)).join(", ") : t("ap_any")], ["ap_count", String(plan.ids.length)],
              ["ap_dur", c.min ? t("h_only", { m: c.min }) : t("ap_untimed")], ["ap_lang", c.lang.toUpperCase()], ["ap_mode", t("ap_m_" + c.mode)],
              ["ap_hints", t("ap_h_" + c.hints)], ["calc", c.calc && c.sub !== "rw" ? t("ap_on") : t("ap_off")]].map(([k, v], i) => (
              <div key={i} className="grid grid-cols-[110px_minmax(0,1fr)] gap-2"><span className="text-ink-2">{k.startsWith("ap_") || k === "calc" ? t(k) : k}</span><b className="min-w-0 break-words">{v}</b></div>
            ))}
            <div className="mt-2 rounded-xl bg-canvas p-3">
              <b className="text-xs uppercase tracking-wide text-ink-2">{t("ap_dist")}</b>
              <p className="mt-1">{subs.map((s) => `${t(s === "math" ? "math" : "rw_long")}: ${plan.dist[s] || 0}`).join(" · ")}</p>
              <p className="text-ink-2">{(["e", "m", "h"] as Difficulty[]).filter((d) => plan.dist["d_" + d]).map((d) => `${t("diff_" + d)}: ${plan.dist["d_" + d]}`).join(" · ") || "—"}</p>
            </div>
            {plan.ids.length < c.n && <p className="flex items-start gap-2 rounded-xl border border-warn-line bg-warn-bg p-3 text-xs"><Info className="mt-0.5 size-4 shrink-0 text-gold" />{plan.ids.length ? t("ap_short", { a: plan.ids.length, n: c.n }) : t("ap_none")}</p>}
            <Button size="lg" className="mt-2" disabled={!plan.ids.length} onClick={start}><Play />{t("ap_start")}<ArrowRight /></Button>
            <p className="text-xs text-ink-2">{t("ap_note")}</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
