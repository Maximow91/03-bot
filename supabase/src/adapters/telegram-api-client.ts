import { config } from "../config.ts";

// Common shape of every Bot API response.
export interface TelegramResponse<T> {
  ok: boolean;
  result?: T;
  description?: string;
  error_code?: number;
}

export const telegramApiClient = {
  baseUrl: `https://api.telegram.org/bot${config.telegramToken}`,

  async getUpdates(offset: number): Promise<unknown[] | undefined> {
    const response = await fetch(`${this.baseUrl}/getUpdates?offset=${offset}`);
    const data: TelegramResponse<unknown[]> = await response.json();
    return data.result;
  },

  async sendMessage(chatId: number, text: string): Promise<void> {
    await fetch(`${this.baseUrl}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
  },

  async setWebhook(webhookUrl: string): Promise<TelegramResponse<boolean>> {
    const response = await fetch(`${this.baseUrl}/setWebhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: webhookUrl, secret_token: config.webhookSecret }),
    });
    return response.json();
  },
};
