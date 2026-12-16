"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { ConsentCheckbox } from "@/components/forms/consent-checkbox";
import { SubmitError } from "@/components/forms/submit-error";
import { SuccessMessage } from "@/components/forms/success-message";
import { useFormSubmit } from "@/components/forms/use-form-submit";
import { Prose } from "@/components/shared/prose";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Dictionary } from "@/i18n/dictionaries";
import { format } from "@/lib/format";
import {
  type FieldErrors,
  focusFirstError,
  hasErrors,
  withoutError,
} from "@/lib/forms";
import {
  type HelpFormValues,
  initialValues,
  type StepNumber,
  TOTAL_STEPS,
  validateStep,
} from "./state";
import { type SetField, StepFields } from "./step-fields";

type HelpFormProps = {
  texts: Dictionary["help"];
  ui: Pick<
    Dictionary["ui"],
    | "next"
    | "previousStep"
    | "required"
    | "invalidEmail"
    | "selectAtLeastOne"
    | "otherPlaceholder"
    | "optional"
    | "sending"
    | "sendError"
  >;
};

type Mode = "intro" | "form" | "sent";

/** Negrito dos textos de abertura (como na prévia). */
const helpStrong = "font-[650] text-[#173f34]";

function scrollIntoViewRespectingMotion(element: HTMLElement | null) {
  if (!element) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
}

/**
 * Formulário "Preciso de ajuda": introdução → 5 etapas (uma por vez) → confirmação.
 * As respostas são enviadas por e-mail à Fundação.
 */
