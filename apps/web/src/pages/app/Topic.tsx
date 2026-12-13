/* W-S16 Topic detail */
import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRight, Calendar, Check, CheckCircle2, Clock, Download, FileText, HelpCircle, Info, Play, Video } from "lucide-react";
import { LESSONS, OBJECTIVES, pct, questions, SKILL } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { IconBox, Note, PageHeader } from "@/components/common";
import { Bar, Crumbs, LinkRow } from "@/components/kit";
import { Ring } from "@/components/charts";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, UTabsList, UTabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Topic() {
  const { skill } = useParams();
  const [sp, setSp] = useSearchParams();
  const S = SKILL[skill || ""] || SKILL.a1;
  const { t, l3 } = useT();
  useTitle(S.name);
  const E = useEngine();
  const tab = sp.get("tab") || "ov";
  const [sumOpen, setSumOpen] = useState(false);
  useEffect(() => { E.viewed({ type: "skill", id: S.id }); }, [S.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const ls = LESSONS.filter((l) => l.skill === S.id), av = ls.filter((l) => !l.soon);
  const qs = questions((q) => q.skill === S.id), m = E.skillMastery()[S.id];
  const done = av.filter((l) => E.lessonState(l.id).done).length;
  const next = av.find((l) => !E.lessonState(l.id).done) || av[0];
  const tot = av.reduce((a, l) => a + (l.dur || 0), 0);
  const fmtD = (s: number) => t("dur_n", { m: Math.floor(s / 60), s: s % 60 });
  const sumLesson = ls.find((l) => !l.soon && (l.slides?.length || 0) > 3);
  const obj = OBJECTIVES[S.id] || [{ en: t("obj_gen1", { s: S.name }), ru: t("obj_gen1", { s: S.name }), uz: t("obj_gen1", { s: S.name }) }, { en: t("obj_gen2"), ru: t("obj_gen2"), uz: t("obj_gen2") }];
  const subTo = `/learn/${S.sub}`;
  const cnt = (f: string) => qs.filter((q) => q.difficulty === f).length;

  return (
    <>
      <Crumbs items={[{ to: "/learn", label: t("lc_t") }, { to: subTo, label: t(S.sub === "math" ? "math" : "rw_long") }, { to: `${subTo}#${S.dom}`, label: t("d_" + S.dom) }, { label: S.name }]} />
      <PageHeader title={S.name} sub={t("tp_s")} />
      <Tabs value={tab} onValueChange={(v) => setSp({ tab: v }, { replace: true })}>
        <UTabsList>
          <UTabsTrigger value="ov">{t("overview")}</UTabsTrigger>
          <UTabsTrigger value="ls">{t("lessons_t", { n: ls.length })}</UTabsTrigger>
          <UTabsTrigger value="pr">{t("practice_t", { n: qs.length })}</UTabsTrigger>
          <UTabsTrigger value="nt">{t("notes")}</UTabsTrigger>
          <UTabsTrigger value="rs">{t("resources")}</UTabsTrigger>
        </UTabsList>
        <TabsContent value="ov" className="mt-5 grid gap-4">
          <Card className="p-6">
            <div className="grid items-center gap-6 md:grid-cols-2">
              {next ? (
                <Link to={`/lesson/${next.id}`} aria-label={t("start_lesson")} className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl bg-deep text-white">
                  <MathText text={next.slides![0].eq[0]} className="font-display text-2xl font-bold opacity-90" />
                  <span className="absolute bottom-4 right-4 grid size-14 place-items-center rounded-full bg-green shadow-lift [&_svg]:size-6"><Play fill="currentColor" /></span>
                </Link>
              ) : (
                <div className="grid aspect-video place-content-center justify-items-center gap-2 rounded-2xl bg-mint text-green-ink"><Video className="size-8" /><small className="font-semibold">{t("coming")}</small></div>
              )}
              <div><h2 className="font-display text-lg font-bold">{t("learn_what")}</h2>
                <ul className="mt-3 grid gap-2.5">{obj.map((o, i) => <li key={i} className="flex gap-2.5 text-sm"><CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-green-ink" />{l3(o)}</li>)}</ul></div>
            </div>
            <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2 xl:grid-cols-4">
              {[[<Video />, av.length, "vid_lessons"], [<HelpCircle />, qs.length, "prac_qs"], [<Clock />, tot ? fmtD(tot) : "–", "tot_dur"]].map(([ic, v, k]) => (
                <div key={k as string} className="flex items-center gap-3"><IconBox>{ic}</IconBox><div><b className="text-lg">{v}</b><div className="text-xs text-ink-2">{t(k as string)}</div></div></div>))}
              <div className="flex items-center gap-3"><Ring value={m.acc || 0} size={48} label={m.n ? pct(m.acc) : "–"} /><div className="text-xs text-ink-2">{t("your_mastery")}</div></div>
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="font-display text-lg font-bold">{t("your_prog")}</h2>
            {av.length ? <><div className="mt-3 flex items-center gap-3"><Bar className="flex-1" value={done / av.length} /><b>{Math.round((done / av.length) * 100)}%</b></div>
              <p className="mt-1.5 text-sm text-ink-2">{t("les_done", { c: done, n: av.length })}</p></> : <Note className="mt-3">{t("les_soon")}</Note>}
            <div className="mt-5 flex flex-wrap justify-between gap-3">
              <Button variant="outline" onClick={() => { E.addToPlan({ sub: S.sub, skill: S.id, min: 20 }); toast.success(t("added_plan")); }}><Calendar />{t("add_plan")}</Button>
              {next ? <Button asChild><Link to={`/lesson/${next.id}`}>{t(done || E.lessonState(next.id).pos ? "cont_lesson" : "start_lesson")}<ArrowRight /></Link></Button>
                : <Button asChild><Link to={`/practice?skill=${S.id}`}>{t("start_prac")}<ArrowRight /></Link></Button>}
            </div>
          </Card>
        </TabsContent>
        <TabsContent value="ls" className="mt-5">
          <Card className="divide-y divide-line">
            {ls.length ? ls.map((l) => { const st = E.lessonState(l.id); return (
              <div key={l.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <IconBox size="sm">{st.done ? <Check /> : <b className="text-sm">{l.n}</b>}</IconBox>
                <div className="min-w-0 flex-1"><b>{l3(l.title)}</b><small className="block text-ink-2">{l.soon ? t("coming") : `${fmtD(l.dur || 0)} · ${t("lv_" + l.level)}${st.done ? " · " + t("done") : st.pos ? " · " + t("pg_ip") : ""}`}</small></div>
                {l.soon ? <Badge variant="muted">{t("coming")}</Badge> : <Button size="sm" variant="outline" asChild><Link to={`/lesson/${l.id}`}>{t(st.pos && !st.done ? "resume" : "start_btn")}</Link></Button>}
              </div>); }) : <p className="p-5 text-sm text-ink-2">{t("les_soon")}</p>}
          </Card>
        </TabsContent>
        <TabsContent value="pr" className="mt-5">
          <Card className="p-6">{qs.length ? <><p>{t("prac_intro", { n: qs.length, e: cnt("e"), m: cnt("m"), h: cnt("h") })}</p>
            <Button className="mt-4" asChild><Link to={`/practice?skill=${S.id}`}>{t("start_prac")}<ArrowRight /></Link></Button></> : <p className="text-ink-2">{t("no_q_skill")}</p>}</Card>
        </TabsContent>
        <TabsContent value="nt" className="mt-5"><Notes id={S.id} /></TabsContent>
        <TabsContent value="rs" className="mt-5">
          <Card className="grid gap-2.5 p-5">
            {sumLesson && <LinkRow icon={<FileText />} title={t("summary")} onClick={() => setSumOpen(true)} />}
            <div aria-disabled className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-sm opacity-60"><Download className="size-[18px] text-green-ink" /><span><b className="block">{t("worksheet")}</b><small className="text-ink-2">{t("coming")}</small></span></div>
          </Card>
        </TabsContent>
      </Tabs>
      <Dialog open={sumOpen} onOpenChange={setSumOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("summary")}</DialogTitle></DialogHeader>
          <ul className="grid gap-2.5">{sumLesson?.slides?.map((s, i) => <li key={i} className="flex gap-2.5 text-sm"><CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-green-ink" />{l3(s.cap)}</li>)}</ul>
          <DialogFooter><Button onClick={() => setSumOpen(false)}>{t("close")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Notes({ id }: { id: string }) {
  const { t } = useT();
  const [v, setV] = useState(() => kv.get<Record<string, string>>("notes", {})[id] || "");
  const [saved, setSaved] = useState(false);
  const h = useRef<ReturnType<typeof setTimeout>>();
  return (
    <Card className="p-5">
      <Label htmlFor="nta">{t("notes")}</Label>
      <Textarea id="nta" className="mt-2 min-h-[200px]" placeholder={t("notes_ph")} value={v}
        onChange={(e) => { const x = e.target.value; setV(x); setSaved(false); clearTimeout(h.current);
          h.current = setTimeout(() => { const n = kv.get<Record<string, string>>("notes", {}); n[id] = x; kv.set("notes", n); setSaved(true); }, 400); }} />
      <p className="mt-1.5 flex items-center gap-1 text-xs text-ink-2" aria-live="polite">{saved && <><Info className="size-3.5" />{t("saved_t")}</>}</p>
    </Card>
  );
}
