import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LifeBuoy, History, ShieldCheck, Wrench,
  Bell, Bookmark, BookOpen, Bot, CalendarDays, ClipboardList, Crown, Home, Info, LayoutGrid, Layers, LineChart, LogIn, LogOut,
  Swords, Trophy, Medal, Headphones, Mic, PenLine, Map as MapIcon, Library, Layers3, SpellCheck, Ear, Dumbbell, GraduationCap, Award, BookText,
  Users, UserPlus, MessageCircle, UsersRound,
  Menu, PanelLeftClose, PanelLeftOpen, Search, Settings, Target, Type, User, XCircle, CloudDownload,
} from "lucide-react";
import { markRead, notices, readMap, upcomingWindow } from "@sat1600/shared";
import { Avatar, useNoticeText, useWhen } from "@/components/account";
import { LC_SKILLS, VOCAB } from "@sat1600/shared";
import { cn } from "@/lib/utils";
import { examFor, type Exam } from "@/lib/examctx";
import { ieltsSetup, enState } from "@sat1600/shared";
import { ExplainLangSelect } from "@/components/english/xl";
import { useT } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { LanguageMenu, Logo } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Dialog, SheetContent, DialogTitle } from "@/components/ui/dialog";
import { useAccountLine } from "@/components/CloudUI";
import { adminAllowed, cloudOn, signOut, useCloud } from "@/lib/cloud";
import { syncXp } from "@/lib/xp";
import { useConnectInbox } from "@/lib/chat";
import { cnNoticeId, useCnNotices } from "@/components/connect/notice";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

