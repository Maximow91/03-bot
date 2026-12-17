import { config } from "../config.ts";

export interface CurrentWeather {
  name: string;
  country: string;
  localtime: string;
  condition: string;
  tempC: number;
  feelsLikeC: number;
  windKph: number;
  humidity: number;
}

export type WeatherResult =
  | ({ status: "ok" } & CurrentWeather)
  | { status: "not-found" }
  | { status: "unavailable" };

// Only the response fields this client reads.
interface WeatherApiResponse {
  error?: { code?: number };
  location?: { name: string; country: string; localtime: string };
  current?: {
    condition: { text: string };
    temp_c: number;
    feelslike_c: number;
    wind_kph: number;
    humidity: number;
  };
}

export const weatherApiClient = {
  baseUrl: "https://api.weatherapi.com",

  async getCurrentWeather(city: string): Promise<WeatherResult> {
    try {
      const query = new URLSearchParams({ key: config.weatherApiKey ?? "", q: city, lang: "ru" });
      const response = await fetch(`${this.baseUrl}/v1/current.json?${query}`);
      const data: WeatherApiResponse = await response.json();

      if (response.status === 400 && data.error?.code === 1006) {
        return { status: "not-found" };
      }
      if (!response.ok || !data.location || !data.current) {
        return { status: "unavailable" };
      }
      return {
        status: "ok",
        name: data.location.name,
        country: data.location.country,
        localtime: data.location.localtime,
        condition: data.current.condition.text,
        tempC: data.current.temp_c,
        feelsLikeC: data.current.feelslike_c,
        windKph: data.current.wind_kph,
        humidity: data.current.humidity,
      };
    } catch {
      return { status: "unavailable" };
    }
  },
};
