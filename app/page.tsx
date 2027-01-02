// app/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserPreferences } from "@/lib/preferences";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getExchangeRates, formatPriceFromEur } from "@/lib/services/currency";
import { getCityWeather } from "@/lib/services/weather";
import { getLocalizedField, tourLocaleContentSchema } from "@/lib/translations";
import { getSiteSettings } from "@/lib/site-settings";
import { HeroBackground, type HeroSlide } from "@/components/public/HeroBackground";
import { TopBar } from "@/components/public/TopBar";
import { TourCard } from "@/components/public/TourCard";
import { FeaturedTestimonials } from "@/components/public/FeaturedTestimonials";
import { CarSection } from "@/components/public/CarSection";
import { AboutTrustSection } from "@/components/public/AboutTrustSection";
import { SiteFooter } from "@/components/public/SiteFooter";
import { WhatsAppFloatingButton } from "@/components/public/WhatsAppFloatingButton";

const FALLBACK_SLIDES: HeroSlide[] = [
  {
    id: "fallback-1",
    imageUrl: "/home/lisboa-castelo-sao-jorge.jpg",
    title: "Castelo de São Jorge",
    location: "Lisboa, Portugal",
  },
  {
    id: "fallback-2",
    imageUrl: "/home/torre-de-belem.jpg",
    title: "Torre de Belém",
    location: "Lisboa, Portugal",
  },
  {
    id: "fallback-3",
    imageUrl: "/home/rio-tejo.jpeg",
    title: "Rio Tejo",
    location: "Lisboa, Portugal",
  },
];

async function HomeContent() {
  await connection();
  const { locale, currency } = await getUserPreferences();
  const dict = getDictionary(locale);

  const [
    heroImages,
    carImages,
    tours,
    featuredTestimonials,
    ratesPayload,
    lisbonWeather,
    settings,
  ] = await Promise.all([
    prisma.heroImage.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    }),
    // ALTERAÇÃO (02/01/2027): fotos do carro geridas no CMS
    prisma.carImage.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    }),
    prisma.tour.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
      include: {
        pricingTiers: {
          orderBy: { priceEur: "asc" },
        },
      },
    }),
    prisma.testimonial.findMany({
      where: { status: "APPROVED", isFeatured: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    getExchangeRates(),
    getCityWeather("Lisbon", locale),
    getSiteSettings(locale),
  ]);

  const slides: HeroSlide[] =
    heroImages.length > 0
      ? heroImages.map((img) => ({
          id: img.id,
          imageUrl: img.imageUrl,
          title: img.title,
          location: img.location,
        }))
      : FALLBACK_SLIDES;

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: settings.companyName,
    url: "https://www.linstur.com",
    logo: "https://www.linstur.com/logos/linstur_pos_lg_00.png",
    description: settings.aboutText || dict.heroSubtitle,
    ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
    ...(settings.phoneDisplay ? { telephone: settings.phoneDisplay } : {}),
    ...(settings.instagramHandle
      ? {
          sameAs: [
            `https://instagram.com/${settings.instagramHandle.replace(/^@/, "")}`,
          ],
        }
      : {}),
    areaServed: {
      "@type": "Country",
      name: "Portugal",
    },
    availableLanguage: ["Portuguese", "English", "Spanish"],
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HeroBackground slides={slides} />

      <TopBar
        tagline={dict.brandTagline}
        myBookingsLabel={dict.myBookings}
        signOutLabel={dict.signOutLabel}
        themeToggleLabel={dict.themeToggle}
        weather={lisbonWeather}
        locale={locale}
        currency={currency}
      />

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-16 pt-6">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {dict.heroTitle}
          </h1>
          <p className="mt-3 text-base text-foreground/80 sm:text-lg">
            {dict.heroSubtitle}
          </p>
        </div>

        <section className="mt-10">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
            {dict.toursHeading}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => {
              const content = getLocalizedField(
                tour.translations,
                locale,
                tourLocaleContentSchema,
              );
              const minTier = tour.pricingTiers[0];
              const minPriceFormatted = minTier
                ? formatPriceFromEur(
                    Number(minTier.priceEur),
                    currency,
                    ratesPayload.rates,
                    locale,
                  )
                : null;

              return (
                <TourCard
                  key={tour.id}
                  slug={tour.slug}
                  coverImageUrl={tour.coverImageUrl}
                  title={content?.title ?? tour.slug}
                  subtitle={content?.subtitle ?? ""}
                  durationHours={tour.durationHours}
                  hoursLabel={dict.hoursLabel}
                  fromPriceLabel={dict.fromPrice}
                  formattedMinPrice={minPriceFormatted}
                  ctaLabel={dict.exploreTour}
                />
              );
            })}
          </div>
        </section>

        {/* ALTERAÇÃO (02/01/2027): seção do carro entre passeios e depoimentos */}
        <CarSection dict={dict} images={carImages} />

        <FeaturedTestimonials
          heading={dict.featuredTestimonials}
          items={featuredTestimonials}
        />

        <AboutTrustSection settings={settings} />
      </main>

      <SiteFooter settings={settings} dict={dict} />

      <WhatsAppFloatingButton
        whatsappNumber={settings.whatsappNumber}
        message={dict.whatsappDefaultMessage}
        label={dict.whatsappFloatingLabel}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-surface-border border-t-accent" />
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
