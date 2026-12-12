import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { handleAdminApiError, requireAdminSession } from "@/lib/auth-guard";
import { SUPPORTED_LOCALES } from "@/lib/translations";

const adminTestimonialSchema = z.object({
  tourId: z.string().min(1).optional().nullable(),
  authorName: z.string().trim().min(2).max(100),
  authorCity: z.string().trim().max(100).optional().nullable(),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  comment: z.string().trim().min(5).max(800),
  locale: z.enum(SUPPORTED_LOCALES).default("pt"),
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).default("APPROVED"),
  isFeatured: z.boolean().default(false),
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const body: unknown = await request.json();
    const parsed = adminTestimonialSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    const created = await prisma.testimonial.create({
      data: {
        tourId: parsed.data.tourId ?? null,
        authorName: parsed.data.authorName,
        authorCity: parsed.data.authorCity ?? null,
        rating: parsed.data.rating,
        comment: parsed.data.comment,
        locale: parsed.data.locale,
        status: parsed.data.status,
        isFeatured: parsed.data.isFeatured,
      },
    });
    return NextResponse.json({ testimonial: created }, { status: 201 });
  } catch (error) {
    return handleAdminApiError(error, "Failed to create testimonial");
  }
}
