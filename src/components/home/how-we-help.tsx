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
      <div className="mx-auto grid w-[calc(100%-2*clamp(24px,8vw,44px))] max-w-[1240px] items-start gap-[23px] py-[42px] min-[721px]:w-[90%] min-[951px]:w-[89%] min-[721px]:py-[82px] min-[721px]:grid-cols-2 min-[721px]:gap-[9%] [&>*]:min-w-0">
        <Reveal className="min-[721px]:sticky min-[721px]:top-[70px]">
          <Kicker>{content.kicker}</Kicker>
          <h2 id="como-ajudamos" className={sectionTitleClass}>
            {content.title}
          </h2>
          <p className="mt-[13px] text-ink-muted min-[721px]:text-[17px] min-[721px]:leading-[1.55]">
            {content.text}
          </p>
          <Button
            asChild
            variant="forest"
            size="cta"
            className="mt-[26px] max-[720px]:h-[46px] max-[720px]:px-[23px] max-[720px]:text-sm max-[720px]:font-[650]"
          >
            <Link href={href(locale, "help")}>{content.cta}</Link>
          </Button>
        </Reveal>

        {/* mobile: as etapas viram cartões em carrossel horizontal */}
        <ol className="grid min-w-0 list-none auto-cols-[min(86%,24rem)] grid-flow-col gap-3 overflow-x-auto overscroll-x-contain pb-2.5 [scrollbar-color:#9dac9c_transparent] [scrollbar-width:thin] snap-x snap-mandatory min-[721px]:block min-[721px]:overflow-visible min-[721px]:pb-0">
          {content.steps.map((step, index) => (
            <li
              key={step.title}
              className="snap-start rounded-xl border border-[#cbd5c6] bg-[#f8f8f0] p-[18px] min-[721px]:grid min-[721px]:grid-cols-[2.3rem_minmax(0,1fr)] min-[721px]:gap-[0.8rem] min-[721px]:rounded-none min-[721px]:border-0 min-[721px]:border-t min-[721px]:border-[#b8c7b8] min-[721px]:bg-transparent min-[721px]:px-0 min-[721px]:py-[clamp(20px,3vw,32px)]"
            >
              <span
                aria-hidden="true"
                className="mb-3 block font-serif text-[1.2rem] leading-[1.15] text-[#506c51] italic min-[721px]:mb-0 min-[721px]:text-[1.55rem]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <Reveal delay={60}>
                <h3 className="text-lg leading-[1.25] tracking-[-0.035em] min-[721px]:text-[25px] min-[721px]:leading-[1.18]">
                  {step.title}
                </h3>
                <p className="mt-2 text-ink-muted min-[721px]:mt-[13px] min-[721px]:text-[17px] min-[721px]:leading-[1.55]">
                  {step.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
