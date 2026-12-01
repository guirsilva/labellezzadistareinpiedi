"use client";

import { type CSSProperties, useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

/*
 * Contornos simplificados gerados a partir de coordenadas reais
 * (longitude/latitude, projeção equiretangular), cada país na própria escala.
 */
const ITALY =
  "M0.0 11.8 L1.8 6.8 L8.3 3.7 L11.1 6.2 L17.5 2.5 L25.9 0.0 L32.8 3.1 L33.2 8.7 L26.8 9.9 L26.3 14.9 L27.7 18.6 L32.3 21.1 L35.1 28.6 L39.7 31.7 L42.9 31.7 L43.9 33.6 L47.6 36.7 L52.6 39.8 L54.9 42.9 L54.0 44.7 L48.9 41.0 L46.2 44.1 L48.5 49.7 L46.2 53.4 L43.4 56.5 L42.0 54.7 L42.5 51.0 L41.6 43.5 L38.3 41.0 L35.6 38.5 L32.8 36.0 L27.7 34.2 L20.8 28.6 L18.0 24.9 L17.1 21.1 L14.8 18.0 L10.2 16.2 L7.4 19.3 L4.2 19.9 L1.8 17.4 Z M26.8 56.5 L30.9 54.7 L41.6 54.1 L39.2 60.3 L39.2 64.0 L35.6 62.1 L27.7 58.4 Z M8.3 37.3 L13.9 36.7 L14.8 40.4 L13.9 48.5 L10.6 50.3 L8.3 49.1 L8.3 41.6 Z";
const BRAZIL =
  "M27.3 0.0 L34.1 6.4 L39.0 5.8 L43.7 2.0 L46.9 6.8 L47.9 10.4 L49.8 12.8 L57.7 15.4 L63.5 16.2 L69.4 17.8 L75.9 21.5 L76.3 26.5 L72.4 32.5 L69.4 36.5 L68.5 45.5 L66.1 51.1 L64.5 54.5 L60.2 56.5 L54.1 58.6 L49.8 62.6 L49.6 67.6 L46.5 71.6 L42.8 75.0 L40.2 78.0 L39.8 75.4 L32.0 71.0 L35.5 66.6 L37.9 61.8 L36.3 58.6 L31.0 50.9 L30.8 43.1 L26.9 40.5 L22.4 36.5 L16.9 32.3 L9.6 32.5 L0.0 25.3 L3.7 20.5 L7.6 18.8 L8.8 12.4 L7.6 7.4 L13.5 6.6 L19.4 7.4 L22.4 2.4 Z";

/** Rota de Bergamo (Itália) até o Sudeste do Brasil. */
const ROUTE = "M296.2 20.1 C 230 -6, 96 18, 61.5 151.5";
const START = { x: 296.2, y: 20.1 };
const END = { x: 61.5, y: 151.5 };

/** Suavidade com que a linha alcança a posição do scroll (0–1). */
const EASE = 0.1;

/**
 * Itália e Brasil em contorno, ligados por uma linha pontilhada que se
 * desenha da Itália até o Brasil conforme a seção atravessa a tela.
 * Rolar para cima desfaz o traço. Com "reduzir movimento", aparece completa.
 */
export function ItalyBrazilRoute({ className }: { className?: string }) {
  const maskId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const revealRef = useRef<SVGPathElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const reveal = revealRef.current;
    const route = routeRef.current;
    const head = headRef.current;
    if (!svg || !reveal || !route || !head) return;

    const length = route.getTotalLength();
    let current = 0;
    let target = 0;
    let frame = 0;

    const render = (p: number) => {
      reveal.style.strokeDashoffset = String(1 - p);
      const point = route.getPointAtLength(p * length);
      head.setAttribute("transform", `translate(${point.x} ${point.y})`);
      // a cabeça só aparece durante o trajeto
      head.style.opacity = p > 0.002 && p < 0.998 ? "1" : "0";
      svg.style.setProperty("--route", p.toFixed(3));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(1);
      return;
    }

    const measure = () => {
      const rect = svg.getBoundingClientRect();
      const vh = window.innerHeight;
      // começa quando o desenho entra pela parte de baixo da tela
      // e termina quando ele chega perto do meio
      const start = vh * 0.9;
      const end = vh * 0.4;
      const t = (start - rect.top) / (start - end);
      target = Math.min(1, Math.max(0, t));
    };
    const tick = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.0008) current = target;
      render(current);
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      measure();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    measure();
    current = target;
    render(current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox="0 0 360 180"
      fill="none"
      className={cn("w-full overflow-visible", className)}
      style={{ "--route": 0 } as CSSProperties}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <path
            ref={revealRef}
            d={ROUTE}
            pathLength={1}
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="1 1"
            strokeDashoffset="1"
          />
        </mask>
      </defs>

      {/* Itália: acesa desde o início do trajeto */}
      <g transform="translate(282 12)">
        <path
          d={ITALY}
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="text-cream/70"
          style={{ fill: "rgb(216 176 76 / calc(var(--route) * 0.12 + 0.04))" }}
        />
      </g>

      {/* Brasil: ganha cor quando a linha chega */}
      <g transform="translate(8 94)">
        <path
          d={BRAZIL}
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="text-cream/70"
          style={{
            fill: "rgb(216 176 76 / calc(clamp(0, (var(--route) - 0.85) / 0.15, 1) * 0.16 + 0.03))",
          }}
        />
      </g>

      {/* trilho apagado + rota dourada revelada pela máscara */}
      <path
        d={ROUTE}
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="text-cream/10"
      />
      <path
        ref={routeRef}
        d={ROUTE}
        mask={`url(#${maskId})`}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="3 5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="text-gold"
      />

      {/* origem e destino */}
      <circle cx={START.x} cy={START.y} r="2.25" className="fill-gold" />
      <circle
        cx={END.x}
        cy={END.y}
        r="2.25"
        className="fill-gold"
        style={{ opacity: "clamp(0, (var(--route) - 0.96) / 0.04, 1)" }}
      />

      {/* ponto que viaja na frente do traço */}
      <g ref={headRef} style={{ opacity: 0, transition: "opacity 300ms" }}>
        <circle r="6" className="fill-gold/20" />
        <circle r="2.25" className="fill-gold" />
      </g>
    </svg>
  );
}