type Item = { to: string; icon: ReactNode; key: string; soon?: boolean; end?: boolean; badge?: boolean } | null;
const ACCOUNT: Item[] = [
  { to: "/profile", icon: <User />, key: "nav_profile" },
  { to: "/subscription", icon: <Crown />, key: "nav_sub" },
  { to: "/offline", icon: <CloudDownload />, key: "nav_offline" },
  { to: "/settings", icon: <Settings />, key: "nav_settings" },
  { to: "/help", icon: <LifeBuoy />, key: "nav_help" },
];
const SAT_SIDE: Item[] = [
  { to: "/dashboard", icon: <Home />, key: "nav_home" },
  { to: "/learn", icon: <BookOpen />, key: "nav_learn" },
  { to: "/practice", icon: <Target />, key: "nav_practice", end: true },
  { to: "/mock-lobby", icon: <ClipboardList />, key: "nav_mock" },
  { to: "/question-bank", icon: <Layers />, key: "nav_bank" },
  { to: "/solution", icon: <Bot />, key: "nav_ai" },
  null,
  { to: "/planner", icon: <CalendarDays />, key: "nav_plan" },
  { to: "/analytics", icon: <LineChart />, key: "nav_analytics" },
  { to: "/vocabulary", icon: <Type />, key: "nav_vocab" },
  { to: "/bookmarks", icon: <Bookmark />, key: "nav_bm" },
  { to: "/mistakes", icon: <XCircle />, key: "nav_mistakes" },
  null,
  { to: "/leaderboard", icon: <Trophy />, key: "nav_leaderboard" },
  { to: "/competitions", icon: <Medal />, key: "nav_competitions" },
  { to: "/battle", icon: <Swords />, key: "nav_battle" },
  { to: "/connect", icon: <Users />, key: "cn_nav_t" },
  null,
  ...ACCOUNT,
];
const IELTS_SIDE: Item[] = [
  { to: "/ielts", icon: <Home />, key: "ie_nav_dash", end: true },
  { to: "/ielts/hub", icon: <BookOpen />, key: "ie_nav_hub" },
  { to: "/ielts/practice", icon: <Target />, key: "ie_pc_t", end: true },
  { to: "/ielts/mock", icon: <ClipboardList />, key: "ie_nav_mock" },
  { to: "/ielts/practice?view=sets", icon: <Layers />, key: "ie_nav_bank" },
  { to: "/ielts/tutor", icon: <Bot />, key: "ie_nav_ai" },
  null,
  { to: "/ielts/plan", icon: <CalendarDays />, key: "ie_nav_plan" },
  { to: "/ielts/analytics", icon: <LineChart />, key: "ie_nav_analytics" },
  { to: "/vocabulary", icon: <Type />, key: "nav_vocab" },
  { to: "/ielts/writing", icon: <PenLine />, key: "ie_ws_t" },
  { to: "/ielts/speaking", icon: <Mic />, key: "ie_sp_t" },
  null,
  { to: "/connect", icon: <Users />, key: "cn_nav_t" },
  null,
  ...ACCOUNT,
];
const ENGLISH_SIDE: Item[] = [
  { to: "/english", icon: <Home />, key: "eng_nav_dash", end: true },
  { to: "/english/courses", icon: <Library />, key: "eng_nav_courses" },
  { to: "/english/path", icon: <MapIcon />, key: "eng_nav_path" },
  { to: "/english/lessons", icon: <BookText />, key: "eng_nav_lessons" },
  { to: "/english/vocabulary", icon: <Type />, key: "eng_nav_vocab" },
  { to: "/english/grammar", icon: <SpellCheck />, key: "eng_nav_grammar" },
  { to: "/english/listening", icon: <Headphones />, key: "eng_nav_listening", soon: true },
  { to: "/english/reading", icon: <BookOpen />, key: "eng_nav_reading", soon: true },
  { to: "/english/writing", icon: <PenLine />, key: "eng_nav_writing", soon: true },
  { to: "/english/speaking", icon: <Mic />, key: "eng_nav_speaking", soon: true },
  { to: "/english/pronunciation", icon: <Ear />, key: "eng_nav_pron", soon: true },
  { to: "/english/bank", icon: <Layers3 />, key: "eng_nav_bank", soon: true },
  { to: "/english/practice", icon: <Dumbbell />, key: "eng_nav_practice", soon: true },
  { to: "/english/placement", icon: <GraduationCap />, key: "eng_nav_assess" },
  { to: "/english/teacher", icon: <Bot />, key: "eng_nav_ai", soon: true },
  { to: "/english/plan", icon: <CalendarDays />, key: "eng_nav_plan", soon: true },
  { to: "/english/progress", icon: <LineChart />, key: "eng_nav_progress", soon: true },
  { to: "/english/achievements", icon: <Award />, key: "eng_nav_ach", soon: true },
  { to: "/connect", icon: <Users />, key: "cn_nav_t" },
  null,
  ...ACCOUNT,
];
const ENGLISH_TOP = [
  { to: "/english", key: "eng_nav_dash" }, { to: "/english/courses", key: "eng_nav_courses" }, { to: "/english/path", key: "eng_nav_path" }, { to: "/english/lessons", key: "eng_nav_lessons" },
];
const CONNECT_SIDE: Item[] = [
  { to: "/connect", icon: <Home />, key: "cn_nav_home", end: true },
  { to: "/connect/discover", icon: <Search />, key: "cn_nav_discover" },
  { to: "/connect/requests", icon: <UserPlus />, key: "cn_nav_requests" },
  { to: "/connect/friends", icon: <Users />, key: "cn_nav_friends" },
  { to: "/connect/messages", icon: <MessageCircle />, key: "cn_nav_messages", badge: true },
  { to: "/connect/groups", icon: <UsersRound />, key: "cn_nav_groups" },
  null,
  { to: "/leaderboard", icon: <Trophy />, key: "nav_leaderboard" },
  { to: "/competitions", icon: <Medal />, key: "nav_competitions" },
  { to: "/battle", icon: <Swords />, key: "nav_battle" },
  null,
  { to: "/connect/privacy", icon: <ShieldCheck />, key: "cn_nav_privacy" },
  null,
  ...ACCOUNT,
];
const CONNECT_TOP = [
  { to: "/connect", key: "cn_nav_home" }, { to: "/connect/discover", key: "cn_nav_discover" },
  { to: "/connect/requests", key: "cn_nav_requests" }, { to: "/connect/friends", key: "cn_nav_friends" },
];
const IELTS_TOP = [
  { to: "/ielts", key: "ie_nav_dash" }, { to: "/ielts/practice", key: "ie_pc_t" }, { to: "/ielts/mock", key: "ie_nav_mock" }, { to: "/ielts/writing", key: "ie_ws_t" }, { to: "/ielts/speaking", key: "ie_sp_t" },
];
const TOP = [
  { to: "/dashboard", key: "nav_home" }, { to: "/learn", key: "nav_learn" }, { to: "/practice", key: "nav_practice" },
  { to: "/mock-lobby", key: "nav_mock" }, { to: "/question-bank", key: "nav_bank" }, { to: "/solution", key: "nav_ai" },
];

