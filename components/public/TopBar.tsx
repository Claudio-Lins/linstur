import Link from "next/link";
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
          <img
            src="/logos/linstur_lg_07.png"
            alt="LinsTur Portugal"
            className="h-10 w-auto rounded-lg bg-white/95 p-0.5 shadow-md transition group-hover:scale-105 sm:h-11"
          />
          <div>
            <span className="hidden text-[11px] font-medium tracking-wide text-white/80 sm:block">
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
