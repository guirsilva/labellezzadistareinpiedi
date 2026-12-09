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
/** Mobile (até 720 px): o arco da prévia oficial, em viewBox fixo 112 × 60. */
const MOBILE_QUERY = "(max-width: 720px)";
const MOBILE_VIEWBOX = "0 0 112 60";
const MOBILE_PATH = "M4 42 C30 10 67 8 108 32";

const toPath = (curve: Curve, w: number, h: number) => {
  const [p0, c1, c2, p1] = curve.map(([x, y]) => `${x * w} ${y * h}`);
  return `M${p0} C${c1} ${c2} ${p1}`;
};
const INITIAL = toPath(WIDE, 300, 100);

/**
 * Linha pontilhada da Itália ao Brasil que se desenha conforme o mapa
 * atravessa a tela (rolar para cima desfaz). Com "reduzir movimento", completa.
 * No desktop o SVG é redesenhado no tamanho real (1 unidade = 1 px), então a
 * bolinha fica sempre redonda; no mobile usa o arco fixo da prévia oficial.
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

    const mobile = window.matchMedia(MOBILE_QUERY);

    const layout = () => {
      let d = MOBILE_PATH;
      if (mobile.matches) {
        svg.setAttribute("viewBox", MOBILE_VIEWBOX);
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
        point.setAttribute("r", "2.6");
      } else {
        const { width, height } = svg.getBoundingClientRect();
        if (!width || !height) return;
        d = toPath(WIDE, width, height);
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        svg.setAttribute("preserveAspectRatio", "none");
        point.setAttribute("r", "4");
      }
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
      className="mt-[clamp(18px,6vw,32px)] aspect-[112/60] h-auto w-full overflow-visible min-[721px]:mt-0 min-[721px]:aspect-auto min-[721px]:h-[100px]"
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
        className="stroke-[#aa802e] max-[720px]:[stroke-width:1.5px] max-[720px]:[vector-effect:non-scaling-stroke] [stroke-dasharray:1] [stroke-dashoffset:1]"
      />
      <circle ref={pointRef} r="4" cx="4" cy="62" className="fill-gold-deep" />
    </svg>
  );
}
