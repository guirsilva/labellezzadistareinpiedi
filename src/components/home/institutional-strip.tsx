import { InfoPopover } from "@/components/shared/info-popover";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

type InstitutionalStripProps = {
  strip: Dictionary["home"]["institutional"];
  className?: string;
};

/**
 * Faixa institucional sobre a base do Hero, em azul profundo.
 * Só "RUNTS" é sublinhado: abre a explicação ao passar o mouse ou tocar.
 */
export function InstitutionalStrip({
  strip,
  className,
}: InstitutionalStripProps) {
  const items = [
    <span key="foundation">{strip.foundation}</span>,
    <span key="runts">
      {strip.registeredPrefix}{" "}
      <InfoPopover
        term={strip.runts}
        content={strip.runtsTooltip}
        className="decoration-navy/60 hover:decoration-navy"
      />
    </span>,
    <span key="seat">{strip.seat}</span>,
    <span key="operation">{strip.operation}</span>,
  ];

  return (
    <div className={cn("opening-registry", className)}>
      {/*
       * mobile: só "Fundação Italiana ETS" (na margem esquerda da página) e
       * "Inscrita no RUNTS" (na margem direita), numa linha simétrica e centralizada.
       */}
      <ul className="flex items-center justify-between gap-x-4 px-[6%] py-3.5 text-[12.5px] font-medium text-navy md:min-h-[58px] md:justify-center md:gap-x-0 md:px-6 md:py-0 md:text-sm">
        {items.map((item, index) => (
          <li
            key={item.key}
            className={cn(
              "items-center",
              index < 2 ? "flex" : "hidden md:flex",
            )}
          >
            {index > 0 ? (
              <span
                aria-hidden="true"
                className="mx-[clamp(16px,2.2vw,32px)] hidden size-[5px] shrink-0 rounded-full bg-gold md:inline-block"
              />
            ) : null}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
