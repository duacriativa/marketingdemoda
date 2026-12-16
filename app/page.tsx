import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { Suspense } from "react";
import LeadFormInterativo from "@/components/LeadFormInterativo";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: "Dua Criativa · Marketing para marcas de moda",
  description: "Conteúdo, tráfego e CRM para marcas de moda que querem gerar desejo e vender todo dia, sem improviso. Social media, shooting, e-commerce e recompra com direção.",
  icons: { icon: "/dua/icone-dua.png", shortcut: "/dua/icone-dua.png", apple: "/dua/icone-dua.png" },
  openGraph: {
    title: "Dua Criativa · Marketing para marcas de moda",
    description: "Conteúdo que gera desejo, tráfego que distribui e CRM que traz a cliente de volta.",
    images: ["/feed_amiche.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

const WA = "https://wa.me/5585989011558?text=" + encodeURIComponent("Olá! Vim pelo site da Dua e quero conhecer o trabalho de vocês para a minha marca.");

const logos = [
  "/client-logo-1.png", "/client-logo-2.png", "/client-logo-3.png", "/client-logo-4.png", "/client-logo-5.png",
  "/IMG_9361-removebg-preview.png", "/images-removebg-preview.png", "/MYSLA%20vinho.png",
  "/logo%20amofrozinha%20pink.png",
  "/ID%20VISUAL%20NARA%20PAIVA_LOGO%20PRINCIPAL%20FUNDO%20CLARO%20RETANGULAR_SEM%20FUNDO.png",
  "/LOGO-AMICHE---2024---PNG---BLACK.png", "/NOVA%20MARCA-VERMELHA.png",
];

const dores = [
  "Você posta, posta e não vende",
  "Impulsiona publicação sem estratégia e o dinheiro some",
  "Tem medo de depender só do rosto da dona para aparecer",
  "A concorrente vende mais com produto pior que o seu",
  "A coleção chega, mas o conteúdo não acompanha o lançamento",
  "Quem comprou uma vez não volta, porque ninguém chama de volta",
];

const servicos = [
  { titulo: "Gestão de redes sociais e conteúdo", dor: "Feed parado, Stories sem sequência e post feito na correria.", entrega: "Estratégia, calendário, roteiros, artes, legendas e Stories pensados para gerar desejo e conversa todo dia.", cta: "Quero conteúdo com direção", href: "#contact" },
  { titulo: "Tráfego pago", dor: "Anúncio rodando sem saber qual peça, qual público e qual oferta empurrar.", entrega: "Campanhas para moda com criativo certo, leitura de grade e estoque e otimização toda semana.", cta: "Ver tráfego pago", href: "/trafegopago" },
  { titulo: "Produção de shooting e captação", dor: "Peça boa fotografada de qualquer jeito não passa desejo.", entrega: "Direção, produção e captação de foto e vídeo para coleção, provador, look completo e campanha.", cta: "Quero produzir melhor", href: "#contact" },
  { titulo: "Criação de e-commerce", dor: "Vender só no direct trava o crescimento e come seu tempo.", entrega: "Loja online organizada para a cliente comprar sem fricção, com página de produto que ajuda a vender.", cta: "Quero minha loja online", href: "#contact" },
  { titulo: "CRM e recompra", dor: "Cliente compra uma vez e some, e você paga de novo para trazer outra.", entrega: "Gestão de CRM e o Dobrei, nosso CRM para lojistas de moda, com cadência de recompra no WhatsApp e no Instagram.", cta: "Quero vender de novo", href: "#contact" },
  { titulo: "Páginas de vendas", dor: "Tráfego caindo numa página que não explica, não prova e não converte.", entrega: "Página feita para a oferta, com copy, prova visual e caminho curto até o cadastro ou a compra.", cta: "Quero uma página que vende", href: "#contact" },
];

const passos = [
  ["Diagnóstico", "A gente lê seu perfil, seus números e seu momento de coleção antes de propor qualquer coisa."],
  ["Estratégia e calendário", "Posicionamento, pilares e calendário comercial da moda, mês a mês, sem postar por postar."],
  ["Criação", "Conteúdo, criativos, roteiros e Stories produzidos com a cara da sua marca."],
  ["Tráfego e distribuição", "O que funciona ganha alcance. O que não funciona, a gente corta rápido."],
  ["Análise e otimização", "Leitura toda semana e plano do mês seguinte com base em venda, não em achismo."],
];

const meses = ["Jan · liquidação de verão", "Fev · Carnaval", "Mar · coleção de inverno", "Abr · audiência", "Mai · Dia das Mães", "Jun · Dia dos Namorados", "Jul · liquidação de inverno", "Ago · Dia dos Pais", "Set · coleção de verão", "Out · esquenta Black Friday", "Nov · Black Friday", "Dez · Natal"];

const feeds = [
  ["Amiche", "/feed_amiche.jpg"], ["Flora", "/feed_flora.jpeg"], ["Aya", "/feed_aya.jpeg"],
  ["Del Carmen", "/feed_delcarmen.jpeg"], ["Doce Caju", "/feed_docecaju.jpeg"], ["Mysla", "/feed_mysla.jpeg"],
];

const faq = [
  ["Quanto custa trabalhar com a Dua?", "O investimento depende do momento da marca e das frentes que fazem sentido para você. Por isso o valor é apresentado na reunião de vendas, depois do diagnóstico, sem pacote genérico empurrado."],
  ["Como a gente começa?", "Você preenche o cadastro aqui na página, a gente te chama no WhatsApp e marca a reunião estratégica. Nela a gente entende sua marca, sua coleção e seu canal de venda, e mostra o caminho."],
  ["Quem produz o conteúdo?", "A equipe da Dua cuida de estratégia, roteiro, arte, legenda e direção. Captação e shooting a gente produz com você, na loja, no estúdio ou em locação, conforme a coleção."],
  ["Vocês atendem fora de Fortaleza?", "Sim. A Dua fica em Fortaleza e atende marcas de moda de outras cidades, com produção planejada e reunião online. Na conversa a gente confirma o formato ideal para a sua operação."],
  ["Preciso contratar tudo de uma vez?", "Não. Social e tráfego são as frentes principais e costumam andar juntas, mas shooting, e-commerce, CRM e página de vendas podem entrar como frentes avulsas, no seu ritmo."],
  ["E se eu ainda estou começando?", "Para marca em lançamento ou com pouco investimento, o Plano 90 Dias entrega a direção completa em PDF por R$ 297. Quando a marca ganha tração, a gestão entra para executar com você."],
];

function FeedCard({ nome, img, nicho }: { nome: string; img: string; nicho: string }) {
  return (
    <figure className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_50px_rgba(0,0,0,0.10)] ring-1 ring-black/5">
      <div className="flex items-center gap-2.5 px-4 py-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-sm font-bold text-white">{nome.charAt(0)}</span>
        <span className="leading-tight">
          <span className="block text-sm font-bold">{nome}</span>
          <span className="block text-xs text-zinc-500">{nicho}</span>
        </span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={`Feed completo da ${nome}, cliente de social media da Dua`} loading="lazy" className="aspect-[3/4] w-full object-cover" />
    </figure>
  );
}

export default function Home() {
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
            <span className="hidden truncate text-sm text-zinc-500 lg:block">Marketing para marcas de moda</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#services" className="hover:opacity-60">Serviços</a>
            <a href="#methodology" className="hover:opacity-60">Método</a>
            <a href="#cases" className="hover:opacity-60">Cases</a>
          </nav>
          <a href="#contact" className="shrink-0 rounded-full bg-black px-4 py-2.5 text-sm font-bold text-white sm:px-5">Agendar reunião <span className="text-[#C8F169]">→</span></a>
        </div>
      </header>

      <section id="top" className="px-5 pb-14 pt-32 sm:pt-40">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mx-auto w-fit rounded-full bg-black px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C8F169]">Marketing para marcas de moda</p>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Conteúdo que gera desejo. Marketing que vende todo dia.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            A Dua cuida do social, do tráfego e da recompra da sua marca de moda com direção, sem improviso e sem post feito na correria.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#contact" className="w-full rounded-full bg-black px-7 py-4 text-base font-bold text-white sm:w-auto">Quero conhecer a Dua <span className="text-[#C8F169]">→</span></a>
            <a href={WA} target="_blank" rel="noreferrer" className="w-full rounded-full bg-white px-7 py-4 text-base font-bold ring-1 ring-black/10 sm:w-auto">Falar no WhatsApp</a>
          </div>
          <p className="mt-4 text-sm text-zinc-500">Reunião estratégica para entender sua marca, sua coleção e seu canal de venda.</p>

          <div className="relative mx-auto mt-14 max-w-4xl px-1 sm:px-6">
            <div className="pointer-events-none absolute -top-5 left-0 z-20 hidden items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-left shadow-[0_16px_40px_rgba(0,0,0,0.14)] ring-1 ring-black/5 sm:flex lg:-left-6">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C8F169] text-sm font-black">✓</span>
              <span className="text-sm font-extrabold leading-tight">Grade<br />planejada</span>
            </div>
            <div className="pointer-events-none absolute -top-4 right-0 z-20 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-left shadow-[0_16px_40px_rgba(0,0,0,0.14)] ring-1 ring-black/5 sm:-top-6 sm:px-3.5 sm:py-2.5 lg:-right-6">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-xs font-black text-[#C8F169] sm:h-7 sm:w-7 sm:text-sm">✓</span>
              <span className="text-xs font-extrabold leading-tight sm:text-sm">Conteúdo<br />toda semana</span>
            </div>
            <div className="pointer-events-none absolute bottom-16 left-0 z-20 hidden items-center gap-2 rounded-2xl bg-black px-3.5 py-2.5 text-left text-white shadow-[0_16px_40px_rgba(0,0,0,0.22)] lg:-left-8 lg:flex">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C8F169] text-sm font-black text-black">✓</span>
              <span className="text-sm font-extrabold leading-tight">Stories<br />que vendem</span>
            </div>
            <div className="grid grid-cols-[1fr_1.14fr_1fr] items-end gap-2.5 sm:gap-6">
              {[["Alit", "/hero-alit.jpg", "moda fitness"], ["Amiche", "/hero-amiche.jpg", "moda feminina"], ["Flora Minha", "/hero-flora.jpg", "moda infantil"]].map(([nome, img, nicho], i) => (
                <figure key={nome} className="min-w-0">
                  <div className={`relative mx-auto w-full ${i === 1 ? "max-w-[300px]" : "max-w-[260px]"}`}>
                    <span aria-hidden="true" className="absolute -left-[3px] top-20 h-10 w-[3px] rounded-l bg-zinc-700 sm:top-24 sm:h-12" />
                    <span aria-hidden="true" className="absolute -left-[3px] top-[8.5rem] h-14 w-[3px] rounded-l bg-zinc-700 sm:top-40 sm:h-16" />
                    <span aria-hidden="true" className="absolute -right-[3px] top-28 h-16 w-[3px] rounded-r bg-zinc-700 sm:top-36 sm:h-20" />
                    <div className="relative rounded-[1.9rem] bg-zinc-950 p-[5px] shadow-[0_30px_70px_rgba(0,0,0,0.28)] ring-1 ring-zinc-700 sm:rounded-[2.7rem] sm:p-2">
                      <div className="relative overflow-hidden rounded-[1.6rem] bg-black sm:rounded-[2.25rem]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt={`Feed da ${nome}, cliente da Dua`} loading={i === 1 ? "eager" : "lazy"} className="aspect-[9/16] w-full object-cover object-top" />
                        <span aria-hidden="true" className="absolute left-1/2 top-1.5 flex h-4 w-14 -translate-x-1/2 items-center justify-end rounded-full bg-black pr-1.5 sm:top-2 sm:h-5 sm:w-20 sm:pr-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-700 sm:h-2 sm:w-2" />
                        </span>
                        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/10" />
                      </div>
                    </div>
                  </div>
                  <figcaption className="mt-3 text-center">
                    <span className="block truncate text-sm font-extrabold sm:text-base">{nome}</span>
                    <span className="block truncate text-xs text-zinc-500 sm:text-sm">{nicho}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Marcas que cuidam do social com a Dua" className="overflow-hidden pb-12 pt-2">
        <p className="px-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Marcas de moda que já cuidam do social com a Dua</p>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="dua-marquee flex w-max items-center gap-14 pr-14">
            {[...logos, ...logos].map((logo, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={logo} alt="" loading="lazy" className="h-8 max-w-[140px] shrink-0 object-contain opacity-50 brightness-0 sm:h-9" />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Hoje é improviso. Com direção, fica assim.</h2>
          <p className="mt-4 max-w-2xl text-zinc-600">Se você se reconhece no primeiro lado, o problema não é a sua peça. É a falta de uma sequência pensada antes de postar, anunciar e chamar a cliente de volta.</p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="w-fit rounded-full bg-zinc-200 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-zinc-600">✕ Hoje, no improviso</p>
              <ul className="mt-5 space-y-3">
                {dores.map((d) => (
                  <li key={d} className="flex gap-3 rounded-2xl bg-white px-5 py-4 font-medium shadow-sm ring-1 ring-black/5">
                    <span className="font-bold text-zinc-400">✕</span>{d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="w-fit rounded-full bg-black px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C8F169]">✓ Com direção, grade planejada</p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5">
                <FeedCard nome="Amiche" img="/feed_amiche.jpg" nicho="moda feminina" />
                <FeedCard nome="Flora" img="/feed_flora.jpeg" nicho="moda feminina" />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-zinc-600">Feeds reais de clientes de social media da Dua. Não é post solto bonito, é grade planejada, com cada foto no lugar certo e cada semana empurrando a cliente para a conversa e para a venda.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8F169]">Por que agência genérica não resolve</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Moda é diferente. E a Dua pensa como moda.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Coleção que gira", "O conteúdo acompanha entrada, desejo e saída da coleção, não um calendário genérico."],
              ["Grade e estoque", "A gente empurra o que tem grade para vender e segura o que já está acabando."],
              ["Lançamento contra liquidação", "Cada momento pede uma conversa: expectativa na chegada, urgência verdadeira na virada."],
              ["Criativo é a alavanca", "Provador, look completo, GRWM e carrossel certo valem mais que orçamento jogado no escuro."],
            ].map(([t, d]) => (
              <article key={t} className="rounded-3xl bg-zinc-900 p-6 ring-1 ring-white/10">
                <h3 className="text-lg font-bold">{t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{d}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-sm font-bold uppercase tracking-widest text-zinc-400">O ano da sua marca, planejado</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {meses.map((m) => <span key={m} className="rounded-full bg-zinc-900 px-3.5 py-1.5 text-sm ring-1 ring-white/10">{m}</span>)}
          </div>
        </div>
      </section>

      <section id="services" className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Frentes que se conectam, do desejo à recompra.</h2>
          <p className="mt-4 max-w-2xl text-zinc-600">Você pode começar por uma frente e conectar as outras conforme a marca cresce. O investimento de cada uma é apresentado na reunião, com escopo claro para o seu momento.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicos.map((s) => (
              <article key={s.titulo} className="flex flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <h3 className="text-xl font-extrabold tracking-tight">{s.titulo}</h3>
                <p className="mt-3 text-sm font-medium text-zinc-500">{s.dor}</p>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-700">{s.entrega}</p>
                <a href={s.href} className="mt-6 w-fit rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white">{s.cta} <span className="text-[#C8F169]">→</span></a>
              </article>
            ))}
          </div>

          <article className="mt-6 grid items-center gap-6 rounded-[2rem] bg-[#C8F169] p-7 sm:p-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em]">Produto digital da Dua</p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">Plano 90 Dias de conteúdo, pronto para executar.</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-zinc-800">Para marca em lançamento ou com pouco investimento: direção, calendário de 12 semanas, roteiros, legendas e Stories em PDF, feito para a sua marca e entregue em até 24h no WhatsApp.</p>
            </div>
            <div className="rounded-3xl bg-black p-6 text-center text-white">
              <p className="text-4xl font-extrabold">R$ 297</p>
              <p className="mt-1 text-sm text-zinc-400">pagamento único no Pix</p>
              <a href="https://crm.duacriativa.com.br/plano-90-dias" className="mt-5 block rounded-full bg-[#C8F169] px-6 py-3.5 font-bold text-black">Quero meu plano →</a>
            </div>
          </article>
        </div>
      </section>

      <section id="methodology" className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Método DUA LAB</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Gerar desejo, trazer gente nova e transformar interesse em venda.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {passos.map(([t, d], i) => (
              <article key={t} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black font-extrabold text-[#C8F169]">{i + 1}</span>
                <h3 className="mt-4 font-extrabold tracking-tight">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cases" className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Marcas reais, com direção de verdade.</h2>
          <p className="mt-4 max-w-2xl text-zinc-600">Feeds completos de clientes de social media da Dua. É esse padrão de grade, ritmo e identidade que a gente desenha para a sua marca.</p>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {feeds.map(([nome, img]) => <FeedCard key={nome} nome={nome} img={img} nicho="cliente Dua" />)}
          </div>

          <h3 className="mt-16 text-2xl font-extrabold tracking-tight sm:text-3xl">Bastidor de produção real</h3>
          <p className="mt-3 max-w-2xl text-zinc-600">Shooting, captação e direção acontecem com a equipe junto da marca. Conteúdo bonito nasce de produção pensada, não de sorte.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} src={`/bastidor${n}.jpg`} alt="Bastidor de produção de conteúdo da Dua Criativa" loading="lazy" className="aspect-[3/4] w-full rounded-3xl object-cover" />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/team-photo.png" alt="Equipe da Dua Criativa" loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Quem faz acontecer</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">Daniel e Ariela, estratégia e criação perto da sua marca.</h2>
            <p className="mt-4 leading-relaxed text-zinc-600">A Dua nasceu em Fortaleza cuidando de marcas de moda de perto: conteúdo, tráfego e recompra pensados pela mesma equipe, com canal direto e leitura de resultado toda semana.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
                <h3 className="font-extrabold">É para você se</h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                  <li>✓ Sua marca já vende e quer crescer com direção</li>
                  <li>✓ Você quer conteúdo que gera desejo e conversa</li>
                  <li>✓ Topa planejar coleção, campanha e recompra</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
                <h3 className="font-extrabold">Não é para você se</h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                  <li>✕ Você procura só o menor preço</li>
                  <li>✕ Espera resultado em uma semana</li>
                  <li>✕ Não quer mostrar produto, processo e bastidor</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Perguntas frequentes</h2>
          <div className="mt-8 space-y-3">
            {faq.map(([q, a]) => (
              <details key={q} className="group rounded-3xl bg-white px-6 py-5 ring-1 ring-black/5">
                <summary className="cursor-pointer list-none font-bold marker:hidden">{q}<span className="float-right text-zinc-400 group-open:rotate-45">+</span></summary>
                <p className="mt-3 leading-relaxed text-zinc-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 pb-20 pt-4">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-black px-6 py-14 text-white sm:px-12">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/dua/icone-dua.png" alt="" loading="lazy" className="h-14 w-14 rounded-2xl object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/dua/logo-dua-branca.png" alt="dua." loading="lazy" className="mt-5 h-11 w-auto object-contain" />
              <h2 className="mt-7 text-3xl font-extrabold tracking-tight sm:text-5xl">Sua marca merece vender mais, com direção.</h2>
              <p className="mt-4 max-w-md leading-relaxed text-zinc-400">Preencha o cadastro e a gente te chama no WhatsApp para agendar a reunião estratégica e entender o momento da sua marca.</p>
              <p className="mt-8 text-sm text-zinc-500">Av. Santos Dumont, 5335, Sala 817, Papicu, Fortaleza · suporte@duacriativa.com · @duacriativa</p>
            </div>
            <div className="rounded-3xl bg-white p-6 text-zinc-950 sm:p-8">
              <h3 className="text-2xl font-extrabold tracking-tight">Agendar reunião estratégica</h3>
              <p className="mb-7 mt-2 text-sm text-zinc-500">Conte sobre a sua marca. O retorno chega no seu WhatsApp.</p>
              <Suspense fallback={<div className="flex h-40 items-center justify-center animate-pulse font-bold">Carregando...</div>}>
                <LeadFormInterativo clientSlug="dua-criativa" origem="LP oficial Dua" origemSlug="lp-oficial-dua" />
              </Suspense>
            </div>
          </div>
        </div>
        <footer className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-2 pt-10 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/dua/logo-dua-preta.png" alt="dua." loading="lazy" className="h-6 w-auto object-contain" />
          <p className="text-sm text-zinc-500">Marketing para marcas de moda · Fortaleza · © 2026 Dua Criativa</p>
        </footer>
      </section>
    </main>
  );
}

