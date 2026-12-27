// app/layout.tsx
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const SITE_URL = "https://www.linstur.com";

// ALTERAÇÃO (tema claro/escuro): roda antes da pintura para não piscar
// o tema errado. Primeira visita segue o aparelho; a escolha manual
// guardada em localStorage vence nas visitas seguintes.
const THEME_INIT_SCRIPT = `(function () {
  try {
    var stored = window.localStorage.getItem('linstur-theme');
    var theme =
      stored === 'light' || stored === 'dark'
        ? stored
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (error) {
    document.documentElement.dataset.theme = 'light';
  }
})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LinsTur — Passeios Privativos em Portugal | Tours saindo de Lisboa",
    template: "%s | LinsTur Portugal",
  },
  description:
    "Passeios privativos em Portugal com motorista e guia em português: Lisboa, Fátima, Batalha, Alcobaça, Nazaré, Óbidos, Évora, Serra da Arrábida e Cabo Espichel. Atendimento especial para turistas do Brasil e do mundo.",
  keywords: [
    "passeios em portugal",
    "passeios privativos portugal",
    "tours em lisboa",
    "turismo em portugal para brasileiros",
    "passeio fatima obidos nazare",
    "passeio evora alentejo vinhos",
    "passeio serra da arrabida",
    "motorista particular lisboa",
    "private tours portugal",
    "lisbon day trips",
    "tours privados portugal",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "LinsTur Portugal",
    locale: "pt_BR",
    alternateLocale: ["pt_PT", "en_US", "es_ES"],
    title: "LinsTur — Passeios Privativos em Portugal",
    description:
      "Roteiros privativos saindo de Lisboa com conforto, flexibilidade e atendimento em português, inglês e espanhol.",
    images: [
      {
        url: "/home/torre-de-belem.jpg",
        width: 1200,
        height: 630,
        alt: "LinsTur — Passeios Privativos em Portugal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LinsTur — Passeios Privativos em Portugal",
    description:
      "Roteiros privativos em Portugal saindo de Lisboa para Fátima, Óbidos, Évora, Arrábida e mais.",
    images: ["/home/torre-de-belem.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-accent-soft-bg selection:text-foreground">
        <Script
          id="linstur-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        {children}
      </body>
    </html>
  );
}
