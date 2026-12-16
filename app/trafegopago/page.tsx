import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { Suspense } from "react";
import LeadFormInterativo from "@/components/LeadFormInterativo";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: "Tráfego pago para marcas de moda · Dua Criativa",
  description: "Gestão de tráfego pago para marcas de moda com painel de performance, criativo com direção, otimização semanal e recompra. Mais de R$ 30 milhões em vendas de clientes em 2025.",
  icons: { icon: "/dua/icone-dua.png", shortcut: "/dua/icone-dua.png", apple: "/dua/icone-dua.png" },
  openGraph: {
    title: "Tráfego pago para marcas de moda · Dua Criativa",
    description: "Anúncio com direção para a sua marca vender todo dia, com painel de performance e leitura semanal dos números.",
    images: ["/feed_amiche.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

const WA = "https://wa.me/5585989011558?text=" + encodeURIComponent("Olá! Vim pela página de tráfego pago da Dua e quero conhecer o trabalho de vocês para a minha marca.");

const logos = [
  "/client-logo-1.png", "/client-logo-2.png", "/client-logo-3.png", "/client-logo-4.png", "/client-logo-5.png",
  "/IMG_9361-removebg-preview.png", "/images-removebg-preview.png", "/MYSLA%20vinho.png",
  "/logo%20amofrozinha%20pink.png",
  "/ID%20VISUAL%20NARA%20PAIVA_LOGO%20PRINCIPAL%20FUNDO%20CLARO%20RETANGULAR_SEM%20FUNDO.png",
  "/LOGO-AMICHE---2024---PNG---BLACK.png", "/NOVA%20MARCA-VERMELHA.png",
];

const dores = [
  "Impulsiona publicação sem estratégia e o dinheiro some",
  "Anúncio rodando com criativo fraco, que não gera desejo",
  "Verba espalhada sem saber qual campanha traz venda de verdade",
  "Cliente clica, conversa e não compra, porque a oferta não fecha",
  "Quem comprou uma vez não volta, porque ninguém chama de volta",
  "A concorrente vende mais com produto pior, porque aparece para a pessoa certa",
];

const modulos = [
  ["Performance", "Clientes, mídia paga, CRM, CRO e os números de cada marca em uma única visão."],
  ["Metricana", "Investimento, faturamento e ritmo de verba do Meta Ads acompanhados de perto."],
  ["Dashboard", "Os indicadores da operação da sua marca, sem planilha solta e sem achismo."],
  ["Tasks", "Espaços, listas e tarefas da equipe em um só lugar, com entrega acompanhada."],
];

const metricas = ["Investimento", "Faturamento", "ROAS", "Ritmo de verba", "Custo por conversa", "Recompra"];

const passos = [
  ["Diagnóstico", "A gente lê sua marca, seu canal de venda, seu ticket, sua grade e o que já foi testado antes de subir qualquer campanha."],
  ["Estrutura de campanhas", "Campanhas organizadas por objetivo: atrair gente nova, converter quem já demonstrou interesse e chamar a cliente de volta."],
  ["Criativos com direção", "Anúncio de moda precisa de desejo. Criativo pensado na peça, na coleção e no momento comercial, não foto solta impulsionada."],
  ["Otimização semanal", "Leitura dos números toda semana no painel de performance: corta o que não vende, reforça o que vende e ajusta verba com ritmo."],
  ["Escala e recompra", "Com campanha validada, escala com controle de verba e régua de recompra para a cliente voltar, inclusive com o Dobrei."],
];

const faq = [
  ["Qual a verba mínima para começar?", "Depende do seu canal, do seu ticket e do momento da marca. Na reunião a gente apresenta a verba e o investimento que fazem sentido para o seu caso, sem número genérico que queima orçamento."],
  ["Em quanto tempo vem resultado?", "Tráfego bem estruturado gera leitura nas primeiras semanas, mas marca forte se constrói com otimização contínua. Na reunião a gente alinha expectativa real para o seu momento, sem promessa milagrosa."],
  ["Vocês criam os criativos?", "Sim. A Dua é marketing de moda: direção de criativo, roteiro, captação e artes pensadas para anúncio. Criativo é a alavanca principal do tráfego, e a gente cuida dele junto."],
  ["Funciona para e-commerce e para WhatsApp?", "Funciona para os dois. Loja online, Instagram com WhatsApp, loja física e atacado pedem estruturas diferentes, e a campanha é montada para o seu canal de venda."],
  ["Quanto custa a gestão de tráfego?", "O investimento é apresentado na reunião de vendas, depois de entender sua marca e o escopo. Verba de anúncio e gestão são coisas separadas, e tudo fica claro na proposta."],
  ["A conta de anúncios fica no nome da minha marca?", "Sim. A conta é da sua marca, com acesso da Dua para operar. Você acompanha investimento e resultado, e nada fica refém da agência."],
  ["Como é a primeira semana?", "Diagnóstico da marca e do canal, estrutura das campanhas, criativos aprovados com você e campanhas no ar com leitura combinada. Você sabe o que está rodando e por quê."],
  ["Tem contrato e fidelidade?", "As condições de contrato, prazo e aviso são apresentadas com clareza na proposta, antes de qualquer assinatura."],
];

function PostCard({ nome, img, nicho }: { nome: string; img: string; nicho: string }) {
  return (
    <figure className="overflow-hidden rounded-3xl bg-black shadow-[0_18px_50px_rgba(0,0,0,0.16)] ring-1 ring-black/5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={`Post real da ${nome}, cliente da Dua`} loading="lazy" className="block h-auto w-full" />
      <figcaption className="flex items-baseline gap-2 bg-white px-4 py-3">
        <span className="text-sm font-bold">{nome}</span>
        <span className="text-xs text-zinc-500">{nicho}</span>
      </figcaption>
    </figure>
  );
}

function AdCard({ marca, img, legenda, cta, selo }: { marca: string; img: string; legenda: string; cta: string; selo: string }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_50px_rgba(0,0,0,0.14)] ring-1 ring-black/5">
      <div className="flex items-center gap-3 px-4 py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-sm font-extrabold text-[#C8F169]">{marca[0]}</span>
        <div className="leading-tight">
          <p className="text-sm font-bold">{marca}</p>
          <p className="text-xs text-zinc-500">Patrocinado</p>
        </div>
        <span className={`ml-auto rounded-full px-3 py-1 text-xs font-extrabold ${selo === "Escalar" ? "bg-[#C8F169] text-black" : "bg-amber-100 text-amber-800"}`}>{selo}</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={`Prévia de anúncio da ${marca}`} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
      <div className="px-4 py-3">
        <p className="text-sm leading-relaxed text-zinc-700">{legenda}</p>
        <span className="mt-3 block rounded-full bg-black py-2.5 text-center text-sm font-bold text-white">{cta}</span>
      </div>
    </article>
  );
}

