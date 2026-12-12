/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  readonly VITE_TELEGRAM_BOT_ID?: string;
  readonly VITE_TELEGRAM_FUNCTION?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
