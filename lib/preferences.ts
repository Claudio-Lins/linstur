import { cookies } from "next/headers";
import { SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/translations";
import {
  SUPPORTED_CURRENCIES,
  type SupportedCurrency,
} from "@/lib/services/currency";

export const LOCALE_COOKIE = "linstour_locale";
export const CURRENCY_COOKIE = "linstour_currency";

export async function getUserPreferences(): Promise<{
  locale: SupportedLocale;
  currency: SupportedCurrency;
}> {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get(LOCALE_COOKIE)?.value;
  const rawCurrency = cookieStore.get(CURRENCY_COOKIE)?.value;

  const locale: SupportedLocale = SUPPORTED_LOCALES.includes(
    rawLocale as SupportedLocale,
  )
    ? (rawLocale as SupportedLocale)
    : "pt";

  const currency: SupportedCurrency = SUPPORTED_CURRENCIES.includes(
    rawCurrency as SupportedCurrency,
  )
    ? (rawCurrency as SupportedCurrency)
    : "EUR";

  return { locale, currency };
}
