/*
 * Somente servidor: valida os dados recebidos e monta o e-mail de cada
 * formulário. Os rótulos vêm do dicionário, no idioma em que a pessoa preencheu.
 */
import {
  GUARDIAN,
  type HelpFormValues,
  initialValues,
  OTHER,
  type StepNumber,
  TOTAL_STEPS,
  validateStep,
  YES,
} from "@/components/help-form/state";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  ATTACHMENT_MAX_BYTES,
  type FormId,
  hasErrors,
  isAcceptedAttachment,
  isValidEmail,
} from "@/lib/forms";

type Option = { value: string; label: string };
type Row = { label: string; value: string };

export type FormEmail = {
  subject: string;
  replyTo: string;
  text: string;
  html: string;
  attachment: File | null;
};

/** Evita e-mails gigantes vindos de envios automáticos. */
const MAX_TEXT_LENGTH = 20_000;

function read(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string"
    ? value.trim().slice(0, MAX_TEXT_LENGTH)
    : "";
}

/** Rótulo da opção escolhida; vazio se o valor não existir na lista. */
function labelOf(options: readonly Option[], value: string): string {
  return options.find((option) => option.value === value)?.label ?? "";
}

/** Opções escolhidas em texto, com o conteúdo de "Outro" quando houver. */
function labelsOf(
  options: readonly Option[],
  values: readonly string[],
  other: string,
): string {
  return values
    .map((value) => {
      const label = labelOf(options, value);
      return label && value === OTHER ? `${label}: ${other}` : label;
    })
    .filter(Boolean)
    .join(", ");
}

