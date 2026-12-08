"use client";

import { useEffect, useRef } from "react";

/** Rota em coordenadas relativas (0–1) da área do SVG: [x, y] por ponto. */
type Curve = [number, number][];
/** Curva em "S" do desktop (a mesma de sempre, viewBox 300 × 100). */
const WIDE: Curve = [
  [4 / 300, 0.62],
  [100 / 300, -0.25],
  [143 / 300, 1.2],
  [293 / 300, 0.32],
];
/** Coluna estreita (mobile): um arco só, que não parece espremido. */
const NARROW: Curve = [
  [0.04, 0.62],
  [0.28, -0.12],
  [0.72, -0.12],
  [0.96, 0.4],
];
/** Abaixo desta largura (px) a coluna da rota usa o arco do mobile. */
const NARROW_BELOW = 200;

const toPath = (curve: Curve, w: number, h: number) => {
  const [p0, c1, c2, p1] = curve.map(([x, y]) => `${x * w} ${y * h}`);
  return `M${p0} C${c1} ${c2} ${p1}`;
};
const INITIAL = toPath(WIDE, 300, 100);

/**
 * Linha pontilhada da Itália ao Brasil que se desenha conforme o mapa
 * atravessa a tela (rolar para cima desfaz). Com "reduzir movimento", completa.
 * O SVG é redesenhado no tamanho real (1 unidade = 1 px), então a bolinha
 * fica sempre redonda, em qualquer largura.
 */
export function MapRoute() {
  const svgRef = useRef<SVGSVGElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const pointRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const base = baseRef.current;
    const route = routeRef.current;
    const point = pointRef.current;
    if (!svg || !base || !route || !point) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let length = 0;
    let ratio = 0;

    const render = () => {
      route.style.strokeDashoffset = String(1 - ratio);
      const p = route.getPointAtLength(length * ratio);
      point.setAttribute("cx", p.x.toFixed(2));
      point.setAttribute("cy", p.y.toFixed(2));
    };

    const layout = () => {
      const { width, height } = svg.getBoundingClientRect();
      if (!width || !height) return;
      const d = toPath(width < NARROW_BELOW ? NARROW : WIDE, width, height);
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      base.setAttribute("d", d);
      route.setAttribute("d", d);
      length = route.getTotalLength();
    };

    let frame = 0;
    const draw = () => {
      frame = 0;
      if (reduced.matches) {
        ratio = 1;
      } else {
        const top = svg.getBoundingClientRect().top;
        const vh = window.innerHeight;
        ratio = Math.min(1, Math.max(0, (vh - top) / (vh * 0.65)));
      }
      render();
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onResize = () => {
      layout();
      queue();
    };

    layout();
    draw();

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", onResize);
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
        ref={baseRef}
        d={INITIAL}
        fill="none"
        strokeWidth="2"
        className="stroke-[#c8cfbd] [stroke-dasharray:2_5]"
      />
      <path
        ref={routeRef}
        d={INITIAL}
        pathLength={1}
        fill="none"
        strokeWidth="2"
        className="stroke-[#aa802e] [stroke-dasharray:1] [stroke-dashoffset:1]"
      />
      <circle ref={pointRef} r="4" cx="4" cy="62" className="fill-gold-deep" />
    </svg>
  );
}
