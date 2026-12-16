import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Markup } from "@/components/shared/markup";
import { Reveal } from "@/components/shared/reveal";
import {
  type ReelPerson,
  StoriesReel,
} from "@/components/stories/stories-reel";
import { href } from "@/i18n/config";
import { getDictionary, resolveLocale } from "@/i18n/dictionaries";
import { buildPageMetadata, type LangParams } from "@/i18n/metadata";
import { format } from "@/lib/format";
import { slugify } from "@/lib/slug";

/** Fotos por nome (como aparece no texto). */
const photos: Record<string, string> = {
  Juliana: "/images/stories/juliana.webp",
  Isabela: "/images/stories/isabela.webp",
  Malu: "/images/stories/malu.webp",
  Ana: "/images/stories/ana.webp",
  Daniella: "/images/stories/daniella.webp",
  Millena: "/images/stories/millena.webp",
  Raiely: "/images/stories/raiely.webp",
  "Maria Vitória": "/images/stories/maria-vitoria.webp",
  Júlio: "/images/stories/julio.webp",
  Margareth: "/images/stories/margareth.webp",
  Leandro: "/images/stories/leandro.webp",
};

export function generateMetadata({ params }: LangParams) {
  return buildPageMetadata(params, "stories");
}

export default async function StoriesPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const { stories, ui } = getDictionary(locale);

  const people = stories.people.map((person) => ({
    ...person,
    anchor: slugify(person.name),
    photo: photos[person.name],
    // nota fiscal em public/notas-fiscais/<âncora>.pdf
    invoiceHref: `/notas-fiscais/${slugify(person.name)}.pdf`,
  }));
  const reel: ReelPerson[] = people.flatMap(({ name, anchor, photo }) =>
    photo ? [{ name, anchor, photo }] : [],
  );

  return (
    <div className="natural-wrap pt-7 pb-[52px] min-[721px]:pt-[52px] min-[721px]:pb-[70px]">
      <div className="mx-auto w-[calc(100%-2*clamp(24px,8vw,44px))] max-w-[1240px] min-[721px]:w-[90%] min-[951px]:w-[89%]">
        <h1 className="mb-[22px] animate-reveal text-center text-[clamp(17px,6.35vw,36px)] leading-[1.07] tracking-[-0.045em] whitespace-nowrap min-[721px]:mb-[26px] min-[721px]:text-[clamp(50px,6vw,85px)] min-[721px]:leading-[1.08] min-[721px]:tracking-[-0.06em]">
          {stories.title}
        </h1>
      </div>

      <StoriesReel people={reel} />

      <div className="mx-auto mt-[clamp(24px,4vw,64px)] w-[calc(100%-2*clamp(24px,8vw,44px))] max-w-[1020px] min-[721px]:w-[90%] min-[951px]:w-[89%]">
        {people.map((person) => (
          <article
            key={person.name}
            id={person.anchor}
            className="scroll-mt-5 border-b border-line py-[26px] min-[671px]:grid min-[671px]:grid-cols-[minmax(170px,0.68fr)_1.3fr] min-[671px]:items-center min-[671px]:gap-[7%] min-[721px]:py-[55px]"
          >
            <Reveal className="mb-4 w-[min(58%,205px)] min-[721px]:mb-0 min-[721px]:w-full">
              {person.photo ? (
                <span className="relative block aspect-[4/5] max-h-[420px] overflow-hidden rounded-md bg-placeholder">
                  <Image
                    src={person.photo}
                    unoptimized
                    alt={format(ui.photoOf, { name: person.name })}
                    fill
                    sizes="(min-width: 721px) 340px, 205px"
                    className="object-cover object-top"
                  />
                </span>
              ) : null}
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mb-[0.45em] text-[clamp(26px,6.9vw,34px)] leading-[1.12] min-[721px]:mb-0 min-[721px]:text-[clamp(35px,4vw,56px)] min-[721px]:leading-[1.09]">
                {person.name}
              </h2>
              {person.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mb-[0.85em] max-w-[760px] text-base leading-[1.55] text-[#405647] min-[721px]:my-[15px] min-[721px]:text-[17px]"
                >
                  <Markup
                    text={paragraph}
                    strongClassName="font-[650] text-[#214a3d]"
                  />
                </p>
              ))}
              {/* sem texto de nota fiscal (ainda não disponível) → sem link */}
              {person.invoice ? (
                <a
                  href={person.invoiceHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-base text-forest underline decoration-gold underline-offset-4 transition-colors hover:text-sage min-[721px]:text-[17px]"
                >
                  <Markup
                    text={person.invoice}
                    strongClassName="font-semibold"
                  />
                </a>
              ) : null}
            </Reveal>
          </article>
        ))}

        <Reveal className="flex flex-col items-start gap-6 pt-10 min-[721px]:flex-row min-[721px]:items-center min-[721px]:gap-10 min-[721px]:pt-16">
          <h2 className="max-w-[23ch] text-[clamp(26px,6.9vw,34px)] font-normal leading-[1.12] tracking-[-0.045em] min-[721px]:max-w-none min-[721px]:text-[clamp(22px,2.4vw,30px)] min-[721px]:leading-[1.09] min-[721px]:tracking-[-0.03em] text-ink-muted">
            {stories.follow.title}
          </h2>
          <Link
            href={href(locale, "donate")}
            className="group inline-flex shrink-0 items-center gap-2 text-lg font-semibold text-forest underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-sage"
          >
            {stories.follow.cta}
            <ArrowRightIcon
              aria-hidden="true"
              className="size-5 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
