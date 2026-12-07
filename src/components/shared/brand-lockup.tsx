import { cn } from "@/lib/utils";
import { BrandLogo } from "./brand-logo";

type BrandLockupProps = {
  alt: string;
  priority?: boolean;
  /** `dark` para fundos verde-escuros (rodapé). */
  tone?: "light" | "dark";
  className?: string;
};

/** Símbolo + "La Bellezza / di Stare in Piedi" em Georgia, como no novo layout. */
export function BrandLockup({
  alt,
  priority,
  tone = "light",
  className,
}: BrandLockupProps) {
  return (
    <span className={cn("flex items-center gap-2 sm:gap-3", className)}>
      <BrandLogo
        alt={alt}
        priority={priority}
        className={cn(
          "h-9 self-center sm:h-[47px] lg:h-[47px]",
          tone === "dark" && "h-[47px]",
        )}
      />
      <span
        aria-hidden="true"
        className="font-serif text-[19px] leading-[0.98] tracking-[-0.05em] sm:text-[25px]"
      >
        La Bellezza
        <small className="mt-[3px] block text-[14px] tracking-[-0.03em] sm:text-[17px]">
          di Stare in Piedi
        </small>
      </span>
    </span>
  );
}
