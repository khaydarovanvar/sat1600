/* IELTS Practice Center: practise by skill and question type. Every count and score comes from the real sets and the student's attempts. */
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { BookOpen, CheckSquare, Headphones, ListChecks, Mic, PenLine, Play, Rows3, SquareStack, TextCursorInput } from "lucide-react";
import { fmtBand, IELTS_LISTENING, IELTS_READING, IELTS_SPEAKING, IELTS_SETS, IELTS_WRITING, anyBand, ieltsState, markSet, type IeltsSet, type IeltsSkill, type IQType } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { EmptyState, IconBox, Note } from "@/components/common";
import { Bar } from "@/components/kit";
import { IeltsHero } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const SKILLS: { k: IeltsSkill; icon: JSX.Element }[] = [
  { k: "listening", icon: <Headphones /> }, { k: "reading", icon: <BookOpen /> }, { k: "writing", icon: <PenLine /> }, { k: "speaking", icon: <Mic /> },
];
const TYPE_ICON: Record<IQType, JSX.Element> = { mc: <ListChecks />, tfng: <CheckSquare />, ynng: <CheckSquare />, heading: <Rows3 />, match: <SquareStack />, complete: <TextCursorInput /> };

export default function IeltsPractice() {
  const { t, date } = useT();
  useTitle(t("ie_pc_t"));
  const E = useEngine(), nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const skill = (SKILLS.some((s) => s.k === sp.get("skill")) ? sp.get("skill") : "listening") as IeltsSkill;
  const view = sp.get("view") === "sets" ? "sets" : "types";
  const st = ieltsState(E), module = st.setup.module || "academic";
  const [pick, setPick] = useState<null | { type: IQType; sets: IeltsSet[] }>(null);
  const setsFor = (k: "listening" | "reading"): IeltsSet[] => (k === "listening" ? IELTS_LISTENING : IELTS_READING.filter((r) => r.module === "both" || r.module === module));
  const go = (q: Record<string, string>) => setSp({ skill, view, ...q }, { replace: true });

  // Per question type: which sets have it, how many questions, and the student's best accuracy on that type.
  const types = (k: "listening" | "reading") => {
    const m = new Map<IQType, { sets: IeltsSet[]; n: number; best: number | null }>();
    for (const s of setsFor(k)) for (const g of s.groups) {
      const e = m.get(g.type) || { sets: [], n: 0, best: null };
      if (!e.sets.includes(s)) e.sets.push(s);
      e.n += g.qs.length; m.set(g.type, e);
    }
    for (const a of st.att.filter((x) => x.skill === k)) {
      const s = IELTS_SETS[a.set]; if (!s) continue;
      const rows = markSet(s, a.ans).rows;
      for (const [type, e] of m) {
        const r = rows.filter((x) => x.g.type === type); if (!r.length) continue;
        const acc = Math.round((r.filter((x) => x.ok).length / r.length) * 100);
        e.best = e.best == null ? acc : Math.max(e.best, acc);
      }
    }
    return [...m.entries()];
  };
  const last = [...st.att].reverse()[0];
  const next = (() => {
    const k = last?.skill || "listening";
    const tried = new Set(st.att.map((a) => a.set));
    return setsFor(k).find((s) => !tried.has(s.id)) || (last ? IELTS_SETS[last.set] : setsFor(k)[0]);
  })();
  const recent = [
    ...st.att.map((a) => ({ at: a.at, k: a.skill as IeltsSkill, title: IELTS_SETS[a.set]?.title || a.set, res: `${Math.round((a.correct / a.total) * 100)}%`, to: `/ielts/${a.skill}/${a.set}` })),
    ...(st.w || []).map((a) => ({ at: a.at, k: "writing" as IeltsSkill, title: IELTS_WRITING.find((w) => w.id === a.prompt)?.title || a.prompt, res: a.fb ? `${t("ie_band")} ${fmtBand(a.fb.overall)}` : "–", to: `/ielts/writing/${a.prompt}?a=${a.id}` })),
    ...(st.sp || []).map((a) => ({ at: a.at, k: "speaking" as IeltsSkill, title: IELTS_SPEAKING.find((c) => c.id === a.card)?.title || a.card, res: a.fb ? `${t("ie_band")} ${fmtBand(a.fb.overall)}` : "–", to: `/ielts/speaking/${a.card}?a=${a.id}` })),
  ].sort((x, y) => y.at - x.at).slice(0, 6);

  return (
    <div className="grid gap-5">
      <IeltsHero title={t("ie_pc_t")} sub={t("ie_pc_s")} mascot="ie-listen" />
      <div role="tablist" aria-label={t("ie_skills")} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SKILLS.map((s) => (
          <button key={s.k} role="tab" aria-selected={skill === s.k} onClick={() => setSp({ skill: s.k, view }, { replace: true })}
            className={cn("flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 font-bold [&_svg]:size-5", skill === s.k ? "border-green bg-green text-white" : "border-line bg-surface hover:border-green")}>
            {s.icon}{t("ie_sk_" + s.k)}
          </button>
        ))}
      </div>
      {next && (
        <Card className="flex flex-wrap items-center gap-4 border-green bg-mint/40 p-4">
          <IconBox tone="green" size="lg"><Play /></IconBox>
          <div className="min-w-0 flex-1"><b className="block text-[17px]">{last ? t("ie_pc_cont") : t("ie_pc_first")}</b>
            <span className="text-sm text-ink-2">{t("ie_sk_" + next.kind)} · {next.title} · {t("ie_n_q", { n: next.groups.reduce((n, g) => n + g.qs.length, 0) })}</span></div>
          <Button asChild><Link to={`/ielts/${next.kind}/${next.id}`}>{t("ie_continue")}</Link></Button>
        </Card>
      )}

      {skill === "listening" || skill === "reading" ? (
        <section aria-labelledby="bank">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 id="bank" className="text-lg font-bold">{t("ie_pc_bank", { s: t("ie_sk_" + skill) })}{skill === "reading" && <span className="text-sm font-normal text-ink-2"> · {t("ie_mod_" + module)}</span>}</h2>
            <div className="flex gap-1.5" role="group" aria-label={t("ie_pc_view")}>
              <Button size="sm" variant={view === "types" ? "default" : "outline"} aria-pressed={view === "types"} onClick={() => go({ view: "types" })}>{t("ie_pc_by_type")}</Button>
              <Button size="sm" variant={view === "sets" ? "default" : "outline"} aria-pressed={view === "sets"} onClick={() => go({ view: "sets" })}>{t("ie_pc_by_set")}</Button>
            </div>
          </div>
          {view === "types" ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {types(skill).map(([type, e]) => (
                <Card key={type} className="flex flex-col p-4">
                  <div className="flex items-start gap-3"><IconBox>{TYPE_ICON[type]}</IconBox>
                    <div className="min-w-0 flex-1"><b className="block text-[16px]">{t("ie_type_" + type)}</b>
                      <span className="text-sm text-ink-2">{t("ie_pc_sets", { n: e.sets.length })} · {t("ie_n_q", { n: e.n })}</span></div></div>
                  <p className="mt-2 flex-1 text-sm text-ink-2">{t("ie_type_" + type + "_d")}</p>
                  <div className="mt-2 text-sm">{e.best == null ? <span className="text-ink-2">{t("ie_not_tried")}</span> : <span>{t("ie_best")}: <b>{e.best}%</b></span>}</div>
                  <Button className="mt-3" onClick={() => (e.sets.length === 1 ? nav(`/ielts/${skill}/${e.sets[0].id}`) : setPick({ type, sets: e.sets }))}>{t("ie_pc_practice")}</Button>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {setsFor(skill).map((s) => {
                const mine = st.att.filter((a) => a.set === s.id), best = mine.reduce<number | null>((b, a) => Math.max(b ?? 0, Math.round((a.correct / a.total) * 100)), null);
                return (
                  <Card key={s.id} className="flex flex-wrap items-center gap-3 p-4">
                    <div className="min-w-0 flex-1"><b className="block">{s.title}</b>
                      <span className="text-sm text-ink-2">{s.kind === "listening" ? t("ie_part", { n: s.part }) : t("ie_mod_" + (s.module === "both" ? "academic" : s.module))} · {t("ie_n_min", { n: s.minutes })}</span></div>
                    {best != null && <Badge>{best}%</Badge>}
                    <Button size="sm" asChild><Link to={`/ielts/${s.kind}/${s.id}`}>{mine.length ? t("ie_try_again") : t("ie_start")}</Link></Button>
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      ) : skill === "writing" ? (
        <section className="grid gap-3 sm:grid-cols-2">
          {(["w1", "w2"] as const).map((k) => {
            const task = k === "w2" ? "w2" : module === "general" ? "w1g" : "w1a";
            const n = IELTS_WRITING.filter((w) => w.task === task).length, done = (st.w || []).filter((a) => a.task === task).length;
            return (
              <Card key={k} className="flex flex-col p-4">
                <div className="flex items-start gap-3"><IconBox><PenLine /></IconBox><div className="min-w-0 flex-1"><b className="block text-[16px]">{t("ie_w_" + task)}</b><span className="text-sm text-ink-2">{t("ie_pc_prompts", { n })} · {t("ie_pc_done", { n: done })}</span></div></div>
                <p className="mt-2 flex-1 text-sm text-ink-2">{t(task === "w2" ? "ie_w2_rule" : task === "w1g" ? "ie_w1g_rule" : "ie_w1a_rule")}</p>
                <Button asChild className="mt-3"><Link to="/ielts/writing">{t("ie_pc_open_ws")}</Link></Button>
              </Card>
            );
          })}
        </section>
      ) : (
        <section className="grid gap-3 sm:grid-cols-3">
          {([1, 2, 3] as const).map((p) => (
            <Card key={p} className="flex flex-col p-4">
              <div className="flex items-start gap-3"><IconBox><Mic /></IconBox><div className="min-w-0 flex-1"><b className="block text-[16px]">{t("ie_sp_part", { n: p })}</b><span className="text-sm text-ink-2">{t("ie_pc_cards", { n: IELTS_SPEAKING.filter((c) => c.part === p).length })}</span></div></div>
              <p className="mt-2 flex-1 text-sm text-ink-2">{t("ie_sp_p" + p + "_d")}</p>
              <Button asChild className="mt-3"><Link to="/ielts/speaking">{t("ie_pc_open_sp")}</Link></Button>
            </Card>
          ))}
        </section>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>{t("ie_pc_progress")}</CardTitle></CardHeader>
          <CardContent>
            <ul className="grid gap-3">
              {SKILLS.map((s) => { const b = anyBand(E, s.k); return (
                <li key={s.k} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 text-sm">
                  <span className="flex w-28 items-center gap-2 font-semibold [&_svg]:size-4 [&_svg]:text-green-ink">{s.icon}{t("ie_sk_" + s.k)}</span>
                  <Bar value={b == null ? 0 : b / 9} />
                  <b className="w-12 text-right">{fmtBand(b)}</b>
                </li>); })}
            </ul>
            <p className="mt-3 text-xs text-ink-2">{t("ie_pc_progress_d")}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>{t("ie_pc_recent")}</CardTitle></CardHeader>
          <CardContent>
            {!recent.length ? <EmptyState icon={<Play />} title={t("ie_recent_none")} desc={t("ie_recent_none_d")} /> : (
              <ul className="divide-y divide-line">
                {recent.map((r, i) => (
                  <li key={i} className="flex items-center gap-3 py-2 text-sm">
                    <span className="[&_svg]:size-4 [&_svg]:text-green-ink">{SKILLS.find((s) => s.k === r.k)!.icon}</span>
                    <Link to={r.to} className="min-w-0 flex-1 truncate font-semibold hover:underline">{t("ie_sk_" + r.k)} · {r.title}</Link>
                    <b>{r.res}</b><span className="text-xs text-ink-2">{date(r.at)}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
      <Note>{t("ie_sample_note")}</Note>

      <Dialog open={!!pick} onOpenChange={(o) => !o && setPick(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{pick ? t("ie_type_" + pick.type) : ""}</DialogTitle><DialogDescription>{t("ie_pc_pick")}</DialogDescription></DialogHeader>
          <ul className="grid gap-2">
            {pick?.sets.map((s) => (
              <li key={s.id}><Button variant="outline" className="w-full justify-between" asChild><Link to={`/ielts/${s.kind}/${s.id}`}><span className="truncate">{s.title}</span><span className="text-xs text-ink-2">{t("ie_n_q", { n: s.groups.filter((g) => g.type === pick.type).reduce((n, g) => n + g.qs.length, 0) })}</span></Link></Button></li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  );
}
