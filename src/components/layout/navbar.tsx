import Link from "next/link";
import { Suspense } from "react";
import { BrandLockup } from "@/components/shared/brand-lockup";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import { buildNavItems } from "./nav-items";
import { NavLinks } from "./nav-links";

type NavbarProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * Cabeçalho creme do novo layout.
 * Desktop: logo + links + PT/IT + Doar + Preciso de ajuda.
 * Abaixo de 1150px: os links vão para o menu; no celular "Preciso de ajuda" também.
 */
export function Navbar({ locale, dict }: NavbarProps) {
  const { nav, ui } = dict;
  const { regular, donate, help } = buildNavItems(locale, nav);

  return (
    <header className="relative z-20 border-b border-line bg-cream text-forest">
      <div className="mx-auto flex min-h-(--mast-h) w-full max-w-[1410px] items-center gap-2 px-4 max-[359px]:gap-1 max-[359px]:px-3 sm:w-[94%] sm:gap-3.5 sm:px-0">
        <Link
          href={href(locale, "home")}
          className="mr-auto shrink-0 rounded-md transition-opacity hover:opacity-85"
        >
          <BrandLockup alt={ui.logoAlt} priority />
        </Link>

        <nav aria-label={ui.mainNav} className="hidden min-[1150px]:block">
          <Suspense fallback={null}>
            <NavLinks items={regular} />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2 max-[359px]:gap-1 min-[1150px]:ml-3">
          <Suspense fallback={null}>
            <LanguageSwitcher
              current={locale}
              groupLabel={ui.language}
              shortLabels={nav.languages}
              fullNames={ui.languageNames}
            />
          </Suspense>
          <Button
            asChild
            variant="forest"
            size="cta-sm"
            className="mast-donate h-9 px-3.5 sm:h-11 sm:px-5"
          >
            <Link href={donate.href}>{donate.label}</Link>
          </Button>
          <Button
            asChild
            variant="outline-forest"
            size="cta-sm"
            className="hidden h-11 border-[#647e6b] px-4 hover:border-forest sm:inline-flex"
          >
            <Link href={help.href}>{help.label}</Link>
          </Button>
          <Suspense fallback={null}>
            <MobileMenu
              items={regular}
              highlighted={[donate, help]}
              labels={{
                open: ui.openMenu,
                close: ui.closeMenu,
                title: ui.mainNav,
              }}
              className="min-[1150px]:hidden"
            />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
