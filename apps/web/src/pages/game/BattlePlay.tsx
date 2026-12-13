/* A 1v1 battle against the practice opponent. Its answers are generated from its rating and each
 * question's difficulty; you see how many it has answered, and the scores at the end. */
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Bot, User } from "lucide-react";
import { BANK, battles, botAnswers, FORMATS, pickQuestions, rating, saveBattle, type BattleFmt, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { Card } from "@/components/ui/card";
import { Runner } from "./Runner";

export default function BattlePlay() {
  const { t } = useT();
  useTitle(t("arn_play_t"));
  const E = useEngine(), nav = useNavigate(), [sp] = useSearchParams();
  const fmt = (["quick", "standard", "ranked"].includes(sp.get("fmt") || "") ? sp.get("fmt") : "quick") as BattleFmt;
  const sub = (["math", "rw", "mixed"].includes(sp.get("sub") || "") ? sp.get("sub") : "math") as Subject | "mixed";
  const [setup] = useState(() => {
    const seed = Date.now(), recent = battles(E).slice(0, 3).flatMap((b) => b.items);
    const items = pickQuestions(sub, FORMATS[fmt].q, seed, recent);
    const opp = Math.max(400, Number(sp.get("r")) || rating(E));
    return { seed, items, opp, bot: botAnswers(items, opp, seed + 1) };
  });
  const cum = setup.items.reduce<number[]>((a, id) => [...a, (a[a.length - 1] || 0) + setup.bot[id].sec], []);
  const subName = t(sub === "math" ? "arn_sub_math" : sub === "rw" ? "rw_long" : "arn_sub_mixed");

  return (
    <Runner items={setup.items} minutes={FORMATS[fmt].min} title={`${t("arn_f_" + fmt)} · ${subName}`} leaveText={t("arn_leave_d")}
      onLeave={() => nav("/battle")}
      side={(el, mine) => {
        const theirs = cum.filter((c) => c <= el).length;
        return (
          <Card className="p-4">
            <b className="text-sm">{t("arn_live")}</b>
            <div className="mt-3 grid gap-3 text-sm">
              <div className="flex items-center gap-2"><User className="size-4 text-green-ink" aria-hidden /><span className="flex-1">{t("gm_you")}</span><b className="tabular-nums">{mine}/{setup.items.length}</b></div>
              <div className="flex items-center gap-2"><Bot className="size-4 text-gold" aria-hidden /><span className="flex-1">{t("arn_bot")}</span><b className="tabular-nums">{theirs}/{setup.items.length}</b></div>
            </div>
            <p className="mt-3 text-xs text-ink-2">{t("arn_live_note")}</p>
          </Card>
        );
      }}
      onDone={(ans, times, dur) => {
        const lim = FORMATS[fmt].min * 60, oppAns: Record<string, boolean> = {};
        setup.items.forEach((id, k) => { oppAns[id] = setup.bot[id].ok && cum[k] <= lim; });
        const rec = saveBattle(E, {
          at: Date.now(), mode: "1v1", fmt, sub, opp: "bot", bot: true, items: setup.items, ans, times, oppAns, dur, ranked: fmt === "ranked",
          you: setup.items.filter((id) => ans[id] === BANK[id]?.answer).length,
          them: setup.items.filter((id) => oppAns[id]).length,
        }, setup.opp);
        nav(`/battle/result?id=${rec.id}`, { replace: true });
      }} />
  );
}
