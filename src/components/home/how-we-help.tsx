import Link from "next/link";
import { Kicker, sectionTitleClass } from "@/components/shared/kicker";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type HowWeHelpProps = {
  locale: Locale;
  content: Dictionary["home"]["howWeHelp"];
};

/** Como ajudamos: introdução fixa à esquerda (desktop) e as 6 etapas à direita. */
export function HowWeHelp({ locale, content }: HowWeHelpProps) {
  return (
    <section aria-labelledby="como-ajudamos" className="bg-soft">
      <div className="mx-auto grid w-[calc(100%-38px)] max-w-[1240px] items-start gap-[23px] py-[49px] sm:w-[89%] sm:py-[82px] md:grid-cols-2 md:gap-[9%]">
        <Reveal className="md:sticky md:top-[70px]">
          <Kicker>{content.kicker}</Kicker>
          <h2 id="como-ajudamos" className={sectionTitleClass}>
            {content.title}
          </h2>
          <p className="mt-[13px] text-ink-muted">{content.text}</p>
          <Button
            asChild
            variant="gold-outline"
            size="cta"
            className="mt-[26px]"
          >
            <Link href={href(locale, "help")}>{content.cta}</Link>
          </Button>
        </Reveal>

        <ol className="list-none">
          {content.steps.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[2.3rem_minmax(0,1fr)] gap-[0.8rem] border-t border-[#b8c7b8] py-5 sm:py-[clamp(20px,3vw,32px)]"
            >
              <span
                aria-hidden="true"
                className="font-serif text-[1.55rem] leading-[1.15] text-[#506c51] italic"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <Reveal delay={60}>
                <h3 className="text-[21px] leading-[1.18] tracking-[-0.035em] sm:text-[25px]">
                  {step.title}
                </h3>
                <p className="mt-[13px] text-ink-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
