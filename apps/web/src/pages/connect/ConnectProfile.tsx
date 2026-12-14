/* CN-05 Student Profile: another student's public card, respecting their privacy choice. */
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Loader2, Lock, MessageCircle, ShieldBan, Swords, UserX } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cBlock, cProfile, type CProfile } from "@/lib/connect";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common";
import { CAvatar, cnErr, InterestChips, MeProvider, RelButton, SignInGate, StudentMenu, useMe } from "@/components/connect/ui";

function Profile() {
  const { t, date } = useT();
  const { id = "" } = useParams();
  const { me } = useMe();
  const [p, setP] = useState<CProfile | null | undefined>(undefined);
  const load = useCallback(() => { cProfile(id).then(setP).catch(() => setP(null)); }, [id]);
  useEffect(load, [load]);
  const self = me?.id === id;
  if (p === undefined) return <div className="grid place-items-center py-16"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (p === null) {
    return <EmptyState icon={<UserX />} title={t("cn_pf_missing")} desc={t("cn_pf_missing_d")}
      action={<Button asChild variant="outline"><Link to="/connect/discover">{t("cn_disc_t")}</Link></Button>} />;
  }
  const unblock = async () => { try { await cBlock(p.id, false); toast.success(t("cn_unblocked")); load(); } catch (e) { cnErr(t, e); } };
  return (
    <div className="mx-auto grid max-w-3xl gap-5">
      <Link to="/connect/discover" className="inline-flex items-center gap-1 text-sm font-bold text-ink-2 no-underline hover:text-ink"><ArrowLeft className="size-4" aria-hidden />{t("back")}</Link>
      <Card className="overflow-hidden">
        <div aria-hidden className="h-28 bg-[linear-gradient(120deg,#06452F_0%,#0B6B43_58%,#078443_100%)]" />
        <div className="px-6 pb-6">
          <div className="-mt-9 flex flex-wrap items-end gap-4">
            <span className="rounded-full border-4 border-surface"><CAvatar card={p} size={88} /></span>
            <div className="min-w-0 flex-1 pb-1">
              <h1 className="truncate font-display text-2xl font-extrabold">{p.name || p.username || t("cn_pf_student")}</h1>
              {p.username && <div className="text-sm font-semibold text-ink-2">@{p.username}</div>}
            </div>
            {!self && (
              <div className="flex items-center gap-1.5 pb-1">
                {p.blocked_by_me ? (
                  <Button variant="outline" onClick={unblock} className="gap-1"><ShieldBan className="size-4" aria-hidden />{t("cn_unblock")}</Button>
                ) : (
                  <>
                    <RelButton card={p} size="default" onRel={() => load()} />
                    {p.rel === "friends" && (
                      <>
                        <Button variant="outline" disabled className="gap-1 opacity-70" title={t("soon")}><MessageCircle className="size-4" aria-hidden />{t("cn_msg")}</Button>
                        <Button variant="outline" asChild className="gap-1"><Link to="/battle"><Swords className="size-4" aria-hidden />{t("cn_challenge")}</Link></Button>
                      </>
                    )}
                    <StudentMenu card={p} rel={p.rel} onChanged={load} />
                  </>
                )}
              </div>
            )}
            {self && <Button asChild variant="outline"><Link to="/connect/privacy">{t("cn_pf_edit")}</Link></Button>}
          </div>
          {p.limited ? (
            <p className="mt-4 flex items-center gap-2 rounded-xl bg-chip px-3 py-2 text-sm text-ink-2"><Lock className="size-4 shrink-0" aria-hidden />{t("cn_pf_private")}</p>
          ) : (
            <>
              {p.bio && <p className="mt-4 whitespace-pre-wrap text-sm text-ink">{p.bio}</p>}
              <InterestChips tags={p.interests} max={8} className="mt-3" />
              {p.since && <p className="mt-3 text-xs text-ink-2">{t("cn_pf_since", { d: date(new Date(p.since)) })}</p>}
            </>
          )}
        </div>
      </Card>
      <Card className="p-5 text-sm text-ink-2">{t("cn_pf_note")}</Card>
    </div>
  );
}

export default function ConnectProfile() {
  const { t } = useT();
  useTitle(t("cn_pf_t"));
  return <MeProvider><SignInGate><Profile /></SignInGate></MeProvider>;
}
