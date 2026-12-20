import { prisma } from "@/lib/prisma";
import { ToursManager, type AdminTourItem } from "@/components/admin/ToursManager";

export default async function AdminToursPage() {
  const tours = await prisma.tour.findMany({
    orderBy: { order: "asc" },
    include: {
      stops: { orderBy: { order: "asc" } },
      pricingTiers: { orderBy: { order: "asc" } },
    },
  });

  const serialized: AdminTourItem[] = tours.map((t) => ({
    id: t.id,
    slug: t.slug,
    isActive: t.isActive,
    order: t.order,
    durationHours: t.durationHours,
    weatherCity: t.weatherCity,
    coverImageUrl: t.coverImageUrl,
    translations: t.translations,
    stops: t.stops.map((s) => ({
      id: s.id,
      order: s.order,
      latitude: s.latitude,
      longitude: s.longitude,
      durationMinutes: s.durationMinutes,
      entryFeeEur: s.entryFeeEur !== null ? s.entryFeeEur.toString() : null,
      imageUrl: s.imageUrl,
      imageUrls: s.imageUrls,
      translations: s.translations,
    })),
    pricingTiers: t.pricingTiers.map((tier) => ({
      id: tier.id,
      order: tier.order,
      maxGuests: tier.maxGuests,
      priceEur: tier.priceEur.toString(),
      translations: tier.translations,
    })),
  }));

  return <ToursManager initialTours={serialized} />;
}
