"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Globe, Coins } from "lucide-react";
import { SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/translations";
import {
  SUPPORTED_CURRENCIES,
  type SupportedCurrency,
} from "@/lib/services/currency";

interface PreferenceSwitchersProps {
  locale: SupportedLocale;
  currency: SupportedCurrency;
  variant?: "glass" | "solid";
}

export function PreferenceSwitchers({
  locale,
  currency,
  variant = "glass",
}: PreferenceSwitchersProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const pillSurface =
    variant === "solid"
      ? "border-white/25 bg-zinc-950/90 shadow-lg backdrop-blur-md"
      : "border-white/20 bg-white/10 backdrop-blur-md";

  async function updatePreference(payload: {
    locale?: SupportedLocale;
    currency?: SupportedCurrency;
  }): Promise<void> {
    await fetch("/api/preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div
      className={`flex items-center gap-1.5 sm:gap-2 transition-opacity ${
        isPending ? "opacity-70" : "opacity-100"
      }`}
    >
      {/* Mobile: seletores compactos */}
      <div className="flex items-center gap-1.5 sm:hidden">
        <label className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium text-white ${pillSurface}`}>
          <Globe className="h-3 w-3 text-amber-300" />
          <select
            aria-label="Language"
            value={locale}
            onChange={(e) =>
              updatePreference({ locale: e.target.value as SupportedLocale })
            }
            className="cursor-pointer bg-transparent text-xs font-semibold uppercase text-white outline-none"
          >
            {SUPPORTED_LOCALES.map((loc) => (
              <option key={loc} value={loc} className="bg-zinc-900 text-white">
                {loc.toUpperCase()}
              </option>
            ))}
          </select>
        </label>

        <label className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium text-white ${pillSurface}`}>
          <Coins className="h-3 w-3 text-amber-300" />
          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) =>
              updatePreference({
                currency: e.target.value as SupportedCurrency,
              })
            }
            className="cursor-pointer bg-transparent text-xs font-semibold uppercase text-white outline-none"
          >
            {SUPPORTED_CURRENCIES.map((cur) => (
              <option key={cur} value={cur} className="bg-zinc-900 text-white">
                {cur}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Desktop / Tablet: pílulas completas */}
      <div className={`hidden items-center gap-1 rounded-full border px-2.5 py-1 sm:flex ${pillSurface}`}>
        <Globe className="h-3.5 w-3.5 text-white/75" />
        {SUPPORTED_LOCALES.map((loc) => (
          <button
            key={loc}
            type="button"
            onClick={() => updatePreference({ locale: loc })}
            className={`cursor-pointer rounded-full px-1.5 py-0.5 text-xs font-medium uppercase transition ${
              locale === loc
                ? "bg-white text-zinc-950"
                : "text-white/80 hover:text-white"
            }`}
          >
            {loc}
          </button>
        ))}
      </div>

      <div className={`hidden items-center gap-1 rounded-full border px-2.5 py-1 sm:flex ${pillSurface}`}>
        <Coins className="h-3.5 w-3.5 text-white/75" />
        {SUPPORTED_CURRENCIES.map((cur) => (
          <button
            key={cur}
            type="button"
            onClick={() => updatePreference({ currency: cur })}
            className={`cursor-pointer rounded-full px-1.5 py-0.5 text-xs font-medium transition ${
              currency === cur
                ? "bg-white text-zinc-950"
                : "text-white/80 hover:text-white"
            }`}
          >
            {cur}
          </button>
        ))}
      </div>
    </div>
  );
}
