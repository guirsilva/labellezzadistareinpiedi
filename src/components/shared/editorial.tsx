import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Markup } from "./markup";
import { Reveal } from "./reveal";

/** Largura padrão das páginas internas do novo layout. */
export const pageWidth =
  "mx-auto w-[calc(100%-2*clamp(24px,8vw,44px))] max-w-[1160px] min-[721px]:w-[89%]";

/** Título grande de abertura das páginas internas (h1). */
export const pageTitleClass =
  "text-[clamp(34px,8.6vw,44px)] leading-[1.07] tracking-[-0.066em] [overflow-wrap:break-word] min-[721px]:text-[clamp(2.8rem,5.7vw,5.5rem)] min-[721px]:leading-[1.01]";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  /** Final do título, em Georgia itálica numa linha própria. */
  accent: string;
  text: string;
  className?: string;
};

/** Abertura editorial: rótulo, título com final em itálico e texto curto. */
export function PageIntro({
  eyebrow,
  title,
  accent,
  text,
  className,
}: PageIntroProps) {
  return (
    <div className={cn("animate-reveal", className)}>
      <p className="text-[0.81rem] font-semibold tracking-[0.13em] uppercase">
        {eyebrow}
      </p>
      <h1 className="my-[22px] text-[clamp(34px,8.6vw,44px)] leading-[1.07] tracking-[-0.068em] [overflow-wrap:break-word] min-[721px]:text-[clamp(46px,6.2vw,88px)] min-[721px]:leading-[0.98]">
        {title}{" "}
        <em className="block font-serif font-normal text-[#526d51]">
          {accent}
        </em>
      </h1>
      <p className="max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-[1.55] text-[#495d50] min-[721px]:leading-relaxed">
        <Markup text={text} strongClassName="font-bold" />
      </p>
    </div>
  );
}

type EditorialSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

/** Bloco editorial com filete no topo. */
export function EditorialSection({
  id,
  title,
  children,
  className,
}: EditorialSectionProps) {
  return (
    <Reveal
      className={cn(
        "mt-[30px] border-t border-[#ccd3c5] pt-6 min-[721px]:mt-[clamp(38px,5vw,72px)]",
        className,
      )}
    >
      <section aria-labelledby={id}>
        <h2
          id={id}
          className="mb-4 text-[clamp(26px,6.9vw,34px)] leading-[1.12] min-[721px]:text-[clamp(28px,3.2vw,46px)] min-[721px]:leading-[1.09]"
        >
          {title}
        </h2>
        {children}
      </section>
    </Reveal>
  );
}

/** Quadro verde-escuro em destaque dentro das páginas editoriais. */
export function EditorialAside({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="mt-[30px] min-[721px]:mt-[clamp(38px,5vw,72px)]">
      <aside
        aria-labelledby={id}
        className="rounded-xl bg-[radial-gradient(ellipse_at_right_bottom,#496d53,#123f32_76%)] p-[18px] text-white min-[721px]:p-[clamp(24px,4vw,56px)] sm:rounded-[18px]"
      >
        <h2
          id={id}
          className="mb-4 text-[clamp(26px,6.9vw,34px)] leading-[1.12] min-[721px]:text-[clamp(28px,3.2vw,46px)] min-[721px]:leading-[1.09]"
        >
          {title}
        </h2>
        {children}
      </aside>
    </Reveal>
  );
}

/** Parágrafo padrão dos blocos editoriais. */
export const editorialText =
  "my-2.5 max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-[1.55] text-[#495d50] min-[721px]:leading-relaxed";

/** Link sublinhado dos blocos editoriais. */
export const editorialLink =
  "underline underline-offset-4 transition-colors hover:text-sage";

/**
 * Mobile (até 720 px): lista em carrossel horizontal de cartões, como na
 * prévia oficial. Acima disso cada página define o próprio layout.
 */
export const mobileCarousel =
  "grid min-w-0 auto-cols-[min(86%,24rem)] grid-flow-col gap-3 overflow-x-auto overscroll-x-contain pb-2.5 snap-x snap-mandatory [scrollbar-color:#9dac9c_transparent] [scrollbar-width:thin] min-[721px]:auto-cols-auto min-[721px]:grid-flow-row min-[721px]:overflow-visible min-[721px]:pb-0";

/** Cartão de cada item do `mobileCarousel` (só no mobile). */
export const mobileCard =
  "snap-start rounded-xl border border-[#cbd5c6] bg-[#f8f8f0] p-[18px] min-[721px]:rounded-none min-[721px]:border-0 min-[721px]:bg-transparent min-[721px]:p-0";

/** Link sublinhado que substitui botões secundários no mobile. */
export const mobileLink =
  "inline-block underline underline-offset-4 transition-colors hover:text-sage";
