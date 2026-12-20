import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth-guard";
import { tourPayloadSchema } from "@/app/api/admin/tours/route";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body: unknown = await request.json();
    const parsed = tourPayloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const data = parsed.data;

    const updated = await prisma.$transaction(async (tx) => {
      await tx.tourStop.deleteMany({ where: { tourId: id } });
      await tx.tourPricingTier.deleteMany({ where: { tourId: id } });

      return tx.tour.update({
        where: { id },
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
        include: {
          stops: { orderBy: { order: "asc" } },
          pricingTiers: { orderBy: { order: "asc" } },
        },
      });
    });

    return NextResponse.json({ tour: updated });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Error";
    if (msg === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (msg === "FORBIDDEN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    console.error("[PATCH /api/admin/tours/[id]] Error:", error);
    return NextResponse.json({ error: "Failed to update tour" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    await prisma.tour.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Error";
    if (msg === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (msg === "FORBIDDEN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to delete tour" }, { status: 500 });
  }
}
