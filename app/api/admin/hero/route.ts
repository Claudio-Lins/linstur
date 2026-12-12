import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { handleAdminApiError, requireAdminSession } from "@/lib/auth-guard";

const heroSchema = z.object({
  imageUrl: z.string().trim().min(1),
  title: z.string().trim().max(120).optional().nullable(),
  location: z.string().trim().max(120).optional().nullable(),
  order: z.coerce.number().int().default(0),
  isActive: z.boolean().default(true),
});

export async function GET(): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const images = await prisma.heroImage.findMany({
      orderBy: { order: "asc" },
    });
    return NextResponse.json({ images });
  } catch (error) {
    return handleAdminApiError(error, "Failed to load hero images");
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const body: unknown = await request.json();
    const parsed = heroSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const created = await prisma.heroImage.create({
      data: {
        imageUrl: parsed.data.imageUrl,
        title: parsed.data.title ?? null,
        location: parsed.data.location ?? null,
        order: parsed.data.order,
        isActive: parsed.data.isActive,
      },
    });
    return NextResponse.json({ image: created }, { status: 201 });
  } catch (error) {
    return handleAdminApiError(error, "Failed to create hero image");
  }
}
