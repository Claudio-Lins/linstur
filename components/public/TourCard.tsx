// components/public/TourCard.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

interface TourCardProps {
  slug: string;
  coverImageUrl: string;
  title: string;
  subtitle: string;
  durationHours: number;
  hoursLabel: string;
  fromPriceLabel: string;
  formattedMinPrice: string | null;
  ctaLabel: string;
}

export function TourCard({
  slug,
  coverImageUrl,
  title,
  subtitle,
  durationHours,
  hoursLabel,
  fromPriceLabel,
  formattedMinPrice,
  ctaLabel,
}: TourCardProps) {
  return (
    <Link
      href={`/tours/${slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-surface-border bg-surface shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-surface-border-strong hover:bg-surface-hover"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={coverImageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
          <Clock className="h-3.5 w-3.5 text-amber-300" />
          <span>
            {durationHours}
            {hoursLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h2 className="text-lg font-semibold leading-snug text-foreground">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/75">
              {subtitle}
            </p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-surface-border pt-4">
          <div>
            {formattedMinPrice && (
              <>
                <span className="block text-[11px] uppercase tracking-wider text-foreground/60">
                  {fromPriceLabel}
                </span>
                <span className="text-base font-semibold text-accent">
                  {formattedMinPrice}
                </span>
              </>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition group-hover:translate-x-0.5">
            {ctaLabel}
            <ArrowRight className="h-3.5 w-3.5 text-accent" />
          </span>
        </div>
      </div>
    </Link>
  );
}
