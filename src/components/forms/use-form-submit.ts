"use client";

import { useState } from "react";
import type { FormId } from "@/lib/forms";

type Status = "idle" | "sending" | "error" | "sent";

/** Envia um formulário para `/api/forms` e acompanha o andamento do envio. */
export function useFormSubmit(form: FormId) {
  const [status, setStatus] = useState<Status>("idle");

  /** Devolve `true` quando o e-mail foi enviado. */
  const submit = async (data: FormData): Promise<boolean> => {
    if (status === "sending") return false;
    setStatus("sending");
    data.set("form", form);
    data.set("locale", document.documentElement.lang);
    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        body: data,
      });
      setStatus(response.ok ? "sent" : "error");
      return response.ok;
    } catch {
      setStatus("error");
      return false;
    }
  };

  return { status, submit };
}
