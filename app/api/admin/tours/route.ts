import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth-guard";
import {
  tourLocaleContentSchema,
  stopLocaleContentSchema,
  tierLocaleContentSchema,
} from "@/lib/translations";

export const tourPayloadSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  isActive: z.boolean().default(true),
  order: z.coerce.number().int().default(0),
  durationHours: z.coerce.number().int().min(1).max(48),
  weatherCity: z.string().trim().min(1).max(80).default("Lisbon"),
  coverImageUrl: z.string().trim().min(1),
  translations: z.object({
    pt: tourLocaleContentSchema,
    en: tourLocaleContentSchema.optional(),
    es: tourLocaleContentSchema.optional(),
  }),
  stops: z
    .array(
      z.object({
        order: z.coerce.number().int().min(1),
        latitude: z.coerce.number().min(-90).max(90),
        longitude: z.coerce.number().min(-180).max(180),
        durationMinutes: z.coerce.number().int().min(0).max(1440).optional().nullable(),
        entryFeeEur: z.coerce.number().min(0).max(10000).optional().nullable(),
        imageUrl: z.string().trim().optional().nullable(),
        imageUrls: z.array(z.string().trim().min(1)).default([]),
        translations: z.object({
          pt: stopLocaleContentSchema,
          en: stopLocaleContentSchema.optional(),
          es: stopLocaleContentSchema.optional(),
        }),
      }),
    )
    .default([]),
  pricingTiers: z
    .array(
      z.object({
        order: z.coerce.number().int().default(0),
        maxGuests: z.coerce.number().int().min(1).max(50),
        priceEur: z.coerce.number().positive(),
        translations: z.object({
          pt: tierLocaleContentSchema,
          en: tierLocaleContentSchema.optional(),
          es: tierLocaleContentSchema.optional(),
        }),
      }),
    )
    .default([]),
});

export async function GET(): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const tours = await prisma.tour.findMany({
      orderBy: { order: "asc" },
      include: {
        stops: { orderBy: { order: "asc" } },
        pricingTiers: { orderBy: { order: "asc" } },
      },
    });
    return NextResponse.json({ tours });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Error";
    if (msg === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (msg === "FORBIDDEN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to load tours" }, { status: 500 });
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const body: unknown = await request.json();
    const parsed = tourPayloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const created = await prisma.tour.create({
      data: {
        slug: data.slug,
        isActive: data.isActive,
        order: data.order,
        durationHours: data.durationHours,
        weatherCity: data.weatherCity,
        coverImageUrl: data.coverImageUrl,
        translations: data.translations,
        stops: {
          create: data.stops.map((s) => ({
            order: s.order,
            latitude: s.latitude,
            longitude: s.longitude,
            durationMinutes: s.durationMinutes ?? null,
            entryFeeEur: s.entryFeeEur ?? null,
            imageUrl: s.imageUrls[0] ?? s.imageUrl ?? null,
            imageUrls: s.imageUrls,
            translations: s.translations,
          })),
        },
        pricingTiers: {
          create: data.pricingTiers.map((t) => ({
            order: t.order,
            maxGuests: t.maxGuests,
            priceEur: t.priceEur,
            translations: t.translations,
          })),
        },
      },
      include: { stops: true, pricingTiers: true },
    });

    return NextResponse.json({ tour: created }, { status: 201 });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Error";
    if (msg === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (msg === "FORBIDDEN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    console.error("[POST /api/admin/tours] Error:", error);
    return NextResponse.json({ error: "Failed to create tour" }, { status: 500 });
  }
}
