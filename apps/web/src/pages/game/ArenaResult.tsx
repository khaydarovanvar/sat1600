/* Result of a battle against a real student. Your answers and explanations show as soon as you
 * finish; the winner, rating change and XP once your opponent has played (or their time ran out). */
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Clock, Hourglass, Loader2, RefreshCw, Swords, Trophy, Zap } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cErrCode } from "@/lib/connect";
import { ARENA_ERR, arenaGet, arenaStart, toQuestions, type ArenaGet } from "@/lib/arena";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CAvatar } from "@/components/connect/ui";
import { GMascot } from "@/components/game";
import { ReviewList } from "./Runner";

const mmss = (ms: number | null) => { if (ms == null) return "–"; const s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

export function arnErr(t: (k: string) => string, e: unknown) {
  const c = cErrCode(e instanceof Error ? e.message : "");
  toast.error(t(ARENA_ERR.has(c) ? "arn_err_" + c : "cn_err_" + c));
}

export default function ArenaResult() {
  const { t } = useT();
  useTitle(t("arn_res_t"));
  const { id = "" } = useParams(), nav = useNavigate();
  const [g, setG] = useState<ArenaGet | null | "err">(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let off = false;
    const load = () => arenaGet(id).then((x) => { if (!off) setG(x); }).catch(() => { if (!off) setG("err"); });
    load();
    const iv = window.setInterval(() => { if (document.visibilityState === "visible") load(); }, 20000);
    return () => { off = true; window.clearInterval(iv); };
  }, [id]);
  const bank = useMemo(() => (g && g !== "err" && g.review ? toQuestions(g.review) : {}), [g]);

  if (g === null) return <div className="grid place-items-center py-20"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (g === "err") return (
    <Card className="mx-auto max-w-lg p-6 text-center"><b className="font-display text-lg">{t("arn_live_gone")}</b>
      <Button asChild className="mt-4"><Link to="/battle">{t("arn_back")}</Link></Button></Card>
  );
  if (g.me && !g.me.finished && ["waiting", "invited", "active"].includes(g.status)) return <Navigate to={`/battle/live/${id}`} replace />;

  const items = Object.keys(bank), ans: Record<string, number> = {};
  for (const q of g.review || []) if (q.mine != null) ans["k" + q.k] = q.mine;
  const done = g.status === "done", opp = g.opponent;
  const dr = g.me?.rating_after != null && g.me?.rating_before != null ? g.me.rating_after - g.me.rating_before : 0;
  const subName = t(g.program === "english" ? "arn_sub_vocab" : g.sub === "math" ? "arn_sub_math" : g.sub === "rw" ? "rw_long" : "arn_sub_mixed");
  const again = async () => {
    setBusy(true);
    try {
      const r = g.mode === "friend" && opp ? await arenaStart("friend", g.program, g.sub, g.fmt === "ranked" ? "standard" : g.fmt, opp.id) : await arenaStart("match", g.program, g.sub, g.fmt);
      nav(`/battle/live/${r.id}`);
    } catch (e) { arnErr(t, e); } finally { setBusy(false); }
  };

  return (
    <div className="grid gap-6 [&>*]:min-w-0">
      <Card className="relative overflow-hidden p-0">
        <div className={cn("relative grid gap-4 p-6 text-white sm:p-8", done && g.result === "win" ? "bg-[linear-gradient(120deg,#06452F,#078443)]" : done && g.result === "loss" ? "bg-[linear-gradient(120deg,#3B4A43,#5C6B64)]" : "bg-[linear-gradient(120deg,#06452F,#0B6B43)]")}>
          <span className="text-sm font-semibold text-white/80">{t("arn_f_" + g.fmt)} · {subName}{g.ranked ? " · " + t("arn_ranked") : ""}</span>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
            {done ? t("arn_res_" + g.result) : g.status === "cancelled" ? t("arn_res_cancelled") : t("arn_res_wait")}
          </h1>
          <div className="flex flex-wrap items-center gap-6">
            <div className="text-center"><div className="font-display text-5xl font-black tabular-nums">{g.me?.correct ?? 0}</div><div className="text-sm text-white/80">{t("gm_you")}</div></div>
            <span className="font-display text-2xl font-black italic text-[#F4CE62]" aria-hidden>VS</span>
            <div className="flex items-center gap-3">
              {opp && <CAvatar card={opp} size={48} />}
              <div><div className="font-display text-5xl font-black tabular-nums">{done ? g.opp?.correct ?? 0 : "?"}</div><div className="text-sm text-white/80">{opp ? opp.name || "@" + opp.username : t("arn_live_waiting")}</div></div>
            </div>
          </div>
          {!done && g.status !== "cancelled" && <p className="flex items-center gap-2 text-sm text-white/90" role="status"><Hourglass className="size-4" aria-hidden />{t(opp ? "arn_res_wait_d" : "arn_res_wait_match")}</p>}
          {g.status === "cancelled" && <p className="text-sm text-white/90">{t("arn_res_cancelled_d")}</p>}
          <GMascot name={done && g.result === "win" ? "victory" : "hero"} className="absolute bottom-0 right-4 h-36 w-auto max-sm:hidden" />
        </div>
        <dl className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4 sm:p-5">
          {[[t("arn_res_score"), `${g.me?.correct ?? 0}/${g.n}`, <Trophy key="a" />], [t("arn_time"), mmss(g.me?.ms ?? null), <Clock key="b" />],
            [t("arn_res_rating_l"), done ? (g.ranked ? (dr > 0 ? "+" : "") + dr + " " + t("arn_bp_short") : t("arn_unranked")) : "–", <Swords key="c" />],
            [t("arn_res_xp"), done ? "+" + (g.me?.xp ?? 0) + " XP" : "–", <Zap key="d" />]].map(([l, v, icon]) => (
            <div key={l as string} className="rounded-xl bg-canvas p-3"><dt className="flex items-center gap-1.5 text-xs font-semibold text-ink-2 [&_svg]:size-3.5">{icon}{l}</dt><dd className="font-display text-xl font-extrabold tabular-nums">{v}</dd></div>
          ))}
        </dl>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button onClick={again} disabled={busy}><RefreshCw />{t(g.mode === "friend" ? "arn_rematch" : "arn_again")}</Button>
        <Button variant="outline" asChild><Link to="/battle#live">{t("arn_back")}</Link></Button>
      </div>

      {items.length > 0 && (
        <section className="grid gap-3">
          <h2 className="font-display text-xl font-extrabold">{t("arn_res_review")}</h2>
          <ReviewList items={items} ans={ans} bank={bank} />
        </section>
      )}
    </div>
  );
}