/** Which nav item a route belongs to. */
function section(path: string, search: string) {
  if (path === "/connect") return "/connect";
  if (path.startsWith("/connect/u/")) return "/connect/discover";
  if (path.startsWith("/connect/chat")) return "/connect/messages";
  if (path.startsWith("/connect/g/") || path.startsWith("/connect/groups")) return "/connect/groups";
  if (path.startsWith("/connect/")) return path;
  if (path.startsWith("/english/vocabulary") || path.startsWith("/english/word")) return "/english/vocabulary";
  if (path.startsWith("/english/grammar")) return "/english/grammar";
  if (path.startsWith("/english/courses") || path.startsWith("/english/level")) return "/english/courses";
  if (path.startsWith("/english/path") || path.startsWith("/english/unit")) return "/english/path";
  if (path.startsWith("/english/lesson")) return "/english/lessons";
  if (path.startsWith("/english/placement")) return "/english/placement";
  if (path.startsWith("/english")) return "/english";
  if (path.startsWith("/ielts/practice")) return search.includes("view=sets") ? "/ielts/practice?view=sets" : "/ielts/practice";
  if (path.startsWith("/ielts/reading") || path.startsWith("/ielts/listening")) return "/ielts/practice";
  if (path.startsWith("/ielts/writing")) return "/ielts/writing";
  if (path.startsWith("/ielts/mock")) return "/ielts/mock";
  if (path.startsWith("/ielts/hub")) return "/ielts/hub";
  if (path.startsWith("/ielts/plan")) return "/ielts/plan";
  if (path.startsWith("/ielts/analytics")) return "/ielts/analytics";
  if (path.startsWith("/ielts/tutor")) return "/ielts/tutor";
  if (path.startsWith("/ielts/speaking")) return "/ielts/speaking";
  if (path.startsWith("/ielts")) return "/ielts";
  if (path.startsWith("/learn") || path.startsWith("/topic") || path.startsWith("/lesson")) return "/learn";
  if (path.startsWith("/question-bank") || (path.startsWith("/practice") && search.includes("view=bank"))) return "/question-bank";
  if (path.startsWith("/practice")) return "/practice";
  if (path.startsWith("/mock") || path.startsWith("/exam")) return "/mock-lobby";
  if (path.startsWith("/support")) return "/help";
  if (path.startsWith("/ai-practice") || path === "/similar") return "/practice";
  if (path === "/mistake-intel") return "/mistakes";
  if (path === "/time-analysis" || path === "/progress") return "/analytics";
  if (path === "/study-plan") return "/planner";
  if (path === "/ai-history") return "/solution";
  if (path === "/graph-coach") return "/solution";
  if (path === "/flashcards") return "/vocabulary";
  if (path === "/results") return "/dashboard";
  if (path === "/downloads") return "/offline";
  if (path.startsWith("/profile")) return "/profile";
  if (path.startsWith("/competitions")) return "/competitions";
  if (path.startsWith("/battle")) return "/battle";
  return path;
}

