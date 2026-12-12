import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { SUPPORTED_LOCALES } from "@/lib/translations";

const createTestimonialSchema = z.object({
  tourId: z.string().min(1).optional().nullable(),
  authorName: z.string().trim().min(2).max(100),
  authorCity: z.string().trim().max(100).optional().nullable(),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  comment: z.string().trim().min(10).max(800),
  locale: z.enum(SUPPORTED_LOCALES).default("pt"),
  // Honeypot anti-spam
  website: z.string().max(0).optional(),
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: unknown = await request.json();
    const parsed = createTestimonialSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const testimonial = await prisma.testimonial.create({
      data: {
        tourId: data.tourId ?? null,
        authorName: data.authorName,
        authorCity: data.authorCity ?? null,
        rating: data.rating,
        comment: data.comment,
        locale: data.locale,
        status: "PENDING",
        isFeatured: false,
      },
    });

    return NextResponse.json({ ok: true, id: testimonial.id }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/testimonials] Error:", error);
    return NextResponse.json(
      { error: "Unable to submit testimonial" },
      { status: 500 },
    );
  }
}
