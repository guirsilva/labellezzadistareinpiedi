import Image from "next/image";
import Link from "next/link";
import { Kicker } from "@/components/shared/kicker";
import { Markup } from "@/components/shared/markup";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type ImpactProps = {
  locale: Locale;
  content: Dictionary["home"]["impact"];
};

/** Impacto: foto da Malu com um cartão sobreposto. */
export function Impact({ locale, content }: ImpactProps) {
  return (
    <section
      aria-labelledby="impacto"
      className="mx-auto grid w-[calc(100%-38px)] max-w-[1240px] items-center py-[49px] sm:w-[89%] sm:py-[82px] md:grid-cols-[minmax(0,390px)_1fr]"
    >
      <div className="relative h-[260px] w-[84%] overflow-hidden md:h-[385px] md:w-full">
        <Image
          src="/images/stories/malu.webp"
          alt={content.photoAlt}
          fill
          sizes="(min-width: 768px) 390px, 84vw"
          className="object-cover object-[center_25%]"
        />
      </div>
      <Reveal className="relative mt-[-22px] ml-[15%] rounded-lg bg-[#f4f4e9] p-[22px] shadow-[0_0_0_1px_#d1d7c6] md:mt-0 md:-ml-8 md:p-[39px]">
        <Kicker>{content.kicker}</Kicker>
        <h2
          id="impacto"
          className="mt-[22px] text-[35px] leading-[1.07] tracking-[-0.055em] md:text-[clamp(36px,4.2vw,64px)]"
        >
          <Markup text={content.title} />
        </h2>
        <p className="mt-[13px] text-ink-muted">{content.text}</p>
        <Button asChild variant="gold-outline" size="cta" className="mt-5">
          <Link href={href(locale, "stories", "malu")}>{content.cta}</Link>
        </Button>
      </Reveal>
    </section>
  );
}
