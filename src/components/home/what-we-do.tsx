import type { ReactNode } from "react";
import { Kicker, sectionTitleClass } from "@/components/shared/kicker";
import { Markup } from "@/components/shared/markup";
import { Reveal } from "@/components/shared/reveal";
import type { Dictionary } from "@/i18n/dictionaries";

type WhatWeDoProps = {
  content: Dictionary["home"]["whatWeDo"];
};

/** Ícones em traço, na ordem dos pilares: prótese, reabilitação, continuidade. */
const icons: ReactNode[] = [
  <path key="limb" d="M9 3h6l-1 7-3 5v4l5 1v2H8l1-9 2-4Z" />,
  <g key="rehab">
    <circle cx="13" cy="5" r="2" />
    <path d="m5 12 5-4 4 2 5-2M12 10l-2 5-5 6m6-7 4 2 1 5" />
  </g>,
  <path key="loop" d="M20 9a8 8 0 1 0 0 6M20 4v5h-5" />,
];

export function WhatWeDo({ content }: WhatWeDoProps) {
  return (
    <section
      aria-labelledby="o-que-fazemos"
      className="bg-forest-deep bg-[radial-gradient(ellipse_at_100%_100%,#37654d,transparent_62%)] text-[#faf7eb]"
    >
      <div className="mx-auto w-[calc(100%-2*clamp(24px,8vw,44px))] max-w-[1240px] py-[42px] min-[721px]:w-[90%] min-[951px]:w-[89%] min-[721px]:py-[82px]">
        <Reveal>
          <Kicker>{content.kicker}</Kicker>
          <h2 id="o-que-fazemos" className={sectionTitleClass}>
            <Markup text={content.title} />
          </h2>
        </Reveal>
        <ul className="mt-[18px] grid gap-2 min-[671px]:grid-cols-3 min-[721px]:mt-[34px] min-[721px]:gap-4">
          {content.pillars.map((pillar, index) => (
            <li key={pillar.title}>
              <Reveal
                delay={index * 110}
                className="grid h-full grid-cols-[25px_1fr] gap-x-[18px] gap-y-0.5 rounded-[10px] border border-[#f8f3e34a] bg-[linear-gradient(125deg,#f8f3e310,#f8f3e307)] px-[15px] py-3.5 min-[671px]:block min-[721px]:p-[18px] min-[951px]:p-[25px]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="row-span-2 size-[25px] min-[721px]:size-[29px] fill-none stroke-[#ddbf79] stroke-[1.4] [stroke-linecap:round] [stroke-linejoin:round] min-[671px]:mb-[25px]"
                >
                  {icons[index]}
                </svg>
                <h3 className="min-w-0 text-lg leading-[1.25] tracking-[-0.035em] [overflow-wrap:break-word] min-[721px]:text-[25px] min-[721px]:leading-[1.18]">
                  {pillar.title}
                </h3>
                <p className="text-base leading-[1.55] text-[#d7e0d5] min-[671px]:mt-2.5">
                  {pillar.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
