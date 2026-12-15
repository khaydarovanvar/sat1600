// SAT1600 · English audio recorder (Supabase Edge Function "tts").
//
// An ADMIN opens Admin → English audio on the website and sends batches of lesson lines here.
// This function turns each line into speech with ElevenLabs and saves the MP3 into the public
// "english-audio" Storage bucket under a deterministic name (sha256 of voice+speed+text), the
// same name the website computes, so students simply play files — nothing here runs for them.
// Lines whose file already exists are skipped, so re-running a lesson costs nothing.
//
// Settings: keep "Verify JWT" ON. Only signed-in admins pass the role check below.
// Secrets (Supabase → Edge Functions → Secrets):
//   ELEVENLABS_API_KEY  key restricted to Text to Speech
//
// Voices (IDs are public, not secrets). f = female, m = male, n = narrator.
// If a test clip sounds wrong (for example "f" plays a male voice), swap the IDs here and redeploy.
const VOICE: Record<string, string> = {
  f: "sEvGe9OwdHzYMnAxOHZM", // voice 1
  m: "ZF6FPAbjXT4488VcRRnw", // voice 2
  n: "auq43ws1oslv0tO4BDa7", // voice 3 - narrator: words, examples, texts, second same-gender speaker
};
// Models: cheap and fast for words/examples/exercises, expressive for dialogues and texts.
const MODEL = { flash: "eleven_flash_v2_5", v3: "eleven_v3" } as const;
// ElevenLabs has no 48 kbps MP3; the nearest are 32 and 64 kbps (all mono).
const FORMAT = { flash: "mp3_22050_32", v3: "mp3_44100_64" } as const;
const BUCKET = "english-audio";
const MAX_ITEMS = 40;
const MAX_CHARS = 2600;

import { createClient } from "npm:@supabase/supabase-js@2";

const ALLOWED_ORIGINS = [
  "https://khaydarovanvar.github.io",
  "http://localhost:5173",
  "http://localhost:4173",
];
function cors(origin: string | null) {
  const allow = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
}
function anonKey(): string {
  const legacy = Deno.env.get("SUPABASE_ANON_KEY");
  if (legacy) return legacy;
  try {
    const keys = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}");
    return keys.default || (Object.values(keys)[0] as string);
  } catch { return ""; }
}

type Item = { text: string; voice: "f" | "m" | "n"; slow?: boolean; model: "flash" | "v3"; test?: string };

async function pathFor(i: Item): Promise<string> {
  const h = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`v1|${i.voice}|${i.slow ? "s" : "n"}|${i.text.trim()}`),
  );
  const hex = [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return i.test ? `test/${i.test}.mp3` : `${hex}.mp3`;
}

async function speak(i: Item, key: string): Promise<Uint8Array> {
  const body: Record<string, unknown> = { text: i.text, model_id: MODEL[i.model] };
  if (i.slow && i.model === "flash") body.voice_settings = { speed: 0.75 };
  const r = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE[i.voice]}?output_format=${FORMAT[i.model]}`,
    { method: "POST", headers: { "xi-api-key": key, "content-type": "application/json" }, body: JSON.stringify(body) },
  );
  if (!r.ok) throw new Error(`elevenlabs ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return new Uint8Array(await r.arrayBuffer());
}

Deno.serve(async (req) => {
  const headers = { ...cors(req.headers.get("origin")), "content-type": "application/json" };
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req.headers.get("origin")) });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "method" }), { status: 405, headers });

  const url = Deno.env.get("SUPABASE_URL") || "";
  const auth = req.headers.get("authorization") || "";
  const user = createClient(url, anonKey(), { global: { headers: { Authorization: auth } } });
  const { data: role, error: roleErr } = await user.rpc("my_admin_role");
  if (roleErr || !role) return new Response(JSON.stringify({ error: "admin only" }), { status: 403, headers });

  let items: Item[] = [];
  let dry = false;
  try {
    const b = await req.json();
    dry = !!b.dry;
    if (!Array.isArray(b.items) || b.items.length === 0 || b.items.length > MAX_ITEMS) throw 0;
    for (const it of b.items) {
      if (typeof it.text !== "string" || !it.text.trim() || it.text.length > MAX_CHARS) throw 0;
      if (it.voice !== "f" && it.voice !== "m" && it.voice !== "n") throw 0;
      if (it.model !== "flash" && it.model !== "v3") throw 0;
      if (it.test != null && !/^[a-z0-9-]{1,60}$/.test(it.test)) throw 0;
      items.push({ text: it.text.trim(), voice: it.voice, slow: !!it.slow, model: it.model, test: it.test });
    }
  } catch {
    return new Response(JSON.stringify({ error: "bad request" }), { status: 400, headers });
  }

  const key = Deno.env.get("ELEVENLABS_API_KEY") || "";
  if (!key && !dry) return new Response(JSON.stringify({ error: "no ELEVENLABS_API_KEY secret" }), { status: 500, headers });
  const service = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "");

  const out: { path: string; status: "made" | "had" | "dry" | "error"; chars: number; note?: string }[] = [];
  let made = 0, chars = 0;
  for (const i of items) {
    const path = await pathFor(i);
    try {
      if (!i.test) {
        // Skip lines recorded earlier - replaying a lesson must cost nothing.
        const head = await fetch(`${url}/storage/v1/object/public/${BUCKET}/${path}`, { method: "HEAD" });
        if (head.ok) { out.push({ path, status: "had", chars: 0 }); continue; }
      }
      if (dry) { out.push({ path, status: "dry", chars: i.text.length }); chars += i.text.length; continue; }
      const mp3 = await speak(i, key);
      const up = await service.storage.from(BUCKET).upload(path, mp3, { contentType: "audio/mpeg", upsert: true });
      if (up.error) throw new Error(up.error.message);
      made++; chars += i.text.length;
      out.push({ path, status: "made", chars: i.text.length });
    } catch (e) {
      out.push({ path, status: "error", chars: 0, note: String((e as Error).message || e).slice(0, 200) });
    }
  }
  // Credits: flash counts half a credit per character, v3 a full credit (check your ElevenLabs plan).
  const credits = items.reduce((s, i, k) => (out[k]?.status === "made" || out[k]?.status === "dry" ? s + i.text.length * (i.model === "flash" ? 0.5 : 1) : s), 0);
  return new Response(JSON.stringify({ items: out, made, chars, credits: Math.round(credits) }), { status: 200, headers });
});
