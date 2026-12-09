/* W-S38 Profile */
import { useState } from "react";
import { toast } from "sonner";
import { AtSign, Award, BarChart3, CheckCircle2, ClipboardList, Crown, Eye, Flame, Globe, Pencil, Shield, Target, User, Video } from "lucide-react";
import { bySub, okNick, pct, secEst, type LessonState, type Privacy, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { IconBox, PageHeader, StatCard, SubjectIcon } from "@/components/common";
import { Bar, Grid } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export const privacy = (): Privacy => Object.assign({ show: true, prog: true, streak: true }, kv.get<Partial<Privacy>>("privacy", {}));
export const nickOf = (name: string, nick?: string) => nick || name.toLowerCase().replace(/[^a-z0-9]+/g, "_").slice(0, 20) || "learner";

export default function Profile() {
  const { t } = useT();
  useTitle(t("pf_t"));
  const E = useEngine();
  const u = E.user(), st = E.setup(), be = E.bestEstimate(), sk = E.streak(), atts = E.allAttempts(), p = privacy(), bs = bySub(atts);
  const lc = Object.values(kv.get<Record<string, LessonState>>("les", {})).filter((x) => x.done).length;
  const nm = u.name || t("student"), nick = nickOf(nm, u.nick), ini = (nm.trim()[0] || "S").toUpperCase();
  const prac = atts.filter((a) => a.src !== "diag").length, ad = E.activeDays(), mk = E.mockResults().length;
  const ach: [string, JSX.Element, number, number][] = [["ach_a1", <Award />, ad, 7], ["ach_a2", <Flame />, sk, 7], ["ach_a3", <Target />, prac, 100], ["ach_a4", <ClipboardList />, mk, 1]];
  const [edit, setEdit] = useState(false), [fn, setFn] = useState(""), [fk, setFk] = useState(""), [err, setErr] = useState("");
  const streakTxt = sk === 1 ? t("streak_1") : t("streak_n", { n: sk });
  const setPv = (k: keyof Privacy, v: boolean) => kv.set("privacy", { ...privacy(), [k]: v });

  return (
    <>
      <PageHeader title={t("pf_t")} sub={t("pf_s")} />
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 gap-4">
          <Card className="p-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="grid size-20 shrink-0 place-items-center rounded-full bg-green font-display text-3xl font-extrabold text-white">{ini}</div>
              <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2.5"><h2 className="font-display text-2xl font-extrabold">{nm}</h2><Badge>{t("student")}</Badge></div>
                <p className="text-ink-2">@{nick} · {t("learner")}</p></div>
              <Button variant="outline" size="sm" onClick={() => { setFn(u.name || ""); setFk(u.nick || nick); setErr(""); setEdit(true); }}><Pencil />{t("edit_pf")}</Button>
            </div>
            <Grid cols={4} className="mt-5">
              <StatCard icon={<Target />} label={t("k_target")} value={st.target || "–"} />
              <StatCard icon={<Crown />} label={t("best_est")} value={be ? be.v : "–"} sub={t("est_unoff")} />
              <StatCard tone="warm" icon={<Flame />} label={t("study_streak")} value={<span className="text-[24px]">{streakTxt}</span>} />
              <StatCard icon={<Video />} label={t("les_comp")} value={lc} />
            </Grid>
          </Card>
          <Card><CardHeader><CardTitle>{t("prog_ov")}</CardTitle></CardHeader>
            <CardContent><Grid>{(["math", "rw"] as Subject[]).map((s) => { const x = bs[s]; return (
              <div key={s} className="rounded-xl border border-line p-4">
                <div className="flex items-center gap-3"><IconBox size="sm" tone={s === "math" ? "green" : "purple"}><SubjectIcon sub={s} /></IconBox><b className="flex-1">{t(s === "math" ? "math" : "rw_long")}</b>
                  <span className="font-display text-lg font-extrabold">{x ? <>{secEst(x.acc)} <small className="text-ink-2">/ 800</small></> : "–"}</span></div>
                <Bar className="mt-2.5" value={x?.acc} tone={s === "math" ? "green" : "purple"} />
                <p className="mt-1.5 text-xs text-ink-2">{x ? t("mast_p", { p: pct(x.acc), n: x.n }) : t("no_data")}</p>
              </div>); })}</Grid></CardContent></Card>
          <Card><CardHeader><CardTitle>{t("achievements")}</CardTitle></CardHeader>
            <CardContent><Grid>{ach.map(([k, ic, v, g]) => { const ok = v >= g; return (
              <div key={k} className={cn("flex items-start gap-3 rounded-xl border p-4", ok ? "border-warn-line bg-[#FFF8EC]" : "border-line")}>
                <IconBox tone={ok ? "warn" : "green"}>{ic}</IconBox>
                <div className="min-w-0 flex-1"><b>{t(k)}</b><small className="block text-ink-2">{t(k + "d")}</small>
                  {!ok && <div className="mt-2 flex items-center gap-2"><Bar className="flex-1" value={v / g} tone="warn" /><b className="text-xs">{t("prog_x", { a: Math.min(v, g), b: g })}</b></div>}</div>
                {ok && <CheckCircle2 className="size-5 shrink-0 text-gold" />}
              </div>); })}</Grid></CardContent></Card>
        </div>
        <div className="grid min-w-0 gap-4">
          <Card><CardHeader><CardTitle><Eye />{t("pub_prev")}</CardTitle></CardHeader>
            <CardContent>
              {p.show ? <>
                <div className="flex items-center gap-3 rounded-xl bg-canvas p-3"><div className="grid size-11 place-items-center rounded-full bg-green font-display font-extrabold text-white">{ini}</div><div><b>@{nick}</b><small className="block text-ink-2">{t("learner")}</small></div></div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {p.prog && <><Badge><Target />{t("target_t")}: {st.target || "–"}</Badge><Badge><Crown />{t("est_s")}: {be ? be.v : "–"}</Badge></>}
                  {p.streak && <Badge variant="warn"><Flame />{streakTxt}</Badge>}
                </div></> : <p className="text-sm text-ink-2">{t("hidden_pf")}</p>}
              <p className="mt-3 text-xs text-ink-2">{t("pub_note")}</p>
            </CardContent></Card>
          <Card><CardHeader><CardTitle><Shield />{t("privacy")}</CardTitle></CardHeader>
            <CardContent className="grid gap-1">{([["show", "pv1", <Globe />], ["prog", "pv2", <BarChart3 />], ["streak", "pv3", <Flame />]] as const).map(([k, l, ic]) => (
              <label key={k} className="flex cursor-pointer items-center gap-3 rounded-lg py-2 text-sm [&>svg]:size-[18px] [&>svg]:text-green">{ic}<span className="flex-1">{t(l)}</span>
                <Switch checked={p[k]} disabled={k !== "show" && !p.show} onCheckedChange={(v) => setPv(k, v)} /></label>))}</CardContent></Card>
        </div>
      </div>
      <Dialog open={edit} onOpenChange={setEdit}>
        <DialogContent>
          <form noValidate onSubmit={(e) => { e.preventDefault(); const k = fk.trim(); if (!okNick(k)) { setErr(t("nick_err")); return; }
            kv.set("user", { ...E.user(), name: fn.trim().slice(0, 60), nick: k }); setEdit(false); toast.success(t("saved_t")); }}>
            <DialogHeader><DialogTitle>{t("edit_pf")}</DialogTitle></DialogHeader>
            <div className="mt-4 grid gap-1.5"><Label htmlFor="en">{t("full_name")}</Label>
              <div className="relative"><User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input id="en" className="pl-9" autoComplete="name" maxLength={60} value={fn} onChange={(e) => setFn(e.target.value)} /></div></div>
            <div className="mt-3 grid gap-1.5"><Label htmlFor="ek">{t("nickname")}</Label>
              <div className="relative"><AtSign className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" /><Input id="ek" className="pl-9" autoComplete="nickname" maxLength={20} aria-invalid={!!err} aria-describedby="ek-h ek-e" value={fk} onChange={(e) => { setFk(e.target.value); setErr(""); }} /></div>
              <p id="ek-h" className="text-xs text-ink-2">{t("nick_tip")}</p><p id="ek-e" role="alert" className="text-sm font-semibold text-err">{err}</p></div>
            <DialogFooter className="mt-4"><Button type="button" variant="outline" onClick={() => setEdit(false)}>{t("cancel")}</Button><Button type="submit">{t("save_ch")}</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
