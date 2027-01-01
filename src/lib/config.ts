import type { SystemHealthStatus } from "@/types/scam";

const env = (key: string, fallback = "") => process.env[key]?.trim() || fallback;

export function getServerConfig() {
  const supabaseUrl = env("SUPABASE_URL");
  const supabaseServiceRoleKey = env("SUPABASE_SERVICE_ROLE_KEY");

  return {
    geminiApiKey: env("GEMINI_API_KEY"),
    geminiModel: env("GEMINI_MODEL", "gemini-2.5-flash"),
    supabaseUrl,
    supabaseServiceRoleKey,
    supabaseConfigured: Boolean(supabaseUrl && supabaseServiceRoleKey),
  };
}

export function getSystemHealth(): SystemHealthStatus {
  const cfg = getServerConfig();
  const geminiConfigured = Boolean(cfg.geminiApiKey);

  const activeAiLabel = geminiConfigured
    ? `Gemini Flash (${cfg.geminiModel})`
    : "Mode Demo Heuristik (isi GEMINI_API_KEY)";

  return {
    geminiConfigured,
    supabaseConfigured: cfg.supabaseConfigured,
    activeAiLabel,
    storageLabel: cfg.supabaseConfigured
      ? "Supabase PostgreSQL"
      : "Penyimpanan Lokal (.data/store.json)",
  };
}
