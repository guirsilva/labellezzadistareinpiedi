import Link from "next/link";
import { Markup } from "@/components/shared/markup";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { GiroProtese } from "./giro-protese";
import { InstitutionalStrip } from "./institutional-strip";

type HeroProps = {
  locale: Locale;
  hero: Dictionary["home"]["hero"];
  institutional: Dictionary["home"]["institutional"];
};

const inlineLink =
  "text-sm underline decoration-1 underline-offset-[5px] transition-colors hover:text-[#737339]";

export function Hero({ locale, hero, institutional }: HeroProps) {
  return (
    <section className="opening" data-capa>
      <div aria-hidden="true" className="opening-bigword">
        <span>{hero.bigword}</span>
      </div>

      <div className="opening-copy">
        <h1>
          {hero.titleLines.map((line) => (
            <span key={line} className="ln">
              <span>{line}</span>
            </span>
          ))}
          <span className="ln">
            <span>
              <em>{hero.titleAccent}</em>
            </span>
          </span>
          {/* mobile: título em linhas fixas, ao lado da prótese */}
          <span className="opening-mtitle">
            {hero.mobileTitleLines.map((line) => (
              <span key={line}>
                <Markup text={line} />
              </span>
            ))}
          </span>
        </h1>
        <p className="opening-lead opening-fade max-w-[430px] text-base leading-[1.63] text-[#4b5c50] sm:text-lg">
          <Markup
            text={hero.lead}
            strongClassName="font-semibold text-[#244c3b]"
          />
        </p>
        <p className="opening-mission">
          <Markup
            text={hero.mobileLead}
            strongClassName="font-semibold text-[#244c3b]"
          />
        </p>
        <div className="opening-actions opening-fade mt-[18px] flex flex-wrap items-center gap-4 sm:mt-[30px] sm:gap-5">
          <Button asChild variant="forest" size="cta" className="h-[46px]">
            <Link href={href(locale, "donate")}>{hero.ctaSupport}</Link>
          </Button>
          <Link href={href(locale, "stories")} className={inlineLink}>
            {hero.ctaStories}
          </Link>
        </div>
      </div>

      <GiroProtese label={hero.prosthesisLabel} />

      <InstitutionalStrip strip={institutional} />
    </section>
  );
}
