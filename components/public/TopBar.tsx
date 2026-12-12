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
    <header className="relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
      <Link href="/" className="group flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition group-hover:bg-white/20">
          <Compass className="h-5 w-5 text-amber-300" />
        </div>
        <div>
          <span className="block text-lg font-semibold tracking-tight text-white">
            Linstour
          </span>
          <span className="block text-[11px] tracking-wide text-white/70">
            {tagline}
          </span>
        </div>
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <WeatherBadge weather={weather} />
        <PreferenceSwitchers locale={locale} currency={currency} />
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
    </header>
  );
}
