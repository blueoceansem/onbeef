import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { readAttribution, trackPixel, trackQualifiedLead } from "@/lib/tracking";

const schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(120),
  whatsapp: z.string().trim().min(10, "Informe o WhatsApp com DDD").max(25),
  acougue: z.string().trim().min(2, "Informe o nome do açougue").max(120),
  pedidos_mes: z.string().min(1, "Selecione uma opção"),
  lojas: z.string().min(1, "Selecione uma opção"),
});

const field =
  "w-full rounded-lg border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/20";

export function LeadForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Verifique os campos");
      return;
    }
    setError("");
    setStatus("sending");
    const lead = { ...parsed.data, ...readAttribution(window.location.search) };
    const { error: dbError } = await supabase.from("lead_submissions").insert(lead);
    if (dbError) {
      setStatus("error");
      setError("Não foi possível enviar agora. Tente novamente ou chame no WhatsApp.");
      return;
    }
    setStatus("done");
    void fetch("https://hook.us1.make.com/o5hept6kbc4r0gnenbtk75ovc73juugt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      keepalive: true,
    }).catch(() => {
      // Make delivery must not change the result of a successful database insert.
    });
    trackPixel("Lead", { content_name: "LP Onbeef" });
    if (lead.pedidos_mes !== "Até 150") {
      trackQualifiedLead(lead.pedidos_mes, lead.lojas);
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground anim-pulse-ring">
          <Check className="size-8" />
        </span>
        <p className="text-xl font-bold text-foreground">Recebemos seu contato!</p>
        <p className="text-sm text-muted-foreground">Um especialista vai falar com você pelo WhatsApp.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <label className="grid gap-1.5 text-sm font-medium text-foreground">
        Nome completo
        <input name="nome" className={field} autoComplete="name" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-foreground">
        WhatsApp com DDD
        <input name="whatsapp" className={field} inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-foreground">
        Nome do açougue
        <input name="acougue" className={field} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-foreground">
          Quantidade média de pedidos de delivery por mês
          <select name="pedidos_mes" className={field} defaultValue="">
            <option value="" disabled>Selecione</option>
            <option>Até 150</option>
            <option>151 a 300</option>
            <option>301 a 1.000</option>
            <option>Mais de 1.000</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-foreground">
          Quantidade de lojas
          <select name="lojas" className={field} defaultValue="">
            <option value="" disabled>Selecione</option>
            <option>1 loja</option>
            <option>2 a 3 lojas</option>
            <option>4 ou mais lojas</option>
          </select>
        </label>
      </div>
      {error && <p className="text-sm font-medium text-destructive">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-brand transition hover:-translate-y-0.5 hover:bg-brand-dark disabled:opacity-70"
      >
        {status === "sending" ? <Loader2 className="size-5 animate-spin" /> : null}
        Quero falar com um especialista
        <ArrowRight className="size-5 transition group-hover:translate-x-1" />
      </button>
    </form>
  );
}
