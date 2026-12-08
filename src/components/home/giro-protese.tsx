"use client";

import Script from "next/script";
import { createElement, useEffect, useRef } from "react";

type GiroProteseProps = {
  /** Descrição acessível da prótese (no idioma da página). */
  label: string;
};

/**
 * Prótese girando no hero: o elemento `<giro-protese>` de
 * public/protese/giro.js (pacote entregue em assets/protese, ver
 * assets/LEIA-ME.md). Ele mede a seção com `data-capa` para relacionar o giro
 * à rolagem e escolhe sozinho as folhas compactas (até 720 px ou com
 * economia de dados). Este componente só carrega o módulo e, como o giro
 * antigo, desloca a palavra gigante do hero com a rolagem (`--wx`).
 */
export function GiroProtese({ label }: GiroProteseProps) {
  const hostRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const opening = hostRef.current?.closest<HTMLElement>(".opening");
    if (!opening) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hero = opening.offsetHeight || 1;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduced.matches) {
        opening.style.setProperty("--wx", "0");
        return;
      }
      const y = window.scrollY;
      if (y > hero * 1.2) return; // fora do hero não há o que atualizar
      const drift = window.innerWidth < 721 ? 0.07 : 0.22;
      opening.style.setProperty(
        "--wx",
        (-Math.min(y, hero) * drift).toFixed(1),
      );
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      hero = opening.offsetHeight || 1;
      queue();
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", onResize);
    reduced.addEventListener("change", queue);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", onResize);
      reduced.removeEventListener("change", queue);
    };
  }, []);

  return (
    <>
      <Script
        type="module"
        src="/protese/giro.js"
        strategy="afterInteractive"
      />
      {createElement("giro-protese", { ref: hostRef, descricao: label })}
    </>
  );
}
