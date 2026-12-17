const FORMAT_HINT = "Формат: /convert <сумма> <из валюты> <в валюту>\nНапример: /convert 100 USD EUR";

const formatNumber = (value: number): string => value.toLocaleString("en-US", { maximumFractionDigits: 4 });

export interface ConvertedView {
  amount: number;
  from: string;
  to: string;
  result: number;
  rate: number;
  date: string;
}

export const convertCurrencyPresenter = {
  converted({ amount, from, to, result, rate, date }: ConvertedView): string {
    return `💱 ${formatNumber(amount)} ${from} = ${formatNumber(result)} ${to}\nКурс на ${date}: 1 ${from} = ${rate} ${to}`;
  },

  invalidRequest(): string {
    return `🤔 Не понял запрос.\n${FORMAT_HINT}`;
  },

  unknownCurrency(code: string): string {
    return `❌ Не знаю такую валюту (${code}).\n${FORMAT_HINT}`;
  },

  unavailable(): string {
    return "⚠️ Сервис курсов сейчас недоступен, попробуй позже.";
  },
};
