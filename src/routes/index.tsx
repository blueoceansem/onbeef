import { trackPixel } from "@/lib/tracking";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight, MessageCircle, ShieldCheck, Star, Beef, Scale, Inbox, UserX, ClipboardList,
  ChefHat, Layers, CreditCard, RefreshCw, MessageSquareText, PackageCheck, Receipt, Users,
  Gift, Megaphone, Store, Images, BadgePercent, Headset, Wallet, Quote, Plus, Menu, X, Check,
  TrendingUp, ShoppingBag, Weight, HeartHandshake,
} from "lucide-react";
import logo from "@/assets/onbeef-logo.png.asset.json";
import { useReveal } from "@/hooks/use-reveal";
import { LeadForm } from "@/components/landing/LeadForm";

const WA = "https://wa.me/5562994512211?text=Ol%C3%A1%2C%20quero%20conversar%20com%20um%20especialista%20em%20a%C3%A7ougue";
const TITLE = "Onbeef — Sistema de delivery feito para açougues";
const DESC = "Seu cliente escolhe o corte, a gramatura e os detalhes do pedido. Você recebe tudo organizado no WhatsApp, pronto para separar e entregar.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Reveal({ children, className = "", delay = 0, variant = "" }: { children: ReactNode; className?: string; delay?: number; variant?: "" | "left" | "right" | "zoom" }) {
  return (
    <div className={`reveal ${variant ? `reveal-${variant}` : ""} ${className}`} style={{ ["--d" as string]: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "border-cream/15 bg-cream/5 text-cream" : "border-primary/25 bg-accent text-accent-foreground"}`}>
      <span className="size-1.5 rounded-full bg-primary anim-pulse-ring" />
      {children}
    </span>
  );
}

function CTA({ href = "#contato", children, variant = "primary" }: { href?: string; children: ReactNode; variant?: "primary" | "ghost" | "ghostDark" }) {
  const styles = {
    primary: "bg-primary text-primary-foreground shadow-brand hover:bg-brand-dark",
    ghost: "border-2 border-foreground/15 text-foreground hover:border-primary hover:text-primary",
    ghostDark: "border-2 border-cream/20 text-cream hover:border-primary hover:text-primary",
  }[variant];
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
      onClick={href === WA ? () => trackPixel("Contact") : undefined}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg px-7 py-4 text-sm font-bold uppercase tracking-wide transition hover:-translate-y-0.5 ${styles}`}>
      {children}
      <ArrowRight className="size-5 transition group-hover:translate-x-1" />
    </a>
  );
}

function IconBadge({ icon: Icon, dark = false }: { icon: typeof Beef; dark?: boolean }) {
  return (
    <span className={`relative grid size-14 shrink-0 place-items-center rounded-2xl ${dark ? "bg-primary text-primary-foreground" : "bg-accent text-primary"}`}>
      <Icon className="icon-hover size-7" strokeWidth={2.2} />
    </span>
  );
}

