import { Resend } from "resend";
import type { SupportedLocale } from "@/lib/translations";
import { BookingAdminEmail } from "@/emails/BookingAdminEmail";
import { BookingClientEmail } from "@/emails/BookingClientEmail";

export interface BookingEmailPayload {
  inquiryId: string;
  tourTitle: string;
  tierLabel: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  preferredDate: Date;
  guestsCount: number;
  locale: SupportedLocale;
  currency: string;
  notes: string | null;
}

const CLIENT_SUBJECTS: Record<SupportedLocale, string> = {
  pt: "LinsTur — Recebemos a sua solicitação de passeio",
  en: "LinsTur — We received your private tour request",
  es: "LinsTur — Hemos recibido su solicitud de tour privado",
};

/**
 * Envia duplo e-mail via Resend utilizando templates React Email
 * (notificação para a equipa LinsTur + confirmação ao cliente).
 */
export async function sendBookingInquiryEmails(
  payload: BookingEmailPayload,
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(
      "[EmailService] RESEND_API_KEY not configured; skipping email dispatch.",
    );
    return;
  }

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM_EMAIL ?? "LinsTur <reservas@linstur.com>";
  const adminEmail =
    process.env.LINSTOUR_ADMIN_EMAIL ?? "linsturportugal@gmail.com";

  const rawSiteUrl = process.env.BETTER_AUTH_URL ?? "https://www.linstur.com";
  const siteUrl = rawSiteUrl.startsWith("https://")
    ? rawSiteUrl
    : "https://www.linstur.com";

  const dateStr = payload.preferredDate.toLocaleDateString(
    payload.locale === "pt"
      ? "pt-PT"
      : payload.locale === "es"
        ? "es-ES"
        : "en-GB",
  );

  const results = await Promise.allSettled([
    resend.emails.send({
      from,
      to: adminEmail,
      replyTo: payload.customerEmail,
      subject: `[Nova Solicitação] ${payload.tourTitle} — ${payload.customerName}`,
      react: BookingAdminEmail({
        inquiryId: payload.inquiryId,
        tourTitle: payload.tourTitle,
        tierLabel: payload.tierLabel,
        customerName: payload.customerName,
        customerEmail: payload.customerEmail,
        customerPhone: payload.customerPhone,
        preferredDate: dateStr,
        guestsCount: payload.guestsCount,
        locale: payload.locale,
        currency: payload.currency,
        notes: payload.notes,
        siteUrl,
      }),
    }),
    resend.emails.send({
      from,
      to: payload.customerEmail,
      subject: CLIENT_SUBJECTS[payload.locale],
      react: BookingClientEmail({
        inquiryId: payload.inquiryId,
        tourTitle: payload.tourTitle,
        tierLabel: payload.tierLabel,
        customerName: payload.customerName,
        preferredDate: dateStr,
        guestsCount: payload.guestsCount,
        locale: payload.locale,
        siteUrl,
      }),
    }),
  ]);

  for (const [idx, result] of results.entries()) {
    const target = idx === 0 ? "admin" : "client";
    if (result.status === "rejected") {
      console.error(`[EmailService] ${target} send rejected:`, result.reason);
    } else if (result.value.error) {
      console.error(
        `[EmailService] ${target} Resend error:`,
        result.value.error,
      );
    }
  }
}
