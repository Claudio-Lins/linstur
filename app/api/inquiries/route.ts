import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/auth-guard";
import { sendBookingInquiryEmails } from "@/lib/services/email";
import {
  SUPPORTED_LOCALES,
  getLocalizedField,
  tourLocaleContentSchema,
  tierLocaleContentSchema,
} from "@/lib/translations";
import { SUPPORTED_CURRENCIES } from "@/lib/services/currency";

const createInquirySchema = z.object({
  tourId: z.string().min(1),
  pricingTierId: z.string().min(1).optional().nullable(),
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.string().trim().email().max(160),
  customerPhone: z.string().trim().min(5).max(40),
  preferredDate: z.string().refine((val) => !Number.isNaN(Date.parse(val)), {
    message: "Invalid date",
  }),
  guestsCount: z.coerce.number().int().min(1).max(30),
  locale: z.enum(SUPPORTED_LOCALES).default("pt"),
  currency: z.enum(SUPPORTED_CURRENCIES).default("EUR"),
  notes: z.string().trim().max(1000).optional().nullable(),
  // Honeypot anti-spam
  website: z.string().max(0).optional(),
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: unknown = await request.json();
    const parsed = createInquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      // Honeypot acionado: responde 201 silenciosamente sem gravar
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const tour = await prisma.tour.findFirst({
      where: { id: data.tourId, isActive: true },
      include: { pricingTiers: true },
    });

    if (!tour) {
      return NextResponse.json({ error: "Tour not found" }, { status: 404 });
    }

    const selectedTier = data.pricingTierId
      ? tour.pricingTiers.find((t) => t.id === data.pricingTierId) ?? null
      : null;

    const preferredDate = new Date(data.preferredDate);
    const session = await getServerSession();

    const inquiry = await prisma.bookingInquiry.create({
      data: {
        tourId: tour.id,
        pricingTierId: selectedTier?.id ?? null,
        userId: session?.user.id ?? null,
        customerName: data.customerName,
        customerEmail: data.customerEmail.toLowerCase(),
        customerPhone: data.customerPhone,
        preferredDate,
        guestsCount: data.guestsCount,
        locale: data.locale,
        currency: data.currency,
        notes: data.notes ?? null,
      },
    });

    const localizedTour = getLocalizedField(
      tour.translations,
      data.locale,
      tourLocaleContentSchema,
    );
    const localizedTier = selectedTier
      ? getLocalizedField(selectedTier.translations, data.locale, tierLocaleContentSchema)
      : null;

    await sendBookingInquiryEmails({
      inquiryId: inquiry.id,
      tourTitle: localizedTour?.title ?? tour.slug,
      tierLabel: localizedTier?.label ?? null,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      preferredDate,
      guestsCount: data.guestsCount,
      locale: data.locale,
      currency: data.currency,
      notes: data.notes ?? null,
    });

    return NextResponse.json({ ok: true, id: inquiry.id }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/inquiries] Error:", error);
    return NextResponse.json(
      { error: "Unable to submit booking inquiry" },
      { status: 500 },
    );
  }
}
