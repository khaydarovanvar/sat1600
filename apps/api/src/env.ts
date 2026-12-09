/* Server configuration from environment variables. Secrets never reach the browser. */
export const env = {
  port: Number(process.env.PORT || 8787),
  /** Comma-separated list of web origins allowed to call the API. */
  origins: (process.env.CORS_ORIGINS || "http://localhost:5173,https://khaydarovanvar.github.io").split(",").map((s) => s.trim()),
  supabaseUrl: process.env.SUPABASE_URL || "",
  /** Public anon key: requests run as the signed-in user, so row-level security applies. */
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
  /** Set when an AI provider is connected for the tutor. */
  aiKey: process.env.AI_API_KEY || "",
};
export const supabaseReady = () => !!(env.supabaseUrl && env.supabaseAnonKey);
