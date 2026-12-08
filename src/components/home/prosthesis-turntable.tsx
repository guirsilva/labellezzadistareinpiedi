"use client";

import { useEffect, useRef } from "react";

/*
 * Prótese 3D girando: vídeo de 4 s (1280×720, fundo preto de estúdio, uma
 * volta completa) em loop, mudo, mostrado num cartão escuro recortado em
 * retrato. O scroll continua movendo o ponto no arco dourado e a palavra
 * gigante do hero (`--wx` no `.opening`).
 */
const VIDEO = "/videos/protese_3d_motion.mp4";
const POSTER = "/videos/protese_3d_motion-poster.webp";
/** Curva do arco dourado (viewBox 1000 × 200). */
const ARC = "M0 150 C 260 40, 560 30, 760 92 S 960 170, 1000 140";

type ProsthesisTurntableProps = {
  label: string;
};

/**
 * Com "reduzir movimento", o vídeo fica parado no primeiro quadro (de frente).
 * Fora da tela, o vídeo pausa.
 */
export function ProsthesisTurntable({ label }: ProsthesisTurntableProps) {
  const figureRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const arcRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const figure = figureRef.current;
    const video = videoRef.current;
    const arc = arcRef.current;
    const path = pathRef.current;
    const dot = dotRef.current;
    const opening = figure?.closest<HTMLElement>(".opening");
    if (!figure || !video || !arc || !path || !dot || !opening) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let visible = true;
    let pending = 0;
    let progress = 0;

    // geometria medida só no resize (nada de getBoundingClientRect por quadro)
    const geo = { len: 0, left: 0, top: 0, width: 0, height: 0, hero: 1 };
    const measure = () => {
      const a = arc.getBoundingClientRect();
      const f = figure.getBoundingClientRect();
      geo.len = path.getTotalLength();
      geo.left = a.left - f.left;
      geo.top = a.top - f.top;
      geo.width = a.width;
      geo.height = a.height;
      geo.hero = opening.offsetHeight || 1;
    };

    const playback = () => {
      if (reduced.matches || !visible) {
        video.pause();
        if (reduced.matches) video.currentTime = 0;
        return;
      }
      // autoplay bloqueado: fica o pôster/primeiro quadro
      video.play().catch(() => {});
    };

    const markReady = () => {
      figure.dataset.ready = "true";
    };
    if (video.readyState >= 2) markReady();
    else video.addEventListener("loadeddata", markReady, { once: true });

    // ponto percorre o arco conforme o scroll
    function paint() {
      pending = 0;
      if (disposed || !geo.len || !path || !dot) return;
      const point = path.getPointAtLength(geo.len * (0.06 + 0.88 * progress));
      const x = geo.left + (point.x / 1000) * geo.width;
      const y = geo.top + (point.y / 200) * geo.height;
      dot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
    const queue = () => {
      if (!pending && !disposed) pending = requestAnimationFrame(paint);
    };

    const sync = () => {
      if (reduced.matches) {
        progress = 0;
        opening.style.setProperty("--wx", "0");
        queue();
        return;
      }
      const y = window.scrollY;
      // fora do hero não há o que atualizar
      if (y > geo.hero * 1.2 && progress === 1) return;
      progress = Math.min(1, Math.max(0, y / (geo.hero * 0.9)));
      const drift = window.innerWidth < 721 ? 0.07 : 0.22;
      opening.style.setProperty(
        "--wx",
        (-Math.min(y, geo.hero) * drift).toFixed(1),
      );
      queue();
    };

    const onResize = () => {
      measure();
      sync();
    };
    const onMotionChange = () => {
      sync();
      playback();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      playback();
    });
    observer.observe(figure);

    measure();
    sync();
    playback();

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", onResize);
    reduced.addEventListener("change", onMotionChange);
    return () => {
      disposed = true;
      if (pending) cancelAnimationFrame(pending);
      observer.disconnect();
      video.removeEventListener("loadeddata", markReady);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", onResize);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <figure ref={figureRef} className="turntable" role="img" aria-label={label}>
      <svg
        ref={arcRef}
        aria-hidden="true"
        className="turntable-arc"
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
      >
        <path ref={pathRef} d={ARC} pathLength={1} />
      </svg>
      <div aria-hidden="true" className="turntable-spin">
        <video
          ref={videoRef}
          src={VIDEO}
          poster={POSTER}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
        />
      </div>
      <i ref={dotRef} aria-hidden="true" className="turntable-dot" />
    </figure>
  );
}
