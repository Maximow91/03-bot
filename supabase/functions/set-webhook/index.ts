// Setup type definitions for built-in Supabase Runtime APIs
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import { config } from "../../src/config.ts";
import { telegramApiClient } from "../../src/adapters/telegram-api-client.ts";

// Registers the telegram-webhook function as the bot's webhook.
// Call once after deploy (and after changing the URL or WEBHOOK_SECRET):
//   curl -X POST "$PUBLIC_URL/functions/v1/set-webhook"
// No caller auth for now (auth: "none"): anyone who knows the URL can call it.

async function setWebhook(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return Response.json({ message: "Method Not Allowed" }, { status: 405, headers: { Allow: "POST" } });
  }

  const missing = config.findMissing();
  if (missing.length > 0) {
    console.error(`Missing environment variables: ${missing.join(", ")}`);
    return Response.json({ missing }, { status: 500 });
  }

  const webhookUrl = `${config.publicUrl}/functions/v1/telegram-webhook`;
  const result = await telegramApiClient.setWebhook(webhookUrl);
  console.log("setWebhook:", webhookUrl, result);

  return Response.json(result, { status: result?.ok ? 200 : 502 });
}

export default {
  fetch: withSupabase({ auth: "none" }, setWebhook),
};
