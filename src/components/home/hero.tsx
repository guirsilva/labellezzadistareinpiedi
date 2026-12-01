import { CtaGroup } from "@/components/shared/cta-group";
import { Phrases } from "@/components/shared/phrases";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { ProsthesisTilt } from "./prosthesis-tilt";

type HeroProps = {
  locale: Locale;
  hero: Dictionary["home"]["hero"];
};

export function Hero({ locale, hero }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-cream">
      {/* formas decorativas muito sutis */}
      <div aria-hidden="true" className="-z-10">
        <div className="absolute -top-32 -right-40 size-[34rem] rounded-full border border-sage/25" />
        <div className="absolute -top-16 -right-24 size-[26rem] rounded-full border border-sage/15" />
        <div className="absolute -bottom-40 -left-24 size-[22rem] rounded-full bg-sage/10 blur-3xl" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 lg:grid-cols-12 lg:pt-28 lg:pb-32">
        <div className="animate-reveal lg:col-span-8">
          <h1 className="font-heading text-[2.5rem] leading-[1.08] font-medium sm:text-6xl lg:text-[4.25rem]">
            <Phrases text={hero.title} />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">
            {hero.subtitle}
          </p>
          <CtaGroup
            className="mt-10"
            ctas={[
              {
                label: hero.ctaHelpUs,
                href: href(locale, "donate"),
                variant: "gold",
              },
              {
                label: hero.ctaNeedHelp,
                href: href(locale, "help"),
                variant: "outline-cream",
              },
            ]}
          />
        </div>

        <div className="hidden animate-reveal [animation-delay:150ms] lg:col-span-4 lg:block">
          <ProsthesisTilt className="mx-auto h-[24rem] w-full max-w-[16rem] xl:h-[27rem]" />
        </div>
      </div>
    </section>
  );
}