/** `2026-12-15` → `15/12/2026`. */
function formatDate(value: string): string {
  return value.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$3/$2/$1");
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function compose(
  formName: string,
  name: string,
  replyTo: string,
  rows: readonly Row[],
  attachment: File | null = null,
): FormEmail {
  const filled = rows.filter((row) => row.value !== "");
  return {
    subject: `${formName} — ${name.replace(/\s+/g, " ").slice(0, 120)}`,
    replyTo,
    text: filled.map((row) => `${row.label}\n${row.value}`).join("\n\n"),
    html: `<div style="font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5;color:#173f34"><h1 style="font-size:20px">${escapeHtml(formName)}</h1>${filled
      .map(
        (row) =>
          `<p style="margin:0 0 16px"><strong>${escapeHtml(row.label)}</strong><br>${escapeHtml(row.value).replace(/\r?\n/g, "<br>")}</p>`,
      )
      .join("")}</div>`,
    attachment,
  };
}

function contactEmail(data: FormData, dict: Dictionary): FormEmail | null {
  const { fields, subjects } = dict.contact;
  const name = read(data, "name");
  const email = read(data, "email");
  const rows: Row[] = [
    { label: fields.name, value: name },
    { label: fields.email, value: email },
    { label: fields.phone, value: read(data, "phone") },
    { label: fields.country, value: read(data, "country") },
    { label: fields.subject, value: labelOf(subjects, read(data, "subject")) },
    { label: fields.message, value: read(data, "message") },
  ];
  if (rows.some((row) => row.value === "") || !isValidEmail(email)) return null;
  return compose(dict.nav.contact, name, email, rows);
}

function partnersEmail(data: FormData, dict: Dictionary): FormEmail | null {
  const { fields, contributionOptions } = dict.partners.form;
  const name = read(data, "name");
  const email = read(data, "email");
  const rows: Row[] = [
    { label: fields.name, value: name },
    { label: fields.company, value: read(data, "company") },
    { label: fields.role, value: read(data, "role") },
    { label: fields.email, value: email },
    { label: fields.phone, value: read(data, "phone") },
    { label: fields.country, value: read(data, "country") },
    {
      label: fields.contribution,
      value: labelOf(contributionOptions, read(data, "contribution")),
    },
    { label: fields.idea, value: read(data, "idea") },
  ];
  if (rows.some((row) => row.value === "") || !isValidEmail(email)) return null;
  return compose(dict.nav.partners, name, email, rows);
}

function receiptEmail(data: FormData, dict: Dictionary): FormEmail | null {
  const { after, receiptForm } = dict.donate.italy;
  const { fields } = receiptForm;
  const firstName = read(data, "firstName");
  const lastName = read(data, "lastName");
  const email = read(data, "email");
  const rows: Row[] = [
    { label: fields.firstName, value: firstName },
    { label: fields.lastName, value: lastName },
    {
      label: fields.fiscalCode,
      value: read(data, "fiscalCode").toUpperCase(),
    },
    { label: fields.email, value: email },
    { label: fields.amount, value: read(data, "amount") },
    { label: fields.date, value: formatDate(read(data, "date")) },
  ];
  if (rows.some((row) => row.value === "") || !isValidEmail(email)) return null;

  // sem arquivo escolhido, o navegador manda um arquivo vazio
  const file = data.get("attachment");
  const attachment = file instanceof File && file.size > 0 ? file : null;
  if (
    attachment &&
    (attachment.size > ATTACHMENT_MAX_BYTES ||
      !isAcceptedAttachment(attachment))
  ) {
    return null;
  }
  return compose(
    after.cta,
    `${firstName} ${lastName}`,
    email,
    rows,
    attachment,
  );
}

function helpEmail(data: FormData, dict: Dictionary): FormEmail | null {
  const v: HelpFormValues = { ...initialValues };
  for (const key of Object.keys(initialValues) as (keyof HelpFormValues)[]) {
    if (key === "limbs" || key === "levels" || key === "needs") {
      v[key] = data
        .getAll(key)
        .filter((item): item is string => typeof item === "string");
    } else {
      v[key] = read(data, key);
    }
  }

  for (let step = 1; step <= TOTAL_STEPS; step++) {
    if (hasErrors(validateStep(step as StepNumber, v, dict.ui))) return null;
  }

  const { step1, step2, step3, step4, step5 } = dict.help;
  // Campos condicionais só entram quando a resposta que os abre foi escolhida.
  const rows: Row[] = [
    { label: step1.fullName, value: v.fullName },
    { label: step1.birthDate, value: formatDate(v.birthDate) },
    { label: step1.city, value: v.city },
    { label: step1.state, value: v.state },
    { label: step1.phone, value: v.phone },
    { label: step1.email, value: v.email },
    {
      label: step1.filledBy,
      value: labelOf(step1.filledByOptions, v.filledBy),
    },
    {
      label: step1.guardianName,
      value: v.filledBy === GUARDIAN ? v.guardianName : "",
    },
    {
      label: step2.limbs,
      value: labelsOf(step2.limbOptions, v.limbs, v.limbsOther),
    },
    {
      label: step2.level,
      value: labelsOf(step2.levelOptions, v.levels, v.levelsOther),
    },
    { label: step2.when, value: formatDate(v.when) },
    { label: step2.story, value: v.story },
    {
      label: step3.usesProsthesis,
      value: labelOf(step3.yesNoOptions, v.usesProsthesis),
    },
    {
      label: step3.fits,
      value: v.usesProsthesis === YES ? labelOf(step3.fitsOptions, v.fits) : "",
    },
    { label: step3.rehab, value: labelOf(step3.yesNoOptions, v.rehab) },
    { label: step3.followed, value: labelOf(step3.yesNoOptions, v.followed) },
    {
      label: step3.followedBy,
      value: v.followed === YES ? v.followedBy : "",
    },
    {
      label: step4.needs,
      value: labelsOf(step4.needOptions, v.needs, v.needsOther),
    },
    { label: step4.details, value: v.details },
    {
      label: step5.source,
      value: labelsOf(step5.sourceOptions, [v.source], v.sourceOther),
    },
    { label: step5.instagram, value: v.instagram },
    { label: step5.extra, value: v.extra },
  ];
  return compose(dict.nav.help, v.fullName, v.email, rows);
}

const builders: Record<
  FormId,
  (data: FormData, dict: Dictionary) => FormEmail | null
> = {
  contact: contactEmail,
  partners: partnersEmail,
  receipt: receiptEmail,
  help: helpEmail,
};

/** Monta o e-mail do formulário; `null` quando os dados são inválidos. */
export function buildFormEmail(
  data: FormData,
  dict: Dictionary,
): FormEmail | null {
  const form = read(data, "form");
  return Object.hasOwn(builders, form)
    ? builders[form as FormId](data, dict)
    : null;
}
