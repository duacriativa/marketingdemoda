import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { Suspense } from "react";
import LeadFormInterativo from "@/components/LeadFormInterativo";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: "Tráfego pago para marcas de moda · Dua Criativa",
  description: "Anúncios para marcas de moda com acompanhamento claro dos resultados. Mais de R$ 30 milhões em vendas de clientes em 2025.",
  icons: { icon: "/dua/icone-dua.png", shortcut: "/dua/icone-dua.png", apple: "/dua/icone-dua.png" },
  openGraph: {
    title: "Tráfego pago para marcas de moda · Dua Criativa",
    description: "Sua coleção vendendo todo dia, com tráfego que você consegue acompanhar.",
    images: ["/criativo-feja-1.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

const WA = "https://wa.me/5585989011558?text=" + encodeURIComponent("Olá! Vim pela página de tráfego pago da Dua e quero conhecer o trabalho de vocês para a minha marca.");

const logos = [
  { src: "/client-logo-1.png", cls: "max-h-7 max-w-[118px]" },
  { src: "/client-logo-2.png", cls: "max-h-9 max-w-[150px]" },
  { src: "/client-logo-3.png", cls: "max-h-10 max-w-[72px]" },
  { src: "/client-logo-4.png", cls: "max-h-9 max-w-[82px]" },
  { src: "/client-logo-5.png", cls: "max-h-10 max-w-[104px]" },
  { src: "/IMG_9361-removebg-preview.png", cls: "max-h-9 max-w-[104px]" },
  { src: "/images-removebg-preview.png", cls: "max-h-11 max-w-[92px]" },
  { src: "/MYSLA%20vinho.png", cls: "max-h-10 max-w-[128px]" },
  { src: "/logo%20amofrozinha%20pink.png", cls: "max-h-11 max-w-[82px]" },
  { src: "/ID%20VISUAL%20NARA%20PAIVA_LOGO%20PRINCIPAL%20FUNDO%20CLARO%20RETANGULAR_SEM%20FUNDO.png", cls: "max-h-10 max-w-[148px]" },
  { src: "/LOGO-AMICHE---2024---PNG---BLACK.png", cls: "max-h-8 max-w-[142px]" },
  { src: "/NOVA%20MARCA-VERMELHA.png", cls: "max-h-8 max-w-[150px]" },
];

const servicos = [
  { icone: "↗", titulo: "Tráfego pago", texto: "Anúncios no Meta, no Google e no TikTok para a cliente certa, no momento certo da coleção." },
  { icone: "▦", titulo: "Estratégia e calendário da moda", texto: "Planejamento alinhado a lançamentos, datas fortes, liquidações e giro de estoque." },
  { icone: "◎", titulo: "Análise de CRO da loja", texto: "Olhamos onde a cliente trava na página e o que ajustar para o clique virar compra.", diferencial: true },
  { icone: "▣", titulo: "E-commerce e Nuvemshop", texto: "Criamos sua loja do zero e ajudamos a administrar a operação. Somos parceiros Nuvemshop." },
  { icone: "✦", titulo: "Criativos que vendem", texto: "Damos o direcionamento, editamos e criamos os anúncios a partir do material da sua marca." },
  { icone: "◉", titulo: "Grupo VIP no WhatsApp", texto: "Nosso sistema ajuda a gerar conteúdo para o grupo, com lançamentos e ofertas para quem já conhece a marca.", diferencial: true },
  { icone: "↻", titulo: "CRM e recompra com Dobrei", texto: "Conversas, pedidos e carteira de clientes organizados para quem comprou uma vez voltar a comprar." },
];

const anuncios = [
  { marca: "Fêja", img: "/criativo-feja-1.jpg", retorno: "21,88x", compras: "15 compras", texto: "Anúncio real que seguiu recebendo investimento." },
  { marca: "Shop Cast", img: "/criativo-cast.jpg", retorno: "20,06x", compras: "18 compras", texto: "Anúncio real com retorno acompanhado no painel." },
  { marca: "Paneô Brasil", img: "/criativo-paneo.jpg", retorno: "29,89x", compras: "21 compras", texto: "Anúncio real que continuou gerando compras." },
];

const dores = [
  "Impulsiona um post e não sabe se ele vendeu",
  "Gasta com anúncio sem saber qual criativo funciona",
  "A cliente clica, conversa e não compra",
  "Quem comprou uma vez não volta",
  "A concorrente aparece mais e vende mais",
];

const semana = [
  { marca: "Shop Cast", compras: "117", retorno: "16,59x", investimento: "R$ 2.960,40", custo: "R$ 25,30" },
  { marca: "Paneô Brasil", compras: "74", retorno: "14,26x", investimento: "R$ 2.297,09", custo: "R$ 31,04" },
  { marca: "Fêja", compras: "84", retorno: "12,88x", investimento: "R$ 3.133,85", custo: "R$ 37,31" },
  { marca: "Del Carmen", compras: "19", retorno: "11,71x", investimento: "R$ 340,18", custo: "R$ 17,90" },
];


const faq = [
  ["Quanto preciso investir em anúncios?", "Depende do seu ticket, da sua margem e do seu momento. Na reunião, indicamos uma verba inicial realista para a sua marca, sem número mágico."],
  ["Em quanto tempo vejo resultado?", "A primeira leitura séria acontece nas primeiras semanas de campanha. Anúncio de moda melhora com teste de criativo e ajuste contínuo, por isso o acompanhamento é semanal."],
  ["Vocês criam os anúncios?", "Sim. Damos o direcionamento, editamos e criamos os anúncios a partir do material da sua marca. A captação das imagens e vídeos fica com a sua equipe ou com parceiros de produção."],
  ["Funciona para e-commerce e para WhatsApp?", "Funciona para os dois. A estrutura muda conforme o seu canal: site, Instagram com WhatsApp, loja física ou atacado."],
  ["A conta de anúncios fica no meu nome?", "Sim. Trabalhamos na conta da sua marca, com você acompanhando investimento e resultado."],
  ["Quanto custa o serviço da Dua?", "O investimento é apresentado na reunião, depois de entender sua marca e o tamanho da operação. Sem preço escondido depois da proposta."],
];

export default function TrafegoPagoPage() {
  return (
    <main className={`${sora.className} bg-[#f7f7f1] text-zinc-950`}>
      <style>{`@keyframes dua-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}} .dua-marquee{animation:dua-marquee 36s linear infinite} .dua-marquee:hover{animation-play-state:paused} @media (prefers-reduced-motion: reduce){.dua-marquee{animation:none}}`}</style>
      <header className="sticky top-3 z-50 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5">
        <div className="flex w-full items-center justify-between gap-4 rounded-full bg-white/95 py-2.5 pl-4 pr-2.5 shadow-lg shadow-black/5 ring-1 ring-black/5 backdrop-blur">
          <a href="#top" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dua/icone-dua.png" alt="" className="h-9 w-9 rounded-xl object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dua/logo-dua-preta.png" alt="dua." className="h-6 w-auto object-contain" />
            <span className="hidden text-sm text-zinc-500 md:inline">Tráfego pago para marcas de moda</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex">
            <a href="#painel">Painel</a>
            <a href="#servicos">Serviços</a>
            <a href="#cases">Cases</a>
            <a href="#dobrei">Dobrei</a>
          </nav>
          <a href="#contact" className="rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white">Agendar reunião</a>
        </div>
      </header>

      <section id="top" className="mx-auto max-w-6xl px-5 pb-14 pt-14 text-center sm:pt-20">
        <p className="mx-auto w-fit rounded-full bg-[#dff5a8] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest">Tráfego pago para marcas de moda</p>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Sua coleção vendendo todo dia, com tráfego que você consegue acompanhar.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
          Criamos e cuidamos dos seus anúncios, acompanhamos os números toda semana e mostramos, de forma simples, o que está vendendo.
        </p>
        <p className="mt-5 text-sm font-bold">Mais de R$ 30 milhões em vendas de clientes em 2025.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#contact" className="rounded-full bg-black px-7 py-3.5 font-bold text-white">Agendar reunião</a>
          <a href={WA} target="_blank" rel="noreferrer" className="rounded-full bg-white px-7 py-3.5 font-bold ring-1 ring-black/10">Falar no WhatsApp</a>
        </div>

        <div className="mt-14 grid gap-5 text-left sm:grid-cols-3">
          {anuncios.map((a) => (
            <article key={a.img} className="overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-black/5">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.img} alt={`Anúncio real da ${a.marca}`} className="aspect-[4/5] w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">Escalar</span>
                <span className="absolute bottom-3 right-3 rounded-2xl bg-black px-3.5 py-2 text-right text-white">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#c8f169]">Retorno</span>
                  <span className="block text-xl font-extrabold leading-none">{a.retorno}</span>
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs font-extrabold uppercase tracking-widest text-zinc-500">{a.marca} · anúncio real</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">{a.texto}</p>
                <p className="mt-3 text-xs font-bold text-zinc-700">{a.compras} · 09 a 15 de dezembro de 2026.</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-xs text-zinc-500">Retorno é quanto a campanha gerou em vendas para cada real investido, no período indicado.</p>
      </section>

      <section aria-label="Marcas de moda atendidas pela Dua" className="overflow-hidden pb-16">
        <p className="px-5 text-center text-xs font-extrabold uppercase tracking-widest text-zinc-500">Marcas de moda atendidas pela Dua</p>
        <div className="relative mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="dua-marquee flex w-max items-center gap-12 pr-12">
            {[...logos, ...logos].map((logo, i) => (
              <span key={i} className="flex h-12 w-[150px] shrink-0 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt="" loading="lazy" className={`${logo.cls} h-auto w-auto shrink-0 object-contain opacity-60 brightness-0`} />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Impulsionar sem direção queima verba. Com acompanhamento, vira venda.</h2>
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
          <div>
            <p className="w-fit rounded-full bg-zinc-200 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-zinc-600">Hoje, no improviso</p>
            <ul className="mt-5 space-y-3">
              {dores.map((dor) => (
                <li key={dor} className="rounded-3xl bg-white px-6 py-4 text-sm font-semibold shadow-sm ring-1 ring-black/5">
                  <span className="mr-2 text-zinc-400">✕</span>{dor}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-black p-6 text-white sm:p-8">
            <p className="w-fit rounded-full bg-[#c8f169] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-black">Com a Dua, campanha acompanhada</p>
            <h3 className="mt-5 text-2xl font-extrabold tracking-tight">Uma semana real de clientes diferentes</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">Números lidos do nosso painel, de 09 a 15 de dezembro de 2026.</p>
            <div className="mt-6 space-y-3">
              {semana.map((c) => (
                <article key={c.marca} className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-extrabold">{c.marca}</h4>
                    <p className="text-2xl font-extrabold text-[#c8f169]">{c.retorno}<span className="ml-1.5 text-xs font-bold uppercase tracking-wide text-zinc-400">retorno</span></p>
                  </div>
                  <p className="mt-2 text-sm text-zinc-300">{c.compras} compras · {c.investimento} investidos · {c.custo} por compra</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="painel" className="bg-black py-16 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <p className="w-fit rounded-full bg-[#c8f169] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-black">Painel da Dua</p>
          <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Você sabe quanto investiu, quanto voltou e qual anúncio vendeu.</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-zinc-400">
            Acompanhamos suas campanhas no nosso painel de performance. Você não recebe relatório confuso: recebe a leitura clara do que fazer em seguida.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["Quanto investiu", "A verba de cada campanha, acompanhada de perto para não estourar nem travar."],
              ["Quanto voltou", "Compras e retorno de cada campanha, em linguagem simples."],
              ["Qual anúncio vendeu", "Cada criativo é lido um a um: quem para para ver, quem clica e quem compra."],
            ].map(([titulo, texto]) => (
              <article key={titulo} className="rounded-[1.75rem] bg-white/10 p-6 ring-1 ring-white/10">
                <div className="flex items-end gap-1.5" aria-hidden="true">
                  {[14, 22, 18, 30, 26, 38].map((h, i) => (
                    <span key={i} style={{ height: h }} className={`w-3 rounded-t ${i === 5 ? "bg-[#c8f169]" : "bg-white/25"}`} />
                  ))}
                </div>
                <h3 className="mt-5 text-lg font-extrabold">{titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{texto}</p>
              </article>
            ))}
          </div>

          <div className="mt-5 rounded-[1.75rem] bg-white p-6 text-zinc-950 sm:p-8">
            <h3 className="text-xl font-extrabold">Insights Criativos: a leitura anúncio por anúncio</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600">
              É a parte do painel onde cada anúncio ganha uma decisão. Toda semana, a equipe revisa e age:
            </p>
            <ul className="mt-5 space-y-2.5 text-sm font-semibold">
              <li><span className="mr-2 rounded-full bg-[#dff5a8] px-3 py-1 text-xs font-extrabold uppercase">Escalar</span> o anúncio que vende recebe mais investimento.</li>
              <li><span className="mr-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold uppercase">Otimizar</span> o anúncio com potencial é ajustado: criativo, oferta ou página.</li>
              <li><span className="mr-2 rounded-full bg-zinc-200 px-3 py-1 text-xs font-extrabold uppercase">Pausar</span> o anúncio que não vende sai do ar e a verba vai para o que funciona.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-6xl px-5 py-16">
        <p className="w-fit rounded-full bg-[#dff5a8] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest">O que a Dua faz</p>
        <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">O que a Dua faz pela sua marca</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-zinc-600">Tráfego não trabalha sozinho. A gente cuida das frentes que fazem a cliente clicar, comprar e voltar.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s) => (
            <article key={s.titulo} className={`relative rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ${s.diferencial ? "ring-[#a8e063]" : "ring-black/5"}`}>
              {s.diferencial ? <span className="absolute right-5 top-5 rounded-full bg-[#c8f169] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest">Diferencial</span> : null}
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#dff5a8] text-xl font-extrabold">{s.icone}</span>
              <h3 className="mt-5 pr-20 text-lg font-extrabold leading-snug">{s.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.texto}</p>
            </article>
          ))}
          <article className="rounded-[1.75rem] bg-black p-6 text-white sm:col-span-2 lg:col-span-2">
            <h3 className="text-lg font-extrabold">Não sabe por onde começar?</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">Na reunião, a gente olha sua marca e indica a frente que faz mais sentido para o seu momento.</p>
            <a href="#contact" className="mt-5 inline-block rounded-full bg-[#c8f169] px-6 py-3 text-sm font-extrabold text-black">Agendar reunião</a>
          </article>
        </div>
      </section>

      <section id="cases" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Cases reais, número real</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <article className="rounded-[2rem] bg-black p-8 text-white">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#c8f169]">Vendas de clientes · 2025</p>
            <p className="mt-5 text-5xl font-extrabold tracking-tight">Mais de R$ 30 milhões</p>
            <p className="mt-4 leading-relaxed text-zinc-400">em vendas geradas para clientes da Dua, com conteúdo, tráfego e recompra trabalhando juntos.</p>
          </article>
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-extrabold uppercase tracking-widest text-zinc-500">Shop Cast</p>
            <p className="mt-5 text-5xl font-extrabold tracking-tight">R$ 200 mil</p>
            <p className="mt-4 font-semibold">em janeiro de 2025, saindo de cerca de R$ 30 mil.</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">O sonho deles era faturar R$ 100 mil. A meta foi superada com tráfego e conteúdo na mesma direção.</p>
          </article>
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-extrabold uppercase tracking-widest text-zinc-500">Paneô Brasil · meta em andamento</p>
            <p className="mt-5 text-5xl font-extrabold tracking-tight">R$ 100 mil</p>
            <p className="mt-4 font-semibold">meta de dezembro de 2026, com mais de 50% batida na metade do mês.</p>
            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-zinc-200" aria-hidden="true">
              <div className="h-full w-[55%] rounded-full bg-[#a8e063]" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">A recompra ajuda: R$ 29.383,69 de receita com régua de recompra no comparativo analisado.</p>
          </article>
        </div>
      </section>

      <section id="dobrei" className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid items-center gap-8 rounded-[2rem] bg-[#dff5a8] p-8 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest">Em lançamento</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Dobrei: o CRM que faz a cliente comprar de novo</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-zinc-800">
              Anúncio traz a primeira compra. O Dobrei organiza conversas, pedidos e a carteira de cada vendedora no WhatsApp, para a cliente voltar.
            </p>
            <a href="https://dobrei.com.br" target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-black px-6 py-3 font-bold text-white">Conhecer o Dobrei</a>
          </div>
          <ul className="space-y-2.5 text-sm font-semibold">
            {["Conversas e pedidos em um só lugar", "Carteira de clientes por vendedora", "Varejo e atacado, direto no celular", "Feito para marcas de moda"].map((item) => (
              <li key={item} className="rounded-2xl bg-white/70 px-5 py-3.5">✓ {item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <h3 className="text-xl font-extrabold">Para quem é</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700">
              <li>✓ Marca de moda que já vende e quer crescer com anúncio</li>
              <li>✓ Fabricante ou multimarcas, varejo ou atacado</li>
              <li>✓ E-commerce, Instagram com WhatsApp ou loja física</li>
              <li>✓ Quem quer acompanhar o resultado sem relatório confuso</li>
            </ul>
          </article>
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <h3 className="text-xl font-extrabold">Para quem ainda não é</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700">
              <li>✕ Quem procura promessa milagrosa sem investir em criativo</li>
              <li>✕ Quem quer só impulsionar post solto</li>
              <li>✕ Marca ainda sem produto validado</li>
            </ul>
            <p className="mt-5 text-sm text-zinc-600">
              Está começando? O <a href="https://crm.duacriativa.com.br/plano-90-dias" className="font-bold underline underline-offset-4">Plano 90 Dias por R$ 297</a> organiza sua marca antes do tráfego.
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Perguntas frequentes</h2>
        <div className="mt-8 space-y-3">
          {faq.map(([pergunta, resposta]) => (
            <details key={pergunta} className="rounded-3xl bg-white px-6 py-5 shadow-sm ring-1 ring-black/5">
              <summary className="cursor-pointer list-none font-bold marker:hidden">{pergunta}</summary>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{resposta}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-black py-16 text-white">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-2">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dua/icone-dua.png" alt="" className="h-12 w-12 rounded-2xl object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dua/logo-dua-branca.png" alt="dua." className="mt-4 h-10 w-auto object-contain" />
            <h2 className="mt-8 text-3xl font-extrabold tracking-tight sm:text-5xl">Sua coleção vendendo todo dia, com acompanhamento de verdade.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-zinc-400">Conta sobre a sua marca no formulário. O retorno chega no seu WhatsApp, com o próximo passo certo para o seu momento.</p>
            <p className="mt-8 text-sm text-zinc-500">Av. Santos Dumont, 5335, Sala 817, Papicu, Fortaleza · suporte@duacriativa.com</p>
          </div>
          <div className="rounded-[2rem] bg-white p-5 text-zinc-950 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:p-7">
            <Suspense fallback={<div className="p-4 text-zinc-950">Carregando formulário...</div>}>
              <LeadFormInterativo clientSlug="dua-criativa" origem="LP Tráfego Pago" origemSlug="lp-trafego-pago" interesseInicial={["Tráfego pago"]} />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
