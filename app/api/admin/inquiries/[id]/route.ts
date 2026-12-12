import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { handleAdminApiError, requireAdminSession } from "@/lib/auth-guard";

const updateInquirySchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "CONFIRMED", "ARCHIVED"]),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const body: unknown = await request.json();
    const parsed = updateInquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const updated = await prisma.bookingInquiry.update({
      where: { id },
      data: { status: parsed.data.status },
    });
    return NextResponse.json({ inquiry: updated });
  } catch (error) {
    return handleAdminApiError(error, "Failed to update inquiry");
  }
}
