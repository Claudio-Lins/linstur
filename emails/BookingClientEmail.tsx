import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";
import type { SupportedLocale } from "@/lib/translations";

interface BookingClientEmailProps {
  inquiryId: string;
  tourTitle: string;
  tierLabel: string | null;
  customerName: string;
  preferredDate: string;
  guestsCount: number;
  locale: SupportedLocale;
  siteUrl: string;
}

const COPY: Record<
  SupportedLocale,
  {
    preview: string;
    badge: string;
    greeting: (name: string) => string;
    intro: string;
    tourLabel: string;
    optionLabel: string;
    dateLabel: string;
    guestsLabel: string;
    nextSteps: string;
    cta: string;
    footer: string;
  }
> = {
  pt: {
    preview: "Recebemos a sua solicitação de passeio privativo em Portugal",
    badge: "SOLICITAÇÃO RECEBIDA",
    greeting: (name) => `Olá, ${name}!`,
    intro:
      "Obrigado por escolher a LinsTur. Recebemos o seu pedido de passeio privativo e a nossa equipa já está a preparar todos os detalhes.",
    tourLabel: "Passeio",
    optionLabel: "Veículo / Opção",
    dateLabel: "Data pretendida",
    guestsLabel: "Passageiros",
    nextSteps:
      "Entraremos em contacto muito em breve via WhatsApp ou e-mail para confirmar a disponibilidade e alinhar o horário de recolha.",
    cta: "Acompanhar Minhas Reservas",
    footer: "LinsTur Portugal · Passeios Privativos · www.linstur.com",
  },
  en: {
    preview: "We have received your private tour request in Portugal",
    badge: "REQUEST RECEIVED",
    greeting: (name) => `Hello, ${name}!`,
    intro:
      "Thank you for choosing LinsTur. We have received your private tour request and our team is already reviewing every detail.",
    tourLabel: "Tour",
    optionLabel: "Vehicle / Option",
    dateLabel: "Preferred date",
    guestsLabel: "Guests",
    nextSteps:
      "We will contact you shortly via WhatsApp or email to confirm availability and arrange your pick-up time.",
    cta: "View My Bookings",
    footer: "LinsTur Portugal · Private Tours · www.linstur.com",
  },
  es: {
    preview: "Hemos recibido su solicitud de tour privado en Portugal",
    badge: "SOLICITUD RECIBIDA",
    greeting: (name) => `¡Hola, ${name}!`,
    intro:
      "Gracias por elegir LinsTur. Hemos recibido su solicitud de tour privado y nuestro equipo ya está preparando todos los detalles.",
    tourLabel: "Tour",
    optionLabel: "Vehículo / Opción",
    dateLabel: "Fecha deseada",
    guestsLabel: "Pasajeros",
    nextSteps:
      "Nos pondremos en contacto muy pronto por WhatsApp o correo electrónico para confirmar la disponibilidad y el horario de recogida.",
    cta: "Ver Mis Reservas",
    footer: "LinsTur Portugal · Tours Privados · www.linstur.com",
  },
};

