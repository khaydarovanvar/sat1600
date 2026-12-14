import { useSyncExternalStore } from "react";
import { createClient, type Session, type SupabaseClient } from "@supabase/supabase-js";
import { PREFIX, PROGRESS_KEYS } from "@sat1600/shared";
import { applyPrefs, engine, kv, onKvChange } from "@/lib/store";
import { applyTheme } from "@/lib/theme";
import { currentLang, setLang } from "@/lib/i18n";
import type { AdminRole, Lang } from "@sat1600/shared";

/* Accounts and progress sync (Supabase).
   The project URL and publishable key are public by design; the secret key never reaches the browser.
   Without them the app runs exactly as before: guest mode, progress kept on this device only. */

const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
export const cloudOn = !!(URL_ && KEY);
/* Telegram bot: its numeric ID and username are public (they appear in every Telegram login). The token is not, and lives only in Supabase. */
const TG_ID = Number(import.meta.env.VITE_TELEGRAM_BOT_ID || 0);
const TG_FN = import.meta.env.VITE_TELEGRAM_FUNCTION || "telegram-login";
export const telegramOn = cloudOn && TG_ID > 0;

const REMEMBER = "sb-sat1600-remember";
const OWNER = "sb-sat1600-owner"; // account the progress on this device belongs to
const DIRTY = "sb-sat1600-dirty"; // keys changed here that the server hasn't confirmed yet
const PENDING_ERR = "sb-sat1600-auth-error";

/** Progress that follows the account. Device-only things (downloads, sidebar state, sample flag, admin preview) stay local. */
export const SYNC_KEYS = [...PROGRESS_KEYS.filter((k) => k !== "dl"), "setup", "user", "privacy", "prefs", "lang", "inbox", "connect", "helpfb", "gm_country", "exam"];
const SYNCED = new Set(SYNC_KEYS);

/* "Keep me signed in" off → the session lives only until the browser closes. */
const authStorage = {
  getItem: (k: string) => { try { return sessionStorage.getItem(k) ?? localStorage.getItem(k); } catch { return null; } },
  setItem: (k: string, v: string) => {
    try {
      if (localStorage.getItem(REMEMBER) === "0") { sessionStorage.setItem(k, v); localStorage.removeItem(k); }
      else { localStorage.setItem(k, v); sessionStorage.removeItem(k); }
    } catch { /* blocked storage */ }
  },
  removeItem: (k: string) => { try { sessionStorage.removeItem(k); localStorage.removeItem(k); } catch { /* ignore */ } },
};

export const sb: SupabaseClient | null = cloudOn
  ? createClient(URL_!, KEY!, { auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true, storageKey: "sb-sat1600-auth", storage: authStorage } })
  : null;

/** Address the sign-in providers send the student back to (works on GitHub Pages and locally). */
export const appBase = () => location.origin + location.pathname;

/* ---------- observable state ---------- */
export type SyncState = "off" | "idle" | "syncing" | "offline" | "error";
/** role: the account's admin role from the database (null = student). roleReady: false while it is being checked. */
type State = { ready: boolean; session: Session | null; sync: SyncState; conflict: boolean; role: AdminRole | null; roleReady: boolean };
let st: State = { ready: !cloudOn, session: null, sync: "off", conflict: false, role: null, roleReady: !cloudOn };
const subs = new Set<() => void>();
const put = (p: Partial<State>) => { st = { ...st, ...p }; subs.forEach((f) => f()); };
const subscribe = (f: () => void) => { subs.add(f); return () => subs.delete(f); };
export function useCloud() { return useSyncExternalStore(subscribe, () => st); }
export const cloudState = () => st;

/* ---------- raw local helpers (bypass kv so applying server data doesn't queue it again) ---------- */
const raw = {
  get: (k: string) => { try { return localStorage.getItem(PREFIX + k); } catch { return null; } },
  set: (k: string, v: string | null) => { try { if (v == null) localStorage.removeItem(PREFIX + k); else localStorage.setItem(PREFIX + k, v); } catch { /* full */ } },
};
const ls = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string | null) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* ignore */ } },
};
const dirty = (): string[] => { try { return JSON.parse(ls.get(DIRTY) || "[]"); } catch { return []; } };
const setDirty = (keys: string[]) => ls.set(DIRTY, keys.length ? JSON.stringify([...new Set(keys)]) : null);
export const isSample = () => kv.get<boolean>("sample", false);
const uid = () => st.session?.user.id;

/* ---------- push ---------- */
let timer: ReturnType<typeof setTimeout> | undefined;
let applying = false;
let flushing: Promise<void> | null = null;

