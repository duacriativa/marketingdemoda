import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { Suspense } from "react";
import LeadFormInterativo from "@/components/LeadFormInterativo";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: "E-commerce para marcas de moda · Dua Criativa",
  description: "Sua loja online vendendo todo dia, sem depender só do direct. Criamos e administramos sua loja Nuvemshop. Mais de R$ 30 milhões em vendas de clientes em 2025.",
  icons: { icon: "/dua/icone-dua.png", shortcut: "/dua/icone-dua.png", apple: "/dua/icone-dua.png" },
  openGraph: {
    title: "E-commerce para marcas de moda · Dua Criativa",
    description: "Sua loja online vendendo todo dia, sem depender só do direct.",
    images: ["/dua/icone-dua.png"],
    locale: "pt_BR",
    type: "website",
  },
};

const WA = "https://wa.me/5585989011558?text=" + encodeURIComponent("Olá! Vim pela página de e-commerce da Dua e quero conhecer o trabalho de vocês para a minha marca.");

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

const lojas = [
  { marca: "Paneô Brasil", img: "/loja-paneo.jpg", dominio: "paneobrasil.com.br", url: "https://www.paneobrasil.com.br", texto: "Loja criada pela Dua, com meta de R$ 100 mil em dezembro de 2026 e recompra trabalhando junto." },
  { marca: "Shop Cast", img: "/loja-cast.jpg", dominio: "shopcastoficial.com.br", url: "https://www.shopcastoficial.com.br", texto: "E-commerce que saiu de cerca de R$ 30 mil para R$ 200 mil no mês." },
  { marca: "Doce Caju", img: "/loja-docecaju.jpg", dominio: "docecajubrasil.com.br", url: "https://docecajubrasil.com.br", texto: "Loja infantil criada pela Dua na Nuvemshop, pronta para vender com loja própria." },
];

const lojasCriadas = [
  { marca: "FAV", img: "/loja-fav.jpg", segmento: "Moda infantil", url: "https://clubfav.com.br" },
  { marca: "Be Only", img: "/loja-beonly.jpg", segmento: "Moda fitness", url: "https://beonlyfitness.com.br" },
  { marca: "Daducha", img: "/loja-daducha.jpg", segmento: "Moda infantil", url: "https://daducha.com.br" },
];

const dores = [
  "Vende só pelo direct e perde pedido fora do horário",
  "Tem loja online, mas ninguém compra por ela",
  "A cliente entra, olha a peça e sai sem finalizar",
  "Catálogo bagunçado, sem grade, medida e foto que vende",
  "Quem comprou uma vez nunca mais volta",
];

const semana = [
  { marca: "Shop Cast", compras: "117", retorno: "16,59x" },
  { marca: "Paneô Brasil", compras: "74", retorno: "14,26x" },
  { marca: "Fêja", compras: "84", retorno: "12,88x" },
  { marca: "Del Carmen", compras: "19", retorno: "11,71x" },
];

const servicos = [
  { icone: "▣", titulo: "E-commerce do zero", texto: "Sua loja criada do começo ao fim, pronta para vender varejo, atacado ou os dois." },
  { icone: "◎", titulo: "Administração Nuvemshop", texto: "Cuidamos da sua loja no dia a dia. Somos parceiros Nuvemshop.", diferencial: true },
  { icone: "↗", titulo: "Análise de CRO da loja", texto: "Olhamos onde a cliente trava na página e o que ajustar para a visita virar compra.", diferencial: true },
  { icone: "▦", titulo: "Catálogo e páginas de produto", texto: "Grade, medidas, fotos e descrições organizadas para a cliente decidir sem chamar no direct." },
  { icone: "✦", titulo: "Tráfego e criativos", texto: "Anúncios com direcionamento, edição e criação a partir do material da sua marca." },
  { icone: "◉", titulo: "Grupo VIP no WhatsApp", texto: "Conteúdo para grupo VIP gerado pelo nosso sistema, para lançamento, oferta e recompra." },
];

