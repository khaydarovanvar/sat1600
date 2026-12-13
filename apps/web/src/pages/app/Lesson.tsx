/* W-S17 Lesson player: an animated step-by-step walkthrough with captions and transcript. */
import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { Bookmark, Calendar, Captions, Check, Download, Expand, Pause, Play, Plus, Target } from "lucide-react";
import { fmtClock, LES, LESSONS, SKILL, type Lang } from "@sat1600/shared";
import { useInterval, useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { Mascot, Note } from "@/components/common";
import { Crumbs, LinkRow } from "@/components/kit";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, UTabsList, UTabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function Lesson() {
  const { id } = useParams();
  let L = LES[id || ""] || LES["a1-2"];
  if (L.soon) L = LES["a1-1"];
  return <Player key={L.id} lid={L.id} />;
}

function Player({ lid }: { lid: string }) {
  const L = LES[lid], S = SKILL[L.skill], slides = L.slides!, dur = L.dur || 1;
  const all = LESSONS.filter((l) => l.skill === L.skill);
  const { t, l3, lang: uiLang } = useT();
  useTitle(l3(L.title));
  const E = useEngine();
  const [pos, setPos] = useState(() => Math.min(E.lessonState(L.id).pos || 0, dur - 0.01));
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [cc, setCc] = useState(true);
  const [capLang, setCapLang] = useState<Lang>(() => { const c = E.setup().contentLang as Lang | undefined; return c && ["en", "ru", "uz"].includes(c) ? c : uiLang; });
  const posRef = useRef(pos); posRef.current = pos;
  const watched = useRef(0);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => { E.viewed({ type: "lesson", id: L.id }); }, [L.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const save = useCallback((done?: boolean) => E.setLesson(L.id, { pos: Math.round(posRef.current), done: done || E.lessonState(L.id).done }), [E, L.id]);
  useEffect(() => () => { save(); E.logMinutes(watched.current / 60); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Animation loop
  useEffect(() => {
    if (!playing) return;
    let last = performance.now(), raf = 0;
    const loop = (now: number) => {
      const dt = (now - last) / 1000; last = now; watched.current += dt;
      const p = posRef.current + dt * rate;
      if (p >= dur) { setPos(dur); posRef.current = dur; setPlaying(false); save(true); return; }
      setPos(p); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, rate, dur, save]);
  useInterval(() => save(), playing ? 2000 : null);

  const starts: number[] = []; slides.reduce((a, s) => { starts.push(a); return a + s.d; }, 0);
  let idx = 0; starts.forEach((s, k) => { if (pos >= s) idx = k; });
  const sl = slides[idx];
  const cap = (c: (typeof slides)[number]["cap"]) => c[capLang] || c.en;
  const toggle = () => { if (playing) { setPlaying(false); save(); } else { if (pos >= dur) setPos(0); setPlaying(true); } };
  const seek = (p: number) => { setPos(Math.max(0, Math.min(dur, p))); };
  const done = E.lessonState(L.id).done, bm = E.isBookmarked("lesson", L.id);
  const ts = kv.get<Record<string, { s: number; i: number }[]>>("ts", {})[L.id] || [];

  return (
    <>
      <Crumbs items={[{ to: "/learn", label: t("lc_t") }, { to: `/learn/${S.sub}`, label: t(S.sub === "math" ? "math" : "rw_long") }, { to: `/learn/${S.sub}#${S.dom}`, label: t("d_" + S.dom) }, { to: `/topic/${S.id}`, label: S.name }, { label: l3(L.title) }]} />
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid min-w-0 gap-4">
          <div ref={playerRef} className="overflow-hidden rounded-2xl bg-deep text-white shadow-card">
            <div role="button" tabIndex={0} aria-label={t(playing ? "pause_v" : "play")} onClick={toggle}
              onKeyDown={(e) => { if (e.key === " " || e.key === "k") { e.preventDefault(); toggle(); } if (e.key === "ArrowRight") seek(pos + 5); if (e.key === "ArrowLeft") seek(pos - 5); }}
              className="relative grid min-h-[300px] cursor-pointer grid-cols-[1fr_auto] items-center gap-4 bg-[radial-gradient(circle_at_30%_20%,#0B5A3D,#06452F)] p-8 outline-none focus-visible:ring-4 focus-visible:ring-soft max-sm:min-h-[240px] max-sm:grid-cols-1 max-sm:p-5">
              <div className="min-w-0">
                <h2 className="font-display text-xl font-bold text-[#BDE3CB]">{sl.h ? l3(sl.h) : l3(slides[0].h || L.title)}</h2>
                <div className="mt-4 grid gap-2" aria-live="polite">
                  {sl.eq.map((e, k) => <MathText key={idx + "-" + k} text={e} className={cn("block animate-eq-in rounded-lg px-3 py-1.5 font-display text-[clamp(20px,2.6vw,30px)] font-bold", sl.hi === k && "bg-white/10 text-[#8FE0B0]")} />)}
                </div>
              </div>
              <Mascot name="pencil" className="h-[200px] w-auto max-sm:hidden" />
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-4 py-3">
              <Button variant="dark" size="icon-sm" aria-label={t(playing ? "pause_v" : "play")} onClick={toggle}>{playing ? <Pause /> : <Play />}</Button>
              <span className="w-[92px] shrink-0 text-sm tabular-nums">{fmtClock(pos)} / {fmtClock(dur)}</span>
              <input type="range" aria-label={t("seek")} min={0} max={100} step={0.5} value={(pos / dur) * 100}
                onChange={(e) => seek((+e.target.value / 100) * dur)} onMouseUp={() => save()} onKeyUp={() => save()}
                className="min-w-[120px] flex-1 accent-soft" />
              <Button variant="dark" size="icon-sm" aria-label={t("captions")} aria-pressed={cc} onClick={() => setCc(!cc)} className={cn(!cc && "opacity-50")}><Captions /></Button>
              <Button variant="dark" size="sm" aria-label={t("speed")} onClick={() => { const r = [1, 1.25, 1.5, 2]; setRate(r[(r.indexOf(rate) + 1) % r.length]); }}>{rate}×</Button>
              <Button variant="dark" size="icon-sm" aria-label={t("fullscreen")} onClick={() => { if (document.fullscreenElement) document.exitFullscreen(); else playerRef.current?.requestFullscreen?.(); }}><Expand /></Button>
            </div>
            {cc && <p className="border-t border-white/10 px-5 py-3 text-[15px]" aria-live="polite">{cap(sl.cap)}</p>}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold">{l3(L.title)}</h1>
            <p className="mt-1.5 text-ink-2">{L.desc ? l3(L.desc) : S.name}</p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <Button size="sm" variant="outline" aria-pressed={bm} onClick={() => E.toggleBookmark("lesson", L.id)}><Bookmark className={cn(bm && "fill-green text-green-ink")} />{t(bm ? "saved_l" : "save")}</Button>
              <Button size="sm" variant="outline" onClick={() => { E.addToPlan({ sub: S.sub, skill: S.id, les: L.id, min: Math.max(5, Math.round(dur / 60)) }); toast.success(t("added_plan")); }}><Calendar />{t("add_plan")}</Button>
              <span className="flex-1" />
              <Button size="sm" variant={done ? "secondary" : "default"} onClick={() => E.setLesson(L.id, { pos: Math.round(pos), done: !done })}>{t(done ? "is_done" : "mark_done")}<Check /></Button>
            </div>
          </div>
          <Card>
            <Tabs defaultValue="tr">
              <div className="px-3"><UTabsList><UTabsTrigger value="tr">{t("transcript")}</UTabsTrigger><UTabsTrigger value="ts">{t("ts_list")}</UTabsTrigger></UTabsList></div>
              <TabsContent value="tr" className="p-4">
                <ol className="grid gap-1">{slides.map((s, i) => (
                  <li key={i}><button type="button" onClick={() => { seek(starts[i]); setTimeout(() => save(), 0); }}
                    className={cn("flex w-full gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-mint", i === idx && "bg-mint font-semibold")}>
                    <span className="w-11 shrink-0 tabular-nums text-green-ink">{fmtClock(starts[i])}</span><span>{cap(s.cap)}</span></button></li>))}</ol>
              </TabsContent>
              <TabsContent value="ts" className="p-4">
                <Button size="sm" variant="outline" onClick={() => { const a = kv.get<Record<string, { s: number; i: number }[]>>("ts", {}); a[L.id] = [...(a[L.id] || []), { s: Math.floor(pos), i: idx }]; kv.set("ts", a); }}><Plus />{t("ts_add")}</Button>
                {ts.length ? <ol className="mt-3 grid gap-1">{ts.map((x, i) => (
                  <li key={i}><button type="button" onClick={() => seek(x.s)} className="flex w-full gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-mint">
                    <span className="w-11 shrink-0 tabular-nums text-green-ink">{fmtClock(x.s)}</span><span>{cap(slides[x.i].cap)}</span></button></li>))}</ol>
                  : <p className="mt-2.5 text-sm text-ink-2">{t("ts_none")}</p>}
              </TabsContent>
            </Tabs>
          </Card>
        </div>
        <div className="grid min-w-0 gap-4">
          <Card><CardHeader><CardTitle>{t("les_content")}</CardTitle></CardHeader>
            <CardContent><ol className="grid gap-1">{all.map((l) => { const s = E.lessonState(l.id), cur = l.id === L.id;
              const inner = <><span className={cn("grid size-7 shrink-0 place-items-center rounded-full border text-xs font-bold", s.done ? "border-green bg-green text-white" : "border-line-2")}>{s.done ? <Check className="size-3.5" /> : l.n}</span>
                <span className="min-w-0"><span className="block">{l3(l.title)}</span><small className="text-ink-2">{l.soon ? t("coming") : fmtClock(l.dur || 0)}</small></span></>;
              return <li key={l.id}>{l.soon ? <span className="flex gap-2.5 rounded-lg px-2 py-2 text-sm opacity-60">{inner}</span>
                : <Link to={`/lesson/${l.id}`} aria-current={cur ? "page" : undefined} className={cn("flex gap-2.5 rounded-lg px-2 py-2 text-sm hover:bg-mint", cur && "bg-mint font-semibold")}>{inner}</Link>}</li>; })}</ol></CardContent></Card>
          <Card><CardHeader><CardTitle>{t("captions")}</CardTitle></CardHeader>
            <CardContent><Label htmlFor="cl" className="text-xs">{t("cap_lang")}</Label>
              <Select value={capLang} onValueChange={(v) => setCapLang(v as Lang)}><SelectTrigger id="cl" className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="ru">Русский</SelectItem><SelectItem value="uz">Oʻzbekcha</SelectItem></SelectContent></Select></CardContent></Card>
          <Card><CardHeader><CardTitle>{t("resources")}</CardTitle></CardHeader>
            <CardContent className="grid gap-2">
              <LinkRow to={`/practice?skill=${S.id}`} icon={<Target />} title={t("practice_link")} />
              <div className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-sm opacity-60"><Download className="size-[18px] text-green-ink" /><span><b className="block">{t("worksheet")}</b><small className="text-ink-2">{t("coming")}</small></span></div>
            </CardContent></Card>
          <Note className="text-xs">{t("slide_note")}</Note>
        </div>
      </div>
    </>
  );
}