/* The account remembers its language so emails (confirm, password reset) arrive in it. */
let langTimer: ReturnType<typeof setTimeout> | undefined;
function rememberLang() {
  clearTimeout(langTimer);
  langTimer = setTimeout(() => {
    const l = currentLang();
    if (sb && st.session && st.session.user.user_metadata?.lang !== l) void sb.auth.updateUser({ data: { lang: l } }).catch(() => undefined);
  }, 1500);
}

function queue(key: string) {
  if (key === "lang" && !applying && uid()) rememberLang();
  if (applying || !SYNCED.has(key) || !uid() || st.conflict || isSample()) return;
  setDirty([...dirty(), key]);
  clearTimeout(timer); timer = setTimeout(() => void flush(), 1500);
}

export function flush(): Promise<void> {
  if (flushing) return flushing;
  flushing = (async () => {
    const id = uid(), keys = dirty();
    if (isSample() && st.sync === "syncing") put({ sync: "idle" }); // sample numbers are never uploaded
    if (!sb || !id || !keys.length || st.conflict || isSample()) return;
    if (!navigator.onLine) { put({ sync: "offline" }); return; }
    put({ sync: "syncing" });
    const sent = new Map(keys.map((k) => [k, raw.get(k)] as const));
    const rows: { user_id: string; key: string; value: unknown }[] = [], gone: string[] = [];
    for (const [k, v] of sent) { if (v == null) gone.push(k); else { try { rows.push({ user_id: id, key: k, value: JSON.parse(v) }); } catch { /* corrupt value: skip */ } } }
    try {
      if (rows.length) { const { error } = await sb.from("progress_kv").upsert(rows, { onConflict: "user_id,key" }); if (error) throw error; }
      if (gone.length) { const { error } = await sb.from("progress_kv").delete().eq("user_id", id).in("key", gone); if (error) throw error; }
      // keys changed again while uploading stay queued
      setDirty(dirty().filter((k) => !sent.has(k) || raw.get(k) !== sent.get(k)));
      kv.set("lastsync", Date.now());
      put({ sync: dirty().length ? "syncing" : "idle" });
      if (dirty().length) { clearTimeout(timer); timer = setTimeout(() => void flush(), 1500); }
    } catch {
      put({ sync: navigator.onLine ? "error" : "offline" });
      clearTimeout(timer); timer = setTimeout(() => void flush(), 30000);
    }
  })().finally(() => { flushing = null; });
  return flushing;
}

/* ---------- pull ---------- */
let pending: { key: string; value: unknown }[] = []; // the account's progress, applied once the student chooses
let lastPull = 0;
let firstPull: Promise<void> = Promise.resolve();
/** Resolves once a fresh sign-in has loaded the account's progress (so the next page shows the right data). */
export const accountReady = () => firstPull;

function hasProgress(snapshot: Record<string, string>) {
  return ["att", "mocks", "les", "diag", "battles", "comps", "voc", "ielts"].some((k) => {
    const v = snapshot[k]; if (!v) return false;
    try { const x = JSON.parse(v); return Array.isArray(x) ? x.length > 0 : x && typeof x === "object" ? Object.keys(x).length > 0 : !!x; } catch { return false; }
  });
}
const snapshot = () => Object.fromEntries(SYNC_KEYS.map((k) => [k, raw.get(k)]).filter(([, v]) => v != null)) as Record<string, string>;

function applyRemote(rows: { key: string; value: unknown }[], keepLocal: string[] = []) {
  applying = true;
  try {
    const remote = new Map(rows.map((r) => [r.key, JSON.stringify(r.value)]));
    for (const k of SYNC_KEYS) if (!keepLocal.includes(k)) raw.set(k, remote.get(k) ?? null);
  } finally { applying = false; }
  afterApply();
}
function afterApply() {
  const l = kv.get<Lang | null>("lang", null);
  if (l && l !== currentLang()) setLang(l);
  applyPrefs(); applyTheme();
  kv.set("lastsync", Date.now()); // also re-renders the app
}

async function pull(first: boolean) {
  const id = uid(); if (!sb || !id) return;
  put({ sync: "syncing" });
  const { data, error } = await sb.from("progress_kv").select("key,value");
  if (error) { put({ sync: navigator.onLine ? "error" : "offline" }); return; }
  lastPull = Date.now();
  const rows = (data || []) as { key: string; value: unknown }[];
  const owner = ls.get(OWNER);
  if (first && owner !== id) {
    if (isSample()) { // sample numbers never reach an account
      engine.clearProgress();
      if (engine.user().nick === "sample_learner") raw.set("user", null);
    }
    const local = snapshot();
    if (owner && owner !== id) { applyRemote(rows); ls.set(OWNER, id); setDirty([]); }
    else if (!rows.length) { ls.set(OWNER, id); setDirty(Object.keys(local)); seedName(); await flush(); }
    else if (hasProgress(local)) { pending = rows; put({ conflict: true }); }
    else { applyRemote(rows); ls.set(OWNER, id); setDirty([]); }
  } else {
    applyRemote(rows, dirty()); // changes not yet uploaded stay
    if (dirty().length) await flush();
  }
  if (!st.conflict) put({ sync: dirty().length ? "syncing" : "idle" });
}

