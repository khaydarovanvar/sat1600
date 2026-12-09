import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { NextFunction, Request, Response } from "express";
import { env, supabaseReady } from "./env.js";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express { interface Request { db?: SupabaseClient; userId?: string } }
}

/** Verifies the Supabase access token and attaches a client that acts as that user (RLS applies). */
export async function requireUser(req: Request, res: Response, next: NextFunction) {
  if (!supabaseReady()) return res.status(503).json({ error: "database_not_configured" });
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ error: "missing_token" });
  const db = createClient(env.supabaseUrl, env.supabaseAnonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await db.auth.getUser(token);
  if (error || !data.user) return res.status(401).json({ error: "invalid_token" });
  req.db = db; req.userId = data.user.id;
  next();
}
