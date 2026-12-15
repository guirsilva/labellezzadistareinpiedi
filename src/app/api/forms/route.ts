import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Resend } from "resend";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildFormEmail } from "@/lib/form-email";

const TO = "info@labellezzadistareinpiedi.org";
/** O domínio do remetente precisa estar verificado no Resend. */
const FROM = "Site La Bellezza <site@labellezzadistareinpiedi.org>";

/** Em produção vem dos secrets do Worker; no `next dev`, do `.dev.vars`. */
async function getApiKey(): Promise<string | undefined> {
  if (process.env.RESEND_API_KEY) return process.env.RESEND_API_KEY;
  const { env } = await getCloudflareContext({ async: true });
  return (env as { RESEND_API_KEY?: string }).RESEND_API_KEY;
}

/** Recebe todos os formulários do site e envia os dados por e-mail (Resend). */
export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const lang = data.get("locale");
  const locale =
    typeof lang === "string" && isLocale(lang) ? lang : defaultLocale;
  const email = buildFormEmail(data, getDictionary(locale));
  if (!email) return Response.json({ ok: false }, { status: 400 });

  try {
    const apiKey = await getApiKey();
    if (!apiKey) throw new Error("RESEND_API_KEY não configurada");

    const { attachment, ...message } = email;
    const { error } = await new Resend(apiKey).emails.send({
      ...message,
      from: FROM,
      to: TO,
      attachments: attachment
        ? [
            {
              filename: attachment.name,
              content: Buffer.from(await attachment.arrayBuffer()),
            },
          ]
        : undefined,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    // só o motivo da falha: os dados da pessoa não vão para o log
    console.error("Falha ao enviar formulário:", error);
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
