"use client";

import { MessageCircle } from "lucide-react";

interface WhatsAppFloatingButtonProps {
  whatsappNumber: string;
  message: string;
  label: string;
}

export function WhatsAppFloatingButton({
  whatsappNumber,
  message,
  label,
}: WhatsAppFloatingButtonProps) {
  const digits = whatsappNumber.replace(/\D/g, "");
  if (!digits) {
    return null;
  }

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500 px-4 py-3 text-xs font-semibold text-zinc-950 shadow-2xl transition hover:scale-105 hover:bg-emerald-400"
    >
      <MessageCircle className="h-4 w-4 fill-zinc-950/10" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
