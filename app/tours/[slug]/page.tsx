// app/tours/[slug]/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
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
import { getSiteSettings } from "@/lib/site-settings";
import { TourDetailClient } from "@/components/public/TourDetailClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getUserPreferences();

  const tour = await prisma.tour.findFirst({
    where: { slug, isActive: true },
    select: {
      slug: true,
      coverImageUrl: true,
      translations: true,
    },
  });

  if (!tour) {
    return {
      title: "Passeio não encontrado",
      robots: { index: false, follow: false },
    };
  }

  const content = getLocalizedField(
    tour.translations,
    locale,
    tourLocaleContentSchema,
  );
  const title = content?.title ?? tour.slug;
  const description =
    content?.subtitle ||
    content?.description?.slice(0, 155) ||
    "Passeio privativo em Portugal com a LinsTur.";

  return {
    title,
    description,
    alternates: {
      canonical: `/tours/${tour.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${title} | LinsTur Portugal`,
      description,
      url: `https://www.linstur.com/tours/${tour.slug}`,
      images: [
        {
          url: tour.coverImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | LinsTur Portugal`,
      description,
      images: [tour.coverImageUrl],
    },
  };
}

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

  const [ratesPayload, weather, settings, fallbackTestimonials] =
    await Promise.all([
      getExchangeRates(),
      getCityWeather(tour.weatherCity, locale),
      getSiteSettings(locale),
      tour.testimonials.length === 0
        ? prisma.testimonial.findMany({
            where: { status: "APPROVED", isFeatured: true },
            orderBy: { createdAt: "desc" },
            take: 3,
          })
        : Promise.resolve([]),
    ]);

  const effectiveTestimonials =
    tour.testimonials.length > 0 ? tour.testimonials : fallbackTestimonials;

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
      if (feeNum > 0) {
        formattedEntryFee = `${dict.entryFeePrefix} ${formatPriceFromEur(
          feeNum,
          currency,
          ratesPayload.rates,
          locale,
        )}`;
      }
    }

    return {
      id: stop.id,
      order: stop.order,
      latitude: stop.latitude,
      longitude: stop.longitude,
      durationMinutes: stop.durationMinutes,
      formattedEntryFee,
      imageUrl: stop.imageUrl,
      imageUrls:
        stop.imageUrls.length > 0
          ? stop.imageUrls
          : stop.imageUrl
            ? [stop.imageUrl]
            : [],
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

  const minPriceEur =
    tour.pricingTiers.length > 0
      ? Math.min(...tour.pricingTiers.map((t) => Number(t.priceEur)))
      : null;

  const avgRating =
    tour.testimonials.length > 0
      ? Number(
          (
            tour.testimonials.reduce((acc, item) => acc + item.rating, 0) /
            tour.testimonials.length
          ).toFixed(1),
        )
      : null;

  const tourJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tourContent?.title ?? tour.slug,
    description: tourContent?.description ?? tourContent?.subtitle ?? "",
    image: tour.coverImageUrl.startsWith("http")
      ? tour.coverImageUrl
      : `https://www.linstur.com${tour.coverImageUrl}`,
    provider: {
      "@type": "TravelAgency",
      name: "LinsTur Portugal",
      url: "https://www.linstur.com",
    },
    itinerary: stops.map((s) => ({
      "@type": "TouristAttraction",
      name: s.name,
      description: s.shortDescription || s.details,
    })),
    ...(minPriceEur !== null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "EUR",
            price: minPriceEur,
            availability: "https://schema.org/InStock",
            url: `https://www.linstur.com/tours/${tour.slug}`,
          },
        }
      : {}),
    ...(avgRating !== null
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: avgRating,
            reviewCount: tour.testimonials.length,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tourJsonLd) }}
      />
      <TourDetailClient
        tourId={tour.id}
        title={tourContent?.title ?? tour.slug}
        subtitle={tourContent?.subtitle ?? ""}
        description={tourContent?.description ?? ""}
        highlights={tourContent?.highlights ?? []}
        durationHours={tour.durationHours}
        stops={stops}
        tiers={tiers}
        testimonials={effectiveTestimonials}
        weather={weather}
        settings={settings}
        locale={locale}
        currency={currency}
        dict={dict}
      />
    </>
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
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-surface-border border-t-accent" />
        </div>
      }
    >
      <TourDetailContent params={params} />
    </Suspense>
  );
}