const passos = [
  ["Diagnóstico", "Entendemos sua marca, suas peças e como você vende hoje."],
  ["Estrutura", "Montamos a loja, o catálogo e as páginas que vendem."],
  ["Lançamento", "Loja no ar com tráfego e conteúdo apontando para ela."],
  ["Acompanhamento", "Leitura semanal do que vende, ajuste de página, oferta e anúncio."],
];

const faq = [
  ["Vocês criam a loja do zero?", "Sim. Criamos seu e-commerce do começo ao fim e deixamos a loja pronta para vender, com catálogo, grade e páginas de produto organizadas."],
  ["Já tenho loja na Nuvemshop. Vocês administram?", "Sim. Somos parceiros Nuvemshop e ajudamos a administrar a loja no dia a dia, com análise de CRO para a visita virar compra."],
  ["Funciona para atacado e varejo?", "Funciona para os dois. A estrutura da loja muda conforme o seu modelo: varejo, atacado ou os dois juntos."],
  ["Vocês também fazem o tráfego?", "Sim. Tráfego pago, criativos com direcionamento, edição e criação, grupo VIP e CRM de recompra podem trabalhar junto com a loja."],
  ["Em quanto tempo a loja fica pronta?", "Depende do tamanho do catálogo e do material que você já tem. Na reunião, passamos um prazo realista para a sua marca."],
  ["Quanto custa o serviço da Dua?", "O investimento é apresentado na reunião, depois de entender sua marca e o tamanho da operação."],
];

