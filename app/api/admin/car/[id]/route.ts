// app/api/admin/car/[id]/route.ts
// ALTERAÇÃO (02/01/2027): atualizar/remover foto do carro (CMS).
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { handleAdminApiError, requireAdminSession } from "@/lib/auth-guard";
import { deleteMediaByUrl } from "@/lib/storage";

const updateCarImageSchema = z.object({
  caption: z.string().trim().max(120).optional().nullable(),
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
    const parsed = updateCarImageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    const updated = await prisma.carImage.update({
      where: { id },
      data: parsed.data,
    });
    return NextResponse.json({ image: updated });
  } catch (error) {
    return handleAdminApiError(error, "Failed to update car image");
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const deleted = await prisma.carImage.delete({ where: { id } });
    await deleteMediaByUrl(deleted.imageUrl).catch(() => undefined);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleAdminApiError(error, "Failed to delete car image");
  }
}
