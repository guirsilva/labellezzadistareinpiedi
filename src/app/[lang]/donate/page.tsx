import Link from "next/link";
import { BrazilPanel } from "@/components/donate/brazil-panel";
import { DonationChooser } from "@/components/donate/donation-chooser";
import { ItalyPanel } from "@/components/donate/italy-panel";
import { pageTitleClass, pageWidth } from "@/components/shared/editorial";
import { Markup } from "@/components/shared/markup";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { href } from "@/i18n/config";
import { getDictionary, resolveLocale } from "@/i18n/dictionaries";
import { buildPageMetadata, type LangParams } from "@/i18n/metadata";

export function generateMetadata({ params }: LangParams) {
  return buildPageMetadata(params, "donate");
}

const endingGrid =
  "grid items-start gap-4 py-[clamp(36px,5vw,72px)] min-[701px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] min-[701px]:gap-[clamp(28px,5vw,84px)]";
const endingTitle =
  "text-[clamp(26px,6.9vw,34px)] leading-[1.12] tracking-[-0.045em] min-[721px]:text-[clamp(2rem,3.4vw,3.2rem)] min-[721px]:leading-[1.06] min-[721px]:tracking-[-0.055em]";
const endingText =
  "max-w-[57ch] text-[clamp(1rem,1.35vw,1.18rem)] leading-[1.55] text-[#495d50] min-[721px]:leading-[1.65]";

export default async function DonatePage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const { donate } = getDictionary(locale);
  // O painel Itália é sempre exibido em italiano.
  const italy = getDictionary("it").donate.italy;
  const { afterDonation, thanks } = donate;

  return (
    <>
      <section className="bg-[linear-gradient(120deg,#f7f5ed_48%,#edf0e5)] py-9 min-[721px]:py-[clamp(45px,5vw,75px)]">
        <div className={pageWidth}>
          <div className="animate-reveal">
            <h1
              className={`${pageTitleClass} max-w-[min(16ch,660px)] max-[720px]:mx-auto max-[720px]:text-center`}
            >
              {donate.title}
            </h1>
            <p className="mt-6 max-w-[660px] text-lg leading-relaxed text-forest/85 sm:text-xl">
              {donate.intro}
            </p>
          </div>
          <div className="mt-12 max-w-[850px] sm:mt-16">
            <DonationChooser
              italyLabel={donate.chooseItaly}
              brazilLabel={donate.chooseBrazil}
              italyPanel={<ItalyPanel content={italy} />}
              brazilPanel={<BrazilPanel content={donate.brazil} />}
            />
          </div>
        </div>
      </section>

      <div className={pageWidth}>
        <Reveal>
          <section aria-labelledby="depois-da-doacao" className={endingGrid}>
            <h2 id="depois-da-doacao" className={endingTitle}>
              {afterDonation.title}
            </h2>
            <div>
              <p className={endingText}>
                <Markup
                  text={afterDonation.text}
                  strongClassName="font-[650] text-forest"
                />
              </p>
              {/* mobile: link sublinhado, como na prévia oficial */}
              <Link
                href={href(locale, "stories")}
                className="mt-[15px] inline-block underline underline-offset-4 transition-colors hover:text-sage min-[721px]:hidden"
              >
                {afterDonation.cta}
              </Link>
              <Button
                asChild
                variant="forest"
                size="cta"
                className="mt-5 hidden min-[721px]:inline-flex"
              >
                <Link href={href(locale, "stories")}>{afterDonation.cta}</Link>
              </Button>
            </div>
          </section>
        </Reveal>
        <Reveal>
          <section
            aria-labelledby="obrigado"
            className="flex flex-col items-center gap-3.5 border-t border-line py-[clamp(36px,5vw,72px)] text-center"
          >
            <h2 id="obrigado" className={endingTitle}>
              {thanks.title}{" "}
              <em className="font-serif font-normal text-[#526d51]">
                {thanks.accent}
              </em>
            </h2>
            <p className={`${endingText} mx-auto max-w-[52ch]`}>
              {thanks.text}
            </p>
          </section>
        </Reveal>
      </div>
    </>
  );
}
