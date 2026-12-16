/* Role-aware admin shell: dark-green header, collapsible sidebar, sample-data banner and permission guard. */
import { ThemeToggle } from "@/components/ThemeToggle";
import { useEffect, useState, type ReactNode } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { accountLabel, cloudOn, signOut, useCloud } from "@/lib/cloud";
import { toast } from "sonner";
import {AudioLines, Activity, Network, GitCompare, Gauge, ShieldAlert, Plug, LayoutTemplate, ListChecks, ArrowLeft, BarChart3, Bot, Calculator, Megaphone, Settings, BookmarkPlus, BookOpen, Clapperboard, Database, ClipboardList, CreditCard, FileQuestion, FolderTree, Home, Info, KeyRound, Languages, LifeBuoy, MessagesSquare, LayoutDashboard, Lock, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Receipt, ScrollText, ShieldCheck, UserCog, Users, MonitorPlay } from "lucide-react";
import { adminState, canE, ROLES, saveAdmin, saveView, type AdminRole, type Perm } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { LanguageMenu } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, SheetContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export const ADMIN_NAV: { to: string; key: string; icon: ReactNode; perm: Perm }[] = [
  { to: "/admin/center", key: "adn_center", icon: <Home />, perm: "dash.view" },
  { to: "/admin", key: "adn_dash", icon: <LayoutDashboard />, perm: "dash.view" },
  { to: "/admin/students", key: "adn_students", icon: <Users />, perm: "students.view" },
  { to: "/admin/questions", key: "adn_questions", icon: <FileQuestion />, perm: "content.view" },
  { to: "/admin/bank", key: "adn_bank", icon: <Database />, perm: "content.view" },
  { to: "/admin/courses", key: "adn_courses", icon: <FolderTree />, perm: "content.view" },
  { to: "/admin/lessons", key: "adn_lessons", icon: <BookOpen />, perm: "content.view" },
  { to: "/admin/videos", key: "adn_videos", icon: <Clapperboard />, perm: "content.view" },
  { to: "/admin/lc-videos", key: "adn_lcvideos", icon: <MonitorPlay />, perm: "content.view" },
  { to: "/admin/translations", key: "adn_translations", icon: <Languages />, perm: "content.view" },
  { to: "/admin/en-audio", key: "adn_enaudio", icon: <AudioLines />, perm: "content.view" },
  { to: "/admin/mock-tests", key: "adn_mocks", icon: <ClipboardList />, perm: "exams.view" },
  { to: "/admin/subscriptions", key: "adn_subs", icon: <CreditCard />, perm: "billing.view" },
  { to: "/admin/payments", key: "adn_payments", icon: <Receipt />, perm: "billing.view" },
  { to: "/admin/support", key: "adn_support", icon: <LifeBuoy />, perm: "support.view" },
  { to: "/admin/connect", key: "adn_connect", icon: <MessagesSquare />, perm: "connect.view" },
  { to: "/admin/analytics", key: "adn_analytics", icon: <BarChart3 />, perm: "analytics.view" },
  { to: "/admin/staff", key: "adn_staff", icon: <UserCog />, perm: "staff.view" },
  { to: "/admin/roles", key: "adn_roles", icon: <KeyRound />, perm: "staff.view" },
  { to: "/admin/audit", key: "adn_audit", icon: <ScrollText />, perm: "audit.view" },
  { to: "/admin/notifications", key: "adn_notif", icon: <Megaphone />, perm: "notify.view" },
  { to: "/admin/ai-tutor", key: "adn_ai", icon: <Bot />, perm: "settings.view" },
  { to: "/admin/desmos", key: "adn_desmos", icon: <Calculator />, perm: "settings.view" },
  { to: "/admin/settings", key: "adn_platform", icon: <Settings />, perm: "settings.view" },
  { to: "/admin/system", key: "adn_system", icon: <Activity />, perm: "system.view" },
  { to: "/admin/integrations", key: "adn_integrations", icon: <Plug />, perm: "settings.view" },
  { to: "/admin/blueprints", key: "adn_blueprints", icon: <LayoutTemplate />, perm: "exams.view" },
  { to: "/admin/assembly", key: "adn_assembly", icon: <ListChecks />, perm: "exams.view" },
  { to: "/admin/ai-qa", key: "adn_ai_qa", icon: <ShieldCheck />, perm: "content.view" },
  { to: "/admin/taxonomy", key: "adn_taxonomy", icon: <Network />, perm: "content.view" },
  { to: "/admin/similar", key: "adn_similar", icon: <GitCompare />, perm: "content.view" },
  { to: "/admin/ai-usage", key: "adn_ai_usage", icon: <Gauge />, perm: "analytics.view" },
  { to: "/admin/integrity", key: "adn_integrity", icon: <ShieldAlert />, perm: "integrity.view" },
];
/** The permission needed to open an admin path (used for saved views and alerts). */
export const pathPerm = (path: string): Perm => {
  const p = path.split("?")[0];
  return [...ADMIN_NAV].sort((a, b) => b.to.length - a.to.length).find((x) => p === x.to || p.startsWith(x.to + "/"))?.perm || "dash.view";
};

