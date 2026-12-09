import Link from "next/link";
import {
  EditorialAside,
  EditorialSection,
  editorialText,
  mobileCard,
  mobileCarousel,
  mobileLink,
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

const strong = "font-bold";

export default async function TransparencyPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const { transparency } = getDictionary(locale);
  const { intro, official, resources, journey, after, tax } = transparency;

  return (
    <div
      className={`${pageWidth} py-[34px] min-[721px]:py-[clamp(46px,6vw,92px)]`}
    >
      <PageIntro {...intro} />

      <EditorialSection id="quem-somos" title={official.title}>
        <p className={editorialText}>{official.name}</p>
        <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 min-[721px]:gap-6 md:grid-cols-4">
          {official.items.map((item) => (
            <div key={item.label}>
              <dt className="text-sm text-[#526555]">{item.label}</dt>
              <dd className="my-1.5 font-bold min-[721px]:font-semibold">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </EditorialSection>

      <EditorialAside id="recursos" title={resources.title}>
        <p className="max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-[1.55] text-[#e2eadd] min-[721px]:leading-relaxed">
          <Markup text={resources.text} strongClassName="font-bold" />
        </p>
        <h3 className="mt-6 text-lg leading-[1.25] min-[721px]:text-[clamp(20px,1.8vw,27px)] min-[721px]:leading-[1.09]">
          {resources.clinicsTitle}
        </h3>
        <p className="mt-2.5 max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-[1.55] text-[#e2eadd] min-[721px]:leading-relaxed">
          {resources.clinicsText}
        </p>
      </EditorialAside>

      <EditorialSection id="percurso" title={journey.title}>
        <ol
          className={`${mobileCarousel} mt-6 min-[721px]:grid-cols-2 min-[721px]:gap-x-[18px] min-[721px]:gap-y-5 md:grid-cols-3 md:gap-x-[clamp(20px,3vw,44px)] md:gap-y-6`}
        >
          {journey.steps.map((step, index) => (
            <li key={step.title} className={`${mobileCard} min-w-0`}>
              <Reveal delay={index * 70}>
                <div className="mb-[7px] flex items-center gap-[9px]">
                  <span
                    aria-hidden="true"
                    className="inline-grid size-7 flex-none place-items-center rounded-full bg-[#e3e9de] text-sm font-semibold tabular-nums"
                  >
                    {index + 1}
                  </span>
                  <h3 className="min-w-0 text-lg leading-[1.25] tracking-[-0.035em] [overflow-wrap:break-word] min-[721px]:text-[clamp(1.18rem,1.65vw,1.5rem)] min-[721px]:leading-[1.16]">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 max-w-[36ch] leading-[1.55] text-[#495d50] min-[721px]:mt-0 min-[721px]:leading-[1.45]">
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
        <Link
          href={href(locale, "stories")}
          className={`${mobileLink} mt-1 min-[721px]:hidden`}
        >
          {after.cta}
        </Link>
        <Button
          asChild
          variant="forest"
          size="cta"
          className="mt-4 max-[720px]:hidden"
        >
          <Link href={href(locale, "stories")}>{after.cta}</Link>
        </Button>
      </EditorialSection>

      <EditorialSection id="beneficio-fiscal" title={tax.title}>
        {tax.paragraphs.map((paragraph) => (
          <p key={paragraph} className={editorialText}>
            <Markup text={paragraph} strongClassName={strong} />
          </p>
        ))}
        {/* mobile: dois links sublinhados na mesma linha */}
        <p className="mt-3 min-[721px]:hidden">
          <Link href={href(locale, "donate")} className={mobileLink}>
            {tax.ctaDonate}
          </Link>
          <span aria-hidden="true"> · </span>
          <Link href={href(locale, "contact")} className={mobileLink}>
            {tax.ctaContact}
          </Link>
        </p>
        <div className="mt-4 hidden flex-wrap gap-3 min-[721px]:flex">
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
