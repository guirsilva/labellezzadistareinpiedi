import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { locales } from "@/i18n/config";
import { getDictionary, resolveLocale } from "@/i18n/dictionaries";
import type { LangParams } from "@/i18n/metadata";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LangParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { meta } = getDictionary(locale);
  return {
    title: { default: meta.siteName, template: `%s · ${meta.siteName}` },
    description: meta.description,
    // favicon: src/app/favicon.ico (convenção do Next); no mobile (até
    // 720 px) valem os ícones da prévia oficial
    icons: {
      apple: [
        { url: "/images/logo.png", media: "(min-width: 721px)" },
        {
          url: "/icons/icone-180.png",
          sizes: "180x180",
          type: "image/png",
          media: "(max-width: 720px)",
        },
      ],
      other: [
        {
          rel: "icon",
          url: "/icons/mobile-icon.ico",
          media: "(max-width: 720px)",
        },
      ],
    },
  };
}

type LocaleLayoutProps = LangParams & { children: ReactNode };

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <TooltipProvider delayDuration={150}>
          <Navbar locale={locale} dict={dict} />
          {/* z-10 + fundo próprio: o conteúdo passa por cima do rodapé (ver FooterReveal) */}
          <main
            id="conteudo"
            className="relative z-10 flex-1 bg-background min-[1025px]:shadow-[0_28px_40px_-24px_rgb(16_62_50/0.45)]"
          >
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
          <Toaster position="bottom-center" />
        </TooltipProvider>
      </body>
    </html>
  );
}
