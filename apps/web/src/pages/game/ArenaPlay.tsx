/* A battle against a real student. The clock is kept on the server; answers are sent once at the end
 * and marked there. Leaving and coming back resumes with the time that is left. */
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Loader2, User, Users } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { arenaBegin, arenaSubmit, toQuestions, type ArenaBegin } from "@/lib/arena";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CAvatar, cnErr } from "@/components/connect/ui";
import { Runner } from "./Runner";

const draftKey = (id: string) => "sat1600_arena_draft_" + id;

export default function ArenaPlay() {
  const { t } = useT();
  useTitle(t("arn_play_t"));
  const { id = "" } = useParams(), nav = useNavigate();
  const [b, setB] = useState<ArenaBegin | null | "closed" | "err">(null);
  useEffect(() => {
    arenaBegin(id).then(setB).catch((e) => setB(String((e as Error).message) === "closed" ? "closed" : "err"));
  }, [id]);
  useEffect(() => { if (b === "closed") nav(`/battle/live/${id}/result`, { replace: true }); }, [b, id, nav]);
  const bank = useMemo(() => (b && typeof b === "object" ? toQuestions(b.questions) : {}), [b]);
  const items = Object.keys(bank);
  const [initial] = useState<Record<string, number>>(() => { try { return JSON.parse(sessionStorage.getItem(draftKey(id)) || "{}"); } catch { return {}; } });

  if (b === null || b === "closed") return <div className="grid place-items-center py-20"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (b === "err") return (
    <Card className="mx-auto max-w-lg p-6 text-center">
      <b className="font-display text-lg">{t("arn_live_gone")}</b>
      <p className="mt-1 text-sm text-ink-2">{t("arn_live_gone_d")}</p>
      <Button asChild className="mt-4"><Link to="/battle">{t("arn_back")}</Link></Button>
    </Card>
  );
  // Time already used, by the server's clock (corrected for the delay since the reply).
  const used = (Date.parse(b.now) - Date.parse(b.started_at)) / 1000;
  const subName = t(b.program === "english" ? "arn_sub_vocab" : b.sub === "math" ? "arn_sub_math" : b.sub === "rw" ? "rw_long" : "arn_sub_mixed");
  const opp = b.opponent || b.invitee;

  return (
    <Runner items={items} bank={bank} minutes={b.minutes} used={Math.max(0, used)} initial={initial}
      onAnswer={(a) => { try { sessionStorage.setItem(draftKey(id), JSON.stringify(a)); } catch { /* private mode */ } }}
      title={`${t("arn_f_" + b.fmt)} · ${subName}`} leaveText={t("arn_live_leave_d")}
      onLeave={() => nav("/battle#live")}
      side={() => (
        <Card className="p-4">
          <b className="text-sm">{t("arn_live_vs")}</b>
          <div className="mt-3 flex items-center gap-3">
            {opp ? <CAvatar card={opp} size={40} /> : <span className="grid size-10 place-items-center rounded-full bg-chip text-ink-2"><User className="size-5" aria-hidden /></span>}
            <div className="min-w-0">
              <b className="block truncate text-sm">{opp ? opp.name || "@" + opp.username : t("arn_live_waiting")}</b>
              <span className="text-xs text-ink-2">{opp ? `${opp.rating} ${t("arn_bp_short")}` : t("arn_live_waiting_d")}</span>
            </div>
          </div>
          <p className="mt-3 flex items-start gap-1.5 text-xs text-ink-2"><Users className="mt-0.5 size-3.5 shrink-0" aria-hidden />{t(b.ranked ? "arn_live_ranked" : "arn_live_note2")}</p>
        </Card>
      )}
      onDone={async (ans) => {
        const out: Record<string, number> = {};
        for (const k in ans) out[k.slice(1)] = ans[k];
        try { await arenaSubmit(id, out); sessionStorage.removeItem(draftKey(id)); } catch (e) { if ((e as Error).message !== "closed") { cnErr(t, e); return; } }
        nav(`/battle/live/${id}/result`, { replace: true });
      }} />
  );
}
