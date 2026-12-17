const FORMAT_HINT = "Формат: /weather <город>\nНапример: /weather Минск";

export interface CurrentWeatherView {
  name: string;
  country: string;
  localtime: string;
  condition: string;
  tempC: number;
  feelsLikeC: number;
  windKph: number;
  humidity: number;
}

export const weatherPresenter = {
  currentWeather({ name, country, localtime, condition, tempC, feelsLikeC, windKph, humidity }: CurrentWeatherView): string {
    return (
      `🌤 ${name}, ${country} (${localtime})\n` +
      `${condition}, ${tempC}°C (ощущается как ${feelsLikeC}°C)\n` +
      `Ветер ${windKph} км/ч, влажность ${humidity}%`
    );
  },

  cityMissing(): string {
    return `🤔 Не указан город.\n${FORMAT_HINT}`;
  },

  cityNotFound(city: string): string {
    return `❌ Не нашёл город «${city}».\n${FORMAT_HINT}`;
  },

  unavailable(): string {
    return "⚠️ Сервис погоды сейчас недоступен, попробуй позже.";
  },
};
