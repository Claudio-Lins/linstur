// components/public/FeaturedTestimonials.tsx
import { Star, Quote } from "lucide-react";

export interface PublicTestimonialItem {
  id: string;
  authorName: string;
  authorCity: string | null;
  rating: number;
  comment: string;
}

interface FeaturedTestimonialsProps {
  heading: string;
  items: PublicTestimonialItem[];
}

export function FeaturedTestimonials({
  heading,
  items,
}: FeaturedTestimonialsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="mt-14">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
        {heading}
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-surface-border bg-surface p-5 backdrop-blur-xl"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-accent">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-accent" />
                  ))}
                </div>
                <Quote className="h-4 w-4 text-foreground/30" />
              </div>
              <p className="text-sm leading-relaxed text-foreground/90">
                &ldquo;{item.comment}&rdquo;
              </p>
            </div>
            <div className="mt-4 border-t border-surface-border pt-3 text-xs text-foreground/70">
              <span className="font-medium text-foreground">{item.authorName}</span>
              {item.authorCity && <span> · {item.authorCity}</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
