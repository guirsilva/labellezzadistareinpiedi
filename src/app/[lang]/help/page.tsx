import { HelpForm } from "@/components/help-form/help-form";
import { pageWidth } from "@/components/shared/editorial";
import { getDictionary, resolveLocale } from "@/i18n/dictionaries";
import { buildPageMetadata, type LangParams } from "@/i18n/metadata";

export function generateMetadata({ params }: LangParams) {
  return buildPageMetadata(params, "help");
}

export default async function HelpPage({ params }: LangParams) {
  const { help, ui } = getDictionary(await resolveLocale(params));

  return (
    <section className="min-h-[70vh] bg-[linear-gradient(120deg,#f7f5ed_48%,#edf0e5)] py-9 min-[721px]:py-[clamp(45px,5vw,75px)]">
      <div className={`${pageWidth} [&>*]:max-w-[850px]`}>
        <HelpForm
          texts={help}
          ui={{
            next: ui.next,
            previousStep: ui.previousStep,
            required: ui.required,
            invalidEmail: ui.invalidEmail,
            selectAtLeastOne: ui.selectAtLeastOne,
            otherPlaceholder: ui.otherPlaceholder,
            optional: ui.optional,
            sending: ui.sending,
            sendError: ui.sendError,
          }}
        />
      </div>
    </section>
  );
}
