import { SimpleForm } from "@/components/forms/simple-form";
import {
  EditorialAside,
  EditorialSection,
  PageIntro,
  pageWidth,
} from "@/components/shared/editorial";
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
      <div className={`${pageWidth} pt-[clamp(46px,6vw,92px)]`}>
        <PageIntro {...intro} />
        <Button asChild variant="forest" size="cta" className="mt-4">
          <a href={`#${FORM_ID}`}>{cta}</a>
        </Button>

        <EditorialSection id="formas-de-apoiar" title={ways.title}>
          <div className="grid md:grid-cols-3 md:gap-6">
            {ways.options.map((option) => (
              <article
                key={option.title}
                className="border-t border-[#cad3c5] py-[15px] md:py-5"
              >
                <h3 className="text-[clamp(20px,1.8vw,27px)]">
                  {option.title}
                </h3>
                <p className="my-2.5 leading-relaxed text-[#495d50]">
                  {option.text}
                </p>
              </article>
            ))}
          </div>
        </EditorialSection>

        <EditorialAside id="depois-da-contribuicao" title={after.title}>
          <p className="max-w-[660px] text-[clamp(16px,1.4vw,20px)] leading-relaxed text-[#e2eadd]">
            {after.text}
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
            idPrefix="parceria"
            submitLabel={form.submit}
            successMessage={form.success}
            messages={{ required: ui.required, invalidEmail: ui.invalidEmail }}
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