export default function EcommercePage() {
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
            <span className="hidden text-sm text-zinc-500 md:inline">E-commerce para marcas de moda</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex">
            <a href="#servicos">Serviços</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#cases">Cases</a>
          </nav>
          <a href="#contact" className="rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white">Agendar reunião</a>
        </div>
      </header>

      <section id="top" className="mx-auto max-w-6xl px-5 pb-14 pt-14 text-center sm:pt-20">
        <p className="mx-auto w-fit rounded-full bg-[#dff5a8] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest">E-commerce para marcas de moda</p>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Sua loja online vendendo todo dia, sem depender só do direct.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
          Criamos sua loja do zero, administramos sua Nuvemshop e cuidamos do que faz a cliente finalizar a compra: página, oferta, tráfego e recompra.
        </p>
        <p className="mt-5 text-sm font-bold">Mais de R$ 30 milhões em vendas de clientes em 2025. Somos parceiros Nuvemshop.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#contact" className="rounded-full bg-black px-7 py-3.5 font-bold text-white">Agendar reunião</a>
          <a href={WA} target="_blank" rel="noreferrer" className="rounded-full bg-white px-7 py-3.5 font-bold ring-1 ring-black/10">Falar no WhatsApp</a>
        </div>

        <div className="mt-14 grid gap-5 text-left sm:grid-cols-3">
          {lojas.map((a) => (
            <a key={a.img} href={a.url} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center gap-2 border-b border-black/5 bg-zinc-50 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                <span className="ml-2 truncate rounded-full bg-white px-3 py-1 text-[11px] font-bold text-zinc-500 ring-1 ring-black/5">{a.dominio}</span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.img} alt={`Loja ${a.marca} criada pela Dua na Nuvemshop`} className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white">Loja criada pela Dua</span>
                <span className="absolute bottom-3 right-3 rounded-full bg-[#c8f169] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-black">Nuvemshop</span>
              </div>
              <div className="p-5">
                <p className="text-xs font-extrabold uppercase tracking-widest text-zinc-500">{a.marca} · loja real</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">{a.texto}</p>
                <p className="mt-3 text-xs font-extrabold text-zinc-950">Ver loja no ar →</p>
              </div>
            </a>
          ))}
        </div>
        <p className="mt-5 text-xs text-zinc-500">Lojas reais criadas pela Dua na Nuvemshop. Clique em uma loja e veja no ar.</p>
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
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Loja parada não vende. Loja acompanhada vende todo dia.</h2>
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
            <p className="w-fit rounded-full bg-[#c8f169] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-black">Com a Dua, loja acompanhada</p>
            <h3 className="mt-5 text-2xl font-extrabold tracking-tight">Uma semana real de lojas de clientes</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">Compras e retorno lidos do nosso painel, de 09 a 15 de dezembro de 2026.</p>
            <div className="mt-6 space-y-3">
              {semana.map((c) => (
                <article key={c.marca} className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-extrabold">{c.marca}</h4>
                    <p className="text-2xl font-extrabold text-[#c8f169]">{c.retorno}<span className="ml-1.5 text-xs font-bold uppercase tracking-wide text-zinc-400">retorno</span></p>
                  </div>
                  <p className="mt-2 text-sm text-zinc-300">{c.compras} compras na semana</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-6xl px-5 py-16">
        <p className="w-fit rounded-full bg-[#dff5a8] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest">O que a Dua faz</p>
        <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">O que a Dua faz pela sua loja</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-zinc-600">Loja bonita sozinha não vende. A gente cuida das frentes que fazem a cliente entrar, comprar e voltar.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s) => (
            <article key={s.titulo} className={`relative rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ${s.diferencial ? "ring-[#a8e063]" : "ring-black/5"}`}>
              {s.diferencial ? <span className="absolute right-5 top-5 rounded-full bg-[#c8f169] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest">Diferencial</span> : null}
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#dff5a8] text-xl font-extrabold">{s.icone}</span>
              <h3 className="mt-5 pr-20 text-lg font-extrabold leading-snug">{s.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="lojas-criadas" className="mx-auto max-w-6xl px-5 pb-16">
        <p className="w-fit rounded-full bg-[#dff5a8] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest">Lojas reais</p>
        <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Lojas que a Dua criou</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-zinc-600">Paneô Brasil, Shop Cast e Doce Caju estão na primeira dobra. Aqui vão FAV, Be Only e Daducha: ao todo, 6 lojas na Nuvemshop criadas pela Dua. Clique e veja cada loja no ar.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lojasCriadas.map((loja) => (
            <a key={loja.marca} href={loja.url} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                <img src={loja.img} alt={`Loja ${loja.marca} criada pela Dua na Nuvemshop`} loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white">Nuvemshop</span>
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="text-lg font-extrabold">{loja.marca}</h3>
                  <p className="mt-1 text-sm text-zinc-600">{loja.segmento}</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#dff5a8] px-3 py-1.5 text-xs font-extrabold">Ver loja</span>
              </div>
            </a>
          ))}
          <article className="flex flex-col justify-between rounded-[1.75rem] bg-black p-6 text-white shadow-sm">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#c8f169]">6 lojas criadas pela Dua</p>
              <h3 className="mt-4 text-2xl font-extrabold leading-tight">Paneô, Cast, Doce Caju, FAV, Be Only e Daducha.</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">Todas na Nuvemshop, criadas para marcas de moda venderem com loja própria, sem depender só do direct.</p>
            </div>
            <a href="#contact" className="mt-8 w-fit rounded-full bg-[#c8f169] px-5 py-2.5 text-sm font-extrabold text-black">Quero minha loja assim</a>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="overflow-hidden rounded-[2rem] bg-black p-8 text-white sm:p-10">
          <p className="w-fit rounded-full bg-[#c8f169] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-black">CRM e recompra</p>
          <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Cashing trabalhando pela recompra da loja</h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-zinc-300">Somos parceiros da Mizui e implantamos o Cashing como CRM da loja. Ele já está ativo na Paneô Brasil e na Shop Cast, com automações de WhatsApp para a cliente voltar e comprar de novo.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-[1.5rem] bg-white/10 p-6 ring-1 ring-white/10">
              <h3 className="font-extrabold">Carrinho abandonado</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">Mensagem automática no WhatsApp para recuperar quem escolheu a peça e não finalizou.</p>
            </article>
            <article className="rounded-[1.5rem] bg-white/10 p-6 ring-1 ring-white/10">
              <h3 className="font-extrabold">Reposição de peça</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">Aviso para quem esperava a peça voltar, sem depender de atendimento manual.</p>
            </article>
            <article className="rounded-[1.5rem] bg-white/10 p-6 ring-1 ring-white/10">
              <h3 className="font-extrabold">Cashback</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">Benefício para a cliente voltar, comprar de novo e aumentar a recompra da base.</p>
            </article>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-zinc-400">E para quem quer o CRM próprio da Dua, o Dobrei segue como outra frente, feito para lojistas de moda venderem pelo WhatsApp.</p>
        </div>
      </section>

      <section id="como-funciona" className="bg-black py-16 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <p className="w-fit rounded-full bg-[#c8f169] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-black">Como funciona</p>
          <h2 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Do diagnóstico à loja vendendo, em 4 passos</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {passos.map(([titulo, texto], i) => (
              <article key={titulo} className="rounded-[1.75rem] bg-white/10 p-6 ring-1 ring-white/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c8f169] font-extrabold text-black">{i + 1}</span>
                <h3 className="mt-5 text-lg font-extrabold">{titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cases" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Cases reais, número real</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <article className="rounded-[2rem] bg-black p-8 text-white">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#c8f169]">Vendas de clientes · 2025</p>
            <p className="mt-5 text-5xl font-extrabold tracking-tight">Mais de R$ 30 milhões</p>
            <p className="mt-4 leading-relaxed text-zinc-400">em vendas geradas para clientes da Dua, com loja, tráfego e recompra trabalhando juntos.</p>
          </article>
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-extrabold uppercase tracking-widest text-zinc-500">Shop Cast</p>
            <p className="mt-5 text-5xl font-extrabold tracking-tight">R$ 200 mil</p>
            <p className="mt-4 font-semibold">em janeiro de 2025, saindo de cerca de R$ 30 mil.</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">O sonho deles era faturar R$ 100 mil. A meta foi superada com loja e tráfego na mesma direção.</p>
          </article>
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-extrabold uppercase tracking-widest text-zinc-500">Paneô Brasil · meta em andamento</p>
            <p className="mt-5 text-5xl font-extrabold tracking-tight">R$ 100 mil</p>
            <p className="mt-4 font-semibold">meta de dezembro de 2026, com mais de 50% batida na metade do mês.</p>
            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-zinc-200" aria-hidden="true">
              <div className="h-full w-[55%] rounded-full bg-[#a8e063]" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">Loja online, tráfego e recompra puxando a mesma meta.</p>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <h3 className="text-xl font-extrabold">Para quem é</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700">
              <li>✓ Marca de moda que vende pelo direct e quer loja própria</li>
              <li>✓ Quem já tem Nuvemshop e quer administrar com ajuda</li>
              <li>✓ Fabricante ou multimarcas, varejo ou atacado</li>
              <li>✓ Quem quer vender todo dia, não só em lançamento</li>
            </ul>
          </article>
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <h3 className="text-xl font-extrabold">Para quem ainda não é</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700">
              <li>✕ Quem quer só uma loja bonita, sem tráfego nem conteúdo</li>
              <li>✕ Marca ainda sem produto validado</li>
              <li>✕ Quem procura promessa milagrosa sem investir</li>
            </ul>
            <p className="mt-5 text-sm text-zinc-600">
              Está começando? O <a href="https://crm.duacriativa.com.br/plano-90-dias" className="font-bold underline underline-offset-4">Plano 90 Dias por R$ 297</a> organiza sua marca antes da loja.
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
            <h2 className="mt-8 text-3xl font-extrabold tracking-tight sm:text-5xl">Sua loja online vendendo todo dia, com acompanhamento de verdade.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-zinc-400">Conta sobre a sua marca no formulário. O retorno chega no seu WhatsApp, com o próximo passo certo para o seu momento.</p>
            <p className="mt-8 text-sm text-zinc-500">Av. Santos Dumont, 5335, Sala 817, Papicu, Fortaleza · suporte@duacriativa.com</p>
          </div>
          <div className="rounded-[2rem] bg-white p-5 text-zinc-950 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:p-7">
            <Suspense fallback={<div className="p-4 text-zinc-950">Carregando formulário...</div>}>
              <LeadFormInterativo clientSlug="dua-criativa" origem="LP E-commerce" origemSlug="lp-ecommerce" interesseInicial={["Criação de e-commerce"]} />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
