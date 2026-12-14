/* Timed question runner shared by battles and competitions. Answers are only checked at the end,
 * then every question gets its explanation on the result page. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Calculator as CalcIcon, Flag, LogOut, Timer } from "lucide-react";
import { BANK, type Question } from "@sat1600/shared";
import { useInterval, useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QuestionBody } from "@/components/Choices";
import { MathText } from "@/components/MathText";
import { DesmosCalc } from "@/components/Desmos";
import { Calculator } from "@/components/Calculator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";

const mmss = (s: number) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

export function Runner({ items, minutes, title, side, onDone, onLeave, leaveText, bank = BANK, used = 0, initial, onAnswer }: {
  items: string[]; minutes: number; title: ReactNode; side?: (elapsed: number, answered: number) => ReactNode;
  onDone: (ans: Record<string, number>, times: Record<string, number>, dur: number) => void; onLeave: () => void; leaveText: string;
  /** Questions that aren't in the app's bank (server battles). */
  bank?: Record<string, Question>;
  /** Seconds already used before this screen opened (resuming a timed battle). */
  used?: number;
  initial?: Record<string, number>; onAnswer?: (ans: Record<string, number>) => void;
}) {
  const { t } = useT();
  const [i, setI] = useState(0);
  const [ans, setAnsRaw] = useState<Record<string, number>>(initial || {});
  const setAns = (a: Record<string, number>) => { setAnsRaw(a); onAnswer?.(a); };
  const times = useRef<Record<string, number>>({});
  const start = useRef(Date.now()), seen = useRef(Date.now()), done = useRef(false);
  const [now, setNow] = useState(Date.now());
  const [confirm, setConfirm] = useState<"" | "finish" | "leave">("");
  const elapsed = (now - start.current) / 1000 + used, left = minutes * 60 - elapsed;
  const q: Question = bank[items[i]];
  const answered = items.filter((id) => ans[id] != null).length;

  const track = () => { const id = items[i], n = Date.now(); times.current[id] = (times.current[id] || 0) + (n - seen.current) / 1000; seen.current = n; };
  const go = (k: number) => { track(); setI(Math.max(0, Math.min(items.length - 1, k))); };
  const finish = () => {
    if (done.current) return; done.current = true; track();
    const r: Record<string, number> = {}; for (const id in times.current) r[id] = Math.round(times.current[id]);
    onDone(ans, r, Math.round(Math.min(minutes * 60, (Date.now() - start.current) / 1000 + used)));
  };
  useInterval(() => setNow(Date.now()), done.current ? null : 500);
  useEffect(() => { if (left <= 0) finish(); }); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="grid gap-4">
      <Card className="flex flex-wrap items-center gap-3 p-3 sm:px-4">
        <b className="min-w-0 flex-1 truncate font-display">{title}</b>
        <span className={cn("flex items-center gap-1.5 font-bold tabular-nums", left < 60 && "text-err")} aria-live="off"><Timer className="size-[18px] text-green-ink" />{mmss(left)}</span>
        {q.sub === "math" && (
          <Popover><PopoverTrigger asChild><Button variant="outline" size="sm"><CalcIcon />{t("calc")}</Button></PopoverTrigger>
            <PopoverContent align="end" className="w-[min(calc(100vw-24px),560px)] p-2"><DesmosCalc id="practice-game" compact className="h-[min(440px,60vh)]" fallback={<Calculator />} /></PopoverContent></Popover>
        )}
        <Button variant="outline" size="sm" onClick={() => setConfirm("leave")}><LogOut />{t("gm_leave")}</Button>
      </Card>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <Card className="p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between text-sm font-semibold text-ink-2"><span>{t("gm_q_of", { i: i + 1, n: items.length })}</span><span>{t(q.sub === "math" ? "math" : "rw_long")}</span></div>
          <QuestionBody q={q} name={"g" + q.id} value={ans[q.id]} onChange={(v) => setAns({ ...ans, [q.id]: v })} big />
          <div className="mt-5 flex flex-wrap justify-between gap-2">
            <Button variant="outline" onClick={() => go(i - 1)} disabled={i === 0}><ArrowLeft />{t("back")}</Button>
            {i < items.length - 1 ? <Button onClick={() => go(i + 1)}>{t("gm_next")}<ArrowRight /></Button>
              : <Button onClick={() => (answered < items.length ? setConfirm("finish") : finish())}><Flag />{t("gm_finish")}</Button>}
          </div>
        </Card>
        <div className="grid gap-4">
          {side?.(elapsed, answered)}
          <Card className="p-4">
            <b className="text-sm">{t("gm_questions")}</b>
            <div className="mt-2 grid grid-cols-5 gap-1.5">
              {items.map((id, k) => (
                <button key={id} type="button" onClick={() => go(k)} aria-label={t("gm_q_of", { i: k + 1, n: items.length })} aria-current={k === i ? "step" : undefined}
                  className={cn("h-9 rounded-lg border text-sm font-bold", k === i ? "border-green ring-2 ring-green/30" : "border-line", ans[id] != null ? "bg-green text-white" : "bg-surface")}>{k + 1}</button>
              ))}
            </div>
            <Button className="mt-3 w-full" variant="outline" onClick={() => (answered < items.length ? setConfirm("finish") : finish())}><Flag />{t("gm_finish")}</Button>
          </Card>
        </div>
      </div>
      <Dialog open={!!confirm} onOpenChange={(o) => !o && setConfirm("")}>
        <DialogContent>
          <DialogTitle>{t(confirm === "leave" ? "gm_leave_t" : "gm_finish_t")}</DialogTitle>
          <DialogDescription>{confirm === "leave" ? leaveText : t("gm_finish_d", { n: items.length - answered })}</DialogDescription>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirm("")}>{t("gm_keep")}</Button>
            {confirm === "leave" ? <Button variant="destructive" onClick={() => { done.current = true; onLeave(); }}>{t("gm_leave")}</Button> : <Button onClick={() => { setConfirm(""); finish(); }}>{t("gm_finish")}</Button>}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** Every question with the student's answer, the correct one and the written explanation. */
