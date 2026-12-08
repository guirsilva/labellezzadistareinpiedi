import { CalendarDaysIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { errorId, FieldShell, inputClass } from "./field-shell";

type DateFieldProps = {
  name: string;
  label: string;
  error?: string;
  optionalLabel?: string;
  /** Prefixo para gerar ids únicos quando há mais de um formulário na página. */
  idPrefix?: string;
  className?: string;
} & Omit<ComponentProps<"input">, "name" | "id" | "className" | "type">;

/**
 * Campo de data. No desktop é o campo tradicional; no mobile vira um cartão
 * minimalista com ícone de calendário: o campo nativo perde a largura mínima
 * própria (que o fazia vazar da caixa) e o toque em qualquer ponto abre o
 * seletor de data do sistema.
 */
const mobileDate = cn(
  // sem a aparência nativa (no iOS ela impõe largura mínima e centraliza)
  "max-sm:block max-sm:max-w-full max-sm:appearance-none",
  "max-sm:h-14 max-sm:rounded-2xl max-sm:border-[#d9ddcf] max-sm:bg-[#f7f5ed] max-sm:pr-14 max-sm:pl-4 max-sm:text-left max-sm:font-medium max-sm:text-forest max-sm:shadow-none",
  "max-sm:[&::-webkit-date-and-time-value]:text-left",
  // data escolhida no meio da altura: sem as margens/paddings internos do
  // navegador e com a altura da linha igual à do campo (56 px − bordas)
  "max-sm:py-0 max-sm:leading-[54px]",
  "max-sm:[&::-webkit-date-and-time-value]:m-0 max-sm:[&::-webkit-date-and-time-value]:leading-[54px]",
  "max-sm:[&::-webkit-datetime-edit]:p-0 max-sm:[&::-webkit-datetime-edit]:leading-[54px]",
  "max-sm:[&::-webkit-datetime-edit-fields-wrapper]:p-0",
  // o ícone nativo cobre o campo todo, invisível: tocar em qualquer lugar abre o seletor
  "max-sm:[&::-webkit-calendar-picker-indicator]:absolute max-sm:[&::-webkit-calendar-picker-indicator]:inset-0 max-sm:[&::-webkit-calendar-picker-indicator]:h-full max-sm:[&::-webkit-calendar-picker-indicator]:w-full max-sm:[&::-webkit-calendar-picker-indicator]:cursor-pointer max-sm:[&::-webkit-calendar-picker-indicator]:opacity-0",
);

export function DateField({
  name,
  label,
  error,
  optionalLabel,
  idPrefix = "f",
  className,
  ...inputProps
}: DateFieldProps) {
  const id = `${idPrefix}-${name}`;
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      optionalLabel={optionalLabel}
      className={className}
    >
      <div className="relative min-w-0">
        <Input
          id={id}
          name={name}
          type="date"
          data-field={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId(id) : undefined}
          aria-required={optionalLabel ? undefined : true}
          className={cn(inputClass, "relative", mobileDate)}
          {...inputProps}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-2.5 flex size-9 -translate-y-1/2 items-center justify-center rounded-xl bg-forest-deep text-cream sm:hidden"
        >
          <CalendarDaysIcon className="size-[18px]" />
        </span>
      </div>
    </FieldShell>
  );
}
