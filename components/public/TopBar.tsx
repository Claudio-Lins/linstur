// components/public/TopBar.tsx
import Link from "next/link";
import { BrandLogo } from "@/components/public/BrandLogo";
import type { WeatherInfo } from "@/lib/services/weather";
import type { SupportedLocale } from "@/lib/translations";
import type { SupportedCurrency } from "@/lib/services/currency";
import { WeatherBadge } from "@/components/public/WeatherBadge";
import { PreferenceSwitchers } from "@/components/public/PreferenceSwitchers";
import { ThemeToggle } from "@/components/public/ThemeToggle";
import { GoogleUserMenu } from "@/components/public/GoogleUserMenu";

interface TopBarProps {
  tagline: string;
  myBookingsLabel: string;
  signOutLabel: string;
  themeToggleLabel: string;
  weather: WeatherInfo | null;
  locale: SupportedLocale;
  currency: SupportedCurrency;
}

export function TopBar({
  tagline,
  myBookingsLabel,
  signOutLabel,
  themeToggleLabel,
  weather,
  locale,
  currency,
}: TopBarProps) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="group flex items-center gap-2.5 sm:gap-3">
          {/* Logo via BrandLogo (next/image) */}
          <BrandLogo
            alt="LinsTur Portugal"
            className="h-11 w-11 transition group-hover:scale-105 sm:h-12 sm:w-12"
          />
          <div>
            <span className="hidden text-[11px] font-medium tracking-wide text-foreground/80 sm:block">
              {tagline}
            </span>
          </div>
        </Link>

        {/* No mobile, seletores compactos ficam alinhados ao lado da marca */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <PreferenceSwitchers locale={locale} currency={currency} />
          <ThemeToggle label={themeToggleLabel} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-start sm:gap-3">
        <WeatherBadge weather={weather} />
        <div className="hidden items-center gap-2 lg:flex">
          <PreferenceSwitchers locale={locale} currency={currency} />
          <ThemeToggle label={themeToggleLabel} />
        </div>
        <div className="flex items-center gap-2">
          <GoogleUserMenu
            myBookingsLabel={myBookingsLabel}
            signOutLabel={signOutLabel}
          />
          <Link
            href="/admin"
            className="rounded-full border border-surface-border bg-surface-soft px-3 py-1.5 text-xs text-foreground/70 backdrop-blur-md transition hover:border-surface-border-strong hover:bg-surface-hover hover:text-foreground"
          >
            CMS
          </Link>
        </div>
      </div>
    </header>
  );
}