/* ---------------- NAV ---------------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const links = [["#dores", "Problemas"], ["#solucao", "Solução"], ["#beneficios", "Benefícios"], ["#diferenciais", "Diferenciais"], ["#faq", "Dúvidas"]] as const;
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5">
        <a href="#topo" aria-label="Onbeef"><img src={logo.url} alt="Onbeef" className="h-10 w-auto" /></a>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-4 border-b border-border bg-background px-6 py-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
          {links.map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="text-sm font-medium text-muted-foreground transition hover:text-primary">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contato" className="hidden rounded-md bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-brand-dark sm:inline-block">Conversar com um especialista</a>
          <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}

/* ---------------- HERO ---------------- */
function PhoneMock() {
  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div className="absolute -inset-10 -z-10 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute -right-6 -top-6 -z-10 size-40 rounded-full border-[14px] border-primary/20 anim-spin-slow" style={{ borderStyle: "dashed" }} />
      <div className="rounded-[2.5rem] border-[10px] border-ink bg-card p-5 shadow-soft">
        <div className="mb-4 flex items-center justify-between">
          <img src={logo.url} alt="" className="h-7 w-auto" />
          <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase text-accent-foreground">Loja aberta</span>
        </div>
        <div className="rounded-2xl bg-ink p-4 text-ink-foreground">
          <p className="text-[10px] uppercase tracking-widest text-camel">Produto</p>
          <p className="text-lg font-extrabold">Patinho</p>
          <p className="mt-3 text-[10px] uppercase tracking-widest text-camel">Corte</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {["Bife", "Moído", "Cubos", "Strogonoff"].map((c, i) => (
              <span key={c} className={`rounded-full px-3 py-1 text-xs font-semibold ${i === 0 ? "bg-primary text-primary-foreground" : "bg-cream/10"}`}>{c}</span>
            ))}
          </div>
          <p className="mt-3 text-[10px] uppercase tracking-widest text-camel">Gramatura</p>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center text-xs font-semibold">
            {["500 g", "1 kg", "1,5 kg"].map((g, i) => (
              <span key={g} className={`rounded-lg py-2 ${i === 1 ? "bg-primary" : "bg-cream/10"}`}>{g}</span>
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-border p-3">
          <span className="grid size-10 place-items-center rounded-full bg-whatsapp text-primary-foreground"><MessageCircle className="size-5" /></span>
          <div className="min-w-0 text-xs">
            <p className="font-bold text-foreground">Pedido #1284 recebido</p>
            <p className="truncate text-muted-foreground">1 kg Patinho · Bife · fino</p>
          </div>
        </div>
      </div>
      <div className="absolute -left-14 -bottom-6 hidden rounded-2xl bg-card p-3 shadow-soft anim-float sm:flex sm:items-center sm:gap-2">
        <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><Scale className="size-5" /></span>
        <div className="text-xs"><p className="font-bold text-foreground">Peso ajustado</p><p className="text-muted-foreground">1,032 kg</p></div>
      </div>
      <div className="absolute -right-8 bottom-28 hidden rounded-2xl bg-card p-3 shadow-soft anim-float sm:flex sm:items-center sm:gap-2" style={{ animationDelay: "1.5s" }}>
        <span className="grid size-9 place-items-center rounded-xl bg-ink text-cream"><PackageCheck className="size-5" /></span>
        <div className="text-xs"><p className="font-bold text-foreground">Pronto p/ entrega</p><p className="text-muted-foreground">Separado</p></div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pb-20 pt-32 md:pt-40">
      <div className="pointer-events-none absolute inset-0 texture-waves opacity-70" />
      <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal><Eyebrow>Sistema de delivery feito para açougues</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h1 className="h-display mt-6 text-4xl text-foreground sm:text-5xl lg:text-[3.6rem]">
              Seu açougue vende por kg e por corte. <span className="text-primary">Seu delivery também precisa funcionar assim.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Com a Onbeef, seu cliente escolhe o corte, a gramatura e os detalhes do pedido. Você recebe tudo organizado no WhatsApp, pronto para separar e entregar.
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTA>Quero ver como funciona no meu açougue</CTA>
            <CTA href={WA} variant="ghost">Conversar com um especialista</CTA>
          </Reveal>
          <Reveal delay={400}>
            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-muted-foreground"><ShieldCheck className="size-4 text-primary" /> Sem multa. Sem fidelidade. Cancele quando quiser.</p>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {["JM", "AC", "RS", "LP"].map((n) => (
                  <span key={n} className="grid size-10 place-items-center rounded-full border-2 border-background bg-ink text-xs font-bold text-cream">{n}</span>
                ))}
              </div>
              <div>
                <div className="flex text-primary">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}</div>
                <p className="text-sm font-semibold text-foreground">Mais de 500 açougues já usam a Onbeef.</p>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal variant="right" delay={200}><PhoneMock /></Reveal>
      </div>
    </section>
  );
}

