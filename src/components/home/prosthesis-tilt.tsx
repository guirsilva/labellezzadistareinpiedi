"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Inclinação máxima (graus) e suavidade do acompanhamento (0–1, menor = mais lento). */
const MAX_TILT_Y = 38;
const MAX_TILT_X = 22;
const MAX_ROLL = 5;
const EASE = 0.085;

/** Camadas de "espessura" atrás da peça (profundidade em px), escurecidas. */
const DEPTH_LAYERS = [12, 16, 20, 24, 28, 32];
const FRONT_Z = 38;

/**
 * Prótese de perna transfemoral em SVG (encaixe em fibra de carbono, joelho
 * policêntrico com cilindro hidráulico, tubo de titânio e pé em lâmina de
 * carbono), sem fundo, que gira em 3D para "olhar" na direção do cursor.
 * Decorativa: escondida de leitores de tela. Respeita "reduzir movimento".
 */
export function ProsthesisTilt({ className }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      current.x += (target.x - current.x) * EASE;
      current.y += (target.y - current.y) * EASE;
      stage.style.setProperty("--nx", current.x.toFixed(4));
      stage.style.setProperty("--ny", current.y.toFixed(4));
      const settled =
        Math.abs(target.x - current.x) < 0.0005 &&
        Math.abs(target.y - current.y) < 0.0005;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      // Normaliza por meia tela: o cursor em qualquer canto puxa a prótese.
      target.x = Math.max(
        -1,
        Math.min(1, (event.clientX - cx) / (window.innerWidth / 2)),
      );
      target.y = Math.max(
        -1,
        Math.min(1, (event.clientY - cy) / (window.innerHeight / 2)),
      );
      wake();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className={cn("[perspective:900px]", className)}>
      <div
        ref={stageRef}
        className="relative size-full [transform-style:preserve-3d] will-change-transform"
        style={{
          transform: [
            "translateX(calc(var(--nx, 0) * 14px))",
            `rotateY(calc(var(--nx, 0) * ${MAX_TILT_Y}deg))`,
            `rotateX(calc(var(--ny, 0) * ${-MAX_TILT_X}deg))`,
            `rotateZ(calc(var(--nx, 0) * ${MAX_ROLL}deg))`,
          ].join(" "),
        }}
      >
        {/* halo e anel atrás da peça */}
        <div
          className="absolute inset-x-[6%] top-[16%] aspect-square rounded-full bg-sage/30 blur-3xl"
          style={{ transform: "translateZ(-90px)" }}
        />
        <div
          className="absolute inset-x-[14%] top-[22%] aspect-square rounded-full border border-gold/40"
          style={{ transform: "translateZ(-50px)" }}
        />
        {/* sombra no "chão", desliza para o lado oposto ao giro */}
        <div
          className="absolute bottom-0 left-[18%] h-[4%] w-[70%] rounded-[50%] bg-black/45 blur-md"
          style={{
            transform:
              "translateZ(-10px) translateX(calc(var(--nx, 0) * -22px))",
          }}
        />
        {/* espessura: cópias escurecidas atrás da frente */}
        {DEPTH_LAYERS.map((z) => (
          <ProsthesisSvg
            key={z}
            className="absolute inset-0 mx-auto block h-full w-auto brightness-[0.28] saturate-50"
            style={{ transform: `translateZ(${z}px)` }}
          />
        ))}
        <ProsthesisSvg
          className="relative mx-auto block h-full w-auto drop-shadow-[0_26px_30px_rgb(0_0_0/0.35)]"
          style={{ transform: `translateZ(${FRONT_Z}px)` }}
        />
      </div>
    </div>
  );
}

/** Eixos das 4 barras do joelho (x, y no viewBox). */
const KNEE_AXES: [number, number][] = [
  [104, 256],
  [156, 256],
  [102, 334],
  [158, 334],
];

