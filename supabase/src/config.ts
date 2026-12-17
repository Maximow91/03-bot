import process from "node:process";

const isFilled = (value: unknown): boolean => {
  if (value === undefined || value === null) return false;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value === "string") return value.trim() !== "" && !/^<.*>$/.test(value.trim());
  return true;
};

const toEnvName = (field: string): string => field.replace(/([A-Z])/g, "_$1").toUpperCase();

export const config = {
  telegramToken: process.env.TELEGRAM_TOKEN,
  webhookSecret: process.env.WEBHOOK_SECRET,
  weatherApiKey: process.env.WEATHER_API_KEY,
  publicUrl: process.env.PUBLIC_URL,

  findMissing(): string[] {
    return Object.entries(this)
      .filter(([, value]) => typeof value !== "function" && !isFilled(value))
      .map(([field]) => toEnvName(field));
  },
};
