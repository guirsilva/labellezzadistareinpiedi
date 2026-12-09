import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Rótulo curto em caixa-alta acima dos títulos de seção. */
export function Kicker({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[11px] font-semibold tracking-[0.13em] uppercase sm:text-xs sm:tracking-[0.15em]",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Título de seção do novo layout (h2 grande, entrelinha curta). */
export const sectionTitleClass =
  "mt-[22px] text-[clamp(26px,6.9vw,34px)] leading-[1.12] tracking-[-0.045em] min-[721px]:text-[clamp(36px,4.2vw,64px)] min-[721px]:leading-[1.07] min-[721px]:tracking-[-0.055em]";
