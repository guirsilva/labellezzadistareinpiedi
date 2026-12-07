"use client";

import { useEffect, useRef } from "react";

const ROUTE = "M4 62 C100 -25 143 120 293 32";

/**
 * Linha pontilhada da Itália ao Brasil que se desenha conforme o mapa
 * atravessa a tela (rolar para cima desfaz). Com "reduzir movimento", completa.
 */
export function MapRoute() {
  const svgRef = useRef<SVGSVGElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const pointRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const route = routeRef.current;
    const point = pointRef.current;
    if (!svg || !route || !point) return;

    const length = route.getTotalLength();
    const render = (ratio: number) => {
      route.style.strokeDashoffset = String(1 - ratio);
      const p = route.getPointAtLength(length * ratio);
      point.setAttribute("cx", p.x.toFixed(2));
      point.setAttribute("cy", p.y.toFixed(2));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(1);
      return;
    }

    let frame = 0;
    const draw = () => {
      frame = 0;
      const top = svg.getBoundingClientRect().top;
      const vh = window.innerHeight;
      render(Math.min(1, Math.max(0, (vh - top) / (vh * 0.65))));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
      className="h-[100px] w-full overflow-visible"
    >
      <path
        d={ROUTE}
        fill="none"
        strokeWidth="2"
        className="stroke-[#c8cfbd] [stroke-dasharray:2_5]"
      />
      <path
        ref={routeRef}
        d={ROUTE}
        pathLength={1}
        fill="none"
        strokeWidth="2"
        className="stroke-[#aa802e] [stroke-dasharray:1] [stroke-dashoffset:1]"
      />
      <circle ref={pointRef} r="4" cx="4" cy="62" className="fill-gold-deep" />
    </svg>
  );
}
