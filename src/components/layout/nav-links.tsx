"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pageKeyFromPathname } from "@/i18n/config";
import { cn } from "@/lib/utils";
import type { NavItem } from "./nav-items";

type NavLinksProps = {
  items: NavItem[];
};

/** Links normais da navbar (desktop), com indicação da página atual. */
export function NavLinks({ items }: NavLinksProps) {
  const current = pageKeyFromPathname(usePathname());

  return (
    <ul className="flex items-center gap-[clamp(10px,1.2vw,22px)]">
      {items.map((item) => {
        const active = item.key === current;
        return (
          <li key={item.key}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "border-b border-transparent py-1.5 text-sm text-forest transition-colors hover:border-[#a48646]/60",
                active && "border-[#a48646]",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
