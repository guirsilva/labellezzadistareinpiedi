import { SimpleForm } from "@/components/forms/simple-form";
import { PageIntro, pageWidth } from "@/components/shared/editorial";
import { Reveal } from "@/components/shared/reveal";
import { getDictionary, resolveLocale } from "@/i18n/dictionaries";
import { buildPageMetadata, type LangParams } from "@/i18n/metadata";

export function generateMetadata({ params }: LangParams) {
  return buildPageMetadata(params, "contact");
}

export default async function ContactPage({ params }: LangParams) {
  const { contact, ui } = getDictionary(await resolveLocale(params));
  const { fields } = contact;

  return (
    <div
      className={`${pageWidth} pt-[34px] pb-16 min-[721px]:pt-[clamp(46px,6vw,92px)]`}
    >
      <PageIntro {...contact.intro} />

      <Reveal className="mt-[clamp(38px,5vw,64px)] flex max-w-[850px] flex-col gap-5">
        <h2 className="text-xl font-bold tracking-[-0.03em] min-[721px]:font-medium">
          {contact.formTitle}
        </h2>
        <SimpleForm
          form="contact"
          idPrefix="contato"
          submitLabel={contact.submit}
          successMessage={contact.success}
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
              label: fields.name,
              autoComplete: "name",
            },
            {
              kind: "text",
              name: "email",
              label: fields.email,
              type: "email",
              autoComplete: "email",
              half: true,
            },
            {
              kind: "text",
              name: "phone",
              label: fields.phone,
              type: "tel",
              autoComplete: "tel",
              half: true,
            },
            {
              kind: "text",
              name: "country",
              label: fields.country,
              autoComplete: "country-name",
            },
            {
              kind: "radio",
              name: "subject",
              label: fields.subject,
              options: contact.subjects,
            },
            { kind: "textarea", name: "message", label: fields.message },
          ]}
        />
      </Reveal>
    </div>
  );
}
