import { telegramApiClient } from "../adapters/telegram-api-client.ts";
import { weatherApiClient } from "../adapters/weather-api-client.ts";
import { weatherPresenter } from "../presentation/weather-presenter.ts";

export interface WeatherInput {
  chatId: number;
  city: string;
}

export const weatherUseCase = {
  async execute({ chatId, city }: WeatherInput): Promise<void> {
    if (typeof city !== "string" || !city.trim()) {
      await telegramApiClient.sendMessage(chatId, weatherPresenter.cityMissing());
      return;
    }

    const weather = await weatherApiClient.getCurrentWeather(city);

    if (weather.status === "not-found") {
      await telegramApiClient.sendMessage(chatId, weatherPresenter.cityNotFound(city));
      return;
    }
    if (weather.status !== "ok") {
      await telegramApiClient.sendMessage(chatId, weatherPresenter.unavailable());
      return;
    }

    await telegramApiClient.sendMessage(chatId, weatherPresenter.currentWeather(weather));
  },
};