/** SAT / IELTS switch in the top bar. */
function ExamSwitch({ exam }: { exam: Exam }) {
  const { t } = useT();
  const nav = useNavigate();
  const e = useEngine();
  const go = (x: Exam) => { kv.set("exam", x); nav(x === "sat" ? "/dashboard" : x === "english" ? (enState(e).setup.done ? "/english" : "/english/start") : ieltsSetup(e).done ? "/ielts" : "/ielts/setup"); };
  return (
    <div role="group" aria-label={t("ie_switch")} className="flex shrink-0 rounded-xl border border-line-2 bg-canvas p-0.5">
      {(["sat", "ielts", "english"] as const).map((x) => (
        <button key={x} type="button" aria-pressed={exam === x} onClick={() => exam !== x && go(x)}
          aria-label={x === "english" ? "English" : undefined}
          className={cn("rounded-[10px] px-2.5 py-1.5 text-xs font-extrabold tracking-wide max-sm:px-1.5 max-sm:text-[11px]", exam === x ? "bg-green text-white shadow-sm" : "text-ink-2 hover:text-green-ink")}>
          {x === "sat" ? "SAT" : x === "ielts" ? "IELTS" : <><span className="max-sm:hidden">ENGLISH</span><span className="sm:hidden" aria-hidden>ENG</span></>}</button>
      ))}
    </div>
  );
}

function SideNav({ onNavigate, mini, items, dark }: { onNavigate?: () => void; mini?: boolean; items: Item[]; dark?: boolean }) {
  const { t } = useT();
  const loc = useLocation();
  const cloud = useCloud();
  const { unreadMsgs } = useConnectInbox(cloudOn && !!cloud.session && items.some((it) => it?.badge));
  const active = section(loc.pathname, loc.search);
  return (
    <nav aria-label="App" className="flex flex-col gap-0.5 p-3">
      {dark && !mini && <p className="px-3 pb-2 pt-1 text-[11px] font-extrabold uppercase tracking-[.14em] text-white/60">{t("eng_academy")}</p>}
      {items.map((it, i) =>
        it == null ? <hr key={i} className={cn("mx-2 my-2", dark ? "border-white/15" : "border-line")} /> : it.soon ? (
          <span key={it.key} aria-disabled="true" className={cn("flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold [&_svg]:size-[18px]", dark ? "text-white/45" : "text-ink-2/70", mini && "justify-center px-0")} title={mini ? t(it.key) : undefined}>
            {it.icon}{!mini && <><span className="flex-1">{t(it.key)}</span><small className="text-[11px] font-medium">{t("soon")}</small></>}
          </span>
        ) : (
          <Link key={it.key} to={it.to} onClick={onNavigate} aria-current={active === it.to ? "page" : undefined} title={mini ? t(it.key) : undefined}
            className={cn("relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold no-underline [&_svg]:size-[18px]",
              dark ? cn("py-2 text-white/90 hover:bg-white/10 [&_svg]:text-white/70", active === it.to && "bg-[#0E8A4E] text-white shadow-sm [&_svg]:text-white")
                : cn("text-ink hover:bg-mint [&_svg]:text-ink-2", active === it.to && "bg-mint text-deep-ink [&_svg]:text-green-ink"), mini && "justify-center px-0")}>
            {it.icon}{!mini && <span className="flex-1">{t(it.key)}</span>}
            {it.badge && unreadMsgs > 0 && <span className={cn("grid min-w-[20px] place-items-center rounded-full bg-err px-1 text-[10px] font-bold leading-[20px] text-white", mini && "absolute right-1 top-1 min-w-[16px] leading-[16px]")} aria-label={t("cn_unread_n", { n: unreadMsgs })}>{unreadMsgs > 9 ? "9+" : unreadMsgs}</span>}
          </Link>
        ),
      )}
    </nav>
  );
}