export default function TrafegoPage() {
  return (
    <main className={`${sora.className} min-h-screen bg-[#F7F7F1] text-zinc-950 antialiased selection:bg-[#C8F169]`}>
      <style>{`@keyframes dua-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}} .dua-marquee{animation:dua-marquee 36s linear infinite} .dua-marquee:hover{animation-play-state:paused} @media (prefers-reduced-motion: reduce){.dua-marquee{animation:none}}`}</style>

      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full bg-white/90 py-2 pl-4 pr-2 shadow-[0_10px_40px_rgba(0,0,0,0.10)] ring-1 ring-black/5 backdrop-blur">
          <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label="Dua Criativa, início">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dua/icone-dua.png" alt="" className="h-9 w-9 shrink-0 rounded-xl object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dua/logo-dua-preta.png" alt="dua." className="h-7 w-auto object-contain sm:h-8" />
            <span className="hidden truncate text-sm text-zinc-500 lg:block">Tráfego pago para marcas de moda</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#painel" className="hover:opacity-60">Painel</a>
            <a href="#methodology" className="hover:opacity-60">Método</a>
            <a href="#cases" className="hover:opacity-60">Cases</a>
            <a href="#dobrei" className="hover:opacity-60">Dobrei</a>
          </nav>
          <a href="#contact" className="shrink-0 rounded-full bg-black px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-85 sm:px-5">
            Agendar reunião <span className="text-[#C8F169]">→</span>
          </a>
        </div>
      </header>

      <section id="top" className="mx-auto max-w-6xl px-5 pb-10 pt-32 text-center sm:pt-40">
        <span className="inline-block rounded-full bg-black px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C8F169]">Tráfego pago para marcas de moda</span>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Anúncio com direção, para a sua marca vender todo dia.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
          A Dua cuida do tráfego da sua marca de moda com criativo, estrutura de campanha, painel de performance e otimização semanal. Mais de R$ 30 milhões em vendas de clientes em 2025.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#contact" className="rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white transition hover:opacity-85">
            Quero tráfego com direção <span className="text-[#C8F169]">→</span>
          </a>
          <a href={WA} target="_blank" rel="noreferrer" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold ring-1 ring-black/10 transition hover:ring-black/30">
            Falar no WhatsApp
          </a>
        </div>
        <p className="mt-5 text-sm text-zinc-500">Reunião estratégica para entender sua marca, sua coleção e seu canal de venda.</p>

        <div className="relative mx-auto mt-12 grid max-w-3xl grid-cols-[1fr_1.14fr_1fr] items-end gap-3 sm:gap-6">
          <span className="absolute -top-4 left-0 z-10 hidden rounded-2xl bg-white px-3 py-2 text-left text-xs font-bold shadow-lg ring-1 ring-black/5 sm:block">✓ Painel de<br />performance</span>
          <span className="absolute -top-4 right-0 z-10 rounded-2xl bg-white px-3 py-2 text-left text-xs font-bold shadow-lg ring-1 ring-black/5">✓ Otimização<br />toda semana</span>
          <span className="absolute bottom-16 left-0 z-10 hidden rounded-2xl bg-black px-3 py-2 text-left text-xs font-bold text-white shadow-lg sm:block">✓ Criativo que<br />gera desejo</span>
          {[
            ["Alit", "/phone-alit.png", "moda fitness"],
            ["Amiche", "/phone-amiche.png", "moda feminina"],
            ["Flora Minha", "/phone-flora.png", "moda infantil"],
          ].map(([nome, img, nicho]) => (
            <figure key={nome} className="text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={`Feed real da ${nome}, cliente da Dua`} className="mx-auto block h-auto w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.22)]" />
              <figcaption className="mt-3">
                <span className="block text-sm font-bold">{nome}</span>
                <span className="block text-xs text-zinc-500">{nicho}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="py-10">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Marcas de moda que já anunciam com a Dua</p>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="dua-marquee flex w-max items-center gap-14 pr-14">
            {[...logos, ...logos].map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" loading="lazy" className="h-9 w-auto max-w-[130px] object-contain opacity-70 brightness-0" />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Impulsionar sem estratégia queima verba. Com direção, vira venda.</h2>
        <p className="mt-4 max-w-2xl text-zinc-600">Se você se reconhece no primeiro lado, o problema não é a sua peça. É anúncio sem criativo, sem estrutura e sem leitura de número.</p>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-zinc-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-600">✕ Hoje, no improviso</span>
            <ul className="mt-5 space-y-3">
              {dores.map((d) => (
                <li key={d} className="rounded-2xl bg-white px-5 py-4 text-sm font-medium shadow-sm ring-1 ring-black/5"><span className="mr-2 text-zinc-400">✕</span>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="inline-block rounded-full bg-black px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C8F169]">✓ Com direção, campanha estruturada</span>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <PostCard nome="Amiche" img="/post-amiche.jpg" nicho="moda feminina" />
              <PostCard nome="FAV" img="/post-fav.jpg" nicho="moda infantil" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">Criativo, oferta, página e recompra pensados juntos. É assim que o anúncio deixa de ser custo e vira canal de venda.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Prévia de anúncio</span>
        <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">É assim que sua marca aparece para a cliente certa.</h2>
        <p className="mt-4 max-w-2xl text-zinc-600">Anúncio de moda precisa parar o dedo, gerar desejo e chamar para a compra. Cada criativo entra com objetivo, legenda e botão certos para o seu canal.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AdCard marca="Amiche" img="/post-amiche.jpg" legenda="Nova coleção no ar. Peça desejo da semana, grade completa no site." cta="Comprar agora" selo="Escalar" />
          <AdCard marca="FAV" img="/post-fav.jpg" legenda="Look infantil para a data especial. Chama no WhatsApp e garante o tamanho." cta="Enviar mensagem" selo="Escalar" />
          <AdCard marca="Alit" img="/feed-alit.jpg" legenda="Conjunto que vai do treino para a rua. Zero transparência, P ao GG." cta="Comprar agora" selo="Otimizar" />
          <AdCard marca="Flora Minha" img="/feed_flora.jpeg" legenda="Vestido de festa infantil com caimento perfeito. Últimas peças da grade." cta="Enviar mensagem" selo="Otimizar" />
        </div>
        <p className="mt-4 text-xs text-zinc-500">Prévias ilustrativas com artes de clientes da Dua. O selo mostra a decisão da semana para cada criativo.</p>
      </section>

      <section id="painel" className="bg-black py-16 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8F169]">DUA LAB · Painel de performance</span>
          <h2 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Você sabe quanto investiu, quanto voltou e qual anúncio vendeu.</h2>
          <p className="mt-4 max-w-2xl text-zinc-400">Nada de relatório confuso no fim do mês. No painel da Dua a equipe acompanha sua marca toda semana e decide com número, não com achismo.</p>

          <div className="mt-10 overflow-hidden rounded-[2rem] bg-[#101014] ring-1 ring-white/10">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <span className="text-sm font-bold">Painel de performance</span>
              <span className="rounded-full bg-[#C8F169] px-3 py-1 text-xs font-bold text-black">Leitura semanal</span>
            </div>
            <div className="grid gap-3 p-6 sm:grid-cols-3">
              {[["Quanto entrou", "Faturamento acompanhado junto do investimento, para você saber se o anúncio está se pagando."], ["Quanto custou cada compra", "Custo por compra e retorno lidos toda semana, sem relatório confuso."], ["Quem voltou a comprar", "Recompra acompanhada para a cliente não comprar uma vez só."]].map(([t, x]) => (
                <div key={t} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <p className="font-extrabold text-[#C8F169]">{t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{x}</p>
                </div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <div className="rounded-3xl bg-white p-6 text-zinc-950">
                <span className="inline-block rounded-full bg-black px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C8F169]">Insights Criativos</span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight">A gente descobre qual anúncio vende. E coloca mais verba nele.</h3>
                <p className="mt-3 max-w-3xl leading-relaxed text-zinc-600">Mensuramos tudo e analisamos o dado no modo avançado: cada criativo é lido por quantas pessoas param para ver, quantas clicam, quanto custa cada compra, qual o retorno e quantas compras ele gerou. Com isso a decisão fica simples.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[["Escalar", "O anúncio está vendendo bem. A gente aumenta a verba com controle.", "bg-[#C8F169]"], ["Otimizar", "Tem potencial, mas precisa de ajuste de arte, legenda ou público.", "bg-amber-100"], ["Pausar e testar outro", "Não vendeu. Para de gastar e entra um criativo novo no lugar.", "bg-zinc-100"]].map(([t, x, cor]) => (
                    <div key={t} className={`rounded-2xl p-5 ${cor}`}>
                      <p className="font-extrabold">{t}</p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-700">{x}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm font-semibold text-zinc-700">Ritual toda semana: escalar o que vende, parar o que não vende e testar criativo novo. Sem achismo, com número na tela.</p>
              </div>
            </div>
            <div className="grid gap-3 px-6 pb-6 sm:grid-cols-2 lg:grid-cols-4">
              {modulos.map(([titulo, texto]) => (
                <div key={titulo} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <p className="font-extrabold">{titulo}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{texto}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 text-center">
            <a href="#contact" className="inline-block rounded-full bg-[#C8F169] px-7 py-3.5 text-sm font-extrabold text-black transition hover:opacity-85">Quero esse acompanhamento na minha marca →</a>
          </div>
          <p className="mt-4 text-xs text-zinc-500">Visual ilustrativo do painel. Os números reais da sua marca são apresentados e acompanhados com você.</p>
        </div>
      </section>

      <section id="methodology" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Como funciona o tráfego na Dua</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {passos.map(([titulo, texto], i) => (
            <article key={titulo} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-sm font-extrabold text-[#C8F169]">{i + 1}</span>
              <h3 className="mt-4 font-extrabold leading-snug">{titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="cases" className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Cases reais, número real</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <article className="rounded-[2rem] bg-black p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8F169]">Resultado da carteira</p>
            <p className="mt-4 text-4xl font-extrabold leading-tight">Mais de R$ 30 milhões</p>
            <p className="mt-3 leading-relaxed text-zinc-400">em vendas de clientes da Dua em 2025, com conteúdo, tráfego e recompra trabalhando juntos.</p>
          </article>
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Shop Cast · meta superada</p>
            <p className="mt-4 text-4xl font-extrabold leading-tight">De R$ 30 mil para R$ 200 mil</p>
            <p className="mt-3 leading-relaxed text-zinc-600">A Cast saiu de cerca de R$ 30 mil de faturamento e bateu R$ 200 mil em janeiro de 2025. O sonho deles era faturar R$ 100 mil. Em 15 dias de campanha, Stephanie Lima relatou R$ 79.037,57, quase o dobro do período anterior.</p>
          </article>
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Paneô Brasil · meta em andamento</p>
            <p className="mt-4 text-4xl font-extrabold leading-tight">Meta de R$ 100 mil neste mês</p>
            <p className="mt-3 leading-relaxed text-zinc-600">Meta de dezembro de 2026, com mais de 50 por cento já batida na metade do mês. A recompra ajuda: R$ 29.383,69 de receita com régua de recompra no comparativo analisado. Quem comprou, volta.</p>
          </article>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/bastidor${n}.jpg`} alt="Bastidor de produção da Dua Criativa" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover" />
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href="#contact" className="inline-block rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white transition hover:opacity-85">Quero vender assim também <span className="text-[#C8F169]">→</span></a>
        </div>
      </section>

      <section id="dobrei" className="mx-auto max-w-6xl px-5 pb-16">
        <div className="overflow-hidden rounded-[2rem] bg-[#EEF6DC] ring-1 ring-black/5">
          <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-black px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C8F169]">Lançamento Dua · CRM Dobrei</span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">O CRM que faz o cliente comprar de novo.</h2>
              <p className="mt-4 leading-relaxed text-zinc-700">Do comentário no Instagram ao pedido no WhatsApp: conversas, pedidos e a carteira de cada vendedora num lugar só. Para marcas de moda que vendem no varejo ou no atacado, com API oficial do WhatsApp.</p>
              <a href="https://dobrei.com.br" target="_blank" rel="noreferrer" className="mt-7 inline-block rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white transition hover:opacity-85">
                Conhecer o Dobrei <span className="text-[#C8F169]">→</span>
              </a>
            </div>
            <ul className="grid content-center gap-3 sm:grid-cols-2">
              {["Painel e funil de vendas", "Conversas no WhatsApp oficial", "Carteira por vendedora", "Matriz RFV de clientes", "Tarefas e automações", "Vendedora no celular", "Feito para moda", "Varejo e atacado"].map((item) => (
                <li key={item} className="rounded-2xl bg-white px-4 py-3.5 text-sm font-bold shadow-sm ring-1 ring-black/5"><span className="mr-2 text-lime-600">✓</span>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <h3 className="text-xl font-extrabold">Para quem é</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700">
              <li>✓ Marca de moda que já vende e quer escalar com anúncio</li>
              <li>✓ Fabricante ou multimarcas, varejo ou atacado</li>
              <li>✓ E-commerce, Instagram com WhatsApp ou loja física</li>
              <li>✓ Quem quer número acompanhado, não relatório confuso</li>
            </ul>
          </article>
          <article className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
            <h3 className="text-xl font-extrabold">Para quem não é</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700">
              <li>✕ Quem procura promessa milagrosa sem investir em criativo</li>
              <li>✕ Quem quer impulsionar post solto e chamar de estratégia</li>
              <li>✕ Marca ainda sem produto validado: comece pelo Plano 90 Dias</li>
            </ul>
            <a href="https://crm.duacriativa.com.br/plano-90-dias" className="mt-5 inline-block text-sm font-bold underline underline-offset-4">Conhecer o Plano 90 Dias por R$ 297</a>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Perguntas frequentes</h2>
        <div className="mt-8 space-y-3">
          {faq.map(([pergunta, resposta]) => (
            <details key={pergunta} className="group rounded-3xl bg-white px-6 py-5 shadow-sm ring-1 ring-black/5">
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
            <h2 className="mt-8 text-3xl font-extrabold tracking-tight sm:text-5xl">Sua marca vendendo todo dia, com número na tela.</h2>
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