/** Telegram accounts get a placeholder address that is never shown or used. */
export const realEmail = (s: Session | null) => { const e = s?.user.email || ""; return e.endsWith(".invalid") ? "" : e; };

/** Fills the profile name from Google or Telegram when the student hasn't typed one. */
function seedName() {
  const m = st.session?.user.user_metadata || {};
  const u = engine.user(), email = realEmail(st.session);
  const name = (m.full_name || m.name || "").toString().slice(0, 60);
  if (!u.name && name) engine.set("user", { ...u, name, email: email || u.email });
  else if (!u.email && email) engine.set("user", { ...u, email });
}

/** The student chose what to do with progress made on this device before signing in. */
export async function resolveConflict(keep: "account" | "device") {
  const id = uid(); if (!id) return;
  if (keep === "device") setDirty(SYNC_KEYS); // this device's progress (still in place) replaces the account's
  else applyRemote(pending);
  pending = []; ls.set(OWNER, id); put({ conflict: false });
  if (keep === "device") afterApply();
  await flush();
}

/* ---------- sign-out ---------- */
export async function signOut() {
  if (sb && uid() && !st.conflict) { try { await flush(); } catch { /* offline: keep going */ } }
  if (sb) await sb.auth.signOut({ scope: "local" }).catch(() => undefined);
  applying = true;
  try { for (const k of [...SYNC_KEYS, "sample", "lastsync", "examsess", "mocksess"]) if (k !== "lang" && k !== "prefs") raw.set(k, null); } finally { applying = false; }
  ls.set(OWNER, null); setDirty([]); pending = [];
  put({ session: null, sync: "off", conflict: false, role: null, roleReady: true });
  kv.del("lastsync");
}

/* ---------- auth redirects (Google, email links) ---------- */
export type AuthReturn = { to: string } | null;
function takeReturn(): AuthReturn {
  const q = new URLSearchParams(location.search);
  if (!q.has("auth") && !q.has("error") && !q.has("code")) return null;
  const kind = q.get("auth"), err = q.get("error_description") || q.get("error");
  if (err) { ls.set(PENDING_ERR, err); return { to: kind === "admin" ? "/admin/login" : "/login" }; }
  if (kind === "recovery") return { to: "/reset-password" };
  if (kind === "admin") return { to: "/admin" };
  return { to: engine.setup().target ? "/dashboard" : "/onboarding/target" };
}
/** An error the sign-in provider sent back, shown once on the sign-in page. */
export function takeAuthError() { const e = ls.get(PENDING_ERR); ls.set(PENDING_ERR, null); return e; }
export const setRemember = (on: boolean) => ls.set(REMEMBER, on ? null : "0");

/* ---------- start ---------- */
export function startCloud() {
  onKvChange(queue);
  if (!sb) return;
  const back = takeReturn();
  sb.auth.onAuthStateChange((ev, session) => {
    const before = uid();
    put({ session });
    if (ev === "PASSWORD_RECOVERY") location.hash = "#/reset-password";
    if (session && session.user.id !== before) {
      firstPull = new Promise<void>((done) => setTimeout(() => void pull(true).finally(done), 0));
      void firstPull.then(() => { if (back) location.hash = "#" + (back.to === "/login" || back.to === "/reset-password" || back.to.startsWith("/admin") ? back.to : (engine.setup().target ? "/dashboard" : "/onboarding/target")); });
    }
    if (session?.user.id !== before) void loadRole();
  });
  void sb.auth.getSession().then(({ data }) => {
    // Supabase has read ?code= by now; tidy the address bar.
    if (back) history.replaceState(history.state, "", location.pathname + location.hash);
    put({ ready: true, session: data.session });
    if (!data.session) put({ role: null, roleReady: true });
    if (!data.session && back && back.to.startsWith("/admin")) location.hash = "#/admin/login";
    else if (!data.session && back && back.to !== "/login" && back.to !== "/reset-password") location.hash = "#/login";
    else if (!data.session && back) location.hash = "#" + back.to;
  });
  window.addEventListener("online", () => void flush());
  const refresh = () => { if (document.visibilityState === "visible" && uid() && !st.conflict && Date.now() - lastPull > 60000) void pull(false); };
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pagehide", () => { if (dirty().length) void flush(); });
}

