import type { SupportedLocale } from "@/lib/translations";

export const SUPPORTED_CURRENCIES = ["EUR", "BRL", "USD", "GBP"] as const;
export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];

export type CurrencyRates = Record<SupportedCurrency, number>;

export interface RatesPayload {
  base: "EUR";
  rates: CurrencyRates;
  isFallback: boolean;
}

const DEFAULT_FALLBACK_RATES: CurrencyRates = {
  EUR: 1,
  BRL: 6.1,
  USD: 1.08,
  GBP: 0.84,
};

function parseFrankfurterRates(data: unknown): Partial<CurrencyRates> {
  const parsed: Partial<CurrencyRates> = { EUR: 1 };

  if (Array.isArray(data)) {
    for (const item of data) {
      if (item && typeof item === "object") {
        const record = item as Record<string, unknown>;
        const quote = record["quote"];
        const rate = record["rate"];
        if (
          typeof rate === "number" &&
          (quote === "BRL" || quote === "USD" || quote === "GBP")
        ) {
          parsed[quote] = rate;
        }
      }
    }
    return parsed;
  }

  if (data && typeof data === "object" && "rates" in data) {
    const ratesObj = (data as { rates?: Record<string, unknown> }).rates;
    if (ratesObj && typeof ratesObj === "object") {
      for (const code of ["BRL", "USD", "GBP"] as const) {
        if (typeof ratesObj[code] === "number") {
          parsed[code] = ratesObj[code];
        }
      }
    }
  }

  return parsed;
}

/**
 * Busca as taxas de câmbio em relação ao EUR via Frankfurter API (Banco Central Europeu)
 * com cache Next.js (1 hora) e fallback seguro.
 */
export async function getExchangeRates(): Promise<RatesPayload> {
  try {
    const response = await fetch(
      "https://api.frankfurter.dev/v2/rates?base=EUR&quotes=BRL,USD,GBP",
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) {
      throw new Error(`Frankfurter API HTTP ${response.status}`);
    }

    const json: unknown = await response.json();
    const parsed = parseFrankfurterRates(json);

    if (!parsed.BRL || !parsed.USD || !parsed.GBP) {
      throw new Error("Incomplete currency rates in Frankfurter response");
    }

    return {
      base: "EUR",
      rates: {
        EUR: 1,
        BRL: parsed.BRL,
        USD: parsed.USD,
        GBP: parsed.GBP,
      },
      isFallback: false,
    };
  } catch (error) {
    console.warn("[CurrencyService] Fallback activated:", error);
    return {
      base: "EUR",
      rates: DEFAULT_FALLBACK_RATES,
      isFallback: true,
    };
  }
}

const INTL_LOCALES: Record<SupportedLocale, string> = {
  pt: "pt-PT",
  en: "en-US",
  es: "es-ES",
};

/**
 * Converte um valor em EUR para a moeda selecionada e formata com Intl.NumberFormat.
 */
export function formatPriceFromEur(
  amountEur: number,
  currency: SupportedCurrency,
  rates: CurrencyRates,
  locale: SupportedLocale = "pt",
): string {
  const rate = rates[currency] ?? 1;
  const converted = Math.round(amountEur * rate);

  return new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(converted);
}
