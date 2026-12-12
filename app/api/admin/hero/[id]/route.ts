import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { handleAdminApiError, requireAdminSession } from "@/lib/auth-guard";
import { deleteMediaByUrl } from "@/lib/supabase";

const updateHeroSchema = z.object({
  title: z.string().trim().max(120).optional().nullable(),
  location: z.string().trim().max(120).optional().nullable(),
  order: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body: unknown = await request.json();
    const parsed = updateHeroSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    const updated = await prisma.heroImage.update({
      where: { id },
      data: parsed.data,
    });
    return NextResponse.json({ image: updated });
  } catch (error) {
    return handleAdminApiError(error, "Failed to update hero image");
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const deleted = await prisma.heroImage.delete({ where: { id } });
    await deleteMediaByUrl(deleted.imageUrl).catch(() => undefined);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error, "Failed to delete hero image");
  }
}
