// components/public/BrandLogo.tsx
import Image from "next/image";

interface BrandLogoProps {
  alt: string;
  className?: string;
}

// Logo única nos dois temas: versão positiva (linstur_pos_lg_00),
// decisão do Claudio em 28/12/2026. A versão negativa foi testada
// e não aprovada; o arquivo continua em public/logos/ sem uso.
export function BrandLogo({ alt, className = "h-11 w-11" }: BrandLogoProps) {
  return (
    <Image
      src="/logos/linstur_pos_lg_00.png"
      alt={alt}
      width={96}
      height={96}
      sizes="48px"
      className={`${className} object-contain`}
    />
  );
}
