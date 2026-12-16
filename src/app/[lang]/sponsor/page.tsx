import { Markup } from "@/components/shared/markup";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { getDictionary, resolveLocale } from "@/i18n/dictionaries";
import { buildPageMetadata, type LangParams } from "@/i18n/metadata";

export function generateMetadata({ params }: LangParams) {
  return buildPageMetadata(params, "sponsor");
}

const PROFILES_ID = "perfis";

const wrap =
  "mx-auto w-[calc(100%-2*clamp(24px,8vw,44px))] max-w-[1240px] min-[721px]:w-[90%] min-[951px]:w-[89%]";

export default async function SponsorPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const { sponsor } = getDictionary(locale);

  return (
    <>
      <section className="bg-cream pt-[34px] pb-9 min-[721px]:bg-[radial-gradient(ellipse_at_95%_10%,#dce8d5,transparent_72%)] min-[721px]:py-[clamp(56px,10vw,125px)]">
        <div className={`${wrap} animate-reveal min-[721px]:text-center`}>
          <p className="m-0 text-[0.81rem] font-[650] tracking-[0.13em] uppercase min-[721px]:text-[0.83rem] min-[721px]:font-bold min-[721px]:tracking-[0.12em]">
            {sponsor.eyebrow}
          </p>
          <h1
            className={`my-5 font-normal leading-[1.1] tracking-[-0.06em] min-[721px]:mx-auto min-[721px]:mt-[18px] min-[721px]:mb-[22px] min-[721px]:max-w-[23ch] min-[721px]:font-medium min-[721px]:text-[clamp(2.55rem,6.1vw,5.5rem)] min-[721px]:leading-[1.02] min-[721px]:tracking-[-0.056em] min-[721px]:[text-wrap:balance] ${
              locale === "it"
                ? "text-[clamp(20px,6.7vw,37px)]"
                : "text-[clamp(22px,7.6vw,39px)]"
            }`}
          >
            {sponsor.title}{" "}
            <em className="block font-serif font-normal leading-[1.07] text-[#526d51] min-[721px]:inline min-[721px]:leading-[0.98]">
              {sponsor.accent}
            </em>
          </h1>
          <p className="mt-2.5 mb-5 max-w-[43ch] text-base leading-[1.55] text-[#495d50] [text-wrap:pretty] min-[721px]:mx-auto min-[721px]:mt-0 min-[721px]:mb-6 min-[721px]:max-w-[64ch] min-[721px]:text-[17px] min-[721px]:leading-[1.6] min-[721px]:[text-wrap:balance]">
            <Markup
              text={sponsor.lead}
              strongClassName="font-[650] text-forest min-[721px]:font-normal min-[721px]:text-inherit"
            />
          </p>
          <Button asChild variant="forest" size="cta">
            <a href={`#${PROFILES_ID}`}>{sponsor.cta}</a>
          </Button>
        </div>
      </section>

      {/* Perfis em desenvolvimento: ver components/sponsor/sponsor-profiles.tsx */}
      <section
        id={PROFILES_ID}
        className={`${wrap} scroll-mt-6 py-[42px] text-center min-[721px]:py-[82px]`}
      >
        <Reveal>
          <h2 className="m-0 text-[clamp(1.8rem,4vw,3rem)] tracking-[-0.045em] text-forest">
            {sponsor.comingSoon}
          </h2>
        </Reveal>
      </section>
    </>
  );
}