function GlobalSearch() {
  const { t, l3 } = useT();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const res = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return [];
    const out: { to: string; label: string; kind: string }[] = [];
    LC_SKILLS.forEach((k) => (l3(k.name).toLowerCase().includes(s) || k.bank.toLowerCase().includes(s)) && out.push({ to: `/learn/s/${k.id}`, label: l3(k.name), kind: t("skill") }));
    LC_SKILLS.forEach((k) => k.lessons.forEach((l) => l.ready && l3(l.title).toLowerCase().includes(s) && out.push({ to: `/learn/l/${l.id}`, label: l3(l.title), kind: t("lesson") })));
    VOCAB.forEach((v) => v.w.includes(s) && out.push({ to: `/vocabulary?q=${v.w}`, label: v.w, kind: t("vocab") }));
    return out.slice(0, 8);
  }, [q, t, l3]);
  return (
    <Popover open={open && q.trim().length >= 2} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div role="search" className="relative ml-auto w-[min(240px,22vw)] max-lg:w-[min(320px,40vw)] max-md:hidden">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <label htmlFor="gsearch" className="sr-only">{t("search")}</label>
          <input id="gsearch" type="search" autoComplete="off" placeholder={t("search_ph")} value={q}
            onChange={(e) => { setQ(e.target.value); setOpen(true); }}
            onKeyDown={(e) => { if (e.key === "Enter" && res[0]) { nav(res[0].to); setQ(""); } }}
            className="h-10 w-full rounded-xl border border-line-2 bg-surface pl-9 pr-3 text-sm placeholder:text-ink-2/80 focus-visible:border-green focus-visible:outline-none" />
        </div>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] min-w-[280px] p-1.5" onOpenAutoFocus={(e) => e.preventDefault()}>
        {res.length ? res.map((r) => (
          <Link key={r.to} to={r.to} onClick={() => { setQ(""); setOpen(false); }} className="flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm text-ink no-underline hover:bg-mint">
            <span className="truncate">{r.label}</span><small className="shrink-0 text-ink-2">{r.kind}</small>
          </Link>
        )) : <p className="px-2.5 py-2 text-sm text-ink-2">{t("no_results")}</p>}
      </PopoverContent>
    </Popover>
  );
}

function BellMenu() {
  const { t } = useT();
  const E = useEngine();
  const nav = useNavigate();
  const when = useWhen(), text = useNoticeText();
  const [open, setOpen] = useState(false);
  const { list: social, unreadSet, markCnRead } = useCnNotices();
  const all = [...notices(E), ...social].sort((a, b) => b.at - a.at), read = readMap(E);
  const isRead = (n: { id: string; cat: string }) => (n.cat === "connect" ? !unreadSet.has(n.id) : !!read[n.id]);
  const unread = all.filter((n) => !isRead(n)).length;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={unread ? `${t("notif")}, ${t("nt_count", { n: unread })}` : t("notif")}>
          <Bell className="!size-5" />
          {unread > 0 && <span className="absolute right-1 top-1 grid min-w-[18px] place-items-center rounded-full bg-err px-1 text-[10px] font-bold leading-[18px] text-white" aria-hidden>{unread > 9 ? "9+" : unread}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[340px] p-2">
        <b className="block px-2 pb-1.5 pt-1">{t("notif")}</b>
        {all.length ? all.slice(0, 4).map((n) => { const x = text(n); return (
          <button key={n.id} type="button" onClick={() => { if (cnNoticeId(n.id) != null) markCnRead([n.id]); else markRead(E, [n.id]); setOpen(false); nav(n.to); }} className="flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left hover:bg-mint">
            <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", isRead(n) ? "bg-transparent" : "bg-green")} aria-hidden />
            <span className="min-w-0"><span className="block truncate text-sm font-semibold">{x.title}</span><small className="text-xs text-ink-2">{when(n.at)}</small></span>
          </button>); }) : <p className="px-2 py-1 text-sm text-ink-2">{t("notif_empty")}</p>}
        <Link to="/notifications" onClick={() => setOpen(false)} className="mt-1 block rounded-lg px-2 py-2 text-center text-sm font-semibold text-green-ink hover:bg-mint">{t("nt_all")}</Link>
      </PopoverContent>
    </Popover>
  );
}

