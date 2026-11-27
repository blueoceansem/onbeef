CREATE TABLE public.lead_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL CHECK (char_length(nome) BETWEEN 2 AND 120),
  whatsapp text NOT NULL CHECK (char_length(whatsapp) BETWEEN 8 AND 25),
  acougue text NOT NULL CHECK (char_length(acougue) BETWEEN 2 AND 120),
  pedidos_mes text NOT NULL CHECK (char_length(pedidos_mes) <= 40),
  lojas text NOT NULL CHECK (char_length(lojas) <= 40),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.lead_submissions TO anon, authenticated;
GRANT ALL ON public.lead_submissions TO service_role;
ALTER TABLE public.lead_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a lead" ON public.lead_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);