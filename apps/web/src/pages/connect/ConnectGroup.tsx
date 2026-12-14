/* Group page: about, members and roles, join requests, invites and settings. */
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Check, Crown, DoorOpen, Loader2, Lock, MessageCircle, Pencil, Pin, Plus, Users, UserPlus, X } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { useCloud } from "@/lib/cloud";
import { cFriends, type CCard } from "@/lib/connect";
import { cnPoke, grpApprove, grpGet, grpInvite, grpJoin, grpKick, grpLeave, grpRespond, grpRole, grpUpdate, type GroupFull } from "@/lib/chat";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { EmptyState } from "@/components/common";
import { CAvatar, cnErr, MeProvider, SignInGate } from "@/components/connect/ui";
import { GroupBadge } from "./ConnectMessages";
import { progName } from "./ConnectGroups";

function InviteDialog({ g, open, onClose }: { g: GroupFull; open: boolean; onClose: () => void }) {
  const { t } = useT();
  const [friends, setFriends] = useState<CCard[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [sent, setSent] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (!open) return;
    setSent({});
    cFriends().then((f) => {
      const inGroup = new Set([...(g.people || []).map((p) => p.id)]);
      setFriends(f.friends.filter((x) => !inGroup.has(x.id)));
    }).catch(() => setFriends([]));
  }, [open, g]);
  const invite = async (id: string) => {
    setBusy(id);
    try { await grpInvite(g.id, id); setSent((s) => ({ ...s, [id]: true })); } catch (e) { cnErr(t, e); }
    setBusy(null);
  };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md">
        <DialogTitle>{t("cn_gi_t")}</DialogTitle>
        <DialogDescription>{t("cn_gi_d", { name: g.name })}</DialogDescription>
        <div className="grid max-h-72 gap-1 overflow-y-auto">
          {friends === null ? <Loader2 className="mx-auto my-6 size-5 animate-spin text-ink-2" aria-label={t("loading")} /> :
            !friends.length ? <p className="py-4 text-center text-sm text-ink-2">{t("cn_gi0")}</p> :
            friends.map((f) => (
              <span key={f.id} className="flex items-center gap-3 rounded-xl px-2 py-2">
                <CAvatar card={f} size={38} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{f.name || f.username}</span>
                  {f.username && <span className="block truncate text-xs text-ink-2">@{f.username}</span>}
                </span>
                {sent[f.id]
                  ? <small className="flex items-center gap-1 font-bold text-green-ink"><Check className="size-4" aria-hidden />{t("cn_gi_sent")}</small>
                  : <Button size="sm" variant="outline" disabled={busy === f.id} onClick={() => invite(f.id)} className="gap-1"><UserPlus className="size-4" aria-hidden />{t("cn_gi_b")}</Button>}
              </span>
            ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function EditDialog({ g, open, onClose, onSaved }: { g: GroupFull; open: boolean; onClose: () => void; onSaved: () => void }) {
  const { t } = useT();
  const [name, setName] = useState(g.name);
  const [desc, setDesc] = useState(g.description);
  const [goal, setGoal] = useState(g.goal || "");
  const [pinned, setPinned] = useState(g.pinned || "");
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (open) { setName(g.name); setDesc(g.description); setGoal(g.goal || ""); setPinned(g.pinned || ""); } }, [open, g]);
  const save = async () => {
    setBusy(true);
    try {
      await grpUpdate(g.id, { name: name.trim() || undefined, description: desc.trim(), goal: goal.trim(), pinned: pinned.trim() });
      toast.success(t("cn_saved")); onSaved(); onClose();
    } catch (e) { cnErr(t, e); }
    setBusy(false);
  };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md">
        <DialogTitle>{t("cn_ge_t")}</DialogTitle>
        <div className="grid gap-3">
          <div className="grid gap-1.5"><Label htmlFor="ge-name">{t("cn_gn_name")}</Label>
            <Input id="ge-name" value={name} onChange={(e) => setName(e.target.value.slice(0, 60))} /></div>
          <div className="grid gap-1.5"><Label htmlFor="ge-desc">{t("cn_gn_desc")}</Label>
            <Textarea id="ge-desc" value={desc} onChange={(e) => setDesc(e.target.value.slice(0, 300))} rows={3} /></div>
          <div className="grid gap-1.5"><Label htmlFor="ge-goal">{t("cn_gn_goal")}</Label>
            <Input id="ge-goal" value={goal} onChange={(e) => setGoal(e.target.value.slice(0, 120))} /></div>
          <div className="grid gap-1.5"><Label htmlFor="ge-pin">{t("cn_ge_pin")}</Label>
            <Input id="ge-pin" value={pinned} onChange={(e) => setPinned(e.target.value.slice(0, 200))} placeholder={t("cn_ge_pin_ph")} /></div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>{t("cancel")}</Button>
          <Button onClick={save} disabled={busy}>{busy && <Loader2 className="mr-1 size-4 animate-spin" aria-hidden />}{t("save")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Group() {
  const { t } = useT();
  const { id = "" } = useParams();
  const nav = useNavigate();
  const { session } = useCloud();
  const myId = session?.user?.id;
  const [g, setG] = useState<GroupFull | null | undefined>(undefined);
  const [invite, setInvite] = useState(false);
  const [edit, setEdit] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const load = useCallback(() => { grpGet(id).then(setG).catch(() => setG(null)); }, [id]);
  useEffect(load, [load]);
  useTitle(g?.name || t("cn_grp_t"));
  if (g === undefined) return <div className="grid place-items-center py-16"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (g === null) return <EmptyState icon={<Users />} title={t("cn_grp_missing")} desc={t("cn_grp_missing_d")}
    action={<Button asChild variant="outline"><Link to="/connect/groups">{t("cn_grp_browse")}</Link></Button>} />;

  const amMember = g.status === "member";
  const amStaff = g.role === "owner" || g.role === "admin";
  const act = async (fn: () => Promise<unknown>, ok?: string, key = "x") => {
    setBusy(key);
    try { await fn(); if (ok) toast.success(t(ok)); load(); cnPoke(); } catch (e) { cnErr(t, e); }
    setBusy(null);
  };
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1fr_320px]">
      <div className="grid gap-5">
        <Card className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start gap-4">
            <GroupBadge emoji={g.emoji} size={64} />
            <div className="min-w-0 flex-1">
              <h1 className="flex items-center gap-2 font-display text-2xl font-extrabold">
                <span className="truncate">{g.name}</span>
                {g.privacy === "private" && <Lock className="size-4 shrink-0 text-ink-2" aria-label={t("cn_grp_private")} />}
              </h1>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-ink-2">
                <span>{progName(t, g.program)}</span>
                {g.level && <span>· {g.level}</span>}
                <span className="inline-flex items-center gap-1">· <Users className="size-3.5" aria-hidden />{t("cn_grp_members_nm", { n: g.members, m: g.max })}</span>
              </p>
              {g.description && <p className="mt-2 text-sm text-ink-2">{g.description}</p>}
              {g.goal && <p className="mt-1.5 text-sm font-bold text-green-ink">🎯 {g.goal}</p>}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {amMember && g.conversation && <Button asChild className="gap-1"><Link to={`/connect/chat/${g.conversation}`}><MessageCircle className="size-4" aria-hidden />{t("cn_grp_chat")}</Link></Button>}
            {amMember && <Button variant="outline" className="gap-1" onClick={() => setInvite(true)}><UserPlus className="size-4" aria-hidden />{t("cn_gi_t")}</Button>}
            {amStaff && <Button variant="outline" className="gap-1" onClick={() => setEdit(true)}><Pencil className="size-4" aria-hidden />{t("cn_ge_t")}</Button>}
            {g.status === null && (
              <Button disabled={busy === "join" || g.members >= g.max} className="gap-1"
                onClick={() => act(async () => { const r = await grpJoin(g.id); if (r === "pending") toast.success(t("cn_grp_requested")); }, undefined, "join")}>
                <Plus className="size-4" aria-hidden />{g.members >= g.max ? t("cn_grp_full") : t(g.privacy === "public" ? "cn_grp_join" : "cn_grp_request")}
              </Button>
            )}
            {g.status === "pending" && <Button variant="outline" disabled={busy === "cancel"} onClick={() => act(() => grpLeave(g.id), undefined, "cancel")}>{t("cn_cancel_req")}</Button>}
            {g.status === "invited" && (
              <>
                <Button disabled={busy === "acc"} className="gap-1" onClick={() => act(() => grpRespond(g.id, true), "cn_grp_joined", "acc")}><Check className="size-4" aria-hidden />{t("cn_accept")}</Button>
                <Button variant="outline" disabled={busy === "dec"} onClick={() => act(() => grpRespond(g.id, false), undefined, "dec")}>{t("cn_decline")}</Button>
              </>
            )}
            {amMember && (
              <Button variant="ghost" disabled={busy === "leave"} className="gap-1 text-err hover:text-err"
                onClick={() => { if (window.confirm(t(g.role === "owner" ? "cn_grp_leave_own" : "cn_grp_leave_q"))) void act(async () => { await grpLeave(g.id); nav("/connect/groups?tab=mine"); }, "cn_grp_left", "leave"); }}>
                <DoorOpen className="size-4" aria-hidden />{t("cn_grp_leave")}
              </Button>
            )}
          </div>
          {g.pinned && (
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-warn-bg px-3 py-2 text-sm font-semibold">
              <Pin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />{g.pinned}
            </p>
          )}
        </Card>
        {amStaff && !!g.requests?.length && (
          <Card className="grid gap-3 p-5">
            <h2 className="font-display text-base font-extrabold">{t("cn_gr_t")} ({g.requests.length})</h2>
            {g.requests.map((p) => (
              <span key={p.id} className="flex flex-wrap items-center gap-3">
                <CAvatar card={{ ...p }} size={38} />
                <Link to={`/connect/u/${p.id}`} className="min-w-0 flex-1 truncate font-bold text-ink no-underline hover:underline">{p.name || p.username}</Link>
                <Button size="sm" disabled={busy === "a" + p.id} className="gap-1" onClick={() => act(() => grpApprove(g.id, p.id, true), "cn_gr_ok", "a" + p.id)}><Check className="size-4" aria-hidden />{t("cn_gr_approve")}</Button>
                <Button size="sm" variant="outline" disabled={busy === "d" + p.id} onClick={() => act(() => grpApprove(g.id, p.id, false), undefined, "d" + p.id)} aria-label={t("cn_decline")}><X className="size-4" aria-hidden /></Button>
              </span>
            ))}
          </Card>
        )}
      </div>
      <Card className="grid gap-3 p-5">
        <h2 className="font-display text-base font-extrabold">{t("cn_gm_t")}{amMember && g.people ? ` (${g.people.length})` : ""}</h2>
        {!amMember ? (
          <p className="text-sm text-ink-2">{t("cn_gm_hidden")}</p>
        ) : (g.people || []).map((p) => (
          <span key={p.id} className="flex items-center gap-2.5">
            <CAvatar card={{ ...p }} size={36} />
            <span className="min-w-0 flex-1">
              <Link to={`/connect/u/${p.id}`} className="flex items-center gap-1 truncate text-sm font-bold text-ink no-underline hover:underline">
                {p.role === "owner" && <Crown className="size-3.5 shrink-0 text-gold" aria-label={t("cn_role_owner")} />}
                <span className="truncate">{p.name || p.username}{p.id === myId ? ` (${t("cn_gm_you")})` : ""}</span>
              </Link>
              {p.role !== "member" && <small className="text-[11px] font-bold uppercase text-ink-2">{t("cn_role_" + p.role)}</small>}
            </span>
            {g.role === "owner" && p.id !== myId ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="ghost" size="sm" aria-label={t("cn_more_a")}>⋯</Button></DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {(["admin", "moderator", "member"] as const).filter((r) => r !== p.role).map((r) => (
                    <DropdownMenuItem key={r} onClick={() => act(() => grpRole(g.id, p.id, r), "cn_saved")}>{t("cn_gm_make", { r: t("cn_role_" + r) })}</DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-err" onClick={() => act(() => grpKick(g.id, p.id), "cn_gm_removed")}>{t("cn_gm_remove")}</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : amStaff && g.role === "admin" && p.role === "member" && p.id !== myId ? (
              <Button variant="ghost" size="sm" className="text-err hover:text-err" onClick={() => act(() => grpKick(g.id, p.id), "cn_gm_removed")}>{t("cn_gm_remove")}</Button>
            ) : null}
          </span>
        ))}
      </Card>
      <InviteDialog g={g} open={invite} onClose={() => setInvite(false)} />
      <EditDialog g={g} open={edit} onClose={() => setEdit(false)} onSaved={load} />
    </div>
  );
}

export default function ConnectGroup() {
  return <MeProvider><SignInGate><Group /></SignInGate></MeProvider>;
}
