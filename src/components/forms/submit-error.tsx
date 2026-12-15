/** Aviso de falha no envio; os dados preenchidos continuam no formulário. */
export function SubmitError({ message }: { message: string }) {
  return (
    <p role="alert" className="text-sm font-medium text-destructive">
      {message}
    </p>
  );
}
