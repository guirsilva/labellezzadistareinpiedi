/**
 * Quebra um título/frase de destaque em orações (após ponto, vírgula, etc.)
 * e mantém cada oração como um bloco: a linha só quebra *entre* orações,
 * e uma oração longa demais quebra por dentro de forma balanceada.
 * O texto continua exatamente o mesmo — só a quebra de linha muda.
 */
export function Phrases({ text }: { text: string }) {
  const parts = text.split(/(?<=[.,;:!?])\s+/);
  if (parts.length < 2) return <>{text}</>;
  return (
    <>
      {parts.map((part, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: partes fixas de um texto estático
        <span key={index}>
          {index > 0 ? " " : null}
          <span className="inline-block text-balance">{part}</span>
        </span>
      ))}
    </>
  );
}
