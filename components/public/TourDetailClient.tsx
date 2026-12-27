"use client";

// components/public/TourDetailClient.tsx

import { useCallback, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck2,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
} from "lucide-react";
import type { UiDictionary } from "@/lib/i18n/dictionary";
import { formatStopDuration, type SupportedLocale } from "@/lib/translations";
import type { SupportedCurrency } from "@/lib/services/currency";
import type { WeatherInfo } from "@/lib/services/weather";
import type { ResolvedSiteSettings } from "@/lib/site-settings";
import { TourMap, type MapStopItem } from "@/components/public/TourMap";
import { WeatherBadge } from "@/components/public/WeatherBadge";
import { PreferenceSwitchers } from "@/components/public/PreferenceSwitchers";
import { ThemeToggle } from "@/components/public/ThemeToggle";
import {
  BookingForm,
  type PricingTierOption,
} from "@/components/public/BookingForm";
import { TestimonialForm } from "@/components/public/TestimonialForm";
import { WhatsAppFloatingButton } from "@/components/public/WhatsAppFloatingButton";
import type { PublicTestimonialItem } from "@/components/public/FeaturedTestimonials";

interface TourDetailClientProps {
  tourId: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  durationHours: number;
  stops: MapStopItem[];
  tiers: PricingTierOption[];
  testimonials: PublicTestimonialItem[];
  weather: WeatherInfo | null;
  settings: ResolvedSiteSettings;
  locale: SupportedLocale;
  currency: SupportedCurrency;
  dict: UiDictionary;
}

