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
      <ul className="grid grid-cols-2 items-center gap-x-2 gap-y-1.5 px-2 py-3 text-center text-xs leading-[1.4] text-[#435b4d] min-[721px]:flex min-[721px]:min-h-[58px] min-[721px]:justify-center min-[721px]:gap-0 min-[721px]:px-6 min-[721px]:py-0 min-[721px]:text-sm min-[721px]:font-medium min-[721px]:text-navy">
        {items.map((item, index) => (
          <li key={item.key} className="flex items-center justify-center">
            {index > 0 ? (
              <span
                aria-hidden="true"
                className="mx-[clamp(16px,2.2vw,32px)] hidden size-[5px] shrink-0 rounded-full bg-gold min-[721px]:inline-block"
              />
            ) : null}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
