/* CN-01 Connect Home: the social dashboard. Counts and people are real accounts on SAT1600. */
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Copy, Loader2, Search, Swords, UserPlus, Users } from "lucide-react";
import { enState, levelInfo, xpEvents, xpSum } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { useCloud } from "@/lib/cloud";
import { cSearch, type CCard } from "@/lib/connect";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GameHero, HeroStat, SectionHead } from "@/components/game";
import { CIcon, MeProvider, RestrictionNotice, SignInGate, StudentCard, useMe } from "@/components/connect/ui";
import { SaveUsername } from "./ConnectPrivacy";

function Quick({ to, icon, title, desc, onClick }: { to?: string; icon: string; title: string; desc: string; onClick?: () => void }) {
  const body = (
    <>
      <CIcon name={icon} size={44} />
      <div className="min-w-0">
        <div className="font-bold text-ink">{title}</div>
        <div className="text-xs text-ink-2">{desc}</div>
      </div>
    </>
  );
  const cls = "flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-left shadow-card transition-colors hover:border-green/60 no-underline";
  return to ? <Link to={to} className={cls}>{body}</Link> : <button type="button" onClick={onClick} className={cls}>{body}</button>;
}

function Home() {
  const { t } = useT();
  const E = useEngine();
  const { session } = useCloud();
  const { me, loading, refresh } = useMe();
  const [rec, setRec] = useState<CCard[] | null>(null);
  useEffect(() => { if (session) cSearch("").then(setRec).catch(() => setRec([])); }, [session]);
  const recs = useMemo(() => (rec || []).filter((c) => c.rel === "none").slice(0, 6), [rec]);
  const xp = xpSum(xpEvents(E));
  const copyCode = async () => {
    if (!me?.friend_code) return;
    try { await navigator.clipboard.writeText(me.friend_code); toast.success(t("cn_code_copied")); } catch { toast.error(t("cn_copy_fail")); }
  };
  return (
    <div className="grid gap-6">
      <GameHero title={t("cn_t")} sub={t("cn_sub")} desc={t("cn_desc")} mascot="victory"
        stats={<>
          <HeroStat icon={<Users />} label={t("cn_friends_h")} value={loading ? "…" : me?.friends ?? 0} />
          <HeroStat icon={<UserPlus />} label={t("cn_pending_h")} value={loading ? "…" : me?.incoming ?? 0} />
          <HeroStat icon={<Swords />} label={t("cn_xp_h")} value={xp.toLocaleString()} sub={t("cn_level", { n: levelInfo(xp).level })} gold />
        </>} />
      <RestrictionNotice />
      {!loading && me && !me.username && <SaveUsername onDone={refresh} />}
      <section aria-labelledby="cn-qa">
        <SectionHead id="cn-qa" title={t("cn_qa")} />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Quick to="/connect/discover" icon="friends" title={t("cn_qa_find")} desc={t("cn_qa_find_d")} />
          <Quick icon="invite" title={t("cn_qa_invite")} desc={me?.friend_code ? t("cn_qa_invite_d", { code: me.friend_code }) : t("cn_qa_invite_d0")} onClick={copyCode} />
          <Quick to="/connect/requests" icon="request" title={t("cn_nav_requests")} desc={me?.incoming ? t("cn_qa_req_d", { n: me.incoming }) : t("cn_qa_req_d0")} />
          <Quick to="/battle" icon="challenge" title={t("cn_qa_battle")} desc={t("cn_qa_battle_d")} />
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section aria-labelledby="cn-rec" className="min-w-0">
          <SectionHead id="cn-rec" title={t("cn_rec")} sub={t("cn_rec_d")}
            right={<Button asChild variant="outline" size="sm"><Link to="/connect/discover"><Search className="mr-1 size-4" aria-hidden />{t("cn_see_all")}</Link></Button>} />
          {rec === null ? <div className="grid place-items-center py-10"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
            : recs.length === 0 ? (
              <Card className="p-6 text-sm text-ink-2">{t("cn_rec_empty")} <Link to="/connect/discover" className="font-bold">{t("cn_qa_find")}</Link></Card>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{recs.map((c) => <StudentCard key={c.id} card={c} />)}</div>
            )}
        </section>
        <div className="grid content-start gap-4">
          <Card className="p-5">
            <div className="flex items-center gap-3"><CIcon name="community" size={40} /><h3 className="font-display text-base font-extrabold">{t("cn_snapshot")}</h3></div>
            <ul className="mt-3 grid gap-2 text-sm">
              <li className="flex items-center justify-between gap-2"><span className="text-ink-2">{t("cn_sn_sat")}</span><Link to="/dashboard" className="font-bold">{t("open")}</Link></li>
              <li className="flex items-center justify-between gap-2"><span className="text-ink-2">{t("cn_sn_ielts")}</span><Link to="/ielts" className="font-bold">{t("open")}</Link></li>
              <li className="flex items-center justify-between gap-2"><span className="text-ink-2">{t("cn_sn_eng", { lvl: enState(E).setup.level?.toUpperCase?.() || "—" })}</span><Link to="/english" className="font-bold">{t("open")}</Link></li>
            </ul>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-3"><CIcon name="competitions" size={40} /><h3 className="font-display text-base font-extrabold">{t("cn_more")}</h3></div>
            <ul className="mt-3 grid gap-2 text-sm font-semibold">
              <li><Link to="/leaderboard">{t("ldr_t")}</Link></li>
              <li><Link to="/competitions">{t("cmp_t")}</Link></li>
              <li><Link to="/battle">{t("arn_t")}</Link></li>
            </ul>
          </Card>
          {me?.friend_code && (
            <Card className="p-5">
              <h3 className="font-display text-base font-extrabold">{t("cn_code_t")}</h3>
              <p className="mt-1 text-xs text-ink-2">{t("cn_code_d")}</p>
              <div className="mt-2 flex items-center gap-2">
                <Input readOnly value={me.friend_code} className="font-mono font-bold" aria-label={t("cn_code_t")} />
                <Button variant="outline" size="sm" onClick={copyCode} aria-label={t("cn_copy")}><Copy className="size-4" aria-hidden /></Button>
              </div>
            </Card>
          )}
          <Card className="p-5">
            <h3 className="font-display text-base font-extrabold">{t("cn_more_t")}</h3>
            <ul className="mt-2 grid gap-1 text-sm">
              <li><Link to="/connect/messages" className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 font-semibold text-ink no-underline hover:bg-mint"><CIcon name="messages" size={22} />{t("cn_nav_messages")}</Link></li>
              <li><Link to="/connect/groups" className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 font-semibold text-ink no-underline hover:bg-mint"><CIcon name="groups" size={22} />{t("cn_nav_groups")}</Link></li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function ConnectHome() {
  const { t } = useT();
  useTitle(t("cn_t"));
  return <MeProvider><SignInGate><Home /></SignInGate></MeProvider>;
}