export function BookingClientEmail({
  inquiryId,
  tourTitle,
  tierLabel,
  customerName,
  preferredDate,
  guestsCount,
  locale,
  siteUrl,
}: BookingClientEmailProps) {
  const t = COPY[locale] ?? COPY.pt;

  return (
    <Html>
      <Head />
      <Preview>{t.preview}</Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Section style={headerStyle}>
            <Img
              src={`${siteUrl}/logos/linstur_lg_06.png`}
              alt="LinsTur Portugal"
              width={150}
              style={logoStyle}
            />
          </Section>

          <Section style={badgeWrapStyle}>
            <Text style={badgeStyle}>{t.badge}</Text>
          </Section>

          <Heading style={headingStyle}>{t.greeting(customerName)}</Heading>
          <Text style={introStyle}>{t.intro}</Text>

          <Section style={cardStyle}>
            <Row style={rowStyle}>
              <Column style={labelColStyle}>{t.tourLabel}</Column>
              <Column style={valueColStyle}>{tourTitle}</Column>
            </Row>
            {tierLabel && (
              <>
                <Hr style={dividerStyle} />
                <Row style={rowStyle}>
                  <Column style={labelColStyle}>{t.optionLabel}</Column>
                  <Column style={valueColStyle}>{tierLabel}</Column>
                </Row>
              </>
            )}
            <Hr style={dividerStyle} />
            <Row style={rowStyle}>
              <Column style={labelColStyle}>{t.dateLabel}</Column>
              <Column style={valueColStyle}>{preferredDate}</Column>
            </Row>
            <Hr style={dividerStyle} />
            <Row style={rowStyle}>
              <Column style={labelColStyle}>{t.guestsLabel}</Column>
              <Column style={valueColStyle}>{guestsCount}</Column>
            </Row>
          </Section>

          <Text style={nextStepsStyle}>{t.nextSteps}</Text>

          <Section style={ctaSectionStyle}>
            <Button href={`${siteUrl}/minhas-reservas`} style={ctaButtonStyle}>
              {t.cta}
            </Button>
          </Section>

          <Hr style={footerDividerStyle} />
          <Text style={footerStyle}>
            {t.footer} · Ref: {inquiryId}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const bodyStyle: React.CSSProperties = {
  backgroundColor: "#f4f4f5",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  padding: "32px 16px",
};

const containerStyle: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  border: "1px solid #e4e4e7",
  maxWidth: "560px",
  margin: "0 auto",
  padding: "32px",
};

const headerStyle: React.CSSProperties = {
  textAlign: "center",
  marginBottom: "16px",
};

const logoStyle: React.CSSProperties = {
  margin: "0 auto",
  display: "block",
};

const badgeWrapStyle: React.CSSProperties = {
  textAlign: "center",
  marginBottom: "8px",
};

const badgeStyle: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: "#eff6ff",
  color: "#162d4c",
  fontSize: "11px",
  fontWeight: 700,
  letterSpacing: "0.08em",
  padding: "4px 12px",
  borderRadius: "9999px",
  margin: "0",
};

const headingStyle: React.CSSProperties = {
  color: "#162d4c",
  fontSize: "22px",
  fontWeight: 700,
  textAlign: "center",
  margin: "8px 0 12px",
};

const introStyle: React.CSSProperties = {
  color: "#3f3f46",
  fontSize: "14px",
  lineHeight: "1.6",
  textAlign: "center",
  margin: "0 0 24px",
};

const cardStyle: React.CSSProperties = {
  backgroundColor: "#fafafa",
  border: "1px solid #e4e4e7",
  borderRadius: "12px",
  padding: "16px 20px",
};

const rowStyle: React.CSSProperties = {
  padding: "6px 0",
};

const labelColStyle: React.CSSProperties = {
  color: "#71717a",
  fontSize: "13px",
  width: "40%",
};

const valueColStyle: React.CSSProperties = {
  color: "#18181b",
  fontSize: "13px",
  fontWeight: 600,
  width: "60%",
};

const dividerStyle: React.CSSProperties = {
  borderColor: "#e4e4e7",
  margin: "6px 0",
};

const nextStepsStyle: React.CSSProperties = {
  color: "#52525b",
  fontSize: "13px",
  lineHeight: "1.6",
  textAlign: "center",
  margin: "20px 0 0",
};

const ctaSectionStyle: React.CSSProperties = {
  textAlign: "center",
  marginTop: "24px",
};

const ctaButtonStyle: React.CSSProperties = {
  backgroundColor: "#162d4c",
  color: "#ffffff",
  fontSize: "13px",
  fontWeight: 600,
  padding: "12px 24px",
  borderRadius: "10px",
  textDecoration: "none",
  display: "inline-block",
};

const footerDividerStyle: React.CSSProperties = {
  borderColor: "#e4e4e7",
  margin: "28px 0 16px",
};

const footerStyle: React.CSSProperties = {
  color: "#a1a1aa",
  fontSize: "11px",
  textAlign: "center",
  margin: "0",
};
