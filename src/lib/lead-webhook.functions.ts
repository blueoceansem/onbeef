import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const attributionValue = z.string().max(500).optional();
const leadPayload = z.object({
  nome: z.string().min(2).max(120),
  whatsapp: z.string().min(10).max(25),
  acougue: z.string().min(2).max(120),
  pedidos_mes: z.enum(["Até 100", "101 a 300", "301 a 1.000", "Mais de 1.000"]),
  lojas: z.enum(["1 loja", "2 a 3 lojas", "4 ou mais lojas"]),
  utm_source: attributionValue,
  utm_medium: attributionValue,
  utm_campaign: attributionValue,
  utm_content: attributionValue,
  utm_term: attributionValue,
  fbclid: attributionValue,
});

export const sendLeadToMake = createServerFn({ method: "POST" })
  .inputValidator((value: unknown) => leadPayload.parse(value))
  .handler(async ({ data }) => {
    const webhook = process.env["ONBEEF_MAKE_WEBHOOK_URL"]?.trim();
    if (!webhook) {
      console.error("ONBEEF_MAKE_WEBHOOK_URL is missing");
      return;
    }

    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        redirect: "error",
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) {
        console.error("Onbeef webhook returned", response.status);
      }
    } catch {
      console.error("Onbeef webhook delivery failed");
    }
  });
