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
      className="mx-auto grid w-[calc(100%-2*clamp(24px,8vw,44px))] max-w-[1240px] items-center py-[42px] min-[721px]:w-[90%] min-[951px]:w-[89%] min-[721px]:py-[82px] min-[671px]:grid-cols-[minmax(0,390px)_minmax(0,1fr)]"
    >
      <div className="relative aspect-[275/344] w-[84%] overflow-hidden min-[671px]:aspect-auto min-[671px]:h-[385px] min-[671px]:w-full">
        <Image
          src="/images/stories/malu.webp"
          unoptimized
          alt={content.photoAlt}
          fill
          sizes="(min-width: 671px) 390px, 84vw"
          className="object-cover object-[center_25%]"
        />
      </div>
      <Reveal className="relative mt-[-22px] ml-[15%] rounded-lg bg-[#f4f4e9eb] p-[22px] min-[671px]:bg-[#f4f4e9] shadow-[0_0_0_1px_#d1d7c6] min-[671px]:mt-0 min-[671px]:-ml-8 min-[671px]:p-[39px]">
        <Kicker>{content.kicker}</Kicker>
        <h2
          id="impacto"
          className="mt-[22px] text-[clamp(26px,6.9vw,34px)] leading-[1.12] tracking-[-0.045em] min-[721px]:text-[clamp(36px,4.2vw,64px)] min-[721px]:leading-[1.07] min-[721px]:tracking-[-0.055em]"
        >
          <Markup text={content.title} />
        </h2>
        <p className="mt-[13px] text-ink-muted min-[721px]:text-[17px] min-[721px]:leading-[1.55] min-[721px]:[text-wrap:balance]">
          {content.text}
        </p>
        <Button
          asChild
          variant="forest"
          size="cta"
          className="mt-5 max-[720px]:h-auto max-[720px]:min-h-[46px] max-[720px]:max-w-full max-[720px]:shrink max-[720px]:py-2.5 max-[720px]:whitespace-normal max-[720px]:px-[22px] max-[720px]:text-sm max-[720px]:font-[650]"
        >
          <Link href={href(locale, "stories", "malu")}>{content.cta}</Link>
        </Button>
      </Reveal>
    </section>
  );
}
