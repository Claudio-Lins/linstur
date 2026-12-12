import { prisma } from "@/lib/prisma";
import { getLocalizedField, tourLocaleContentSchema, tierLocaleContentSchema } from "@/lib/translations";
import { InquiriesManager, type AdminInquiryItem } from "@/components/admin/InquiriesManager";

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.bookingInquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      tour: true,
      pricingTier: true,
    },
  });

  const serialized: AdminInquiryItem[] = inquiries.map((inq) => {
    const tourTitle =
      getLocalizedField(inq.tour.translations, "pt", tourLocaleContentSchema)
        ?.title ?? inq.tour.slug;
    const tierLabel = inq.pricingTier
      ? getLocalizedField(
          inq.pricingTier.translations,
          "pt",
          tierLocaleContentSchema,
        )?.label ?? null
      : null;

    return {
      id: inq.id,
      tourTitle,
      tierLabel,
      customerName: inq.customerName,
      customerEmail: inq.customerEmail,
      customerPhone: inq.customerPhone,
      preferredDate: inq.preferredDate.toISOString().split("T")[0],
      guestsCount: inq.guestsCount,
      locale: inq.locale,
      currency: inq.currency,
      notes: inq.notes,
      status: inq.status,
      createdAt: inq.createdAt.toISOString(),
    };
  });

  return <InquiriesManager initialInquiries={serialized} />;
}
