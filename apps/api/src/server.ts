/* SAT1600 API: progress sync (Supabase) and the AI tutor. */
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { z } from "zod";
import { BANK, PROGRESS_KEYS } from "@sat1600/shared";
import { env, supabaseReady } from "./env.js";
import { requireUser } from "./supabase.js";

export const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: env.origins }));
app.use(express.json({ limit: "512kb" }));

app.get("/health", (_req, res) => res.json({ ok: true, database: supabaseReady(), ai: !!env.aiKey }));

/* ---------- Progress sync: the same keys the web app stores locally ---------- */
const SYNC_KEYS = new Set([...PROGRESS_KEYS, "setup", "user", "prefs", "privacy", "lang"]);
const Put = z.object({ items: z.array(z.object({ key: z.string().refine((k) => SYNC_KEYS.has(k), "unknown key"), value: z.unknown() })).max(64) });

app.get("/api/progress", requireUser, async (req, res) => {
  const { data, error } = await req.db!.from("progress_kv").select("key,value,updated_at");
  if (error) return res.status(500).json({ error: "read_failed" });
  res.json({ items: data });
});

app.put("/api/progress", requireUser, async (req, res) => {
  const p = Put.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "invalid_body", issues: p.error.issues });
  const rows = p.data.items.map((i) => ({ user_id: req.userId!, key: i.key, value: i.value ?? null, updated_at: new Date().toISOString() }));
  const { error } = await req.db!.from("progress_kv").upsert(rows, { onConflict: "user_id,key" });
  if (error) return res.status(500).json({ error: "write_failed" });
  res.json({ ok: true, saved: rows.length });
});

/* ---------- AI tutor (server-side only) ---------- */
const Ask = z.object({ qid: z.string().max(16), message: z.string().trim().min(1).max(1000), lang: z.enum(["en", "ru", "uz"]).default("en") });

app.post("/api/tutor", async (req, res) => {
  const p = Ask.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "invalid_body" });
  const q = BANK[p.data.qid];
  if (!q) return res.status(404).json({ error: "unknown_question" });
  // Until an AI provider is connected, answer from the verified written solution only.
  if (!env.aiKey) return res.json({ mode: "grounded", connected: false, steps: q.steps, answer: q.answer });
  // Provider integration goes here; keep answers grounded in q.steps and never reveal keys to the client.
  return res.status(501).json({ error: "ai_provider_not_implemented" });
});

if (process.argv[1]?.endsWith("server.ts") || process.argv[1]?.endsWith("server.js")) {
  app.listen(env.port, () => console.log(`SAT1600 API on http://localhost:${env.port}`));
}
