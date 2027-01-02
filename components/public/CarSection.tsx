// components/public/CarSection.tsx
// ALTERAÇÃO (02/01/2027): seção "Seu carro" na home, aguardando as fotos
// próprias do Claudio em public/car/. Enquanto um slot estiver sem foto
// (src: null), mostra um placeholder elegante; basta preencher o src.
import Image from "next/image";
import { Car, Luggage, Sun, Users, Zap } from "lucide-react";
import type { UiDictionary } from "@/lib/i18n/dictionary";

interface CarPhoto {
  id: string;
  src: string | null;
  alt: string;
  label: string;
}

const CAR_PHOTOS: CarPhoto[] = [
  { id: "exterior", src: null, alt: "SUV elétrico branco da LinsTur", label: "Exterior" },
  { id: "traseiro", src: null, alt: "Banco traseiro espaçoso para três passageiros", label: "Banco traseiro" },
  { id: "porta-malas", src: null, alt: "Porta-malas com espaço para as malas da família", label: "Porta-malas" },
  { id: "teto", src: null, alt: "Teto panorâmico do carro dos passeios", label: "Teto panorâmico" },
];

export interface CarSectionImage {
  id: string;
  imageUrl: string;
  caption: string | null;
}

export function CarSection({
  dict,
  images,
}: {
  dict: UiDictionary;
  images: CarSectionImage[];
}) {
  // ALTERAÇÃO (02/01/2027): fotos vindas do CMS; sem fotos, placeholders.
  const photos: CarPhoto[] =
    images.length > 0
      ? images.map((image) => ({
          id: image.id,
          src: image.imageUrl,
          alt: image.caption ?? dict.carHeading,
          label: image.caption ?? "",
        }))
      : CAR_PHOTOS;
  const features = [
    { icon: Zap, text: dict.carFeatureElectric },
    { icon: Users, text: dict.carFeatureGuests },
    { icon: Sun, text: dict.carFeatureRoof },
    { icon: Luggage, text: dict.carFeatureLuggage },
  ];

  return (
    <section className="mt-14">
      <h2 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
        <Car className="h-4 w-4 text-accent" />
        <span>{dict.carHeading}</span>
      </h2>
      <p className="mb-5 max-w-2xl text-sm leading-relaxed text-foreground/80">
        {dict.carIntro}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {photos.map((photo) => (
          <figure
            key={photo.id}
            className="overflow-hidden rounded-2xl border border-surface-border bg-surface-soft"
          >
            <div className="relative aspect-[4/3] w-full">
              {photo.src ? (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-surface text-foreground/50">
                  <Car className="h-8 w-8" />
                  <span className="text-[11px] uppercase tracking-wider">
                    {dict.carPhotoSoon}
                  </span>
                </div>
              )}
            </div>
            <figcaption className="px-3.5 py-2.5 text-xs font-medium text-foreground/80">
              {photo.label}
            </figcaption>
          </figure>
        ))}
      </div>

      <ul className="mt-5 flex flex-wrap gap-2">
        {features.map((feature) => (
          <li
            key={feature.text}
            className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-surface-soft px-3 py-1.5 text-xs text-foreground/85"
          >
            <feature.icon className="h-3.5 w-3.5 text-accent" />
            <span>{feature.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
