"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  type FieldErrors,
  type FieldRule,
  type FormId,
  focusFirstError,
  hasErrors,
  type ValidationMessages,
  validateFields,
  withoutError,
} from "@/lib/forms";
import { cn } from "@/lib/utils";
import { type ChoiceOption, RadioField } from "./radio-field";
import { SubmitError } from "./submit-error";
import { SuccessMessage } from "./success-message";
import { TextAreaField } from "./text-area-field";
import { TextField } from "./text-field";
import { useFormSubmit } from "./use-form-submit";

export type SimpleFieldSpec =
  | {
      kind: "text";
      name: string;
      label: string;
      type?: "text" | "email" | "tel";
      autoComplete?: string;
      /** Ocupa meia largura a partir de `sm`. */
      half?: boolean;
    }
  | { kind: "textarea"; name: string; label: string }
  | {
      kind: "radio";
      name: string;
      label: string;
      options: readonly ChoiceOption[];
    };

type SimpleFormProps = {
  form: FormId;
  idPrefix: string;
  fields: readonly SimpleFieldSpec[];
  submitLabel: string;
  successMessage: string;
  messages: ValidationMessages & { sending: string; sendError: string };
  className?: string;
};

/**
 * Formulário simples (Contato, Parceiros): todos os campos obrigatórios,
 * envio por e-mail e mensagem de confirmação no lugar dos campos.
 */
export function SimpleForm({
  form: formId,
  idPrefix,
  fields,
  submitLabel,
  successMessage,
  messages,
  className,
}: SimpleFormProps) {
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const { status, submit } = useFormSubmit(formId);

  if (status === "sent")
    return <SuccessMessage title={successMessage} className={className} />;

  const rules: FieldRule[] = fields
    .filter((field) => field.kind !== "radio")
    .map((field) => ({
      name: field.name,
      required: true,
      email: field.kind === "text" && field.type === "email",
    }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = validateFields(data, rules, messages);
    for (const field of fields) {
      if (field.kind === "radio" && !choices[field.name]) {
        nextErrors[field.name] = messages.required;
      }
    }
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      focusFirstError(form, nextErrors);
      return;
    }
    for (const [name, value] of Object.entries(choices)) data.set(name, value);
    void submit(data);
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      onInput={(event) => {
        const name = (event.target as HTMLInputElement).name;
        if (name) setErrors((current) => withoutError(current, name));
      }}
      className={cn(
        "grid gap-6 rounded-[14px] border border-border bg-card p-5 min-[721px]:rounded-3xl shadow-sm shadow-forest/5 sm:grid-cols-2 sm:p-8",
        className,
      )}
    >
      {fields.map((field) => {
        switch (field.kind) {
          case "text":
            return (
              <TextField
                key={field.name}
                idPrefix={idPrefix}
                name={field.name}
                label={field.label}
                type={field.type ?? "text"}
                autoComplete={field.autoComplete}
                inputMode={
                  field.type === "email"
                    ? "email"
                    : field.type === "tel"
                      ? "tel"
                      : undefined
                }
                error={errors[field.name]}
                className={field.half ? undefined : "sm:col-span-2"}
              />
            );
          case "textarea":
            return (
              <TextAreaField
                key={field.name}
                idPrefix={idPrefix}
                name={field.name}
                label={field.label}
                error={errors[field.name]}
                className="sm:col-span-2"
              />
            );
          case "radio":
            return (
              <RadioField
                key={field.name}
                idPrefix={idPrefix}
                name={field.name}
                label={field.label}
                options={field.options}
                value={choices[field.name] ?? ""}
                onValueChange={(value) => {
                  setChoices((current) => ({
                    ...current,
                    [field.name]: value,
                  }));
                  setErrors((current) => withoutError(current, field.name));
                }}
                error={errors[field.name]}
                className="sm:col-span-2"
              />
            );
          default:
            return null;
        }
      })}
      <div className="flex flex-col items-start gap-3 sm:col-span-2">
        {status === "error" ? (
          <SubmitError message={messages.sendError} />
        ) : null}
        <Button
          type="submit"
          disabled={status === "sending"}
          variant="forest"
          size="cta"
          className="w-full sm:w-auto"
        >
          {status === "sending" ? messages.sending : submitLabel}
        </Button>
      </div>
    </form>
  );
}
