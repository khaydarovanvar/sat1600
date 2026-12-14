/* Social notifications (friend requests, group invites) merged into the app's
   existing bell and notification centre. Rows live in Supabase; read state too. */
import { useMemo } from "react";
import type { AppNotice } from "@sat1600/shared";
import { cloudOn, useCloud } from "@/lib/cloud";
import { cnRead, useConnectInbox, type CNotice } from "@/lib/chat";

const TO: Record<CNotice["kind"], (n: CNotice) => string> = {
  freq: () => "/connect/requests",
  facc: (n) => (n.actor ? `/connect/u/${n.actor.id}` : "/connect/friends"),
  ginv: () => "/connect/groups?tab=invites",
  greq: (n) => (n.ref ? `/connect/g/${n.ref}` : "/connect/groups"),
  gacc: (n) => (n.ref ? `/connect/g/${n.ref}` : "/connect/groups"),
  binv: () => "/battle#live",
  bdone: (n) => (n.ref ? `/battle/live/${n.ref}/result` : "/battle#live"),
};

export const cnNoticeId = (id: string) => (id.startsWith("cn:") ? Number(id.slice(3)) : null);

/** Connect notices in the app's AppNotice shape, plus their own read state. */
export function useCnNotices() {
  const { session } = useCloud();
  const { notices, unreadMsgs, refresh } = useConnectInbox(cloudOn && !!session);
  const list = useMemo<AppNotice[]>(() => notices.map((n) => ({
    id: "cn:" + n.id, cat: "connect", key: "nt_cn_" + n.kind,
    vars: { name: n.actor?.name || (n.actor?.username ? "@" + n.actor.username : "…"), group: n.group ? `${n.group.emoji} ${n.group.name}` : "…" },
    at: Date.parse(n.at), to: TO[n.kind](n),
  })), [notices]);
  const unreadSet = useMemo(() => new Set(notices.filter((n) => !n.read).map((n) => "cn:" + n.id)), [notices]);
  const markCnRead = (ids: string[]) => {
    const nums = ids.map(cnNoticeId).filter((x): x is number => x != null);
    if (nums.length) cnRead(nums).then(refresh).catch(() => undefined);
  };
  return { list, unreadSet, markCnRead, unreadMsgs };
}
