import { telegramApiClient } from "../adapters/telegram-api-client.ts";
import { frankfurterApiClient } from "../adapters/frankfurter-api-client.ts";
import { convertCurrencyPresenter } from "../presentation/convert-currency-presenter.ts";

export interface ConvertCurrencyInput {
  chatId: number;
  amount: number;
  from: string | undefined;
  to: string | undefined;
}

type ValidConvertCurrencyInput = ConvertCurrencyInput & { from: string; to: string };

const isCurrencyCode = (value: unknown): value is string => typeof value === "string" && /^[a-z]{3,5}$/i.test(value);

const isValid = (input: ConvertCurrencyInput): input is ValidConvertCurrencyInput =>
  Number.isFinite(input.amount) && input.amount > 0 && isCurrencyCode(input.from) && isCurrencyCode(input.to);

export const convertCurrencyUseCase = {
  async execute(input: ConvertCurrencyInput): Promise<void> {
    const { chatId, amount } = input;

    if (!isValid(input)) {
      await telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.invalidRequest());
      return;
    }

    const from = input.from.toUpperCase();
    const to = input.to.toUpperCase();
    const rate = await frankfurterApiClient.getRate(from, to);

    if (rate.status === "unknown-currency") {
      const code = rate.currency?.toUpperCase() ?? `${from}/${to}`;
      await telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.unknownCurrency(code));
      return;
    }
    if (rate.status !== "ok") {
      await telegramApiClient.sendMessage(chatId, convertCurrencyPresenter.unavailable());
      return;
    }

    await telegramApiClient.sendMessage(
      chatId,
      convertCurrencyPresenter.converted({ amount, from, to, result: amount * rate.rate, rate: rate.rate, date: rate.date }),
    );
  },
};