export function ReviewList({ items, ans, bank = BANK }: { items: string[]; ans: Record<string, number>; bank?: Record<string, Question> }) {
  const { t } = useT();
  const [open, setOpen] = useState<string | null>(items.find((id) => ans[id] !== bank[id]?.answer) || null);
  return (
    <div className="grid gap-2">
      {items.map((id, k) => {
        const q = bank[id]; if (!q) return null;
        const ok = ans[id] === q.answer, blank = ans[id] == null;
        return (
          <Card key={id} className="overflow-hidden">
            <button type="button" aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)} className="flex w-full items-center gap-3 p-4 text-left">
              <span className={cn("grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold text-white", ok ? "bg-green" : blank ? "bg-ink-2" : "bg-err")}>{k + 1}</span>
              <span className="min-w-0 flex-1 truncate text-sm">{q.stem.replace(/\\\(|\\\)|<[^>]+>|\\[a-z]+/g, "")}</span>
              <span className={cn("text-xs font-bold", ok ? "text-green-ink" : blank ? "text-ink-2" : "text-err")}>{t(ok ? "correct" : blank ? "gm_blank" : "incorrect")}</span>
            </button>
            {open === id && <ReviewBody q={q} v={ans[id]} />}
          </Card>
        );
      })}
    </div>
  );
}
function ReviewBody({ q, v }: { q: Question; v: number | undefined }) {
  const { t } = useT();
  return (
    <div className="border-t border-line p-4 sm:p-5">
      <QuestionBody q={q} name={"rv" + q.id} value={v} reveal />
      <div className="mt-4 rounded-xl bg-mint p-4">
        <b className="text-sm">{t("gm_explain")}</b>
        <ol className="mt-2 grid list-decimal gap-1 pl-5 text-sm">{q.steps.map((s, k) => <li key={k}><MathText text={s} /></li>)}</ol>
      </div>
    </div>
  );
}
