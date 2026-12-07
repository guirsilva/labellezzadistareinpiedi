import { Fragment } from "react";

type MarkupProps = {
  text: string;
  strongClassName?: string;
  emClassName?: string;
};

/**
 * Converte `**trecho**` em <strong> e `*trecho*` em <em>.
 * Quebras `\n` viram <br /> (títulos com quebra definida no layout).
 */
export function Markup({ text, strongClassName, emClassName }: MarkupProps) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, lineIndex) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: linhas fixas de um texto estático
        <Fragment key={lineIndex}>
          {lineIndex > 0 ? <br /> : null}
          {line
            .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
            .filter(Boolean)
            .map((part, index) => {
              const key = `${index}-${part}`;
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={key} className={strongClassName}>
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              if (part.startsWith("*") && part.endsWith("*")) {
                return (
                  <em key={key} className={emClassName}>
                    {part.slice(1, -1)}
                  </em>
                );
              }
              return <Fragment key={key}>{part}</Fragment>;
            })}
        </Fragment>
      ))}
    </>
  );
}
