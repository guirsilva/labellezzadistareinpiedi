import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import type { Dictionary } from "@/i18n/dictionaries";
import { SponsorStory } from "./sponsor-story";

/*
 * Perfis "Escolha quem apoiar" (da prévia). Fora da página por enquanto: a
 * seção mostra "Em breve" até o apadrinhamento estar pronto. Para voltar,
 * renderize <SponsorProfiles content={sponsor} /> no lugar do "Em breve" em
 * app/[lang]/sponsor/page.tsx.
 */

/** Fotos dos perfis, pelo `id` de cada pessoa no dicionário. */
const photos: Record<string, string> = {
  mariana: "/images/sponsor/mariana.webp",
  rafael: "/images/sponsor/rafael.webp",
};

/** Botão verde arredondado (mesmo visual do `Button` forest/cta). */
const pillButton =
  "inline-flex h-12 items-center justify-center rounded-full bg-forest-deep px-6 text-[0.95rem] font-semibold text-cream transition-colors duration-200 hover:bg-[#28654c]";

export function SponsorProfiles({
  content: sponsor,
}: {
  content: Dictionary["sponsor"];
}) {
  return (
    <>
      <Reveal className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2
          id="escolha-quem-apoiar"
          className="m-0 text-[clamp(1.8rem,4vw,3rem)] tracking-[-0.045em]"
        >
          {sponsor.profilesTitle}
        </h2>
        <p className="m-0 text-sm text-[#476252]">{sponsor.previewNote}</p>
      </Reveal>

      <div className="grid grid-cols-1 gap-[clamp(16px,3vw,30px)] min-[621px]:grid-cols-2">
        {sponsor.people.map((person, index) => (
          <Reveal key={person.id} delay={index * 110}>
            <article className="h-full overflow-hidden rounded-2xl border border-[#ccd4c7] bg-[#faf9f1] shadow-[0_12px_28px_#173f340a]">
              <div className="relative aspect-[5/4] bg-[#dce6d6] min-[621px]:aspect-[16/10]">
                <Image
                  src={photos[person.id]}
                  unoptimized
                  alt=""
                  fill
                  sizes="(min-width: 621px) 50vw, 100vw"
                  className="object-cover object-[center_30%]"
                />
              </div>
              <div className="grid gap-[5px] p-[clamp(18px,4vw,30px)]">
                <h2 className="m-0 text-[clamp(1.65rem,3vw,2.6rem)] tracking-[-0.04em]">
                  {person.name}
                </h2>
                <p className="m-0 text-sm text-[#476252]">{person.city}</p>
                <SponsorStory
                  name={person.name}
                  intro={person.intro}
                  more={person.more}
                  readMore={sponsor.readMore}
                  readLess={sponsor.readLess}
                />
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-sm">
                  <strong>
                    {sponsor.goal} {person.goal}
                  </strong>
                  <span>
                    {sponsor.raised} {person.raised}
                  </span>
                </div>
                <progress
                  aria-label={sponsor.progressLabel}
                  value={person.progress}
                  max={100}
                  className="mt-2.5 mb-5 block h-2.5 w-full accent-[#2f604b]"
                >
                  {person.progress}%
                </progress>
                <details>
                  <summary
                    className={`${pillButton} w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
                  >
                    {person.cta}
                  </summary>
                  <p className="mt-3 rounded-[10px] bg-[#eaf0e5] p-3 text-sm">
                    {person.note}
                  </p>
                </details>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
