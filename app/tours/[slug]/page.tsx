import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getUserPreferences } from "@/lib/preferences";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getExchangeRates, formatPriceFromEur } from "@/lib/services/currency";
import { getCityWeather } from "@/lib/services/weather";
import {
  getLocalizedField,
  tourLocaleContentSchema,
  stopLocaleContentSchema,
  tierLocaleContentSchema,
} from "@/lib/translations";
import { TourDetailClient } from "@/components/public/TourDetailClient";

async function TourDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const { locale, currency } = await getUserPreferences();
  const dict = getDictionary(locale);

  const tour = await prisma.tour.findFirst({
    where: { slug, isActive: true },
    include: {
      stops: { orderBy: { order: "asc" } },
      pricingTiers: { orderBy: { order: "asc" } },
      testimonials: {
        where: { status: "APPROVED" },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });

  if (!tour) {
    notFound();
  }

  const [ratesPayload, weather] = await Promise.all([
    getExchangeRates(),
    getCityWeather(tour.weatherCity, locale),
  ]);

  const tourContent = getLocalizedField(
    tour.translations,
    locale,
    tourLocaleContentSchema,
  );

  const stops = tour.stops.map((stop) => {
    const content = getLocalizedField(
      stop.translations,
      locale,
      stopLocaleContentSchema,
    );

    let formattedEntryFee: string | null = null;
    if (stop.entryFeeEur !== null) {
      const feeNum = Number(stop.entryFeeEur);
      formattedEntryFee =
        feeNum <= 0
          ? dict.freeEntry
          : `${dict.entryFeePrefix} ${formatPriceFromEur(
              feeNum,
              currency,
              ratesPayload.rates,
              locale,
            )}`;
    }

    return {
      id: stop.id,
      order: stop.order,
      latitude: stop.latitude,
      longitude: stop.longitude,
      durationMinutes: stop.durationMinutes,
      formattedEntryFee,
      imageUrl: stop.imageUrl,
      name: content?.name ?? `${dict.mapStopPrefix} ${stop.order}`,
      shortDescription: content?.shortDescription ?? "",
      details: content?.details ?? "",
    };
  });

  const tiers = tour.pricingTiers.map((tier) => {
    const content = getLocalizedField(
      tier.translations,
      locale,
      tierLocaleContentSchema,
    );
    return {
      id: tier.id,
      label: content?.label ?? `${dict.upToGuests} ${tier.maxGuests}`,
      maxGuests: tier.maxGuests,
      formattedPrice: formatPriceFromEur(
        Number(tier.priceEur),
        currency,
        ratesPayload.rates,
        locale,
      ),
    };
  });

  return (
    <TourDetailClient
      tourId={tour.id}
      title={tourContent?.title ?? tour.slug}
      subtitle={tourContent?.subtitle ?? ""}
      description={tourContent?.description ?? ""}
      highlights={tourContent?.highlights ?? []}
      durationHours={tour.durationHours}
      stops={stops}
      tiers={tiers}
      testimonials={tour.testimonials}
      weather={weather}
      locale={locale}
      currency={currency}
      dict={dict}
    />
  );
}

export default function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-amber-300" />
        </div>
      }
    >
      <TourDetailContent params={params} />
    </Suspense>
  );
}
