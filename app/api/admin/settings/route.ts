import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { handleAdminApiError, requireAdminSession } from "@/lib/auth-guard";
import { siteSettingsLocaleSchema } from "@/lib/site-settings";

const settingsPayloadSchema = z.object({
  companyName: z.string().trim().min(1).max(120),
  whatsappNumber: z.string().trim().max(40).default(""),
  phoneDisplay: z.string().trim().max(40).default(""),
  contactEmail: z.string().trim().email().max(160),
  instagramHandle: z.string().trim().max(80).default("linstur_portugal"),
  rnaatLicense: z.string().trim().max(80).default(""),
  translations: z.object({
    pt: siteSettingsLocaleSchema,
    en: siteSettingsLocaleSchema.optional(),
    es: siteSettingsLocaleSchema.optional(),
  }),
});

export async function PUT(request: NextRequest): Promise<NextResponse> {
  try {
    await requireAdminSession();
    const body: unknown = await request.json();
    const parsed = settingsPayloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const saved = await prisma.siteSettings.upsert({
      where: { id: "default" },
      create: {
        id: "default",
        companyName: data.companyName,
        whatsappNumber: data.whatsappNumber,
        phoneDisplay: data.phoneDisplay,
        contactEmail: data.contactEmail,
        instagramHandle: data.instagramHandle.replace(/^@/, ""),
        rnaatLicense: data.rnaatLicense,
        translations: data.translations,
      },
      update: {
        companyName: data.companyName,
        whatsappNumber: data.whatsappNumber,
        phoneDisplay: data.phoneDisplay,
        contactEmail: data.contactEmail,
        instagramHandle: data.instagramHandle.replace(/^@/, ""),
        rnaatLicense: data.rnaatLicense,
        translations: data.translations,
      },
    });

    return NextResponse.json({ settings: saved });
  } catch (error) {
    return handleAdminApiError(error, "Failed to save site settings");
  }
}