export function TourDetailClient({
  tourId,
  title,
  subtitle,
  description,
  highlights,
  durationHours,
  stops,
  tiers,
  testimonials,
  weather,
  settings,
  locale,
  currency,
  dict,
}: TourDetailClientProps) {
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);

  const handleSelectStop = useCallback((stopId: string) => {
    setSelectedStopId(stopId);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Barra superior dedicada no mobile (não cobre o mapa nem o conteúdo) */}
      <header className="flex items-center justify-between gap-2 border-b border-surface-border bg-background px-4 py-3 lg:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-surface-soft px-3 py-1.5 text-xs font-medium text-foreground transition hover:bg-surface-hover"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-accent" />
          <span>{dict.backToHome}</span>
        </Link>

        <div className="flex items-center gap-1.5">
          <PreferenceSwitchers locale={locale} currency={currency} />
          <ThemeToggle label={dict.themeToggle} />
        </div>
      </header>

      {/* Área Principal: Mapa Interativo */}
      <div className="relative h-[44vh] w-full shrink-0 sm:h-[50vh] lg:h-full lg:flex-1">
        <TourMap
          stops={stops}
          stopPrefix={dict.mapStopPrefix}
          selectedStopId={selectedStopId}
          onSelectStop={handleSelectStop}
        />

        {/* Controles flutuantes apenas em desktop (lg+) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden items-center justify-between gap-3 p-4 lg:flex">
          <Link
            href="/"
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-surface-border bg-background/75 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur-md transition hover:bg-background"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-accent" />
            <span>{dict.backToHome}</span>
          </Link>

          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <WeatherBadge weather={weather} variant="solid" />
            <PreferenceSwitchers
              locale={locale}
              currency={currency}
              variant="solid"
            />
            <ThemeToggle label={dict.themeToggle} />
          </div>
        </div>
      </div>

      {/* Barra Lateral Fixa (Detalhes, Itinerário, Preços, Reserva & Depoimentos) */}
      <aside className="w-full border-t border-surface-border bg-background/95 backdrop-blur-xl lg:h-full lg:w-[460px] lg:overflow-y-auto lg:border-l lg:border-t-0 xl:w-[500px]">
        <div className="space-y-8 p-5 pb-20 sm:p-6 sm:pb-24">
          {/* Cabeçalho do Passeio */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-surface-soft px-3 py-1 text-xs text-accent">
                <Clock className="h-3.5 w-3.5" />
                <span>
                  {durationHours}
                  {dict.hoursLabel}
                </span>
              </div>
              <div className="lg:hidden">
                <WeatherBadge weather={weather} />
              </div>
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1.5 text-sm text-foreground/75">{subtitle}</p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-foreground/80">
              {description}
            </p>
          </div>

          {/* Destaques */}
          {highlights.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground/70">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>{dict.highlightsTitle}</span>
              </h2>
              <ul className="space-y-2 text-sm text-foreground/80">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Itinerário sincronizado com o mapa */}
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground/70">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>{dict.itineraryTitle}</span>
            </h2>
            <div className="space-y-2.5">
              {stops.map((stop) => {
                const isSelected = selectedStopId === stop.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => handleSelectStop(stop.id)}
                    className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                      isSelected
                        ? "border-accent-soft-border bg-accent-soft-bg"
                        : "border-surface-border bg-surface-soft hover:border-surface-border-strong hover:bg-surface-hover"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isSelected
                            ? "bg-accent text-accent-foreground"
                            : "bg-surface-strong text-foreground"
                        }`}
                      >
                        {stop.order}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {stop.name}
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {formatStopDuration(stop.durationMinutes) && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-accent-soft-border bg-accent-soft-bg px-2 py-0.5 text-[11px] font-medium text-accent">
                                <Clock className="h-3 w-3" />
                                {formatStopDuration(stop.durationMinutes)}
                              </span>
                            )}
                            {stop.formattedEntryFee && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-success-border bg-success-soft-bg px-2 py-0.5 text-[11px] font-medium text-success">
                                <Ticket className="h-3 w-3" />
                                {stop.formattedEntryFee}
                              </span>
                            )}
                          </div>
                        </div>
                        {stop.details && (
                          <p className="mt-1 text-xs leading-relaxed text-foreground/65">
                            {stop.details}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Valores por veículo */}
          {tiers.length > 0 && (
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/70">
                {dict.pricingTitle}
              </h2>
              <div className="space-y-2">
                {tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="flex items-center justify-between rounded-xl border border-surface-border bg-surface-soft px-4 py-3 text-sm"
                  >
                    <span className="text-foreground/90">{tier.label}</span>
                    <span className="font-semibold text-accent">
                      {tier.formattedPrice}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-foreground/65">
                {dict.ticketsNotIncludedNote}
              </p>
            </div>
          )}

          {/* Sinais de Confiança: Cancelamento, Pagamento e Licença */}
          <div className="space-y-2.5 rounded-2xl border border-surface-border bg-surface-soft p-4 text-xs">
            <div className="flex items-start gap-2 text-success">
              <CalendarCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{settings.cancellationPolicy}</span>
            </div>
            <div className="flex items-start gap-2 text-foreground/80">
              <CreditCard className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
              <span>{settings.paymentInfo}</span>
            </div>
            {settings.rnaatLicense && (
              <div className="flex items-start gap-2 text-accent">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{settings.rnaatLicense}</span>
              </div>
            )}
          </div>

          {/* Formulário de Reserva */}
          <div className="rounded-2xl border border-surface-border bg-surface-soft p-5">
            <h2 className="mb-4 text-sm font-semibold text-foreground">
              {dict.bookingTitle}
            </h2>
            <BookingForm
              tourId={tourId}
              tourTitle={title}
              whatsappNumber={settings.whatsappNumber}
              tiers={tiers}
              locale={locale}
              currency={currency}
              dict={dict}
            />
          </div>

          {/* Depoimentos do Passeio */}
          <div className="space-y-4 border-t border-surface-border pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
              {dict.testimonialsTitle}
            </h2>

            {testimonials.length > 0 && (
              <div className="space-y-3">
                {testimonials.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-surface-border bg-surface-soft p-3.5"
                  >
                    <div className="mb-1.5 flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3 w-3 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <p className="text-xs leading-relaxed text-foreground/90">
                      &ldquo;{item.comment}&rdquo;
                    </p>
                    <div className="mt-2 text-[11px] text-foreground/65">
                      <span className="font-medium text-foreground">
                        {item.authorName}
                      </span>
                      {item.authorCity && <span> · {item.authorCity}</span>}
                    </div>
                  </article>
                ))}
              </div>
            )}

            <TestimonialForm tourId={tourId} locale={locale} dict={dict} />
          </div>
        </div>
      </aside>

      <WhatsAppFloatingButton
        whatsappNumber={settings.whatsappNumber}
        message={`${dict.whatsappTourMessagePrefix} ${title}`}
        label={dict.whatsappFloatingLabel}
      />
    </div>
  );
}
