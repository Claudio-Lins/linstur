import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { handleAdminApiError, requireAdminSession } from "@/lib/auth-guard";

const updateTestimonialSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).optional(),
  isFeatured: z.boolean().optional(),
  authorName: z.string().trim().min(2).max(100).optional(),
  authorCity: z.string().trim().max(100).optional().nullable(),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  comment: z.string().trim().min(5).max(800).optional(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body: unknown = await request.json();
    const parsed = updateTestimonialSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    const updated = await prisma.testimonial.update({
      where: { id },
      data: parsed.data,
    });
    return NextResponse.json({ testimonial: updated });
  } catch (error) {
    return handleAdminApiError(error, "Failed to update testimonial");
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    await prisma.testimonial.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error, "Failed to delete testimonial");
  }
}
