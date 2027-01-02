"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Car,
  ExternalLink,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Map,
  MessageSquareQuote,
  Settings,
} from "lucide-react";
import { signOut } from "@/lib/auth-client";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/tours", label: "Passeios", icon: Map },
  { href: "/admin/hero", label: "Imagens Hero", icon: ImageIcon },
  { href: "/admin/car", label: "Fotos do Carro", icon: Car },
  { href: "/admin/inquiries", label: "Solicitações", icon: Inbox },
  { href: "/admin/testimonials", label: "Depoimentos", icon: MessageSquareQuote },
  { href: "/admin/settings", label: "Configurações", icon: Settings },
];

export function AdminNav({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut(): Promise<void> {
    await signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex w-full flex-col justify-between border-b border-white/10 bg-zinc-900/60 p-5 md:w-64 md:shrink-0 md:border-b-0 md:border-r">
      <div>
        <div className="mb-6 flex items-center gap-2.5">
          <Image
            src="/logos/linstur_pos_lg_00.png"
            alt="LinsTur"
            width={80}
            height={80}
            sizes="40px"
            className="h-10 w-10 object-contain"
          />
          <span className="text-sm font-semibold text-white">CMS</span>
        </div>

        <nav className="flex flex-wrap gap-1.5 md:flex-col">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition ${
                  active
                    ? "bg-amber-300 font-medium text-zinc-950"
                    : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
        <div className="truncate px-2 text-xs text-zinc-400">{userEmail}</div>
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Ver vitrine pública</span>
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs text-rose-300 transition hover:bg-rose-500/10"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Terminar sessão</span>
        </button>
      </div>
    </aside>
  );
}
