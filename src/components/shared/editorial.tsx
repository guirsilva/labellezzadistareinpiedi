import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

/** Largura padrão das páginas internas do novo layout. */
export const pageWidth =
  "mx-auto w-[calc(100%-38px)] max-w-[1160px] sm:w-[89%]";

/** Título grande de abertura das páginas internas (h1). */
export const pageTitleClass =
  "text-[clamp(2.5rem,5.7vw,5.5rem)] leading-[1.01] tracking-[-0.066em] [overflow-wrap:break-word]";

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
      <h1 className="my-[22px] text-[clamp(40px,6.2vw,88px)] leading-[0.98] tracking-[-0.068em] [overflow-wrap:break-word]">
        {title}{" "}
        <em className="block font-serif font-normal text-[#526d51]">
          {accent}
        </em>
      </h1>
      <p className="max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-relaxed text-[#495d50]">
        {text}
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
        "mt-[clamp(38px,5vw,72px)] border-t border-[#ccd3c5] pt-6",
        className,
      )}
    >
      <section aria-labelledby={id}>
        <h2 id={id} className="mb-4 text-[clamp(28px,3.2vw,46px)]">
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
    <Reveal className="mt-[clamp(38px,5vw,72px)]">
      <aside
        aria-labelledby={id}
        className="rounded-xl bg-[radial-gradient(ellipse_at_right_bottom,#496d53,#123f32_76%)] p-[clamp(24px,4vw,56px)] text-white sm:rounded-[18px]"
      >
        <h2 id={id} className="mb-4 text-[clamp(28px,3.2vw,46px)]">
          {title}
        </h2>
        {children}
      </aside>
    </Reveal>
  );
}

/** Parágrafo padrão dos blocos editoriais. */
export const editorialText =
  "my-2.5 max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-relaxed text-[#495d50]";

/** Link sublinhado dos blocos editoriais. */
export const editorialLink =
  "underline underline-offset-4 transition-colors hover:text-sage";
