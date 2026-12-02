DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.lead_submissions;
CREATE POLICY "Anyone can submit a valid lead" ON public.lead_submissions
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(nome)) BETWEEN 2 AND 120
  AND char_length(btrim(whatsapp)) BETWEEN 10 AND 25
  AND whatsapp ~ '^[0-9()+\-\s]+$'
  AND char_length(btrim(acougue)) BETWEEN 2 AND 120
  AND pedidos_mes IN ('Até 100','101 a 300','301 a 1.000','Mais de 1.000')
  AND lojas IN ('1 loja','2 a 3 lojas','4 ou mais lojas')
);