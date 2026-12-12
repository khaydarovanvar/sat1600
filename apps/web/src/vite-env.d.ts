/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  readonly VITE_TELEGRAM_BOT_ID?: string;
  readonly VITE_TELEGRAM_FUNCTION?: string;
  /** Name of the Supabase Edge Function for the live AI tutor (supabase/functions/ai-tutor). Unset = tutor answers from the written solution only. */
  readonly VITE_AI_FUNCTION?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
