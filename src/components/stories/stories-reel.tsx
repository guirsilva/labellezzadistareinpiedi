import Image from "next/image";
import { cn } from "@/lib/utils";

export type ReelPerson = {
  name: string;
  anchor: string;
  photo: string;
};

/**
 * Retratos lado a lado rolando devagar (CSS puro). A sequência aparece duas
 * vezes para o laço não ter emenda; a cópia é escondida de leitores de tela
 * e do teclado. Com "reduzir movimento", vira uma faixa com rolagem manual.
 */
export function StoriesReel({ people }: { people: ReelPerson[] }) {
  const run = (copy: boolean) => (
    <ul
      aria-hidden={copy ? true : undefined}
      className="reel-run flex shrink-0 items-center gap-[clamp(12px,1.8vw,32px)] pr-[clamp(12px,1.8vw,32px)]"
    >
      {people.map((person, index) => (
        <li key={person.anchor}>
          <a
            href={`#${person.anchor}`}
            tabIndex={copy ? -1 : undefined}
            className={cn(
              "block focus-visible:outline-offset-[-3px]",
              index % 2 === 0
                ? "w-[clamp(190px,21vw,340px)]"
                : "w-[clamp(216px,24vw,380px)]",
            )}
          >
            <span className="relative block aspect-[4/5] overflow-hidden rounded-[3px] bg-placeholder">
              <Image
                src={person.photo}
                alt=""
                fill
                sizes="(min-width: 1024px) 24vw, 260px"
                className="object-cover object-[center_22%]"
              />
            </span>
            <span className="block pt-[9px] pb-1.5 text-[clamp(18px,2vw,26px)] tracking-[-0.04em] text-[#24483b]">
              {person.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="reel w-full overflow-hidden">
      <div className="reel-track">
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}
