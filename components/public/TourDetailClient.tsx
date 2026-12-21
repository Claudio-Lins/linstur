"use client";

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
    <div className="flex min-h-screen flex-col bg-zinc-950 lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Barra superior dedicada no mobile (não cobre o mapa nem o conteúdo) */}
      <header className="flex items-center justify-between gap-2 border-b border-white/10 bg-zinc-950 px-4 py-3 lg:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-amber-300" />
          <span>{dict.backToHome}</span>
        </Link>

        <PreferenceSwitchers locale={locale} currency={currency} />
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
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-zinc-950/75 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-zinc-900"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-amber-300" />
            <span>{dict.backToHome}</span>
          </Link>

          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <WeatherBadge weather={weather} variant="solid" />
            <PreferenceSwitchers
              locale={locale}
              currency={currency}
              variant="solid"
            />
          </div>
        </div>
      </div>

      {/* Barra Lateral Fixa (Detalhes, Itinerário, Preços, Reserva & Depoimentos) */}
      <aside className="w-full border-t border-white/10 bg-zinc-950/95 backdrop-blur-xl lg:h-full lg:w-[460px] lg:overflow-y-auto lg:border-l lg:border-t-0 xl:w-[500px]">
        <div className="space-y-8 p-5 pb-20 sm:p-6 sm:pb-24">
          {/* Cabeçalho do Passeio */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-amber-300">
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
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1.5 text-sm text-white/75">{subtitle}</p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {description}
            </p>
          </div>

          {/* Destaques */}
          {highlights.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/70">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>{dict.highlightsTitle}</span>
              </h2>
              <ul className="space-y-2 text-sm text-zinc-300">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Itinerário sincronizado com o mapa */}
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/70">
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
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
                        ? "border-amber-300/60 bg-amber-300/10"
                        : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isSelected
                            ? "bg-amber-300 text-zinc-950"
                            : "bg-white/15 text-white"
                        }`}
                      >
                        {stop.order}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-medium text-white">
                            {stop.name}
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {formatStopDuration(stop.durationMinutes) && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                                <Clock className="h-3 w-3" />
                                {formatStopDuration(stop.durationMinutes)}
                              </span>
                            )}
                            {stop.formattedEntryFee && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                                <Ticket className="h-3 w-3" />
                                {stop.formattedEntryFee}
                              </span>
                            )}
                          </div>
                        </div>
                        {stop.details && (
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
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
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/70">
                {dict.pricingTitle}
              </h2>
              <div className="space-y-2">
                {tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                  >
                    <span className="text-zinc-200">{tier.label}</span>
                    <span className="font-semibold text-amber-300">
                      {tier.formattedPrice}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-zinc-400">
                {dict.ticketsNotIncludedNote}
              </p>
            </div>
          )}

          {/* Sinais de Confiança: Cancelamento, Pagamento e Licença */}
          <div className="space-y-2.5 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs">
            <div className="flex items-start gap-2 text-emerald-300">
              <CalendarCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{settings.cancellationPolicy}</span>
            </div>
            <div className="flex items-start gap-2 text-zinc-300">
              <CreditCard className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>{settings.paymentInfo}</span>
            </div>
            {settings.rnaatLicense && (
              <div className="flex items-start gap-2 text-amber-300">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{settings.rnaatLicense}</span>
              </div>
            )}
          </div>

          {/* Formulário de Reserva */}
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
            <h2 className="mb-4 text-sm font-semibold text-white">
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
          <div className="space-y-4 border-t border-white/10 pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/70">
              {dict.testimonialsTitle}
            </h2>

            {testimonials.length > 0 && (
              <div className="space-y-3">
                {testimonials.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-white/10 bg-white/5 p-3.5"
                  >
                    <div className="mb-1.5 flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3 w-3 fill-amber-300 text-amber-300"
                        />
                      ))}
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-200">
                      &ldquo;{item.comment}&rdquo;
                    </p>
                    <div className="mt-2 text-[11px] text-zinc-400">
                      <span className="font-medium text-white">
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