/* ---------------- STATS (break) ---------------- */
function Stats() {
  const stats = [
    { icon: TrendingUp, v: "R$ 200 milhões", l: "vendidos" },
    { icon: ShoppingBag, v: "840 mil", l: "pedidos processados" },
    { icon: Weight, v: "5,2 milhões", l: "de quilos vendidos" },
    { icon: Users, v: "300 mil", l: "consumidores atendidos" },
  ];
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-ink-foreground">
      <div className="pointer-events-none absolute inset-0 texture-waves opacity-60" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 100} className="group text-center">
            <s.icon className="icon-hover mx-auto mb-3 size-8 text-primary" />
            <p className="h-display text-3xl text-cream md:text-5xl">{s.v}</p>
            <p className="mt-2 text-sm uppercase tracking-widest text-camel">{s.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Sem multa", "Sem fidelidade", "Sem taxa por pedido", "Pedidos ilimitados", "Suporte humanizado", "Feito para açougues"];
  return (
    <div className="overflow-hidden bg-primary py-4 text-primary-foreground" aria-hidden="true">
      <div className="flex w-max anim-marquee">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="h-display flex items-center gap-6 px-6 text-xl"><Beef className="size-5" />{t}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- DORES ---------------- */
function Dores() {
  const items = [
    { icon: ClipboardList, t: "O pedido chega, mas faltam informações importantes", d: "O cliente pede “1 patinho”, mas não explica se quer em bife, moído, cubos ou strogonoff. A equipe precisa confirmar os detalhes e corre o risco de preparar errado." },
    { icon: Scale, t: "O peso muda depois da pesagem", d: "O cliente pede uma quantidade, mas o peso final fica diferente. Ajustar o valor manualmente pode gerar cobrança incorreta, reclamação e retrabalho." },
    { icon: Inbox, t: "O WhatsApp fica cheio de mensagens difíceis de organizar", d: "Enquanto a equipe atende, corta, pesa e separa os pedidos, áudios e mensagens podem se perder no meio das conversas." },
    { icon: UserX, t: "O cliente compra uma vez e depois desaparece", d: "Sem histórico organizado, fica difícil identificar quem deixou de comprar, acompanhar os clientes e criar novas oportunidades de venda." },
  ];
  return (
    <section id="dores" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 texture-dots opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>O problema</Eyebrow>
          <h2 className="h-display mt-5 text-3xl text-foreground md:text-5xl">Seu delivery ainda depende de <span className="text-primary">áudio, papel e anotação manual?</span></h2>
          <p className="mt-5 text-lg text-muted-foreground">No açougue, um detalhe errado no pedido pode virar corte incorreto, peso diferente e prejuízo na entrega.</p>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 100} variant={i % 2 ? "right" : "left"}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft">
                <span className="h-display absolute -right-2 -top-4 text-8xl text-primary/10">0{i + 1}</span>
                <IconBadge icon={it.icon} />
                <h3 className="mt-6 text-xl font-bold text-foreground">{it.t}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{it.d}</p>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-primary transition duration-500 group-hover:scale-x-100" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- SOLUÇÃO (dark) ---------------- */
function Solucao() {
  const items = [
    { icon: ChefHat, t: "Produtos com opções de cortes", d: "Cadastre as opções que seu açougue vende: bife, moído, cubos, strogonoff e outras variações. O cliente escolhe como deseja receber cada produto." },
    { icon: Layers, t: "Quatro modos de venda por gramatura", d: "Configure seus produtos por pacote, peso livre, peso mínimo ou padrão unitário, de acordo com a forma como você trabalha." },
    { icon: CreditCard, t: "Pagamento com ajuste de peso", d: "Trabalhe com pagamento na maquininha ou online, considerando a variação de peso após a pesagem. A solução prevê variação de até 20% e estorno automático." },
    { icon: RefreshCw, t: "Atualização de preços pela balança", d: "Atualize os preços dos produtos em um clique, sem precisar alterar cada item manualmente." },
    { icon: MessageSquareText, t: "Pedidos organizados no WhatsApp", d: "Receba os pedidos com os produtos, cortes e observações escolhidos pelo cliente, facilitando a separação e a produção." },
  ];
  return (
    <section id="solucao" className="relative overflow-hidden bg-ink py-24 text-ink-foreground md:py-32">
      <div className="pointer-events-none absolute inset-0 texture-waves" />
      <div className="pointer-events-none absolute -left-40 top-1/3 size-[480px] rounded-full bg-primary/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Reveal variant="left">
            <Eyebrow dark>A solução</Eyebrow>
            <h2 className="h-display mt-5 text-3xl text-cream md:text-5xl">Um delivery que entende como um açougue <span className="text-primary">vende carne.</span></h2>
          </Reveal>
          <Reveal variant="right"><p className="text-lg text-cream/70">A Onbeef organiza produtos por corte, gramatura e peso variável. Do pedido à entrega, tudo funciona de acordo com a rotina do seu açougue.</p></Reveal>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 90} className={i === 0 ? "lg:row-span-2" : ""}>
              <article className={`group relative h-full overflow-hidden rounded-2xl border border-cream/10 p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/60 ${i === 0 ? "bg-primary" : "bg-cream/[0.04]"}`}>
                <span className={`grid size-14 place-items-center rounded-2xl ${i === 0 ? "bg-ink text-primary" : "bg-primary text-primary-foreground"}`}><it.icon className="icon-hover size-7" /></span>
                <h3 className="mt-6 text-xl font-bold text-cream">{it.t}</h3>
                <p className={`mt-3 leading-relaxed ${i === 0 ? "text-cream/90" : "text-cream/65"}`}>{it.d}</p>
                {i === 0 && (
                  <div className="mt-8 flex flex-wrap gap-2">
                    {["Bife", "Moído", "Cubos", "Strogonoff", "Inteiro", "Iscas"].map((c) => (
                      <span key={c} className="rounded-full border border-cream/30 px-3 py-1 text-xs font-semibold text-cream">{c}</span>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 text-center"><CTA>Quero conhecer o sistema</CTA></Reveal>
      </div>
    </section>
  );
}

/* ---------------- BENEFÍCIOS ---------------- */
function Beneficios() {
  const items = [
    { icon: PackageCheck, t: "Evite confusão na hora de separar os pedidos", d: "Receba os detalhes de cada produto, incluindo cortes, gramaturas e observações feitas pelo cliente." },
    { icon: Receipt, t: "Tenha mais controle sobre o valor de cada pedido", d: "Considere a variação de peso após a pesagem e organize a cobrança de acordo com o produto entregue." },
    { icon: Users, t: "Saiba quem compra e quem deixou de comprar", d: "Consulte informações dos clientes, identifique novas oportunidades e acompanhe os produtos com maior saída." },
    { icon: Gift, t: "Incentive seus clientes a comprar novamente", d: "Crie programas de fidelidade com pontos, selos e recompensas para estimular novas compras." },
    { icon: Megaphone, t: "Divulgue ofertas e novidades", d: "Crie banners, cupons e ofertas para apresentar seus produtos e movimentar sua loja online." },
  ];
  return (
    <section id="beneficios" className="relative overflow-hidden bg-secondary py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 texture-waves opacity-60" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal variant="left">
            <Eyebrow>Benefícios</Eyebrow>
            <h2 className="h-display mt-5 text-3xl text-foreground md:text-5xl">Mais organização nos pedidos. <span className="text-primary">Mais controle sobre as vendas do seu açougue.</span></h2>
            <p className="mt-5 text-lg text-muted-foreground">Tenha as informações que sua equipe precisa para atender, preparar pedidos e acompanhar seus clientes.</p>
            <div className="mt-8"><CTA>Quero ver como funciona no meu açougue</CTA></div>
          </Reveal>
        </div>
        <ul className="grid gap-4">
          {items.map((it, i) => (
            <li key={it.t}>
              <Reveal delay={i * 80} variant="right">
                <div className="group flex gap-5 rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft">
                  <IconBadge icon={it.icon} dark />
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-foreground">{it.t}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">{it.d}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- DIFERENCIAIS ---------------- */
function Diferenciais() {
  const items = [
    { icon: Store, t: "Sua loja online com a identidade do seu açougue", d: "Tenha um site próprio para apresentar seus produtos e receber pedidos, com a identidade visual da sua marca." },
    { icon: Images, t: "Comece com um catálogo de produtos", d: "A Onbeef disponibiliza um catálogo base com mais de 106 fotos profissionais. Você ajusta os preços e pode colocar sua loja no ar em algumas horas." },
    { icon: BadgePercent, t: "Sem taxa por pedido", d: "Você paga uma mensalidade fixa e não paga taxa por cada venda realizada pelo sistema." },
    { icon: Headset, t: "Pedidos ilimitados e suporte humanizado", d: "Tenha pedidos ilimitados e conte com atendimento de pessoas para ajudar quando precisar." },
  ];
  return (
    <section id="diferenciais" className="relative">
      <div className="relative overflow-hidden bg-primary pb-40 pt-24 text-primary-foreground md:pt-32">
        <div className="pointer-events-none absolute inset-0 texture-dots opacity-30 mix-blend-overlay" />
        <Beef className="pointer-events-none absolute -right-16 -top-10 size-80 rotate-12 text-primary-foreground/10 anim-float" />
        <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
          <Eyebrow dark>Diferenciais</Eyebrow>
          <h2 className="h-display mt-5 text-3xl md:text-5xl">Não é um sistema de restaurante adaptado. É uma plataforma feita para açougues.</h2>
          <p className="mt-5 text-lg text-primary-foreground/85">A Onbeef considera os detalhes que fazem parte da venda de carnes: cortes, gramaturas, peso variável e relacionamento com seus clientes.</p>
        </Reveal>
      </div>
      <div className="relative mx-auto -mt-28 max-w-7xl px-6 pb-24 md:pb-32">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 100} variant="zoom">
              <article className="group h-full rounded-2xl border border-border bg-card p-7 shadow-soft transition duration-300 hover:-translate-y-1.5">
                <IconBadge icon={it.icon} />
                <h3 className="mt-5 text-lg font-bold text-foreground">{it.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.d}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal variant="left">
            <div className="group relative h-full overflow-hidden rounded-3xl border-2 border-primary bg-card p-10">
              <div className="absolute -right-12 -top-12 size-48 rounded-full bg-accent" />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground anim-pulse-ring"><Wallet className="icon-hover size-7" /></span>
              <p className="relative mt-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Planos a partir de</p>
              <p className="h-display relative mt-1 text-6xl text-primary md:text-7xl">R$ 289,90<span className="text-2xl text-foreground"> por mês</span></p>
              <p className="relative mt-4 text-lg font-medium text-foreground">Menos de R$ 10 por dia para organizar o delivery do seu açougue.</p>
              <ul className="relative mt-6 grid gap-2 text-sm text-muted-foreground">
                {["Sem taxa por pedido", "Pedidos ilimitados", "Suporte humanizado"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><Check className="size-4 text-primary" />{x}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal variant="right">
            <figure className="relative h-full overflow-hidden rounded-3xl bg-ink p-10 text-ink-foreground">
              <div className="pointer-events-none absolute inset-0 texture-waves" />
              <Quote className="relative size-14 fill-primary text-primary anim-float" />
              <blockquote className="relative mt-6 text-xl font-medium leading-relaxed text-cream md:text-2xl">
                “Antes eu resolvia tudo no WhatsApp, no papel e na caneta. Hoje o pedido chega organizado, meu time lança com exatamente o que o cliente escolheu e manda pra produção.”
              </blockquote>
              <figcaption className="relative mt-8 flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-full bg-primary text-lg font-bold">JM</span>
                <div>
                  <p className="font-bold text-cream">José Manoel</p>
                  <p className="text-sm text-camel">Sócio-proprietário, Casa Dibs Empório das Carnes</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        </div>
        <Reveal className="mt-12 text-center"><CTA>Quero conhecer os planos</CTA></Reveal>
      </div>
    </section>
  );
}

/* ---------------- CONVERSÃO ---------------- */
function Conversao() {
  return (
    <section id="contato" className="relative overflow-hidden bg-ink py-24 text-ink-foreground md:py-32">
      <div className="pointer-events-none absolute inset-0 texture-waves" />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[520px] rounded-full bg-primary/25 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <Reveal variant="left">
          <Eyebrow dark>Fale com a gente</Eyebrow>
          <h2 className="h-display mt-5 text-3xl text-cream md:text-5xl">Seu açougue está pronto para ter um delivery <span className="text-primary">mais organizado?</span></h2>
          <p className="mt-5 text-lg text-cream/70">Deixe seu contato. Um especialista vai apresentar a Onbeef e mostrar como o sistema pode funcionar na rotina do seu açougue.</p>
          <p className="mt-8 flex items-start gap-3 text-cream/80"><HeartHandshake className="mt-0.5 size-6 shrink-0 text-primary anim-float" />Sem fidelidade. Sem multa. Sem taxa por pedido. Conheça o sistema e tire suas dúvidas com nossa equipe.</p>
          <div className="mt-10 rounded-2xl border border-cream/10 bg-cream/5 p-6">
            <p className="font-bold text-cream">Prefere falar agora?</p>
            <a href={WA} target="_blank" rel="noreferrer" onClick={() => trackPixel("Contact")} className="group mt-3 inline-flex items-center gap-3 rounded-lg bg-whatsapp px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5">
              <MessageCircle className="icon-hover size-5" /> Chame a Onbeef pelo WhatsApp.
            </a>
          </div>
        </Reveal>
        <Reveal variant="right">
          <div className="rounded-3xl bg-card p-8 text-card-foreground shadow-soft md:p-10">
            <LeadForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  ["Preciso assinar contrato de fidelidade?", "Não. A Onbeef não exige fidelidade e não cobra multa por cancelamento. Você pode cancelar quando quiser."],
  ["A Onbeef cobra taxa por pedido?", "Não. Você paga uma mensalidade fixa e não paga taxa por pedido realizado."],
  ["Funciona para quem já vende pelo WhatsApp?", "Sim. Os pedidos feitos pela loja online chegam organizados diretamente no WhatsApp, facilitando o atendimento e a separação."],
  ["E se o peso final for diferente do solicitado?", "A Onbeef foi desenvolvida para trabalhar com produtos de peso variável. No pagamento online, há previsão de variação de até 20% e estorno automático."],
  ["Vou receber suporte de um robô?", "Não. A Onbeef oferece suporte humanizado para ajudar você na utilização do sistema."],
  ["Quanto tempo leva para meu açougue ficar online?", "A loja pode entrar no ar em algumas horas. Você recebe um catálogo base com mais de 106 fotos profissionais e ajusta os preços dos produtos."],
  ["E se eu não entender de tecnologia?", "A plataforma foi pensada para facilitar a rotina do açougue. Você configura seus produtos e preços e conta com suporte humanizado quando precisar."],
  ["A Onbeef oferece recursos de marketing?", "Sim. Você pode criar banners, cupons e ofertas, além de utilizar integrações com Google Analytics, Tag Manager e Facebook Pixel."],
] as const;

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 texture-dots opacity-30 [mask-image:linear-gradient(to_top,black,transparent)]" />
      <div className="relative mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <Eyebrow>Dúvidas</Eyebrow>
          <h2 className="h-display mt-5 text-3xl text-foreground md:text-5xl">Perguntas <span className="text-primary">frequentes</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-3">
          {FAQ.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <Reveal key={q} delay={i * 50}>
                <div className={`rounded-2xl border bg-card transition ${isOpen ? "border-primary shadow-soft" : "border-border"}`}>
                  <button className="flex w-full items-center justify-between gap-4 p-6 text-left" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                    <span className="font-bold text-foreground">{q}</span>
                    <span className={`grid size-9 shrink-0 place-items-center rounded-full transition duration-300 ${isOpen ? "rotate-45 bg-primary text-primary-foreground" : "bg-accent text-primary"}`}><Plus className="size-5" /></span>
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <p className="overflow-hidden px-6 text-muted-foreground"><span className="block pb-6">{a}</span></p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink py-10 text-ink-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <img src={logo.url} alt="Onbeef" className="h-9 w-auto" />
        <p className="text-sm text-cream/50">© {new Date().getFullYear()} Onbeef. Sistema de delivery feito para açougues.</p>
      </div>
    </footer>
  );
}

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Dores />
        <Solucao />
        <Marquee />
        <Beneficios />
        <Diferenciais />
        <Conversao />
        <Faq />
      </main>
      <Footer />
      <a href={WA} target="_blank" rel="noreferrer" onClick={() => trackPixel("Contact")} aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-ink shadow-soft anim-pulse-ring">
        <MessageCircle className="size-7" />
      </a>
    </div>
  );
}
