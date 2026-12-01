import { Phrases } from "@/components/shared/phrases";
import { Prose } from "@/components/shared/prose";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Dictionary } from "@/i18n/dictionaries";
import { ItalyBrazilRoute } from "./italy-brazil-route";

type ItalyBrazilProps = {
  content: Dictionary["home"]["italyBrazil"];
};

export function ItalyBrazil({ content }: ItalyBrazilProps) {
  return (
    <Section tone="forest" width="wide" aria-labelledby="italia-brasil">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="flex flex-col gap-8">
          <SectionHeading
            id="italia-brasil"
            title={content.title}
            tone="dark"
          />
          <p className="font-heading text-2xl leading-snug text-gold italic sm:text-3xl">
            <Phrases text={content.lead} />
          </p>
          <ItalyBrazilRoute className="max-w-lg" />
        </Reveal>
        <Reveal delay={120}>
          <Prose
            paragraphs={content.paragraphs}
            size="lg"
            className="text-cream/85 [&>p:first-child]:text-cream"
          />
        </Reveal>
      </div>
    </Section>
  );
}
