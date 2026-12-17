// Setup type definitions for built-in Supabase Runtime APIs
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import { config } from "../../src/config.ts";
import { routeMessage, type TelegramMessage } from "../../src/presentation/telegram-webhook-router.ts";

// Only the Update fields this function reads.
interface TelegramUpdate {
  message?: TelegramMessage;
}

async function handleWebhook(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return Response.json({ message: "Method Not Allowed" }, { status: 405, headers: { Allow: "POST" } });
  }

  if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== config.webhookSecret) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const update: TelegramUpdate = await req.json();

    if (update.message) {
      await routeMessage(update.message);
    }
  } catch (error) {
    console.error("webhook error:", error instanceof Error ? error.message : error);
  }

  // Always 200 after the secret check: any other status makes Telegram repeat the update.
  return Response.json({});
}

export default {
  fetch: withSupabase({ auth: "none" }, handleWebhook),
};