export function AppShell() {
  const { t, lang } = useT();
  const e = useEngine();
  const loc = useLocation();
  const nav = useNavigate();
  const [drawer, setDrawer] = useState(false);
  const [mini, setMini] = useState(() => kv.get("sidemin", false));
  const mainRef = useRef<HTMLElement>(null);
  const u = e.user();
  const name = u.name || t("student");
  const initial = (name.trim()[0] || "S").toUpperCase();
  const acct = useAccountLine();
  const cloud = useCloud();
  const active = section(loc.pathname, loc.search);
  const stored = kv.get<Exam>("exam", "sat");
  const exam = examFor(loc.pathname, stored);
  useEffect(() => { if (exam !== stored) kv.set("exam", exam); }, [exam, stored]);
  const inConnect = loc.pathname.startsWith("/connect");
  /** Full-width workspace pages keep the header but not the sidebar (it stays in the menu). */
  const focus = loc.pathname.startsWith("/question-bank/q/");
  const side = inConnect ? CONNECT_SIDE : exam === "ielts" ? IELTS_SIDE : exam === "english" ? ENGLISH_SIDE : SAT_SIDE,
    top = inConnect ? CONNECT_TOP : exam === "ielts" ? IELTS_TOP : exam === "english" ? ENGLISH_TOP : TOP;
  const home = exam === "ielts" ? "/ielts" : exam === "english" ? "/english" : "/dashboard", eng = exam === "english";

  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  const uidNow = cloud.session?.user.id;
  useEffect(() => {
    if (!cloudOn || !uidNow) return;
    const t = setTimeout(() => { void syncXp(e, uidNow).catch(() => null); }, 4000);
    return () => clearTimeout(t);
  }, [uidNow]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-h-dvh">
      <a href="#main" className="sr-only-focusable fixed left-3 top-3 z-[60] rounded-lg bg-surface px-3 py-2 shadow-lift">Skip to content</a>
      <header className="sticky top-0 z-40 flex h-[68px] items-center gap-3.5 border-b border-line bg-surface px-5 max-md:gap-2 max-md:px-3">
        <Button variant="outline" size="icon" className={cn(!focus && "lg:hidden")} aria-label={t("menu")} aria-expanded={drawer} onClick={() => setDrawer(true)}><Menu /></Button>
        <Button variant="outline" size="icon" className={cn("max-lg:hidden", focus && "hidden")} aria-label={t("collapse")} aria-pressed={mini} onClick={() => { setMini(!mini); kv.set("sidemin", !mini); }}>
          {mini ? <PanelLeftOpen /> : <PanelLeftClose />}
        </Button>
        <Logo to={home} compact className="max-[380px]:hidden" />
        <ExamSwitch exam={exam} />
        <nav aria-label="Sections" className={cn("ml-4 flex gap-0.5", lang === "en" ? "max-[1280px]:hidden" : "max-[1700px]:hidden")}>
          {top.map((x) => (
            <Link key={x.key} to={x.to} aria-current={active === x.to ? "page" : undefined}
              className={cn("whitespace-nowrap px-2.5 py-2 text-sm font-semibold text-ink no-underline hover:text-green-ink", active === x.to && "text-green-ink shadow-[inset_0_-2px_0_#078443]")}>{t(x.key)}</Link>
          ))}
        </nav>
        <GlobalSearch />
        {e.isSample() && (
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-warn-line bg-warn-bg px-2.5 py-1 text-xs font-bold text-warn-ink max-md:ml-auto">
            <Info className="size-3.5" aria-hidden /><span className="max-sm:hidden">{t("sample_on")}</span>
            <button type="button" className="font-bold text-green-ink underline" onClick={() => e.clearProgress()}>{t("clear")}</button>
          </span>
        )}
        {eng && <ExplainLangSelect compact className={cn("max-sm:hidden", !e.isSample() && "md:ml-0")} />}
        {!e.isSample() && <span aria-hidden className="ml-auto sm:hidden" />}
        <ThemeToggle className={cn("max-sm:hidden", !e.isSample() && "max-md:ml-auto")} />
        <LanguageMenu />
        <BellMenu />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" aria-label={t("profile")} className="shrink-0 rounded-full">{u.avatar ? <Avatar name={name} src={u.avatar} size={40} /> : <span className="grid size-10 place-items-center rounded-full bg-green font-display text-base font-extrabold text-white">{initial}</span>}</button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>{name}<small className="block max-w-[260px] break-words font-normal text-ink-2">{acct}</small></DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => nav("/profile")}><User />{t("nav_profile")}</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => nav("/settings")}><Settings />{t("nav_settings")}</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => nav("/ai-history")}><History />{t("lh_t")}</DropdownMenuItem>
            {adminAllowed(cloud) && <>
              <DropdownMenuItem onSelect={() => nav("/admin")}><ShieldCheck />{t("adm_open")}</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => nav("/screens")}><LayoutGrid />{t("all_screens")}</DropdownMenuItem>
            </>}
            <DropdownMenuSeparator />
            {cloudOn && !cloud.session
              ? <DropdownMenuItem onSelect={() => nav("/login")}><LogIn />{t("u_signin_cta")}</DropdownMenuItem>
              : <DropdownMenuItem onSelect={() => { if (cloudOn) void signOut().then(() => nav("/login")); else nav("/"); }}><LogOut />{t("signout")}</DropdownMenuItem>}
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <Dialog open={drawer} onOpenChange={setDrawer}>
        <SheetContent aria-describedby={undefined}>
          <DialogTitle className="sr-only">{t("menu")}</DialogTitle>
          <div className="flex h-[68px] items-center justify-between border-b border-line px-4"><Logo to={home} /><ThemeToggle className="sm:hidden" /></div>
          <div className={cn("overflow-y-auto", eng && "min-h-full bg-deep")}><SideNav items={side} dark={eng} onNavigate={() => setDrawer(false)} /></div>
        </SheetContent>
      </Dialog>

      <div className={cn("grid min-h-[calc(100dvh-68px)]", !focus && "lg:grid-cols-[248px_minmax(0,1fr)]", !focus && mini && "lg:grid-cols-[76px_minmax(0,1fr)]")}>
        <aside className={cn("sticky top-[68px] h-[calc(100dvh-68px)] overflow-y-auto border-r max-lg:hidden", focus && "hidden", eng ? "border-deep bg-gradient-to-b from-deep to-[#053a27]" : "border-line bg-surface")}><SideNav items={side} mini={mini} dark={eng} /></aside>
        <main id="main" ref={mainRef} className={cn("min-w-0 px-7 pb-16 pt-6 max-md:px-4", focus && "px-5 pb-6 pt-4 max-md:px-3")}>
          <div className={cn("mx-auto flex flex-col gap-5", focus ? "max-w-[1680px]" : "max-w-[1280px]")}><MaintenanceBanner /><Outlet /></div>
        </main>
      </div>
    </div>
  );
}

/** Announces a maintenance window scheduled in System & Maintenance (W-A23): running now, or within 48 hours. */
function MaintenanceBanner() {
  const { t, date } = useT();
  useEngine();
  const w = upcomingWindow(kv);
  if (!w) return null;
  const f = (at: number) => date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const now = Date.now() >= w.from;
  return (
    <div role="status" className="flex items-start gap-2 rounded-xl border border-warn-line bg-warn-bg px-4 py-3 text-sm text-warn-ink">
      <Wrench className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p><b>{t(now ? "mw_banner_now" : "mw_banner", { a: f(w.from), b: f(w.to) })}</b> {w.msg}</p>
    </div>
  );
}
