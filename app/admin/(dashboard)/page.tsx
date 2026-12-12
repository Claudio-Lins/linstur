import Link from "next/link";
import { Image as ImageIcon, Inbox, Map, MessageSquareQuote } from "lucide-react";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [toursCount, heroCount, newInquiriesCount, pendingTestimonialsCount] =
    await Promise.all([
      prisma.tour.count({ where: { isActive: true } }),
      prisma.heroImage.count({ where: { isActive: true } }),
      prisma.bookingInquiry.count({ where: { status: "NEW" } }),
      prisma.testimonial.count({ where: { status: "PENDING" } }),
    ]);

  const cards = [
    {
      label: "Passeios Ativos",
      value: toursCount,
      href: "/admin/tours",
      icon: Map,
      accent: "text-amber-300",
    },
    {
      label: "Imagens Hero Ativas",
      value: heroCount,
      href: "/admin/hero",
      icon: ImageIcon,
      accent: "text-sky-300",
    },
    {
      label: "Novas Solicitações",
      value: newInquiriesCount,
      href: "/admin/inquiries",
      icon: Inbox,
      accent: "text-emerald-300",
    },
    {
      label: "Depoimentos Pendentes",
      value: pendingTestimonialsCount,
      href: "/admin/testimonials",
      icon: MessageSquareQuote,
      accent: "text-purple-300",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Visão geral do conteúdo e solicitações da Linstour.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-white/25 hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">{card.label}</span>
                <Icon className={`h-4 w-4 ${card.accent}`} />
              </div>
              <div className="mt-3 text-3xl font-semibold text-white">
                {card.value}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
