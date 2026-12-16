import { SimpleForm } from "@/components/forms/simple-form";
import {
  EditorialAside,
  EditorialSection,
  mobileCard,
  mobileCarousel,
  PageIntro,
  pageWidth,
} from "@/components/shared/editorial";
import { Markup } from "@/components/shared/markup";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { getDictionary, resolveLocale } from "@/i18n/dictionaries";
import { buildPageMetadata, type LangParams } from "@/i18n/metadata";

export function generateMetadata({ params }: LangParams) {
  return buildPageMetadata(params, "partners");
}

const FORM_ID = "formulario-parceria";

export default async function PartnersPage({ params }: LangParams) {
  const { partners, ui } = getDictionary(await resolveLocale(params));
  const { intro, cta, ways, after, form } = partners;
  const f = form.fields;

  return (
    <>
      <div
        className={`${pageWidth} pt-[34px] min-[721px]:pt-[clamp(46px,6vw,92px)]`}
      >
        <PageIntro {...intro} />
        <Button asChild variant="forest" size="cta" className="mt-4">
          <a href={`#${FORM_ID}`}>{cta}</a>
        </Button>

        <EditorialSection id="formas-de-apoiar" title={ways.title}>
          <div
            className={`${mobileCarousel} mt-1 min-[721px]:mt-0 min-[721px]:grid-cols-3 min-[721px]:gap-6`}
          >
            {ways.options.map((option) => (
              <article
                key={option.title}
                className={`${mobileCard} min-[721px]:border-t min-[721px]:border-[#cad3c5] min-[721px]:py-5`}
              >
                <h3 className="text-lg leading-[1.25] min-[721px]:text-[clamp(20px,1.8vw,27px)] min-[721px]:leading-[1.09]">
                  {option.title}
                </h3>
                <p className="mt-2 leading-[1.55] text-[#495d50] min-[721px]:my-2.5 min-[721px]:leading-relaxed">
                  <Markup text={option.text} strongClassName="font-bold" />
                </p>
              </article>
            ))}
          </div>
        </EditorialSection>

        <EditorialAside id="depois-da-contribuicao" title={after.title}>
          <p className="max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-[1.55] text-[#e2eadd] min-[721px]:leading-relaxed">
            <Markup text={after.text} strongClassName="font-bold" />
          </p>
        </EditorialAside>
      </div>

      <section
        id={FORM_ID}
        aria-label={cta}
        className="scroll-mt-6 pt-[clamp(38px,5vw,72px)] pb-16"
      >
        <Reveal className={pageWidth}>
          <SimpleForm
            className="max-w-[850px]"
            form="partners"
            idPrefix="parceria"
            submitLabel={form.submit}
            successMessage={form.success}
            messages={{
              required: ui.required,
              invalidEmail: ui.invalidEmail,
              sending: ui.sending,
              sendError: ui.sendError,
            }}
            fields={[
              {
                kind: "text",
                name: "name",
                label: f.name,
                autoComplete: "name",
                half: true,
              },
              {
                kind: "text",
                name: "company",
                label: f.company,
                autoComplete: "organization",
                half: true,
              },
              {
                kind: "text",
                name: "role",
                label: f.role,
                autoComplete: "organization-title",
                half: true,
              },
              {
                kind: "text",
                name: "email",
                label: f.email,
                type: "email",
                autoComplete: "email",
                half: true,
              },
              {
                kind: "text",
                name: "phone",
                label: f.phone,
                type: "tel",
                autoComplete: "tel",
                half: true,
              },
              {
                kind: "text",
                name: "country",
                label: f.country,
                autoComplete: "country-name",
                half: true,
              },
              {
                kind: "radio",
                name: "contribution",
                label: f.contribution,
                options: form.contributionOptions,
              },
              { kind: "textarea", name: "idea", label: f.idea },
            ]}
          />
        </Reveal>
      </section>
    </>
  );
}
