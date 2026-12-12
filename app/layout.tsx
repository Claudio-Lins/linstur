import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Linstour — Passeios Privativos em Portugal",
  description:
    "Descubra Portugal com roteiros privativos de Lisboa a Fátima, Óbidos, Évora, Serra da Arrábida e Cabo Espichel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-400/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
