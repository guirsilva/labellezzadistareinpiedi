"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type ReelPerson = {
  name: string;
  anchor: string;
  photo: string;
};

type StoriesReelProps = {
  people: ReelPerson[];
};

/** Mobile: a faixa rola sozinha (px/ms) e para um pouco depois de um toque. */
const MOBILE_QUERY = "(max-width: 720px)";
const MOBILE_SPEED = 0.019;
const MOBILE_HOLD = 2200;
const TOUCH_EVENTS = ["touchmove", "touchend", "wheel"] as const;

/**
 * Retratos lado a lado. A sequência aparece duas vezes para o laço não ter
 * emenda; a cópia é escondida de leitores de tela e do teclado.
 * - Desktop: rolam devagar sozinhos (CSS puro, pausa no hover/foco).
 * - Mobile (até 720 px, ver `.reel` no globals.css): a faixa rola sozinha e
 *   também com o dedo; depois de um toque, espera um pouco e continua.
 * Com "reduzir movimento", vira uma faixa com rolagem manual.
 */
export function StoriesReel({ people }: StoriesReelProps) {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const run = rail?.querySelector<HTMLElement>(".reel-run");
    if (!rail || !run) return;
    const mobile = window.matchMedia(MOBILE_QUERY);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let tick = 0;
    let last = 0;
    let fraction = 0;
    let holdUntil = 0;
    let dragging = false;

    const hold = () => {
      holdUntil = performance.now() + MOBILE_HOLD;
    };
    const onDown = () => {
      dragging = true;
      hold();
    };
    const onUp = () => {
      if (dragging) {
        dragging = false;
        hold();
      }
    };

    const advance = (time: number) => {
      const elapsed = Math.min(time - last, 50);
      last = time;
      if (
        time > holdUntil &&
        !document.hidden &&
        !dragging &&
        !rail.querySelector(":focus-visible")
      ) {
        fraction += elapsed * MOBILE_SPEED;
        const delta = Math.floor(fraction);
        if (delta) {
          fraction -= delta;
          rail.scrollLeft = (rail.scrollLeft + delta) % run.offsetWidth;
        }
      }
      tick = requestAnimationFrame(advance);
    };

    const mode = () => {
      cancelAnimationFrame(tick);
      tick = 0;
      if (mobile.matches && !reduced.matches) {
        last = performance.now();
        tick = requestAnimationFrame(advance);
      } else if (rail.scrollLeft >= run.offsetWidth) {
        rail.scrollLeft %= run.offsetWidth;
      }
    };

    rail.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    for (const type of TOUCH_EVENTS) {
      rail.addEventListener(type, hold, { passive: true });
    }
    mobile.addEventListener("change", mode);
    reduced.addEventListener("change", mode);
    mode();

    return () => {
      cancelAnimationFrame(tick);
      rail.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      for (const type of TOUCH_EVENTS) {
        rail.removeEventListener(type, hold);
      }
      mobile.removeEventListener("change", mode);
      reduced.removeEventListener("change", mode);
    };
  }, []);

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
              "block w-[clamp(162px,50vw,225px)] focus-visible:outline-offset-[-3px]",
              index % 2 === 0
                ? "min-[721px]:w-[clamp(190px,21vw,340px)]"
                : "min-[721px]:w-[clamp(216px,24vw,380px)]",
            )}
          >
            <span className="relative block aspect-[4/5] overflow-hidden rounded-[3px] bg-placeholder">
              <Image
                src={person.photo}
                unoptimized
                alt=""
                fill
                sizes="(min-width: 1024px) 24vw, 225px"
                className="object-cover object-[center_22%]"
              />
            </span>
            <span className="block pt-[9px] pb-1.5 text-base tracking-[-0.04em] text-[#24483b] min-[721px]:text-[clamp(18px,2vw,26px)]">
              {person.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={railRef} className="reel w-full overflow-hidden">
      <div className="reel-track">
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}