/* ---------- admin role (checked by the database, not the browser) ---------- */
let roleReq = 0;
export async function loadRole(): Promise<AdminRole | null> {
  const id = uid(), n = ++roleReq;
  if (!sb || !id) { put({ role: null, roleReady: true }); return null; }
  put({ roleReady: false });
  let role: AdminRole | null = null;
  try { const { data, error } = await sb.rpc("my_admin_role"); if (!error && typeof data === "string") role = data as AdminRole; } catch { /* offline: treat as student */ }
  if (n === roleReq) put({ role, roleReady: true });
  return role;
}
/** True when admin pages and developer tools may be shown: the local build (no accounts) or an account with an admin role. */
export const adminAllowed = (s: State = st) => !cloudOn || !!s.role;

export type TeamMember = { user_id: string; email: string | null; name: string | null; telegram: string | null; role: AdminRole; granted_at: string; last_sign_in: string | null };
export async function listTeam(): Promise<TeamMember[]> {
  if (!sb) return [];
  const { data, error } = await sb.rpc("list_admins"); if (error) throw error; return (data || []) as TeamMember[];
}
export async function setTeamRole(who: string, role: AdminRole | null) {
  if (!sb) throw new Error("not_configured");
  const { error } = await sb.rpc("set_admin_role", { who, new_role: role }); if (error) throw error;
}
/** Database messages from set_admin_role → translation keys. */
export function teamErr(e: unknown) {
  const m = String((e as { message?: string })?.message || "");
  for (const k of ["no_account", "self", "not_allowed", "forbidden", "bad_role"]) if (m.includes(k)) return "tma_e_" + k;
  return "tma_e_failed";
}

/** Signed-in email, or the Telegram username, for the account menu. */
export function accountLabel(s: Session | null) {
  if (!s) return "";
  const m = s.user.user_metadata || {};
  if (m.provider === "telegram") return m.telegram_username ? `@${m.telegram_username} · Telegram` : `${m.full_name || ""} · Telegram`;
  return realEmail(s) || m.full_name || m.name || "";
}

/* ---------- Telegram ---------- */
type TgUser = Record<string, string | number>;
declare global { interface Window { Telegram?: { Login?: { auth: (o: { bot_id: number; request_access?: string; lang?: string }, cb: (u: TgUser | false) => void) => void } } } }
let tgScript: Promise<void> | null = null;
/** Loads Telegram's login script ahead of the click, so the Telegram window isn't blocked as a pop-up. */
export function preloadTelegram() {
  if (!telegramOn || tgScript) return tgScript;
  tgScript = new Promise<void>((ok, fail) => {
    const el = document.createElement("script");
    el.src = "https://telegram.org/js/telegram-widget.js?22"; el.async = true;
    el.onload = () => ok(); el.onerror = () => { tgScript = null; fail(new Error("telegram_script")); };
    document.head.appendChild(el);
  });
  return tgScript;
}
/** Opens Telegram's login window, has Supabase check it, and signs in. Resolves false if the student closed the window. */
export function signInWithTelegram(lang: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const login = window.Telegram?.Login;
    if (!sb || !login) { reject(new Error("telegram_script")); return; }
    login.auth({ bot_id: TG_ID, lang }, (u) => {
      if (!u) { resolve(false); return; }
      void (async () => {
        try {
          const r = await fetch(`${URL_}/functions/v1/${TG_FN}`, { method: "POST", headers: { "content-type": "application/json", apikey: KEY! }, body: JSON.stringify(u) });
          const body = await r.json().catch(() => ({}));
          if (!r.ok || !body.token_hash) throw Object.assign(new Error(body.error || "telegram_failed"), { code: body.error || "telegram_failed", status: r.status });
          const { error } = await sb!.auth.verifyOtp({ token_hash: body.token_hash, type: "email" });
          if (error) throw error;
          resolve(true);
        } catch (e) { reject(e); }
      })();
    });
  });
}

/** Maps a Supabase auth error to a translation key. */
export function authErr(e: unknown): string {
  const x = e as { code?: string; message?: string; status?: number } | null;
  const code = x?.code || "", msg = (x?.message || "").toLowerCase();
  if (code === "invalid_credentials" || msg.includes("invalid login")) return "ae_bad";
  if (code === "email_not_confirmed" || msg.includes("not confirmed")) return "ae_unconf";
  if (code === "user_already_exists" || code === "email_exists" || msg.includes("already registered")) return "ae_exists";
  if (code === "weak_password") return "ae_weak";
  if (code.startsWith("over_") || x?.status === 429) return "ae_rate";
  if (code === "signup_disabled") return "ae_off";
  if (code === "same_password") return "ae_same";
  if (code === "email_address_invalid") return "e_email";
  if (code === "expired") return "tg_expired";
  if (code === "bad_signature" || code === "bad_payload" || code === "telegram_failed" || code === "account_failed" || code === "session_failed" || code === "not_configured") return "tg_fail";
  if (x?.message === "telegram_script") return "tg_script";
  if (!navigator.onLine || msg.includes("fetch")) return "ae_net";
  return "ae_gen";
}
