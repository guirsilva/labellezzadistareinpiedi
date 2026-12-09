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
      {/* mobile: os quatro itens em grade 2 × 2, centralizados */}
      <ul className="grid grid-cols-[minmax(max-content,1fr)_minmax(0,1fr)] items-center gap-x-2 gap-y-1.5 px-2 py-3 text-center text-xs leading-[1.4] text-[#435b4d] max-[320px]:gap-x-1 max-[320px]:px-[5px] md:flex md:min-h-[58px] md:justify-center md:gap-0 md:px-6 md:py-0 md:text-sm md:font-medium md:text-navy">
        {items.map((item, index) => (
          <li
            key={item.key}
            className="flex items-center justify-center first:whitespace-nowrap"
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
