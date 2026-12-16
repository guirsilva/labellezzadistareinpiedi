import { Hero } from "@/components/home/hero";
import { HowWeHelp } from "@/components/home/how-we-help";
import { Impact } from "@/components/home/impact";
import { Origin } from "@/components/home/origin";
import { SponsorHome } from "@/components/home/sponsor-home";
import { WhatWeDo } from "@/components/home/what-we-do";
import { getDictionary, resolveLocale } from "@/i18n/dictionaries";
import { buildPageMetadata, type LangParams } from "@/i18n/metadata";

export function generateMetadata({ params }: LangParams) {
  return buildPageMetadata(params, "home");
}

export default async function HomePage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const { home } = getDictionary(locale);

  return (
    <div className="natural-wrap contents">
      <Hero
        locale={locale}
        hero={home.hero}
        institutional={home.institutional}
      />
      <SponsorHome locale={locale} content={home.sponsor} />
      <WhatWeDo content={home.whatWeDo} />
      <Origin content={home.origin} />
      <HowWeHelp locale={locale} content={home.howWeHelp} />
      <Impact locale={locale} content={home.impact} />
    </div>
  );
}
