import Link from "next/link";
import { Compass } from "lucide-react";
import type { WeatherInfo } from "@/lib/services/weather";
import type { SupportedLocale } from "@/lib/translations";
import type { SupportedCurrency } from "@/lib/services/currency";
import { WeatherBadge } from "@/components/public/WeatherBadge";
import { PreferenceSwitchers } from "@/components/public/PreferenceSwitchers";
import { GoogleUserMenu } from "@/components/public/GoogleUserMenu";

interface TopBarProps {
  tagline: string;
  myBookingsLabel: string;
  signOutLabel: string;
  weather: WeatherInfo | null;
  locale: SupportedLocale;
  currency: SupportedCurrency;
}

export function TopBar({
  tagline,
  myBookingsLabel,
  signOutLabel,
  weather,
  locale,
  currency,
}: TopBarProps) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="group flex items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition group-hover:bg-white/20 sm:h-10 sm:w-10">
            <Compass className="h-4 w-4 text-amber-300 sm:h-5 sm:w-5" />
          </div>
          <div>
            <span className="block text-base font-semibold tracking-tight text-white sm:text-lg">
              Linstour
            </span>
            <span className="hidden text-[11px] tracking-wide text-white/70 sm:block">
              {tagline}
            </span>
          </div>
        </Link>

        {/* No mobile, seletores compactos ficam alinhados ao lado da marca */}
        <div className="lg:hidden">
          <PreferenceSwitchers locale={locale} currency={currency} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-start sm:gap-3">
        <WeatherBadge weather={weather} />
        <div className="hidden lg:block">
          <PreferenceSwitchers locale={locale} currency={currency} />
        </div>
        <div className="flex items-center gap-2">
          <GoogleUserMenu
            myBookingsLabel={myBookingsLabel}
            signOutLabel={signOutLabel}
          />
          <Link
            href="/admin"
            className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/70 backdrop-blur-md transition hover:border-white/30 hover:bg-white/15 hover:text-white"
          >
            CMS
          </Link>
        </div>
      </div>
    </header>
  );
}
