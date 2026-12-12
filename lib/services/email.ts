import { Resend } from "resend";
import type { SupportedLocale } from "@/lib/translations";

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
  pt: "Linstour — Recebemos a sua solicitação de passeio",
  en: "Linstour — We received your private tour request",
  es: "Linstour — Hemos recibido su solicitud de tour privado",
};

function buildLogoHeader(siteUrl: string): string {
  return `
    <div style="margin-bottom: 20px;">
      <img src="${siteUrl}/lg.png" alt="Linstour" style="max-width: 140px; height: auto; display: block; border-radius: 8px;" />
    </div>
  `;
}

function buildClientHtml(payload: BookingEmailPayload, siteUrl: string): string {
  const dateStr = payload.preferredDate.toLocaleDateString(
    payload.locale === "pt" ? "pt-PT" : payload.locale === "es" ? "es-ES" : "en-GB",
  );
  const logoHtml = buildLogoHeader(siteUrl);

  if (payload.locale === "en") {
    return `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #18181b;">
        ${logoHtml}
        <h2>Thank you, ${payload.customerName}!</h2>
        <p>We have received your request for <strong>${payload.tourTitle}</strong>.</p>
        <ul>
          <li><strong>Preferred date:</strong> ${dateStr}</li>
          <li><strong>Guests:</strong> ${payload.guestsCount}</li>
          ${payload.tierLabel ? `<li><strong>Option:</strong> ${payload.tierLabel}</li>` : ""}
        </ul>
        <p>Our team will contact you shortly via WhatsApp or email to confirm all details.</p>
        <p style="color:#71717a;font-size:12px;">Reference: ${payload.inquiryId}</p>
      </div>
    `;
  }

  if (payload.locale === "es") {
    return `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #18181b;">
        ${logoHtml}
        <h2>¡Gracias, ${payload.customerName}!</h2>
        <p>Hemos recibido su solicitud para <strong>${payload.tourTitle}</strong>.</p>
        <ul>
          <li><strong>Fecha deseada:</strong> ${dateStr}</li>
          <li><strong>Pasajeros:</strong> ${payload.guestsCount}</li>
          ${payload.tierLabel ? `<li><strong>Opción:</strong> ${payload.tierLabel}</li>` : ""}
        </ul>
        <p>Nuestro equipo se pondrá en contacto muy pronto para confirmar los detalles.</p>
        <p style="color:#71717a;font-size:12px;">Referencia: ${payload.inquiryId}</p>
      </div>
    `;
  }

  return `
    <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #18181b;">
      ${logoHtml}
      <h2>Obrigado, ${payload.customerName}!</h2>
      <p>Recebemos a sua solicitação para o passeio <strong>${payload.tourTitle}</strong>.</p>
      <ul>
        <li><strong>Data pretendida:</strong> ${dateStr}</li>
        <li><strong>Passageiros:</strong> ${payload.guestsCount}</li>
        ${payload.tierLabel ? `<li><strong>Opção:</strong> ${payload.tierLabel}</li>` : ""}
      </ul>
      <p>A nossa equipa entrará em contacto em breve via WhatsApp ou e-mail para confirmar todos os detalhes.</p>
      <p style="color:#71717a;font-size:12px;">Referência: ${payload.inquiryId}</p>
    </div>
  `;
}

/**
 * Envia duplo e-mail via Resend (notificação para a equipa Linstour + confirmação ao cliente).
 * Caso RESEND_API_KEY não esteja configurado, regista aviso sem interromper o fluxo.
 */
export async function sendBookingInquiryEmails(
  payload: BookingEmailPayload,
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[EmailService] RESEND_API_KEY not configured; skipping email dispatch.");
    return;
  }

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM_EMAIL ?? "Linstour <onboarding@resend.dev>";
  const adminEmail =
    process.env.LINSTOUR_ADMIN_EMAIL ?? "linsturportugal@gmail.com";
  const dateStr = payload.preferredDate.toISOString().split("T")[0];
  const phoneDigits = payload.customerPhone.replace(/\D/g, "");
  const rawSiteUrl = process.env.BETTER_AUTH_URL ?? "https://www.linstur.com";
  const siteUrl = rawSiteUrl.startsWith("https://")
    ? rawSiteUrl
    : "https://www.linstur.com";
  const logoHtml = buildLogoHeader(siteUrl);

  const adminHtml = `
    <div style="font-family: sans-serif; max-width: 600px; color: #18181b; line-height: 1.5;">
      ${logoHtml}
      <h2 style="margin-bottom: 12px;">Nova Solicitação de Passeio — Linstour</h2>
      <p><strong>Passeio:</strong> ${payload.tourTitle}</p>
      <p><strong>Opção:</strong> ${payload.tierLabel ?? "Não especificada"}</p>
      <p><strong>Cliente:</strong> ${payload.customerName}</p>
      <p><strong>E-mail:</strong> ${payload.customerEmail}</p>
      <p><strong>Telefone / WhatsApp:</strong> ${payload.customerPhone}</p>
      <p><strong>Data pretendida:</strong> ${dateStr}</p>
      <p><strong>Passageiros:</strong> ${payload.guestsCount}</p>
      <p><strong>Idioma / Moeda:</strong> ${payload.locale.toUpperCase()} / ${payload.currency}</p>
      ${payload.notes ? `<p><strong>Observações:</strong> ${payload.notes}</p>` : ""}
      <div style="margin: 20px 0;">
        ${
          phoneDigits
            ? `<a href="https://wa.me/${phoneDigits}" style="display:inline-block;margin-right:10px;padding:10px 16px;background:#16a34a;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:600;font-size:13px;">Responder no WhatsApp</a>`
            : ""
        }
        <a href="${siteUrl}/admin/inquiries" style="display:inline-block;padding:10px 16px;background:#18181b;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:600;font-size:13px;">Abrir no CMS</a>
      </div>
      <p style="color:#71717a;font-size:12px;">ID: ${payload.inquiryId}</p>
    </div>
  `;

  const results = await Promise.allSettled([
    resend.emails.send({
      from,
      to: adminEmail,
      replyTo: payload.customerEmail,
      subject: `[Nova Solicitação] ${payload.tourTitle} — ${payload.customerName}`,
      html: adminHtml,
    }),
    resend.emails.send({
      from,
      to: payload.customerEmail,
      subject: CLIENT_SUBJECTS[payload.locale],
      html: buildClientHtml(payload, siteUrl),
    }),
  ]);

  for (const [idx, result] of results.entries()) {
    const target = idx === 0 ? "admin" : "client";
    if (result.status === "rejected") {
      console.error(`[EmailService] ${target} send rejected:`, result.reason);
    } else if (result.value.error) {
      console.error(`[EmailService] ${target} Resend error:`, result.value.error);
    }
  }
}