/** Pontos de um sextavado (cabeça de parafuso) centrado em (x, y). */
function hexagon(x: number, y: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    return `${(x + r * Math.cos(angle)).toFixed(2)},${(y + r * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

function ProsthesisSvg({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <defs>
        {/* fibra de carbono: cilindro escuro com reflexo */}
        <linearGradient id="pt-carbon" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0d1013" />
          <stop offset="0.22" stopColor="#2c333b" />
          <stop offset="0.34" stopColor="#4d5661" />
          <stop offset="0.5" stopColor="#252b31" />
          <stop offset="0.85" stopColor="#14181c" />
          <stop offset="1" stopColor="#07090b" />
        </linearGradient>
        <pattern
          id="pt-weave"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          {/* trama de sarja em diagonal, sem patternTransform (evita falhas de renderização em 3D) */}
          <path d="M0 4 L4 0 L8 0 L0 8 Z" fill="#ffffff" fillOpacity="0.07" />
          <path d="M4 8 L8 4 L8 8 Z" fill="#ffffff" fillOpacity="0.07" />
          <path d="M0 0 L4 0 L0 4 Z" fill="#000000" fillOpacity="0.14" />
          <path d="M8 0 L8 4 L4 8 L0 8 Z" fill="#000000" fillOpacity="0.14" />
        </pattern>
        {/* titânio escovado */}
        <linearGradient id="pt-ti" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#4f565e" />
          <stop offset="0.18" stopColor="#9aa3ad" />
          <stop offset="0.32" stopColor="#f2f5f7" />
          <stop offset="0.48" stopColor="#b8c0c8" />
          <stop offset="0.75" stopColor="#7a838d" />
          <stop offset="1" stopColor="#3d434a" />
        </linearGradient>
        <linearGradient id="pt-ti-v" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#eef1f4" />
          <stop offset="0.5" stopColor="#9aa3ad" />
          <stop offset="1" stopColor="#555c64" />
        </linearGradient>
        {/* alumínio anodizado dourado */}
        <linearGradient id="pt-gold" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7a5a14" />
          <stop offset="0.25" stopColor="#c99f3c" />
          <stop offset="0.4" stopColor="#f3d98a" />
          <stop offset="0.6" stopColor="#d8b04c" />
          <stop offset="1" stopColor="#6e5112" />
        </linearGradient>
        {/* alumínio anodizado azul */}
        <linearGradient id="pt-navy" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0f2240" />
          <stop offset="0.3" stopColor="#2f5c97" />
          <stop offset="0.45" stopColor="#5a86c0" />
          <stop offset="0.65" stopColor="#1f3f6b" />
          <stop offset="1" stopColor="#0b1a31" />
        </linearGradient>
        <radialGradient id="pt-bolt" cx="0.35" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#aab2bb" />
          <stop offset="1" stopColor="#3f454c" />
        </radialGradient>
        <radialGradient id="pt-opening" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#3b434c" />
          <stop offset="1" stopColor="#050607" />
        </radialGradient>
        <linearGradient id="pt-shine" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* ───────── Encaixe (socket) em fibra de carbono ───────── */}
      <path
        d="M68 52 C68 34 98 24 130 24 C162 24 192 34 192 52 L179 168 C175 196 156 212 130 212 C104 212 85 196 81 168 Z"
        fill="url(#pt-carbon)"
      />
      <path
        d="M68 52 C68 34 98 24 130 24 C162 24 192 34 192 52 L179 168 C175 196 156 212 130 212 C104 212 85 196 81 168 Z"
        fill="url(#pt-weave)"
      />
      {/* reflexo especular vertical */}
      <path
        d="M96 66 C97 110 100 150 108 192"
        stroke="url(#pt-shine)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* faixa de laminação dourada */}
      <path
        d="M76 112 C104 122 156 122 184 112 L182 124 C154 134 106 134 78 124 Z"
        fill="url(#pt-gold)"
      />
      {/* borda (trim line) e abertura */}
      <ellipse cx="130" cy="50" rx="63" ry="15" fill="url(#pt-ti-v)" />
      <ellipse cx="130" cy="52" rx="55" ry="11" fill="url(#pt-opening)" />
      <path
        d="M80 54 C96 62 164 62 180 54"
        stroke="#000"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
      {/* válvula de sucção */}
      <circle cx="160" cy="158" r="10" fill="url(#pt-ti)" />
      <circle cx="160" cy="158" r="10" stroke="#1a1e22" strokeWidth="1.5" />
      <polygon
        points="160,152 165,155 165,161 160,164 155,161 155,155"
        fill="#2a3036"
      />
      <circle cx="157.5" cy="155.5" r="1.6" fill="#fff" fillOpacity="0.8" />

      {/* ───────── Adaptador piramidal ───────── */}
      <path d="M104 206 L156 206 L150 222 L110 222 Z" fill="url(#pt-ti)" />
      <path d="M114 222 L146 222 L142 236 L118 236 Z" fill="url(#pt-ti)" />
      <path d="M114 222 L146 222" stroke="#2c3238" strokeWidth="1.5" />
      <circle cx="110" cy="214" r="2.6" fill="url(#pt-bolt)" />
      <circle cx="150" cy="214" r="2.6" fill="url(#pt-bolt)" />

      {/* ───────── Joelho policêntrico (4 barras) ───────── */}
      {/* corpo superior */}
      <rect
        x="96"
        y="234"
        width="68"
        height="40"
        rx="12"
        fill="url(#pt-navy)"
      />
      <rect
        x="96.75"
        y="234.75"
        width="66.5"
        height="38.5"
        rx="11.5"
        stroke="#9cc0ee"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* barras laterais */}
      <path
        d="M104 262 L102 330"
        stroke="url(#pt-ti)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M156 262 L158 330"
        stroke="url(#pt-ti)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* cilindro hidráulico */}
      <rect
        x="121"
        y="262"
        width="18"
        height="40"
        rx="4"
        fill="url(#pt-gold)"
      />
      <rect
        x="121"
        y="268"
        width="18"
        height="2"
        fill="#5c430d"
        fillOpacity="0.6"
      />
      <rect
        x="121"
        y="294"
        width="18"
        height="2"
        fill="#5c430d"
        fillOpacity="0.6"
      />
      <rect x="126" y="300" width="8" height="32" rx="2" fill="url(#pt-ti)" />
      {/* corpo inferior */}
      <rect x="98" y="324" width="64" height="30" rx="9" fill="url(#pt-navy)" />
      <rect
        x="98"
        y="349"
        width="64"
        height="5"
        rx="2.5"
        fill="#000"
        fillOpacity="0.25"
      />
      {/* eixos */}
      {KNEE_AXES.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="8" fill="url(#pt-bolt)" />
          <circle cx={x} cy={y} r="8" stroke="#1d2126" strokeWidth="1.2" />
          <polygon points={hexagon(x, y, 3.6)} fill="#23282d" />
        </g>
      ))}
      {/* detalhe dourado no corpo superior */}
      <rect x="112" y="240" width="36" height="3" rx="1.5" fill="#d8b04c" />

      {/* ───────── Tubo de titânio + abraçadeiras ───────── */}
      <rect
        x="110"
        y="352"
        width="40"
        height="18"
        rx="4"
        fill="url(#pt-gold)"
      />
      <circle cx="144" cy="361" r="3" fill="url(#pt-bolt)" />
      <rect x="119" y="368" width="22" height="112" fill="url(#pt-ti)" />
      <rect
        x="119"
        y="368"
        width="22"
        height="6"
        fill="#000"
        fillOpacity="0.3"
      />
      <rect
        x="110"
        y="476"
        width="40"
        height="18"
        rx="4"
        fill="url(#pt-gold)"
      />
      <circle cx="144" cy="485" r="3" fill="url(#pt-bolt)" />

      {/* ───────── Adaptador do pé ───────── */}
      <path d="M114 492 L146 492 L150 506 L110 506 Z" fill="url(#pt-ti)" />

      {/* ───────── Pé em lâmina de carbono ───────── */}
      {/* lâmina principal (em "J") */}
      <path
        d="M112 504 L148 504 C150 526 156 540 176 552 C198 564 224 566 238 562 L240 574 C222 584 186 584 160 572 C130 558 114 536 112 504 Z"
        fill="url(#pt-carbon)"
      />
      <path
        d="M112 504 L148 504 C150 526 156 540 176 552 C198 564 224 566 238 562 L240 574 C222 584 186 584 160 572 C130 558 114 536 112 504 Z"
        fill="url(#pt-weave)"
      />
      <path
        d="M120 512 C122 534 134 550 160 562"
        stroke="url(#pt-shine)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* lâmina do calcanhar */}
      <path
        d="M118 540 C104 556 94 570 74 576 L76 586 C100 584 120 572 134 556 Z"
        fill="url(#pt-carbon)"
      />
      {/* solado */}
      <path
        d="M70 584 C70 579 74 577 80 577 L228 577 C236 577 242 580 242 586 C242 591 238 594 230 594 L80 594 C74 594 70 591 70 586 Z"
        fill="url(#pt-gold)"
      />
      <path d="M78 590 L234 590" stroke="#5c430d" strokeOpacity="0.5" />
    </svg>
  );
}
