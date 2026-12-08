"use client";

import { useEffect, useRef } from "react";

/*
 * Prótese ilustrada (encaixe, adaptador, joelho, tubo, adaptador do tornozelo
 * e pé), renderizada em 72 vistas — uma a cada 5°, uma volta completa —
 * de 260×560 px, em 6 folhas WebP de 6 colunas × 2 linhas (~510 KB no total).
 * Entre duas vistas vizinhas o canvas faz uma transição suave, então o giro
 * fica contínuo mesmo com o scroll bem lento.
 */
const SRC = "/images/prosthesis";
const FRAME_W = 260;
const FRAME_H = 560;
const COLS = 6;
const PER_SHEET = 12;
const FRAMES = 72;
const SHEETS = Math.ceil(FRAMES / PER_SHEET);
/** Vista de três quartos (a mesma do pôster). */
const START = 65;
/** Giro de entrada: quantas vistas e em quanto tempo. */
const INTRO = 9;
const INTRO_MS = 1400;
/** Curva do arco dourado (viewBox 1000 × 200). */
const ARC = "M0 150 C 260 40, 560 30, 760 92 S 960 170, 1000 140";

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const wrap = (n: number) => ((n % FRAMES) + FRAMES) % FRAMES;
const frameAt = (p: number) => wrap(START + Math.round(p));

type ProsthesisTurntableProps = {
  label: string;
};

/**
 * Prótese que gira conforme o scroll (uma volta enquanto o hero sai da tela),
 * com um giro curto de entrada. Também move a palavra gigante do hero
 * (`--wx` no `.opening`). Com "reduzir movimento", fica parada de frente.
 */
export function ProsthesisTurntable({ label }: ProsthesisTurntableProps) {
  const figureRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const arcRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const figure = figureRef.current;
    const canvas = canvasRef.current;
    const arc = arcRef.current;
    const path = pathRef.current;
    const dot = dotRef.current;
    const opening = figure?.closest<HTMLElement>(".opening");
    const ctx = canvas?.getContext("2d");
    if (!figure || !canvas || !arc || !path || !dot || !opening || !ctx) {
      return;
    }
    // referência já verificada, para uso dentro de paint()
    const g: CanvasRenderingContext2D = ctx;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sheets: HTMLImageElement[] = [];
    let disposed = false;

    let target = 0;
    let pos = 0;
    let progress = 0;
    let drawn = -1;
    let pending = 0;
    let last = 0;
    let introStart: number | null = null;
    let introDone = reduced.matches;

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

    const loadSheet = (index: number) => {
      if (sheets[index]) return sheets[index];
      const image = new Image();
      image.decoding = "async";
      image.onload = queue;
      image.src = `${SRC}/${index}.webp`;
      sheets[index] = image;
      return image;
    };

    const introOffset = (now: number) => {
      if (introDone) return 0;
      if (introStart === null) return -INTRO;
      const t = Math.min(1, (now - introStart) / INTRO_MS);
      if (t >= 1) {
        introDone = true;
        return 0;
      }
      return -INTRO * (1 - easeOut(t));
    };

    function paint(now: number) {
      pending = 0;
      if (disposed) return;
      const step = Math.min(64, Math.max(16, now - last));
      last = now;
      pos += (target - pos) * (1 - Math.exp(-step / 70));
      if (Math.abs(target - pos) < 0.01) pos = target;

      const p = pos + introOffset(now);
      // duas vistas vizinhas e quanto já se avançou de uma para a outra
      const base = Math.floor(p);
      const mix = Math.round((p - base) * 24) / 24;
      const a = wrap(START + base);
      const b = wrap(a + 1);
      const key = a + mix;
      const sheetA = loadSheet(Math.floor(a / PER_SHEET));
      const sheetB = loadSheet(Math.floor(b / PER_SHEET));
      const ready = (img: HTMLImageElement) => img.complete && img.naturalWidth;
      if (drawn !== key && ready(sheetA)) {
        const blit = (img: HTMLImageElement, frame: number) => {
          const k = frame % PER_SHEET;
          g.drawImage(
            img,
            (k % COLS) * FRAME_W,
            Math.floor(k / COLS) * FRAME_H,
            FRAME_W,
            FRAME_H,
            0,
            0,
            FRAME_W,
            FRAME_H,
          );
        };
        g.clearRect(0, 0, FRAME_W, FRAME_H);
        if (mix > 0 && ready(sheetB)) {
          // mistura exata das duas vistas: A·(1−t) + B·t
          g.globalAlpha = 1 - mix;
          blit(sheetA, a);
          g.globalCompositeOperation = "lighter";
          g.globalAlpha = mix;
          blit(sheetB, b);
          g.globalCompositeOperation = "source-over";
          g.globalAlpha = 1;
        } else {
          blit(sheetA, a);
        }
        drawn = key;
        if (figure) figure.dataset.ready = "true";
      }

      // luz acompanha o giro; ponto percorre o arco conforme o scroll
      const angle = (p / FRAMES) * Math.PI * 2;
      figure?.style.setProperty(
        "--lx",
        `${(-16 * Math.sin(angle)).toFixed(2)}%`,
      );
      if (geo.len && path && dot) {
        const point = path.getPointAtLength(geo.len * (0.06 + 0.88 * progress));
        const x = geo.left + (point.x / 1000) * geo.width;
        const y = geo.top + (point.y / 200) * geo.height;
        dot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }

      if (pos !== target || (!introDone && introStart !== null)) queue();
    }

    function queue() {
      if (!pending && !disposed) pending = requestAnimationFrame(paint);
    }

    const sync = () => {
      if (reduced.matches) {
        introDone = true;
        progress = 0;
        target = 0;
        pos = 0;
        opening.style.setProperty("--wx", "0");
        queue();
        return;
      }
      const y = window.scrollY;
      // fora do hero não há o que atualizar
      if (y > geo.hero * 1.2 && progress === 1) return;
      progress = Math.min(1, Math.max(0, y / (geo.hero * 0.9)));
      target = progress * FRAMES;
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

    measure();
    sync();

    // primeira folha (a do quadro inicial) antes; o resto em seguida
    const first = loadSheet(Math.floor(frameAt(-INTRO) / PER_SHEET));
    const startIntro = () => {
      if (disposed) return;
      introStart = performance.now();
      queue();
      for (let i = 0; i < SHEETS; i++) loadSheet(i);
    };
    if (first.complete && first.naturalWidth) startIntro();
    else first.addEventListener("load", startIntro, { once: true });

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", onResize);
    reduced.addEventListener("change", sync);
    return () => {
      disposed = true;
      if (pending) cancelAnimationFrame(pending);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", onResize);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <figure ref={figureRef} className="turntable" role="img" aria-label={label}>
      <div aria-hidden="true" className="turntable-light" />
      <svg
        ref={arcRef}
        aria-hidden="true"
        className="turntable-arc"
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
      >
        <path ref={pathRef} d={ARC} pathLength={1} />
      </svg>
      <div aria-hidden="true" className="turntable-floor" />
      <div aria-hidden="true" className="turntable-spin">
        {/* pôster leve até a primeira folha carregar (e sem JavaScript) */}
        {/* biome-ignore lint/performance/noImgElement: imagem decorativa trocada pelo canvas */}
        <img
          src={`${SRC}/poster.webp`}
          alt=""
          width={FRAME_W}
          height={FRAME_H}
          fetchPriority="high"
        />
        <canvas ref={canvasRef} width={FRAME_W} height={FRAME_H} />
      </div>
      <i ref={dotRef} aria-hidden="true" className="turntable-dot" />
    </figure>
  );
}