export function HelpForm({ texts, ui }: HelpFormProps) {
  const [mode, setMode] = useState<Mode>("intro");
  const [step, setStep] = useState<StepNumber>(1);
  const [values, setValues] = useState<HelpFormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [consent, setConsent] = useState(false);
  const { status, submit } = useFormSubmit("help");

  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const shouldFocus = useRef(false);

  // Após trocar de etapa/tela: rola para o topo e leva o foco ao título.
  // biome-ignore lint/correctness/useExhaustiveDependencies: roda a cada troca de etapa ou tela
  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    scrollIntoViewRespectingMotion(rootRef.current);
    headingRef.current?.focus({ preventScroll: true });
  }, [mode, step]);

  const goTo = (nextMode: Mode, nextStep: StepNumber = step) => {
    shouldFocus.current = true;
    setErrors({});
    setMode(nextMode);
    setStep(nextStep);
  };

  const setField: SetField = (key, value) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => withoutError(current, key));
  };

  const validateCurrent = (): boolean => {
    const nextErrors = validateStep(step, values, ui);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      // espera o React pintar as mensagens antes de focar
      requestAnimationFrame(() => {
        if (formRef.current) focusFirstError(formRef.current, nextErrors);
      });
      return false;
    }
    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateCurrent()) return;
    if (step < TOTAL_STEPS) {
      goTo("form", (step + 1) as StepNumber);
      return;
    }
    if (!consent) return;
    const data = new FormData();
    for (const [key, value] of Object.entries(values)) {
      for (const item of [value].flat()) data.append(key, item);
    }
    if (await submit(data)) goTo("sent");
  };

  const handleBack = () => {
    if (step === 1) goTo("intro", 1);
    else goTo("form", (step - 1) as StepNumber);
  };

  const stepTitles = [
    texts.step1.title,
    texts.step2.title,
    texts.step3.title,
    texts.step4.title,
    texts.step5.title,
  ];

  return (
    <div ref={rootRef} className="scroll-mt-24">
      {mode === "intro" ? (
        <div className="flex animate-in flex-col gap-10 duration-500 fade-in">
          <div className="flex flex-col gap-6">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="max-w-[16ch] text-[clamp(34px,8.6vw,44px)] leading-[1.07] tracking-[-0.066em] min-[721px]:text-[clamp(2.8rem,5.7vw,5.5rem)] min-[721px]:leading-[1.01] text-forest outline-none"
            >
              {texts.intro.title}
            </h1>
            {/* texto da prévia: blocos mais estreitos, negritos em 650 */}
            <Prose
              paragraphs={texts.intro.paragraphs}
              size="lg"
              strongClassName={helpStrong}
              className="max-w-[712px] gap-[0.8rem] text-base text-forest/85 max-[720px]:leading-[1.55] sm:text-base min-[45.0625rem]:text-xl"
            />
          </div>
          <div className="relative overflow-hidden rounded-[14px] border border-border bg-card p-[18px] min-[721px]:rounded-3xl min-[721px]:p-8">
            <span
              aria-hidden="true"
              className="absolute top-0 left-6 h-1 w-14 bg-gold sm:left-8"
            />
            <h2 className="font-heading text-2xl text-forest sm:text-3xl">
              {texts.before.title}
            </h2>
            <Prose
              paragraphs={texts.before.paragraphs}
              strongClassName={helpStrong}
              className="mt-4 max-w-[76ch] gap-3 text-left text-forest/85 sm:text-base min-[45.0625rem]:text-[1.0625rem] min-[721px]:[&_p]:leading-[1.65] min-[721px]:[&_p]:[text-wrap:wrap] max-[720px]:[&_p]:leading-[1.55]"
            />
          </div>
          <Button
            type="button"
            variant="forest"
            size="cta"
            onClick={() => goTo("form", 1)}
            className="w-full sm:w-auto sm:self-start"
          >
            {texts.start}
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Button>
        </div>
      ) : null}

      {mode === "form" ? (
        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          className="rounded-[14px] border border-border bg-card p-5 shadow-sm shadow-forest/5 min-[721px]:rounded-3xl sm:p-8"
        >
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleBack}
              disabled={status === "sending"}
              aria-label={ui.previousStep}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <ArrowLeftIcon aria-hidden="true" className="size-5" />
            </button>
            <div className="flex flex-1 flex-col gap-2">
              <p className="font-label text-sm font-bold tracking-[0.16em] text-navy uppercase">
                {format(texts.progress, { current: step, total: TOTAL_STEPS })}
              </p>
              <Progress
                value={(step / TOTAL_STEPS) * 100}
                aria-label={format(texts.progress, {
                  current: step,
                  total: TOTAL_STEPS,
                })}
                className="h-1.5 bg-sand [&_[data-slot=progress-indicator]]:bg-sage [&_[data-slot=progress-indicator]]:duration-500"
              />
            </div>
          </div>

          <div
            key={step}
            className="mt-8 flex animate-in flex-col gap-7 duration-500 fade-in slide-in-from-right-4"
          >
            <div className="flex flex-col gap-2">
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-heading text-2xl leading-snug text-forest outline-none sm:text-3xl"
              >
                {stepTitles[step - 1]}
              </h1>
              {step === 1 ? (
                <p className="font-label text-sm font-semibold tracking-wide text-forest/70">
                  {texts.step1.subtitle}
                </p>
              ) : null}
            </div>

            <StepFields
              step={step}
              values={values}
              errors={errors}
              setField={setField}
              texts={texts}
              ui={ui}
            />

            {step === TOTAL_STEPS ? (
              <ConsentCheckbox
                id="ajuda-consent"
                text={texts.step5.consent}
                checked={consent}
                onCheckedChange={setConsent}
              />
            ) : null}
          </div>

          <div className="mt-10 flex flex-col items-end gap-3">
            {step === TOTAL_STEPS && status === "error" ? (
              <SubmitError message={ui.sendError} />
            ) : null}
            {step < TOTAL_STEPS ? (
              <Button
                type="submit"
                variant="forest"
                size="cta"
                className="w-full sm:w-auto"
              >
                {ui.next}
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </Button>
            ) : (
              <Button
                type="submit"
                variant="forest"
                size="cta"
                disabled={!consent || status === "sending"}
                className="w-full sm:w-auto"
              >
                {status === "sending" ? ui.sending : texts.submit}
              </Button>
            )}
          </div>
        </form>
      ) : null}

      {mode === "sent" ? (
        <SuccessMessage
          title={texts.success.title}
          paragraphs={texts.success.paragraphs}
        />
      ) : null}
    </div>
  );
}