/** Saves the current page with its filters as a named view (shown in the Admin Center). */
export function SaveViewButton() {
  const { t } = useT();
  const E = useEngine();
  const loc = useLocation();
  const [open, setOpen] = useState(false), [name, setName] = useState(""), [err, setErr] = useState("");
  const go = () => {
    if (name.trim().length < 3) { setErr(t("acn_e_view")); return; }
    saveView(E, name, loc.pathname + loc.search); setOpen(false); toast.success(t("acn_view_saved"));
  };
  return (
    <>
      <Button variant="outline" onClick={() => { setName(""); setErr(""); setOpen(true); }}><BookmarkPlus />{t("acn_save_view")}</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("acn_save_view")}</DialogTitle><DialogDescription>{t("acn_save_view_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1.5"><Label htmlFor="svn">{t("acn_view_name")}</Label>
            <Input id="svn" value={name} maxLength={60} onChange={(e) => { setName(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && go()} aria-invalid={!!err} aria-describedby={err ? "svne" : undefined} />
            {err && <p id="svne" className="text-sm text-err">{err}</p>}</div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>{t("cancel")}</Button><Button onClick={go}>{t("save")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function useAdmin() {
  const E = useEngine();
  const a = adminState(E);
  return { E, role: a.role, can: (p: Perm) => canE(E, a.role, p) };
}

/** Shows the page only if the current role has the permission. */
export function Guard({ perm, children }: { perm: Perm; children: ReactNode }) {
  const { t } = useT();
  const { can: ok, role } = useAdmin();
  if (ok(perm)) return <>{children}</>;
  return (
    <Card className="grid place-items-center gap-3 px-6 py-14 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-err-bg text-err"><Lock className="size-7" /></span>
      <h1 className="text-xl font-extrabold">{t("adm_denied_t")}</h1>
      <p className="max-w-md text-ink-2">{t("adm_denied_d", { r: t("adm_r_" + role) })}</p>
      <Button variant="outline" asChild><Link to="/admin">{t("adm_back_dash")}</Link></Button>
    </Card>
  );
}

function Side({ mini, onNav }: { mini?: boolean; onNav?: () => void }) {
  const { t } = useT();
  const loc = useLocation();
  const { can: ok } = useAdmin();
  return (
    <nav aria-label="Admin" className="flex flex-col gap-0.5 p-3">
      {ADMIN_NAV.filter((x) => ok(x.perm)).map((x) => {
        const on = x.to === "/admin" ? loc.pathname === "/admin" : loc.pathname === x.to || loc.pathname.startsWith(x.to + "/");
        return (
          <Link key={x.to} to={x.to} onClick={onNav} aria-current={on ? "page" : undefined} title={mini ? t(x.key) : undefined}
            className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink no-underline hover:bg-mint [&_svg]:size-[18px] [&_svg]:text-ink-2",
              on && "bg-green text-white hover:bg-green [&_svg]:text-white", mini && "justify-center px-0")}>
            {x.icon}{!mini && t(x.key)}
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminShell() {
  const { t } = useT();
  const E = useEngine();
  const loc = useLocation();
  const [drawer, setDrawer] = useState(false), [mini, setMini] = useState(() => kv.get("admmin", false));
  const a = adminState(E);
  const cloud = useCloud();
  const nav = useNavigate();
  // With accounts on, the role comes from the database. Only super admins may preview the pages as another role.
  const real = cloudOn ? cloud.role : null;
  const canPreview = !cloudOn || real === "super";
  useEffect(() => { if (real && real !== "super" && a.role !== real) { const s = adminState(E); s.role = real; saveAdmin(E, s); } }, [real, a.role, E]);
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  const setRole = (r: AdminRole) => { const s = adminState(E); s.role = r; saveAdmin(E, s); toast.success(t("adm_role_set", { r: t("adm_r_" + r) })); };
  return (
    <div className="min-h-dvh bg-canvas">
      <a href="#main" className="sr-only-focusable fixed left-3 top-3 z-[60] rounded-lg bg-surface px-3 py-2 shadow-lift">Skip to content</a>
      <header className="sticky top-0 z-40 flex h-[64px] items-center gap-3 bg-deep px-5 text-white max-md:gap-2 max-md:px-3">
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white lg:hidden" aria-label={t("menu")} aria-expanded={drawer} onClick={() => setDrawer(true)}><Menu /></Button>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white max-lg:hidden" aria-label={t("collapse")} aria-pressed={mini} onClick={() => { setMini(!mini); kv.set("admmin", !mini); }}>
          {mini ? <PanelLeftOpen /> : <PanelLeftClose />}
        </Button>
        <Link to="/admin" className="flex items-center gap-2 text-white no-underline">
          <img src="assets/logo.webp" alt="" className="size-9 rounded-lg bg-surface object-contain p-0.5" />
          <b className="font-display text-lg max-sm:hidden">SAT1600</b>
          <span className="rounded-md bg-white/15 px-2 py-0.5 text-xs font-bold uppercase tracking-wide max-sm:hidden">{t("adm_admin")}</span>
        </Link>
        <div className="ml-auto flex min-w-0 items-center gap-2 max-sm:gap-1">
          <ShieldCheck className="size-4 text-white/80 max-md:hidden" aria-hidden />
          {canPreview
            ? <Select value={a.role} onValueChange={(v) => setRole(v as AdminRole)}>
                <SelectTrigger className="h-9 w-44 border-white/25 bg-white/10 text-white max-sm:w-32" aria-label={t("adm_view_as")}><SelectValue /></SelectTrigger>
                <SelectContent>{ROLES.map((r) => <SelectItem key={r} value={r}>{t("adm_r_" + r)}</SelectItem>)}</SelectContent>
              </Select>
            : <span className="rounded-lg bg-white/10 px-3 py-1.5 text-sm font-semibold">{t("adm_r_" + a.role)}</span>}
          <ThemeToggle onDark />
          <LanguageMenu className="text-white hover:bg-white/10 hover:text-white" />
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white max-md:hidden" asChild><Link to="/dashboard"><ArrowLeft />{t("adm_student_app")}</Link></Button>
          {cloudOn && cloud.session && <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" title={`${accountLabel(cloud.session)} · ${t("signout")}`} aria-label={t("signout")}
            onClick={() => void signOut().then(() => nav("/admin/login"))}><LogOut /></Button>}
        </div>
      </header>
      <div role="note" className="flex items-start gap-2 border-b border-warn-line bg-warn-bg px-5 py-2 text-[13px] text-warn-ink max-md:px-3">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden /><span>{cloudOn ? <><b>{t("adm_live")}</b> {t("adm_live_d", { who: accountLabel(cloud.session) })}</> : <><b>{t("adm_preview")}</b> {t("adm_preview_d")}</>}</span>
      </div>
      <Dialog open={drawer} onOpenChange={setDrawer}>
        <SheetContent aria-describedby={undefined}>
          <DialogTitle className="sr-only">{t("menu")}</DialogTitle>
          <div className="flex h-[64px] items-center gap-2 bg-deep px-4 font-display text-lg font-bold text-white">SAT1600 <span className="rounded-md bg-white/15 px-2 py-0.5 text-xs uppercase">{t("adm_admin")}</span></div>
          <Side onNav={() => setDrawer(false)} />
          <div className="border-t border-line p-3"><Link to="/dashboard" className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-green-ink"><ArrowLeft className="size-4" />{t("adm_student_app")}</Link></div>
        </SheetContent>
      </Dialog>
      <div className={cn("grid lg:grid-cols-[232px_minmax(0,1fr)]", mini && "lg:grid-cols-[72px_minmax(0,1fr)]")}>
        <aside className="sticky top-[64px] h-[calc(100dvh-64px)] overflow-y-auto border-r border-line bg-surface max-lg:hidden"><Side mini={mini} /></aside>
        <main id="main" className="min-w-0 px-7 pb-16 pt-6 max-md:px-4">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-5"><Outlet /></div>
        </main>
      </div>
    </div>
  );
}

/** Title row with breadcrumb used by every admin page. */
export function AdminHead({ title, sub, crumb, children }: { title: string; sub?: string; crumb?: string; children?: ReactNode }) {
  const { t } = useT();
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <nav aria-label={t("adm_crumbs")} className="mb-1 text-xs font-semibold text-ink-2"><Link to="/admin" className="text-ink-2 hover:text-green-ink">{t("adm_admin")}</Link>{crumb && <> / <span>{crumb}</span></>}</nav>
        <h1 className="text-[clamp(24px,2.4vw,30px)] font-extrabold leading-tight">{title}</h1>
        {sub && <p className="mt-1 text-ink-2">{sub}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}
