"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type FooterRevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Rodapé que vai sendo revelado conforme o scroll.
 *
 * - acima de 1024px: o rodapé fica "preso" no fim da tela, atrás do conteúdo (`<main>`
 *   tem z-index maior e fundo próprio); ao chegar no fim da página o
 *   conteúdo sobe como uma cortina e o descobre.
 * - Acima de 1024px também: o conteúdo interno sobe e ganha opacidade de
 *   acordo com o quanto do rodapé já apareceu (`--reveal`, de 0 a 1).
 *
 * Sem JavaScript ou com "reduzir movimento", `--reveal` fica em 1.
 */
export function FooterReveal({ children, className }: FooterRevealProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    const footer = footerRef.current;
    if (!sentinel || !footer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wide = window.matchMedia("(min-width: 1025px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      // até 1024px (layout do mobile) o rodapé aparece pronto, sem efeito
      if (!wide.matches) {
        footer.style.setProperty("--reveal", "1");
        return;
      }
      // O sentinela marca onde o topo do rodapé estaria no fluxo normal.
      const top = sentinel.getBoundingClientRect().top;
      const height = footer.offsetHeight || 1;
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - top) / height),
      );
      footer.style.setProperty("--reveal", progress.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" />
      <footer
        ref={footerRef}
        className={cn(
          "min-[1025px]:sticky min-[1025px]:bottom-0 min-[1025px]:z-0",
          className,
        )}
      >
        <div
          className="will-change-transform"
          style={{
            opacity: "calc(0.15 + var(--reveal, 1) * 0.85)",
            transform: "translateY(calc((1 - var(--reveal, 1)) * 3.5rem))",
          }}
        >
          {children}
        </div>
      </footer>
    </>
  );
}
