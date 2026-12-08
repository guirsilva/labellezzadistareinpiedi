import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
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
  Juliana: "/images/stories/juliana.jpg",
  Isabela: "/images/stories/isabela.jpg",
  Malu: "/images/stories/malu.webp",
  Ana: "/images/stories/ana.webp",
  Millena: "/images/stories/millena.webp",
  Raiely: "/images/stories/raiely.jpg",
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
  }));
  const reel: ReelPerson[] = people.flatMap(({ name, anchor, photo }) =>
    photo ? [{ name, anchor, photo }] : [],
  );

  return (
    <div className="pt-7 pb-[52px] sm:pt-[52px] sm:pb-[70px]">
      <div className="mx-auto w-[calc(100%-38px)] max-w-[1240px] sm:w-[89%]">
        <h1 className="mb-[26px] animate-reveal text-[clamp(50px,6vw,85px)] leading-[1.08] tracking-[-0.06em]">
          {stories.title}
        </h1>
      </div>

      <StoriesReel
        people={reel}
        previousLabel={ui.previousPhoto}
        nextLabel={ui.nextPhoto}
      />

      <div className="mx-auto mt-[clamp(24px,4vw,64px)] w-[calc(100%-38px)] max-w-[1020px] sm:w-[89%]">
        {people.map((person) => (
          <article
            key={person.name}
            id={person.anchor}
            className="scroll-mt-5 border-b border-line py-8 md:grid md:grid-cols-[minmax(170px,0.68fr)_1.3fr] md:items-center md:gap-[7%] md:py-[55px]"
          >
            <Reveal className="mb-5 w-[min(100%,300px)] md:mb-0 md:w-full">
              {person.photo ? (
                <span className="relative block aspect-[4/5] max-h-[420px] overflow-hidden rounded-md bg-placeholder">
                  <Image
                    src={person.photo}
                    alt={format(ui.photoOf, { name: person.name })}
                    fill
                    sizes="(min-width: 768px) 340px, 300px"
                    className="object-cover object-top"
                  />
                </span>
              ) : null}
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-[clamp(35px,4vw,56px)]">{person.name}</h2>
              {person.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="my-[15px] max-w-[760px] leading-relaxed text-[#405647]"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </article>
        ))}

        <Reveal className="flex flex-col items-start gap-6 pt-12 sm:flex-row sm:items-center sm:gap-10 sm:pt-16">
          <h2 className="max-w-[28ch] text-[clamp(22px,2.4vw,30px)] font-normal tracking-[-0.03em] text-ink-muted">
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
