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
}

export function PreferenceSwitchers({
  locale,
  currency,
}: PreferenceSwitchersProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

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
      className={`flex items-center gap-2 transition-opacity ${isPending ? "opacity-70" : "opacity-100"}`}
    >
      <div className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 backdrop-blur-md">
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

      <div className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 backdrop-blur-md">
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
