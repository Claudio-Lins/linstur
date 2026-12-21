import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getLocalizedField, type SupportedLocale } from "@/lib/translations";

export const siteSettingsLocaleSchema = z.object({
  aboutTitle: z.string().default(""),
  aboutText: z.string().default(""),
  paymentInfo: z.string().default(""),
  cancellationPolicy: z.string().default(""),
});

export type SiteSettingsLocaleContent = z.infer<
  typeof siteSettingsLocaleSchema
>;

export interface ResolvedSiteSettings {
  companyName: string;
  whatsappNumber: string;
  phoneDisplay: string;
  contactEmail: string;
  instagramHandle: string;
  rnaatLicense: string;
  aboutTitle: string;
  aboutText: string;
  paymentInfo: string;
  cancellationPolicy: string;
}

export const DEFAULT_SITE_TRANSLATIONS: Record<
  SupportedLocale,
  SiteSettingsLocaleContent
> = {
  pt: {
    aboutTitle: "Sobre a LinsTur Portugal",
    aboutText:
      "Operamos passeios privativos em Portugal com atendimento personalizado em português, conforto porta a porta e roteiros flexíveis desenhados para famílias, casais e pequenos grupos do Brasil e do mundo.",
    paymentInfo:
      "Reserva sem pagamento antecipado · Pagamento no dia ou via Cartão, Transferência, MB Way e PIX",
    cancellationPolicy: "Cancelamento gratuito até 48h antes do passeio",
  },
  en: {
    aboutTitle: "About LinsTur Portugal",
    aboutText:
      "We operate private tours across Portugal with personalized door-to-door service, comfort, and flexible itineraries tailored for couples, families, and small groups.",
    paymentInfo:
      "No upfront payment required · Pay on tour day or via Card, Bank Transfer, or MB Way",
    cancellationPolicy: "Free cancellation up to 48 hours before departure",
  },
  es: {
    aboutTitle: "Sobre LinsTur Portugal",
    aboutText:
      "Realizamos tours privados en Portugal con atención personalizada puerta a puerta, máximo confort e itinerarios flexibles para familias, parejas y grupos pequeños.",
    paymentInfo:
      "Reserva sin pago anticipado · Pago el día del tour o con Tarjeta, Transferencia o MB Way",
    cancellationPolicy: "Cancelación gratuita hasta 48 horas antes del tour",
  },
};

export async function getSiteSettings(
  locale: SupportedLocale = "pt",
): Promise<ResolvedSiteSettings> {
  const row = await prisma.siteSettings
    .findUnique({ where: { id: "default" } })
    .catch(() => null);

  const fallbackTrans = DEFAULT_SITE_TRANSLATIONS[locale] ?? DEFAULT_SITE_TRANSLATIONS.pt;
  const localized = row
    ? getLocalizedField(row.translations, locale, siteSettingsLocaleSchema)
    : null;

  return {
    companyName: row?.companyName || "LinsTur Portugal",
    whatsappNumber:
      row?.whatsappNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    phoneDisplay: row?.phoneDisplay || "",
    contactEmail:
      row?.contactEmail ||
      process.env.LINSTOUR_ADMIN_EMAIL ||
      "linsturportugal@gmail.com",
    instagramHandle: row?.instagramHandle || "linstur_portugal",
    rnaatLicense: row?.rnaatLicense || "",
    aboutTitle: localized?.aboutTitle || fallbackTrans.aboutTitle,
    aboutText: localized?.aboutText || fallbackTrans.aboutText,
    paymentInfo: localized?.paymentInfo || fallbackTrans.paymentInfo,
    cancellationPolicy:
      localized?.cancellationPolicy || fallbackTrans.cancellationPolicy,
  };
}
