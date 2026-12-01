import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  alt: string;
  className?: string;
  priority?: boolean;
};

/** Proporção do PNG recortado (447 × 833). */
const WIDTH = 447;
const HEIGHT = 833;

/**
 * Logo sem fundo (duas figuras). A altura vem de `className` (ex.: `h-12`);
 * a largura acompanha a proporção do arquivo.
 */
export function BrandLogo({ alt, className, priority }: BrandLogoProps) {
  return (
    <Image
      src="/images/logo-mark.png"
      alt={alt}
      width={WIDTH}
      height={HEIGHT}
      priority={priority}
      sizes="64px"
      className={cn("block h-11 w-auto lg:h-14", className)}
    />
  );
}
