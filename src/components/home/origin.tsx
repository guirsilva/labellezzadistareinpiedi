import Image from "next/image";
import { Kicker, sectionTitleClass } from "@/components/shared/kicker";
import { Markup } from "@/components/shared/markup";
import { Reveal } from "@/components/shared/reveal";
import type { Dictionary } from "@/i18n/dictionaries";
import { MapRoute } from "./map-route";

type OriginProps = {
  content: Dictionary["home"]["origin"];
};

const countryCaption =
  "mt-1.5 font-serif text-lg italic min-[721px]:mt-0 min-[721px]:text-[23px]";

/** Itália + Brasil: a história da Bia, o mapa com a rota e o manifesto. */
export function Origin({ content }: OriginProps) {
  return (
    <section
      id="bia"
      aria-labelledby="italia-brasil"
      className="mx-auto w-[calc(100%-2*clamp(24px,8vw,44px))] max-w-[1240px] py-[42px] sm:w-[89%] sm:py-[82px]"
    >
      <div className="mx-auto grid max-w-[970px] items-center gap-5 min-[621px]:grid-cols-[minmax(0,1fr)_minmax(180px,278px)] min-[621px]:gap-[clamp(28px,6vw,90px)]">
        <Reveal>
          <Kicker>{content.kicker}</Kicker>
          <h2 id="italia-brasil" className={`${sectionTitleClass} mb-5`}>
            <Markup text={content.title} />
          </h2>
          <div className="flex max-w-[55ch] flex-col gap-[0.85em] leading-[1.55] text-forest min-[721px]:text-ink-muted">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <Markup
                  text={paragraph}
                  strongClassName="font-bold text-forest"
                />
              </p>
            ))}
          </div>
        </Reveal>
        <Reveal
          delay={120}
          className="w-[min(66vw,235px)] justify-self-center min-[621px]:w-full"
        >
          <figure>
            <Image
              src="/images/home/bia.webp"
              alt={content.photoAlt}
              width={720}
              height={875}
              sizes="(min-width: 621px) 278px, 66vw"
              className="block h-auto w-full rounded-[5px]"
            />
            <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[#214738]">
              <strong className="font-serif text-[25px] leading-[1.05] font-normal italic">
                {content.founderName}
              </strong>
              <span className="text-sm">{content.founderRole}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="mx-auto mt-7 grid max-w-[820px] grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,1fr)] items-start gap-x-[5px] min-[721px]:mt-[46px] min-[721px]:grid-cols-[1fr_1.3fr_1fr] min-[721px]:items-center min-[721px]:gap-x-0">
        <figure className="text-center">
          <Image
            src="/images/home/italia.png"
            alt=""
            width={512}
            height={600}
            sizes="200px"
            className="block h-[clamp(85px,25vw,130px)] w-full object-contain min-[721px]:h-[170px]"
          />
          <figcaption className={countryCaption}>{content.italy}</figcaption>
        </figure>
        <MapRoute />
        <figure className="text-center">
          <Image
            src="/images/home/brasil.png"
            alt=""
            width={600}
            height={597}
            sizes="200px"
            className="block h-[clamp(85px,25vw,130px)] w-full object-contain min-[721px]:h-[170px]"
          />
          <figcaption className={countryCaption}>{content.brazil}</figcaption>
        </figure>
      </div>

      <Reveal className="mx-auto mt-[55px] max-w-[740px] border-t border-line pt-[23px]">
        <blockquote className="text-center text-[clamp(23px,3vw,42px)] leading-[1.15] tracking-[-0.04em] text-ink-muted">
          <Markup
            text={content.manifesto}
            strongClassName="font-semibold text-forest"
          />
        </blockquote>
      </Reveal>
    </section>
  );
}
