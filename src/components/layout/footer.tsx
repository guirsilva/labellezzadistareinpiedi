import { MailIcon } from "lucide-react";
import Link from "next/link";
import type { SVGProps } from "react";
import { BrandLockup } from "@/components/shared/brand-lockup";
import { InertLink } from "@/components/shared/inert-link";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { FooterReveal } from "./footer-reveal";

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

/** Ícone do Instagram (o lucide não traz mais ícones de marcas). */
function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function Footer({ locale, dict }: FooterProps) {
  const { footer, ui } = dict;
  const instagramHref = `https://www.instagram.com/${footer.instagram.replace(/^@/, "")}/`;

  const contactClass =
    "group flex items-start gap-2.5 text-cream/85 no-underline transition-colors hover:text-gold";
  const navClass =
    "text-sm font-semibold tracking-wide uppercase transition-colors hover:text-gold";

  return (
    <FooterReveal className="bg-forest-deep text-cream">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_auto] md:py-20">
        <div className="flex flex-col gap-5">
          <BrandLockup alt={ui.logoAlt} tone="dark" />
          <p className="text-[13px] leading-relaxed text-[#d1dbce]">
            {footer.name}
            <br />
            {footer.addressLine}
            <br />
            {footer.fiscalCodeShort}
          </p>
        </div>

        <ul className="flex flex-col gap-3">
          <li>
            <a
              href={`mailto:${footer.email}`}
              aria-label={`${footer.emailAria}: ${footer.email}`}
              className={contactClass}
            >
              <MailIcon
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-gold"
              />
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {footer.email}
              </span>
            </a>
          </li>
          <li>
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${footer.instagramAria}: ${footer.instagram}`}
              className={contactClass}
            >
              <InstagramIcon className="mt-1 size-4 shrink-0 text-gold" />
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {footer.instagram}
              </span>
            </a>
          </li>
        </ul>

        <ul className="flex flex-col items-start gap-3">
          <li>
            <Link href={href(locale, "transparency")} className={navClass}>
              {footer.transparency}
            </Link>
          </li>
          <li>
            <Link href={href(locale, "help")} className={navClass}>
              {footer.help}
            </Link>
          </li>
          <li>
            <InertLink className={`${navClass} no-underline`}>
              {footer.privacy}
            </InertLink>
          </li>
          <li className="mt-2">
            <Button asChild variant="gold-outline" size="cta-sm">
              <Link href={href(locale, "donate")}>{footer.donate}</Link>
            </Button>
          </li>
        </ul>
      </div>
      <div aria-hidden="true" className="h-1 bg-gold/80" />
    </FooterReveal>
  );
}
