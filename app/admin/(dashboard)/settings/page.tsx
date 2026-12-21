import { prisma } from "@/lib/prisma";
import { DEFAULT_SITE_TRANSLATIONS, type SiteSettingsLocaleContent } from "@/lib/site-settings";
import {
  SettingsManager,
  type AdminSiteSettingsDraft,
} from "@/components/admin/SettingsManager";
import type { SupportedLocale } from "@/lib/translations";

export default async function AdminSettingsPage() {
  const row = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });

  const rawTrans = (row?.translations ?? {}) as Partial<
    Record<SupportedLocale, Partial<SiteSettingsLocaleContent>>
  >;

  const mergeLocale = (loc: SupportedLocale): SiteSettingsLocaleContent => ({
    aboutTitle:
      rawTrans[loc]?.aboutTitle ?? DEFAULT_SITE_TRANSLATIONS[loc].aboutTitle,
    aboutText:
      rawTrans[loc]?.aboutText ?? DEFAULT_SITE_TRANSLATIONS[loc].aboutText,
    paymentInfo:
      rawTrans[loc]?.paymentInfo ?? DEFAULT_SITE_TRANSLATIONS[loc].paymentInfo,
    cancellationPolicy:
      rawTrans[loc]?.cancellationPolicy ??
      DEFAULT_SITE_TRANSLATIONS[loc].cancellationPolicy,
  });

  const initialSettings: AdminSiteSettingsDraft = {
    companyName: row?.companyName ?? "LinsTur Portugal",
    whatsappNumber: row?.whatsappNumber ?? "",
    phoneDisplay: row?.phoneDisplay ?? "",
    contactEmail: row?.contactEmail ?? "linsturportugal@gmail.com",
    instagramHandle: row?.instagramHandle ?? "linstur_portugal",
    rnaatLicense: row?.rnaatLicense ?? "",
    translations: {
      pt: mergeLocale("pt"),
      en: mergeLocale("en"),
      es: mergeLocale("es"),
    },
  };

  return <SettingsManager initialSettings={initialSettings} />;
}
