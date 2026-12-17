export type RateResult =
  | { status: "ok"; date: string; rate: number }
  | { status: "unknown-currency"; currency: string }
  | { status: "unavailable" };

// Only the response fields this client reads.
interface FrankfurterRateResponse {
  date?: string;
  rate?: unknown;
  message?: string;
}

export const frankfurterApiClient = {
  baseUrl: "https://api.frankfurter.dev",

  async getRate(from: string, to: string): Promise<RateResult> {
    try {
      const response = await fetch(`${this.baseUrl}/v2/rate/${encodeURIComponent(from)}/${encodeURIComponent(to)}`);
      const data: FrankfurterRateResponse = await response.json();

      const invalidCurrency = String(data.message ?? "").match(/invalid currency: (\S+)/)?.[1];
      if (response.status === 422 && invalidCurrency) {
        return { status: "unknown-currency", currency: invalidCurrency };
      }
      if (!response.ok || typeof data.rate !== "number") {
        return { status: "unavailable" };
      }
      return { status: "ok", date: data.date as string, rate: data.rate };
    } catch {
      return { status: "unavailable" };
    }
  },
};
