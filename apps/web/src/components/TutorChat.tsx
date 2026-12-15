/* AI tutor chat for one SAT question, used in side panels. Quick buttons answer from the verified solution;
   typed questions go to the live AI when it is on. Before Submit it gives hints only, never the answer. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Lightbulb, ListChecks, MessageSquare, Send, Target } from "lucide-react";
import { logAi, type AiMsg, type Question } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { aiOn, askTutor, historyOf, type AiFail } from "@/lib/ai";
import { hintCount, Reply, Thinking, TutorFace, TutorNote, verified } from "@/components/tutor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TutorChat({ q, picked, done, msgs, hints, append, setHints }: {
  q: Question; picked?: number; done: boolean; msgs: AiMsg[]; hints: number;
  /** Adds messages to a question's chat (by id, so replies land on the right question if the student moves on). */
  append: (qid: string, m: AiMsg[]) => void; setHints: (qid: string, n: number) => void;
}) {
  const { t, lang } = useT();
  const E = useEngine();
  const [ask, setAsk] = useState("");
  const [waiting, setWaiting] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const ok = verified(q);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [msgs.length, waiting, q.id]);
  const hintOk = ok && hints < hintCount(q);
  const say = (m: AiMsg[]) => {
    append(q.id, m);
    const ai = m.filter((x) => x.r === "ai");
    if (ai.some((x) => x.kind === "hint")) logAi(E, { kind: "hint", qid: q.id });
    else if (ai.some((x) => x.kind === "explain" || x.kind === "steps" || x.kind === "why")) logAi(E, { kind: "explain", qid: q.id });
  };
  const hint = () => { if (!hintOk) return; setHints(q.id, hints + 1); say([{ r: "me", kind: "text", text: t("ai_q_hint") }, { r: "ai", kind: "hint", n: hints }]); };
  const quick = (kind: "explain" | "steps" | "why", label: string) => say([{ r: "me", kind: "text", text: label }, { r: "ai", kind }]);
  const fallback = (reason?: AiFail): AiMsg[] => {
    const reply: AiMsg[] = [{ r: "ai", kind: "off", text: reason }];
    if (done && ok) reply.push({ r: "ai", kind: "steps" });
    else if (hintOk) { reply.push({ r: "ai", kind: "hint", n: hints }); setHints(q.id, hints + 1); }
    else reply.push({ r: "ai", kind: "text", text: t("ai_after_submit") });
    return reply;
  };
  const send = async () => {
    const v = ask.trim(); if (!v || waiting) return; setAsk("");
    logAi(E, { kind: "chat", qid: q.id, text: v });
    if (!aiOn || !ok) { say([{ r: "me", kind: "text", text: v }, ...fallback()]); return; }
    const k = q.id, history = historyOf(msgs);
    append(k, [{ r: "me", kind: "text", text: v }]);
    setWaiting(k);
    const r = await askTutor({ q, message: v, history, lang, revealed: done, picked });
    setWaiting(null);
    append(k, "text" in r ? [{ r: "ai", kind: "ai", text: r.text }] : fallback(r.fail));
  };
  const btns: [string, ReactNode, () => void, boolean, string][] = [
    [t("ai_q_hint"), <Lightbulb key="h" />, hint, hintOk, t(ok ? "ai_hints_done" : "ai_hints_off")],
    [t("ai_q_explain"), <MessageSquare key="e" />, () => quick("explain", t("ai_q_explain")), done && ok, t("ai_after_submit_s")],
    [t("ai_q_steps"), <ListChecks key="s" />, () => quick("steps", t("ai_q_steps")), done && ok, t("ai_after_submit_s")],
    [t("ai_q_why"), <Target key="w" />, () => quick("why", t("ai_q_why")), done && ok, t("ai_after_submit_s")],
  ];
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="grid grid-cols-2 gap-2 p-4">
        {btns.map(([l, ic, fn, en, why]) => (
          <button key={l} type="button" onClick={fn} disabled={!en} title={en ? undefined : why}
            className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 text-left text-sm font-semibold hover:border-purple/50 disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-purple">{ic}<span className="min-w-0">{l}</span></button>
        ))}
        {!done && <p className="col-span-2 text-xs text-ink-2">{t("ai_locked")}</p>}
      </div>
      <div className="min-h-[180px] flex-1 overflow-y-auto border-t border-line px-4 py-3 text-sm" aria-live="polite">
        {!msgs.length && <p className="text-ink-2">{t("ai_empty")}</p>}
        <div className="grid gap-2">
          {msgs.map((m, k) => m.r === "me"
            ? <div key={k} className="max-w-[85%] justify-self-end rounded-2xl rounded-br-sm bg-green px-3.5 py-2 text-white">{m.text}</div>
            : <div key={k} className="flex gap-2"><TutorFace m={m} /><div className="min-w-0 flex-1 rounded-2xl rounded-bl-sm bg-canvas px-3.5 py-2.5"><Reply q={q} m={m} picked={picked} /></div></div>)}
          {waiting === q.id && <Thinking />}
        </div>
        <div ref={endRef} />
      </div>
      <form className="flex gap-2 border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); void send(); }}>
        <label htmlFor="tchat" className="sr-only">{t("ask_ph")}</label>
        <Input id="tchat" placeholder={t("ask_ph")} value={ask} onChange={(e) => setAsk(e.target.value)} autoComplete="off" />
        <Button type="submit" size="icon" aria-label={t("send_btn")} disabled={!!waiting}><Send /></Button>
      </form>
      <TutorNote className="px-4 pb-3 text-xs text-ink-2" />
    </div>
  );
}
