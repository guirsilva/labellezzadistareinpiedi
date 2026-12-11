"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type FounderGalleryProps = {
  /** Rótulo da área rolável ("Fotos da Bia"). */
  label: string;
  /** Retrato principal, com nome e papel na legenda. */
  portraitAlt: string;
  founderName: string;
  founderRole: string;
  /** Textos alternativos das fotos extras, na ordem de `extraPhotos`. */
  extraAlts: string[];
  previousLabel: string;
  nextLabel: string;
};

const extraPhotos = [
  { src: "/images/home/bia-celebracao.webp", width: 682, height: 1024 },
  { src: "/images/home/bia-corredor.webp", width: 1086, height: 1448 },
];

const photoClass =
  "block aspect-[4/5] h-auto w-full rounded-md object-cover object-[center_32%]";
const arrowClass =
  "grid size-11 place-items-center rounded-full border border-[#698174] text-[26px] leading-none text-forest transition-colors hover:bg-forest hover:text-cream disabled:pointer-events-none disabled:opacity-40";

/**
 * Fotos da Bia na Home: retrato com legenda + duas fotos, lado a lado numa
 * faixa que rola com o dedo (encaixando em cada foto) ou pelas setas.
 */
export function FounderGallery({
  label,
  portraitAlt,
  founderName,
  founderRole,
  extraAlts,
  previousLabel,
  nextLabel,
}: FounderGalleryProps) {
  const trackRef = useRef<HTMLElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      setEdges({
        start: track.scrollLeft <= 1,
        end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1,
      });
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const [first, second] = track ? Array.from(track.children) : [];
    if (!track || !(first instanceof HTMLElement)) return;
    if (!(second instanceof HTMLElement)) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollBy({
      left: (second.offsetLeft - first.offsetLeft) * direction,
      behavior: reduced ? "instant" : "smooth",
    });
  };

  return (
    <div className="mx-auto w-[min(100%,310px)] min-w-0 min-[621px]:w-full">
      {/* pelo teclado, as setas abaixo percorrem as fotos */}
      <section
        ref={trackRef}
        aria-label={label}
        className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto overscroll-x-contain pb-1.5 [scrollbar-color:#819682_transparent] [scrollbar-width:thin]"
      >
        <figure className="m-0 shrink-0 grow-0 basis-[87%] snap-start">
          <Image
            src="/images/home/bia.webp"
            unoptimized
            alt={portraitAlt}
            width={981}
            height={1192}
            sizes="(min-width: 621px) 245px, 270px"
            className={photoClass}
          />
          <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[#214738]">
            <strong className="font-serif text-[25px] leading-[1.05] font-normal italic">
              {founderName}
            </strong>
            <span className="text-sm">{founderRole}</span>
          </figcaption>
        </figure>
        {extraPhotos.map((photo, index) => (
          <figure
            key={photo.src}
            className="m-0 shrink-0 grow-0 basis-[87%] snap-start last:mr-[13%]"
          >
            <Image
              src={photo.src}
              unoptimized
              alt={extraAlts[index] ?? ""}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 621px) 245px, 270px"
              className={photoClass}
            />
          </figure>
        ))}
      </section>
      <div className="mt-[9px] flex justify-end gap-2">
        <button
          type="button"
          aria-label={previousLabel}
          disabled={edges.start}
          onClick={() => step(-1)}
          className={arrowClass}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          aria-label={nextLabel}
          disabled={edges.end}
          onClick={() => step(1)}
          className={arrowClass}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </div>
  );
}
