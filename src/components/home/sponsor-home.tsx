import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type SponsorHomeProps = {
  locale: Locale;
  content: Dictionary["home"]["sponsor"];
};

/** Chamada "Apadrinhe uma pessoa": faixa verde-clara logo abaixo da capa. */
export function SponsorHome({ locale, content }: SponsorHomeProps) {
  return (
    <section
      aria-labelledby="apadrinhe-uma-pessoa"
      className="bg-[#e9eee2] text-forest"
    >
      <Reveal className="mx-auto flex w-[calc(100%-2*clamp(24px,8vw,44px))] max-w-[1240px] flex-col items-start justify-between gap-6 py-[clamp(30px,6vw,72px)] min-[721px]:w-[90%] min-[951px]:w-[89%] min-[621px]:flex-row min-[621px]:items-center">
        <div>
          <h2
            id="apadrinhe-uma-pessoa"
            className="mb-2.5 max-w-[20ch] text-[clamp(1.85rem,4vw,3.2rem)] leading-[1.05] tracking-[-0.04em]"
          >
            {content.title}
          </h2>
          <p className="max-w-[54ch] text-[17px] leading-[1.55]">
            {content.text}
          </p>
        </div>
        <Button
          asChild
          variant="forest"
          size="cta"
          className="h-[46px] px-[22px] text-sm"
        >
          <Link href={href(locale, "sponsor")}>{content.cta}</Link>
        </Button>
      </Reveal>
    </section>
  );
}
