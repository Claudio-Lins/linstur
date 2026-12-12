"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";

export interface HeroSlide {
  id: string;
  imageUrl: string;
  title: string | null;
  location: string | null;
}

const THREE_MINUTES_MS = 180_000;

interface HeroBackgroundProps {
  slides: HeroSlide[];
}

export function HeroBackground({ slides }: HeroBackgroundProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, THREE_MINUTES_MS);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-zinc-950">
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            idx === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
          style={{ backgroundImage: `url(${slide.imageUrl})` }}
          aria-hidden={idx !== activeIndex}
        />
      ))}

      {/* Gradiente minimalista para garantir legibilidade sobre qualquer foto */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

      {current && (current.title || current.location) && (
        <div className="fixed bottom-4 right-6 hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[11px] text-white/75 backdrop-blur-md md:inline-flex">
          <MapPin className="h-3 w-3 text-amber-300" />
          <span>
            {[current.title, current.location].filter(Boolean).join(" · ")}
          </span>
        </div>
      )}
    </div>
  );
}
