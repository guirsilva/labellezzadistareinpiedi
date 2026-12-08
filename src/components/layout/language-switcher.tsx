"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, type Locale, pageKeyFromPathname } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Italiano (idioma principal) à esquerda: IT/PT. */
const displayOrder: Locale[] = ["it", "pt"];

type LanguageSwitcherProps = {
  current: Locale;
  groupLabel: string;
  shortLabels: Record<Locale, string>;
  fullNames: Record<Locale, string>;
  className?: string;
};

/** Seletor IT/PT: troca o idioma mantendo a mesma página. */
export function LanguageSwitcher({
  current,
  groupLabel,
  shortLabels,
  fullNames,
  className,
}: LanguageSwitcherProps) {
  const pageKey = pageKeyFromPathname(usePathname()) ?? "home";

  return (
    <nav
      aria-label={groupLabel}
      className={cn(
        "flex items-center rounded-full bg-[#e7e8dc] p-[3px]",
        className,
      )}
    >
      {displayOrder.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={href(locale, pageKey)}
            replace
            scroll={false}
            hrefLang={locale}
            lang={locale}
            aria-label={fullNames[locale]}
            aria-current={active ? "true" : undefined}
            className={cn(
              "flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs font-semibold transition-colors sm:h-9 sm:min-w-10 sm:text-[13px]",
              active
                ? "bg-[#255640] text-white"
                : "text-[#395246] hover:bg-white/60",
            )}
          >
            {shortLabels[locale]}
          </Link>
        );
      })}
    </nav>
  );
}
