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

interface BookingAdminEmailProps {
  inquiryId: string;
  tourTitle: string;
  tierLabel: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  preferredDate: string;
  guestsCount: number;
  locale: string;
  currency: string;
  notes: string | null;
  siteUrl: string;
}

export function BookingAdminEmail({
  inquiryId,
  tourTitle,
  tierLabel,
  customerName,
  customerEmail,
  customerPhone,
  preferredDate,
  guestsCount,
  locale,
  currency,
  notes,
  siteUrl,
}: BookingAdminEmailProps) {
  const phoneDigits = customerPhone.replace(/\D/g, "");

  return (
    <Html>
      <Head />
      <Preview>
        Nova solicitação: {tourTitle} — {customerName}
      </Preview>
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
            <Text style={badgeStyle}>NOVA SOLICITAÇÃO DE PASSEIO</Text>
          </Section>

          <Heading style={headingStyle}>{tourTitle}</Heading>
          {tierLabel && <Text style={subHeadingStyle}>{tierLabel}</Text>}

          <Section style={cardStyle}>
            <Row style={rowStyle}>
              <Column style={labelColStyle}>Cliente</Column>
              <Column style={valueColStyle}>{customerName}</Column>
            </Row>
            <Hr style={dividerStyle} />
            <Row style={rowStyle}>
              <Column style={labelColStyle}>E-mail</Column>
              <Column style={valueColStyle}>{customerEmail}</Column>
            </Row>
            <Hr style={dividerStyle} />
            <Row style={rowStyle}>
              <Column style={labelColStyle}>WhatsApp / Tel.</Column>
              <Column style={valueColStyle}>{customerPhone}</Column>
            </Row>
            <Hr style={dividerStyle} />
            <Row style={rowStyle}>
              <Column style={labelColStyle}>Data pretendida</Column>
              <Column style={valueColStyle}>{preferredDate}</Column>
            </Row>
            <Hr style={dividerStyle} />
            <Row style={rowStyle}>
              <Column style={labelColStyle}>Passageiros</Column>
              <Column style={valueColStyle}>{guestsCount} pax</Column>
            </Row>
            <Hr style={dividerStyle} />
            <Row style={rowStyle}>
              <Column style={labelColStyle}>Idioma / Moeda</Column>
              <Column style={valueColStyle}>
                {locale.toUpperCase()} · {currency}
              </Column>
            </Row>
            {notes && (
              <>
                <Hr style={dividerStyle} />
                <Text style={notesLabelStyle}>Observações</Text>
                <Text style={notesTextStyle}>{notes}</Text>
              </>
            )}
          </Section>

          <Section style={ctaSectionStyle}>
            {phoneDigits && (
              <Button
                href={`https://wa.me/${phoneDigits}`}
                style={whatsappButtonStyle}
              >
                Responder no WhatsApp
              </Button>
            )}
            <Button href={`${siteUrl}/admin/inquiries`} style={cmsButtonStyle}>
              Abrir no CMS
            </Button>
          </Section>

          <Hr style={footerDividerStyle} />
          <Text style={footerStyle}>
            LinsTur Portugal · Referência {inquiryId}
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
  maxWidth: "580px",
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
  backgroundColor: "#fef2f2",
  color: "#b44c31",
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
  margin: "8px 0 4px",
};

const subHeadingStyle: React.CSSProperties = {
  color: "#52525b",
  fontSize: "14px",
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

const notesLabelStyle: React.CSSProperties = {
  color: "#71717a",
  fontSize: "12px",
  fontWeight: 600,
  margin: "8px 0 4px",
};

const notesTextStyle: React.CSSProperties = {
  color: "#27272a",
  fontSize: "13px",
  lineHeight: "1.5",
  margin: "0",
};

const ctaSectionStyle: React.CSSProperties = {
  textAlign: "center",
  marginTop: "24px",
};

const whatsappButtonStyle: React.CSSProperties = {
  backgroundColor: "#16a34a",
  color: "#ffffff",
  fontSize: "13px",
  fontWeight: 600,
  padding: "12px 20px",
  borderRadius: "10px",
  textDecoration: "none",
  marginRight: "8px",
  display: "inline-block",
};

const cmsButtonStyle: React.CSSProperties = {
  backgroundColor: "#162d4c",
  color: "#ffffff",
  fontSize: "13px",
  fontWeight: 600,
  padding: "12px 20px",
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
