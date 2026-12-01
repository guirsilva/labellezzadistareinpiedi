"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Inclinação máxima (graus) e suavidade do acompanhamento (0–1, menor = mais lento). */
const MAX_TILT_Y = 18;
const MAX_TILT_X = 10;
const EASE = 0.06;

/**
 * Prótese de perna (transfemoral) desenhada em SVG, sem fundo, que se
 * inclina em 3D para "olhar" na direção do cursor — com atraso suave.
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
      stage.style.setProperty("--tilt-x", `${current.x.toFixed(3)}deg`);
      stage.style.setProperty("--tilt-y", `${current.y.toFixed(3)}deg`);
      const settled =
        Math.abs(target.x - current.x) < 0.01 &&
        Math.abs(target.y - current.y) < 0.01;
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
      // Normaliza pela tela inteira: o cursor em qualquer canto puxa a prótese.
      const nx = Math.max(
        -1,
        Math.min(1, (event.clientX - cx) / (window.innerWidth / 2)),
      );
      const ny = Math.max(
        -1,
        Math.min(1, (event.clientY - cy) / (window.innerHeight / 2)),
      );
      target.y = nx * MAX_TILT_Y;
      target.x = -ny * MAX_TILT_X;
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
    <div aria-hidden="true" className={cn("[perspective:1100px]", className)}>
      <div
        ref={stageRef}
        className="relative size-full [transform-style:preserve-3d] will-change-transform"
        style={{
          transform:
            "rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
        }}
      >
        {/* halo atrás da peça */}
        <div
          className="absolute inset-x-[12%] top-[14%] aspect-square rounded-full bg-sage/25 blur-3xl"
          style={{ transform: "translateZ(-80px)" }}
        />
        <div
          className="absolute inset-x-[18%] top-[20%] aspect-square rounded-full border border-gold/35"
          style={{ transform: "translateZ(-40px)" }}
        />
        {/* sombra no "chão" */}
        <div
          className="absolute bottom-[1%] left-[22%] h-[4%] w-[66%] rounded-[50%] bg-black/35 blur-md"
          style={{ transform: "translateZ(-20px)" }}
        />
        <ProsthesisSvg
          className="relative mx-auto block h-full w-autodrop-shadow-[0_24px_30px_rgb(0_0_0/0.28)]"
          style={{ transform: "translateZ(40px)" }}
        />
      </div>
    </div>
  );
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
        <linearGradient id="pt-gold" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#b88f2e" />
          <stop offset="0.35" stopColor="#e9c96f" />
          <stop offset="0.6" stopColor="#d8b04c" />
          <stop offset="1" stopColor="#9c7722" />
        </linearGradient>
        <linearGradient id="pt-cream" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#d9cfb2" />
          <stop offset="0.4" stopColor="#fbf8ef" />
          <stop offset="1" stopColor="#c9bd99" />
        </linearGradient>
        <linearGradient id="pt-steel" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#a9a48f" />
          <stop offset="0.3" stopColor="#f8f3e3" />
          <stop offset="0.55" stopColor="#d6cfb8" />
          <stop offset="1" stopColor="#8e8a77" />
        </linearGradient>
        <linearGradient id="pt-navy" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#2b5288" />
          <stop offset="1" stopColor="#1f3f6b" />
        </linearGradient>
      </defs>

      {/* Encaixe (socket) */}
      <path
        d="M66 50 C66 32 98 22 130 22 C162 22 194 32 194 50 L180 172 C176 200 156 216 130 216 C104 216 84 200 80 172 Z"
        fill="url(#pt-gold)"
      />
      <ellipse cx="130" cy="47" rx="63" ry="15" fill="#f8f3e3" />
      <ellipse cx="130" cy="49" rx="53" ry="10" fill="url(#pt-navy)" />
      <path
        d="M90 70 C92 116 96 152 104 190"
        stroke="#fbf8ef"
        strokeOpacity="0.45"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M80 120 C110 130 150 130 182 120"
        stroke="#0e4b34"
        strokeOpacity="0.18"
        strokeWidth="2"
      />

      {/* Adaptador piramidal */}
      <rect
        x="110"
        y="212"
        width="40"
        height="16"
        rx="4"
        fill="url(#pt-steel)"
      />

      {/* Joelho */}
      <rect
        x="94"
        y="226"
        width="72"
        height="96"
        rx="28"
        fill="url(#pt-cream)"
      />
      <rect
        x="94"
        y="226"
        width="72"
        height="96"
        rx="28"
        stroke="#0e4b34"
        strokeOpacity="0.15"
        strokeWidth="2"
      />
      <circle cx="130" cy="262" r="19" fill="url(#pt-navy)" />
      <circle
        cx="130"
        cy="262"
        r="11"
        fill="none"
        stroke="#d8b04c"
        strokeWidth="3"
      />
      <circle cx="130" cy="262" r="4" fill="#f8f3e3" />
      <rect
        x="110"
        y="294"
        width="40"
        height="6"
        rx="3"
        fill="#1f3f6b"
        fillOpacity="0.3"
      />
      <rect
        x="114"
        y="304"
        width="32"
        height="5"
        rx="2.5"
        fill="#1f3f6b"
        fillOpacity="0.2"
      />

      {/* Tubo (pilão) com abraçadeiras */}
      <rect
        x="112"
        y="320"
        width="36"
        height="14"
        rx="4"
        fill="url(#pt-gold)"
      />
      <rect
        x="120"
        y="332"
        width="20"
        height="158"
        rx="7"
        fill="url(#pt-steel)"
      />
      <rect
        x="125"
        y="340"
        width="3"
        height="140"
        rx="1.5"
        fill="#fbf8ef"
        fillOpacity="0.8"
      />
      <rect
        x="112"
        y="484"
        width="36"
        height="14"
        rx="4"
        fill="url(#pt-gold)"
      />

      {/* Pé */}
      <path
        d="M110 496 L152 496 C154 514 162 526 184 532 C214 539 234 546 234 560 C234 568 228 572 218 572 L94 572 C82 572 76 564 78 552 L90 520 C94 506 101 498 110 496 Z"
        fill="url(#pt-navy)"
      />
      <path
        d="M96 510 C104 504 112 502 120 502"
        stroke="#fbf8ef"
        strokeOpacity="0.35"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="76" y="566" width="160" height="12" rx="6" fill="#d8b04c" />
    </svg>
  );
}
