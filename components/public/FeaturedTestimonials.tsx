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
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
        {heading}
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-amber-300">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-amber-300" />
                  ))}
                </div>
                <Quote className="h-4 w-4 text-white/30" />
              </div>
              <p className="text-sm leading-relaxed text-white/90">
                &ldquo;{item.comment}&rdquo;
              </p>
            </div>
            <div className="mt-4 border-t border-white/10 pt-3 text-xs text-white/70">
              <span className="font-medium text-white">{item.authorName}</span>
              {item.authorCity && <span> · {item.authorCity}</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
