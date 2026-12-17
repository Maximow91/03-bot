import { startGreetingUseCase } from "../application/start-greeting-use-case.ts";
import { convertCurrencyUseCase } from "../application/convert-currency-use-case.ts";
import { weatherUseCase } from "../application/weather-use-case.ts";
import { unrecognizedMessageUseCase } from "../application/unrecognized-message-use-case.ts";

// Only the Message fields the router reads.
export interface TelegramMessage {
  chat: { id: number };
  from?: { first_name?: string };
  text?: string;
}

interface ConvertArgs {
  amount: number;
  from: string | undefined;
  to: string | undefined;
}

const AMOUNT_PATTERN = /^\d+([.,]\d+)?$/;

const parseConvertArgs = (args: string[]): ConvertArgs => {
  const [amountText, from, to] = args.length === 3 ? args : [];
  const amount = AMOUNT_PATTERN.test(amountText ?? "") ? Number(amountText.replace(",", ".")) : Number.NaN;
  return { amount, from, to };
};

export async function routeMessage(message: TelegramMessage): Promise<void> {
  const chatId = message.chat.id;
  const [firstWord = "", ...args] = (message.text ?? "").trim().split(/\s+/);
  const command = firstWord.toLowerCase().split("@")[0];

  switch (command) {
    case "/start":
      await startGreetingUseCase.execute({ chatId, firstName: message.from?.first_name });
      break;
    case "/convert":
      await convertCurrencyUseCase.execute({ chatId, ...parseConvertArgs(args) });
      break;
    case "/weather":
      await weatherUseCase.execute({ chatId, city: args.join(" ") });
      break;
    default:
      await unrecognizedMessageUseCase.execute({ chatId });
  }
}
