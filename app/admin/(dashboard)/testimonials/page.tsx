import { prisma } from "@/lib/prisma";
import { getLocalizedField, tourLocaleContentSchema } from "@/lib/translations";
import {
  TestimonialsManager,
  type AdminTestimonialItem,
  type TourSelectOption,
} from "@/components/admin/TestimonialsManager";

export default async function AdminTestimonialsPage() {
  const [testimonials, tours] = await Promise.all([
    prisma.testimonial.findMany({
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      include: { tour: true },
    }),
    prisma.tour.findMany({
      orderBy: { order: "asc" },
    }),
  ]);

  const serializedTestimonials: AdminTestimonialItem[] = testimonials.map(
    (item) => ({
      id: item.id,
      tourId: item.tourId,
      tourTitle: item.tour
        ? getLocalizedField(item.tour.translations, "pt", tourLocaleContentSchema)
            ?.title ?? item.tour.slug
        : null,
      authorName: item.authorName,
      authorCity: item.authorCity,
      rating: item.rating,
      comment: item.comment,
      locale: item.locale,
      status: item.status,
      isFeatured: item.isFeatured,
      createdAt: item.createdAt.toISOString(),
    }),
  );

  const tourOptions: TourSelectOption[] = tours.map((t) => ({
    id: t.id,
    title:
      getLocalizedField(t.translations, "pt", tourLocaleContentSchema)?.title ??
      t.slug,
  }));

  return (
    <TestimonialsManager
      initialTestimonials={serializedTestimonials}
      tours={tourOptions}
    />
  );
}
