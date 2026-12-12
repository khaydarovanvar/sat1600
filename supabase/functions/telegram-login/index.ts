// SAT1600 · Sign in with Telegram (Supabase Edge Function "telegram-login").
//
// The website's "Continue with Telegram" button gets a signed login from Telegram and sends it here.
// This function checks Telegram's signature with the bot token (a Supabase secret, never sent to the
// browser), finds or creates the student's account, and returns a one-time token the website exchanges
// for a normal Supabase session.
//
// Secrets: TELEGRAM_BOT_TOKEN (set in Supabase → Edge Functions → Secrets).
// Settings: turn OFF "Verify JWT" for this function — the Telegram signature is the check.

import { createClient } from "npm:@supabase/supabase-js@2";

const ALLOWED_ORIGINS = [
  "https://khaydarovanvar.github.io",
  "http://localhost:5173",
  "http://localhost:4173",
];
const MAX_AGE_SECONDS = 3600; // a login from Telegram is accepted for one hour

// --- verify start
/** Checks a Telegram Login Widget payload. https://core.telegram.org/widgets/login#checking-authorization */
export async function verifyTelegram(data: Record<string, any>, botToken: string, nowSeconds: number): Promise<string> {
  if (!data || typeof data !== "object" || typeof data.hash !== "string" || !data.id || !data.auth_date) return "bad_payload";
  const fields = Object.keys(data).filter((k) => k !== "hash" && data[k] !== undefined && data[k] !== null).sort();
  const checkString = fields.map((k) => `${k}=${data[k]}`).join("\n");
  const enc = new TextEncoder();
  const secret = await crypto.subtle.digest("SHA-256", enc.encode(botToken));
  const key = await crypto.subtle.importKey("raw", secret, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(checkString)));
  const hex = Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
  const given = String(data.hash).toLowerCase();
  let diff = hex.length ^ given.length;
  for (let i = 0; i < hex.length; i++) diff |= hex.charCodeAt(i) ^ (given.charCodeAt(i) || 0);
  if (diff !== 0) return "bad_signature";
  const age = nowSeconds - Number(data.auth_date);
  if (!(age >= -60 && age <= MAX_AGE_SECONDS)) return "expired";
  return "ok";
}
// --- verify end

/** Telegram accounts have no email, so each gets a private placeholder address on a domain that can never receive mail. */
const placeholderEmail = (id: string | number) => `tg${id}@telegram.sat1600.invalid`;

function cors(origin: string | null) {
  const allow = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
}

function serviceKey(): string {
  const legacy = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (legacy) return legacy;
  try { // newer projects expose secret keys as JSON
    const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    return keys.default || Object.values(keys)[0] as string;
  } catch { return ""; }
}

Deno.serve(async (req) => {
  const h = { ...cors(req.headers.get("origin")), "Content-Type": "application/json" };
  const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: h });
  if (req.method === "OPTIONS") return new Response(null, { headers: h });
  if (req.method !== "POST") return reply(405, { error: "method_not_allowed" });

  const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
  const url = Deno.env.get("SUPABASE_URL");
  const key = serviceKey();
  if (!botToken || !url || !key) return reply(500, { error: "not_configured" });

  let data: Record<string, unknown>;
  try { data = await req.json(); } catch { return reply(400, { error: "bad_payload" }); }
  // Only Telegram's own fields take part in the check.
  const allowed = ["id", "first_name", "last_name", "username", "photo_url", "auth_date", "hash"];
  data = Object.fromEntries(Object.entries(data || {}).filter(([k]) => allowed.includes(k)));

  const check = await verifyTelegram(data, botToken, Math.floor(Date.now() / 1000));
  if (check !== "ok") return reply(401, { error: check });

  const admin = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const email = placeholderEmail(data.id as string);
  const name = [data.first_name, data.last_name].filter(Boolean).join(" ").slice(0, 60);
  const meta = {
    provider: "telegram",
    telegram_id: String(data.id),
    telegram_username: data.username ?? null,
    full_name: name,
    avatar_url: data.photo_url ?? null,
  };

  const created = await admin.auth.admin.createUser({ email, email_confirm: true, user_metadata: meta });
  if (created.error && !/already|exists|registered/i.test(created.error.message)) {
    console.error("createUser", created.error.message);
    return reply(500, { error: "account_failed" });
  }
  const link = await admin.auth.admin.generateLink({ type: "magiclink", email });
  if (link.error || !link.data?.properties?.hashed_token) {
    console.error("generateLink", link.error?.message);
    return reply(500, { error: "session_failed" });
  }
  // Keep name, username and photo current.
  if (!created.data?.user) await admin.auth.admin.updateUserById(link.data.user.id, { user_metadata: meta });

  return reply(200, { token_hash: link.data.properties.hashed_token });
});
