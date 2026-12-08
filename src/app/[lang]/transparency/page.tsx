import Link from "next/link";
import {
  EditorialAside,
  EditorialSection,
  editorialText,
  PageIntro,
  pageWidth,
} from "@/components/shared/editorial";
import { Markup } from "@/components/shared/markup";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { href } from "@/i18n/config";
import { getDictionary, resolveLocale } from "@/i18n/dictionaries";
import { buildPageMetadata, type LangParams } from "@/i18n/metadata";

export function generateMetadata({ params }: LangParams) {
  return buildPageMetadata(params, "transparency");
}

const strong = "font-bold text-forest";

export default async function TransparencyPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const { transparency } = getDictionary(locale);
  const { intro, official, resources, journey, after, tax } = transparency;

  return (
    <div className={`${pageWidth} py-[clamp(46px,6vw,92px)]`}>
      <PageIntro {...intro} />

      <EditorialSection id="quem-somos" title={official.title}>
        <p className={editorialText}>{official.name}</p>
        <dl className="mt-5 grid grid-cols-2 gap-6 md:grid-cols-4">
          {official.items.map((item) => (
            <div key={item.label}>
              <dt className="text-sm text-[#526555]">{item.label}</dt>
              <dd className="my-1.5 font-semibold">{item.value}</dd>
            </div>
          ))}
        </dl>
      </EditorialSection>

      <EditorialAside id="recursos" title={resources.title}>
        <p className="max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-relaxed text-[#e2eadd]">
          <Markup
            text={resources.text}
            strongClassName="font-bold text-white"
          />
        </p>
        <h3 className="mt-6 text-[clamp(20px,1.8vw,27px)]">
          {resources.clinicsTitle}
        </h3>
        <p className="mt-2.5 max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-relaxed text-[#e2eadd]">
          {resources.clinicsText}
        </p>
      </EditorialAside>

      <EditorialSection id="percurso" title={journey.title}>
        <ol className="mt-6 grid grid-cols-2 gap-x-[18px] gap-y-5 md:grid-cols-3 md:gap-x-[clamp(20px,3vw,44px)] md:gap-y-6">
          {journey.steps.map((step, index) => (
            <li key={step.title} className="min-w-0">
              <Reveal delay={index * 70}>
                {/* celular: número acima do título, que usa a coluna inteira */}
                <div className="mb-[7px] flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-[9px]">
                  <span
                    aria-hidden="true"
                    className="inline-grid size-7 flex-none place-items-center rounded-full bg-[#e3e9de] text-sm font-semibold tabular-nums"
                  >
                    {index + 1}
                  </span>
                  <h3 className="min-w-0 text-[1.1rem] leading-[1.16] tracking-[-0.035em] [overflow-wrap:break-word] sm:text-[clamp(1.18rem,1.65vw,1.5rem)]">
                    {step.title}
                  </h3>
                </div>
                <p className="max-w-[36ch] leading-[1.45] text-[#495d50]">
                  {step.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </EditorialSection>

      <EditorialSection id="depois-da-entrega" title={after.title}>
        <p className={editorialText}>
          <Markup text={after.text} strongClassName={strong} />
        </p>
        <Button asChild variant="forest" size="cta" className="mt-4">
          <Link href={href(locale, "stories")}>{after.cta}</Link>
        </Button>
      </EditorialSection>

      <EditorialSection id="beneficio-fiscal" title={tax.title}>
        {tax.paragraphs.map((paragraph) => (
          <p key={paragraph} className={editorialText}>
            <Markup text={paragraph} strongClassName={strong} />
          </p>
        ))}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="forest" size="cta">
            <Link href={href(locale, "donate")}>{tax.ctaDonate}</Link>
          </Button>
          <Button asChild variant="outline-forest" size="cta">
            <Link href={href(locale, "contact")}>{tax.ctaContact}</Link>
          </Button>
        </div>
      </EditorialSection>
    </div>
  );
}
