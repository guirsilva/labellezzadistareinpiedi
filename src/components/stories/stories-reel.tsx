"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type ReelPerson = {
  name: string;
  anchor: string;
  photo: string;
};

type StoriesReelProps = {
  people: ReelPerson[];
  /** Rótulos acessíveis das setas (mobile). */
  previousLabel: string;
  nextLabel: string;
};

const arrowClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-forest/70 text-forest transition-colors hover:bg-forest hover:text-cream disabled:pointer-events-none disabled:opacity-35";

/**
 * Retratos lado a lado.
 * - Desktop: rolam devagar sozinhos (CSS puro). A sequência aparece duas vezes
 *   para o laço não ter emenda; a cópia é escondida de leitores de tela e do
 *   teclado. Com "reduzir movimento", vira uma faixa com rolagem manual.
 * - Mobile (até 720 px, ver `.reel` no globals.css): sem rolagem automática;
 *   rola com o dedo, encaixando em cada retrato, e as setas avançam ou voltam
 *   um retrato.
 */
export function StoriesReel({
  people,
  previousLabel,
  nextLabel,
}: StoriesReelProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  /** Posição de cada retrato (da primeira sequência) dentro da faixa. */
  const offsets = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return [];
    const left = scroller.getBoundingClientRect().left - scroller.scrollLeft;
    const padding = Number.parseFloat(
      getComputedStyle(scroller).scrollPaddingLeft || "0",
    );
    return Array.from(
      scroller.querySelectorAll<HTMLElement>(".reel-run:first-child > li"),
      (item) => item.getBoundingClientRect().left - left - (padding || 0),
    );
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = scroller.scrollWidth - scroller.clientWidth;
      setEdges({
        start: scroller.scrollLeft <= 4,
        end: scroller.scrollLeft >= max - 4,
      });
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scroller.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  const go = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const current = scroller.scrollLeft;
    const positions = offsets();
    const target =
      direction === 1
        ? positions.find((x) => x > current + 4)
        : positions.findLast((x) => x < current - 4);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    scroller.scrollTo({
      left: target ?? (direction === 1 ? scroller.scrollWidth : 0),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const run = (copy: boolean) => (
    <ul
      aria-hidden={copy ? true : undefined}
      className="reel-run flex shrink-0 items-center gap-[clamp(12px,1.8vw,32px)] pr-[clamp(12px,1.8vw,32px)]"
    >
      {people.map((person, index) => (
        <li key={person.anchor}>
          <a
            href={`#${person.anchor}`}
            tabIndex={copy ? -1 : undefined}
            className={cn(
              "block focus-visible:outline-offset-[-3px]",
              index % 2 === 0
                ? "w-[clamp(190px,21vw,340px)]"
                : "w-[clamp(216px,24vw,380px)]",
            )}
          >
            <span className="relative block aspect-[4/5] overflow-hidden rounded-[3px] bg-placeholder">
              <Image
                src={person.photo}
                alt=""
                fill
                sizes="(min-width: 1024px) 24vw, 260px"
                className="object-cover object-[center_22%]"
              />
            </span>
            <span className="block pt-[9px] pb-1.5 text-[clamp(18px,2vw,26px)] tracking-[-0.04em] text-[#24483b]">
              {person.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <div ref={scrollerRef} className="reel w-full overflow-hidden">
        <div className="reel-track">
          {run(false)}
          {run(true)}
        </div>
      </div>
      <div className="reel-arrows mx-auto mt-3 w-[calc(100%-38px)] justify-end gap-2.5">
        <button
          type="button"
          aria-label={previousLabel}
          disabled={edges.start}
          onClick={() => go(-1)}
          className={arrowClass}
        >
          <ArrowLeftIcon aria-hidden="true" className="size-[18px]" />
        </button>
        <button
          type="button"
          aria-label={nextLabel}
          disabled={edges.end}
          onClick={() => go(1)}
          className={arrowClass}
        >
          <ArrowRightIcon aria-hidden="true" className="size-[18px]" />
        </button>
      </div>
    </div>
  );
}
