import type { SystemHealthStatus } from "@/types/scam";

const env = (key: string, fallback = "") => process.env[key]?.trim() || fallback;

export function getServerConfig() {
  const supabaseUrl = env("SUPABASE_URL");
  const supabaseServiceRoleKey = env("SUPABASE_SERVICE_ROLE_KEY");
  const telegramBotToken = env("TELEGRAM_BOT_TOKEN");
  const telegramChatId = env("TELEGRAM_CHAT_ID");

  return {
    geminiApiKey: env("GEMINI_API_KEY"),
    geminiModel: env("GEMINI_MODEL", "gemini-2.5-flash"),
    supabaseUrl,
    supabaseServiceRoleKey,
    telegramBotToken,
    telegramChatId,
    supabaseConfigured: Boolean(supabaseUrl && supabaseServiceRoleKey),
    telegramConfigured: Boolean(telegramBotToken && telegramChatId),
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
    telegramConfigured: cfg.telegramConfigured,
    activeAiLabel,
    storageLabel: cfg.supabaseConfigured
      ? "Supabase PostgreSQL"
      : "Penyimpanan Lokal (.data/store.json)",
    telegramLabel: cfg.telegramConfigured
      ? "Telegram Bot Aktif (Live)"
      : "Simulasi Telegram (isi TELEGRAM_BOT_TOKEN)",
  };
}
