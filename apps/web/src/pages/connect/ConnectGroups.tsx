/* CN-10 Study groups: browse public groups, my groups, invitations and requests. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Check, Loader2, Lock, Plus, Search, Users, X } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { cnPoke, grpJoin, grpLeave, grpList, grpMine, grpRespond, type GroupCard, type GroupMine } from "@/lib/chat";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/common";
import { CIcon, cnErr, MeProvider, SignInGate } from "@/components/connect/ui";
import { GroupBadge } from "./ConnectMessages";

export const PROGRAMS = ["sat", "ielts", "english", "school"] as const;
export const progName = (t: (k: string) => string, p: string) =>
  p === "sat" ? "SAT" : p === "ielts" ? "IELTS" : p === "english" ? t("cn_grp_p_english") : t("cn_grp_p_school");

export function GroupTile({ g, onChanged }: { g: GroupCard; onChanged: () => void }) {
  const { t } = useT();
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const full = g.members >= g.max;
  const join = async () => {
    setBusy(true);
    try {
      const r = await grpJoin(g.id);
      if (r === "member") { toast.success(t("cn_grp_joined")); nav(`/connect/g/${g.id}`); }
      else { toast.success(t("cn_grp_requested")); onChanged(); }
    } catch (e) { cnErr(t, e); }
    setBusy(false);
  };
  return (
    <Card className="flex min-w-0 flex-col gap-2.5 p-4">
      <div className="flex min-w-0 items-center gap-3">
        <GroupBadge emoji={g.emoji} size={46} />
        <div className="min-w-0 flex-1">
          <Link to={`/connect/g/${g.id}`} className="flex min-w-0 items-center gap-1.5 no-underline">
            <b className="truncate text-[15px] text-ink hover:underline">{g.name}</b>
            {g.privacy === "private" && <Lock className="size-3.5 shrink-0 text-ink-2" aria-label={t("cn_grp_private")} />}
          </Link>
          <small className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-ink-2">
            <span>{progName(t, g.program)}</span>
            {g.level && <span>· {g.level}</span>}
            <span className="inline-flex items-center gap-1">· <Users className="size-3" aria-hidden />{g.members}/{g.max}</span>
          </small>
        </div>
      </div>
      {g.description && <p className="line-clamp-2 text-sm text-ink-2">{g.description}</p>}
      {g.goal && <p className="truncate text-xs font-semibold text-green-ink">🎯 {g.goal}</p>}
      <div className="mt-auto flex items-center gap-2 pt-1">
        {g.status === "member" ? (
          <Button asChild size="sm" variant="outline"><Link to={`/connect/g/${g.id}`}>{t("open")}</Link></Button>
        ) : g.status === "pending" ? (
          <Button size="sm" variant="outline" disabled className="opacity-80">{t("cn_grp_pending_b")}</Button>
        ) : g.status === "invited" ? (
          <Button asChild size="sm"><Link to="/connect/groups?tab=invites">{t("cn_grp_invited_b")}</Link></Button>
        ) : (
          <Button size="sm" disabled={busy || full} onClick={join} className="gap-1">
            {busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Plus className="size-4" aria-hidden />}
            {full ? t("cn_grp_full") : t(g.privacy === "public" ? "cn_grp_join" : "cn_grp_request")}
          </Button>
        )}
        {g.role && g.role !== "member" && <small className="rounded-full bg-chip px-2 py-0.5 text-[10px] font-bold uppercase text-ink-2">{t("cn_role_" + g.role)}</small>}
      </div>
    </Card>
  );
}

function Groups() {
  const { t } = useT();
  const [sp, setSp] = useSearchParams();
  const tab = (sp.get("tab") as "browse" | "mine" | "invites") || "browse";
  const setTab = (x: string) => setSp(x === "browse" ? {} : { tab: x }, { replace: true });
  const [q, setQ] = useState("");
  const [prog, setProg] = useState("");
  const [found, setFound] = useState<GroupCard[] | null>(null);
  const [mine, setMine] = useState<GroupMine | null>(null);
  const loadMine = useCallback(() => { grpMine().then(setMine).catch(() => setMine({ mine: [], invited: [], pending: [] })); }, []);
  useEffect(loadMine, [loadMine]);
  useEffect(() => {
    let on = true;
    const h = window.setTimeout(() => { grpList(q, prog).then((r) => on && setFound(r)).catch(() => on && setFound([])); }, q ? 300 : 0);
    return () => { on = false; window.clearTimeout(h); };
  }, [q, prog]);
  const [busy, setBusy] = useState<string | null>(null);
  const respond = async (g: GroupCard, ok: boolean) => {
    setBusy(g.id);
    try { await grpRespond(g.id, ok); if (ok) toast.success(t("cn_grp_joined")); loadMine(); cnPoke(); } catch (e) { cnErr(t, e); }
    setBusy(null);
  };
  const cancelReq = async (g: GroupCard) => {
    setBusy(g.id);
    try { await grpLeave(g.id); loadMine(); } catch (e) { cnErr(t, e); }
    setBusy(null);
  };
  const inviteCount = (mine?.invited.length || 0) + (mine?.pending.length || 0);
  const tabs = useMemo(() => ([
    ["browse", t("cn_grp_browse"), found?.length],
    ["mine", t("cn_grp_mine"), mine?.mine.length],
    ["invites", t("cn_grp_invites"), inviteCount],
  ] as const), [t, found, mine, inviteCount]);
  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-center gap-3">
        <CIcon name="groups" size={44} />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-extrabold">{t("cn_grp_t")}</h1>
          <p className="text-sm text-ink-2">{t("cn_grp_d")}</p>
        </div>
        <Button asChild className="gap-1"><Link to="/connect/groups/new"><Plus className="size-4" aria-hidden />{t("cn_grp_new")}</Link></Button>
      </header>
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={t("cn_grp_t")}>
        {tabs.map(([x, label, n]) => (
          <button key={x} type="button" role="tab" aria-selected={tab === x} onClick={() => setTab(x)}
            className={cn("rounded-full border px-4 py-1.5 text-sm font-bold", tab === x ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2")}>
            {label}{n != null ? ` (${n})` : ""}
          </button>
        ))}
      </div>
      {tab === "browse" && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-52 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("cn_grp_search")} aria-label={t("cn_grp_search")} className="pl-9" />
            </div>
            <span className="flex gap-1.5" role="group" aria-label={t("cn_grp_filter")}>
              {["", ...PROGRAMS].map((p) => (
                <button key={p} type="button" aria-pressed={prog === p} onClick={() => setProg(p)}
                  className={cn("rounded-full border px-3 py-1.5 text-xs font-bold", prog === p ? "border-green bg-mint text-green-ink" : "border-line bg-surface text-ink-2")}>
                  {p === "" ? t("all") : progName(t, p)}
                </button>
              ))}
            </span>
          </div>
          {found === null ? (
            <div className="grid place-items-center py-14"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
          ) : !found.length ? (
            <EmptyState icon={<Users />} title={t("cn_grp0")} desc={t("cn_grp0_d")}
              action={<Button asChild variant="outline"><Link to="/connect/groups/new">{t("cn_grp_new")}</Link></Button>} />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{found.map((g) => <GroupTile key={g.id} g={g} onChanged={() => { loadMine(); setQ((s) => s); }} />)}</div>
          )}
        </>
      )}
      {tab === "mine" && (mine === null ? (
        <div className="grid place-items-center py-14"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
      ) : !mine.mine.length ? (
        <EmptyState icon={<Users />} title={t("cn_grp_mine0")} desc={t("cn_grp_mine0_d")}
          action={<Button variant="outline" onClick={() => setTab("browse")}>{t("cn_grp_browse")}</Button>} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{mine.mine.map((g) => <GroupTile key={g.id} g={g} onChanged={loadMine} />)}</div>
      ))}
      {tab === "invites" && (
        <div className="grid gap-3">
          {!inviteCount && <EmptyState icon={<Users />} title={t("cn_grp_inv0")} desc={t("cn_grp_inv0_d")} />}
          {mine?.invited.map((g) => (
            <Card key={g.id} className="flex flex-wrap items-center gap-3 p-4">
              <GroupBadge emoji={g.emoji} size={42} />
              <div className="min-w-0 flex-1">
                <Link to={`/connect/g/${g.id}`} className="block truncate font-bold text-ink no-underline hover:underline">{g.name}</Link>
                <small className="text-xs text-ink-2">{t("cn_grp_inv_row", { p: progName(t, g.program), n: g.members })}</small>
              </div>
              <Button size="sm" disabled={busy === g.id} className="gap-1" onClick={() => respond(g, true)}><Check className="size-4" aria-hidden />{t("cn_accept")}</Button>
              <Button size="sm" variant="outline" disabled={busy === g.id} onClick={() => respond(g, false)} aria-label={t("cn_decline")}><X className="size-4" aria-hidden /></Button>
            </Card>
          ))}
          {mine?.pending.map((g) => (
            <Card key={g.id} className="flex flex-wrap items-center gap-3 p-4">
              <GroupBadge emoji={g.emoji} size={42} />
              <div className="min-w-0 flex-1">
                <Link to={`/connect/g/${g.id}`} className="block truncate font-bold text-ink no-underline hover:underline">{g.name}</Link>
                <small className="text-xs text-ink-2">{t("cn_grp_wait")}</small>
              </div>
              <Button size="sm" variant="outline" disabled={busy === g.id} onClick={() => cancelReq(g)}>{t("cn_cancel_req")}</Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ConnectGroups() {
  const { t } = useT();
  useTitle(t("cn_grp_t"));
  return <MeProvider><SignInGate><Groups /></SignInGate></MeProvider>;
}
