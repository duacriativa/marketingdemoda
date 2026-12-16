import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { Suspense } from "react";
import LeadFormInterativo from "@/components/LeadFormInterativo";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: "Social media para marcas de moda · Dua Criativa",
  description: "Gestão de redes sociais e conteúdo para marcas de moda: estratégia, calendário, roteiros, captação, Stories, posts e Reels com direção para gerar desejo e vender todo dia.",
  icons: { icon: "/dua/icone-dua.png", shortcut: "/dua/icone-dua.png", apple: "/dua/icone-dua.png" },
  openGraph: {
    title: "Social media para marcas de moda · Dua Criativa",
    description: "Conteúdo com direção para a sua marca gerar desejo, conversa e venda todo dia, sem improviso.",
    images: ["/feed_amiche.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

const WA = "https://wa.me/5585989011558?text=" + encodeURIComponent("Olá! Vim pela página de social e conteúdo da Dua e quero conhecer o trabalho de vocês para a minha marca.");

const logos = [
  "/client-logo-1.png", "/client-logo-2.png", "/client-logo-3.png", "/client-logo-4.png", "/client-logo-5.png",
  "/IMG_9361-removebg-preview.png", "/images-removebg-preview.png", "/MYSLA%20vinho.png",
  "/logo%20amofrozinha%20pink.png",
  "/ID%20VISUAL%20NARA%20PAIVA_LOGO%20PRINCIPAL%20FUNDO%20CLARO%20RETANGULAR_SEM%20FUNDO.png",
  "/LOGO-AMICHE---2024---PNG---BLACK.png", "/NOVA%20MARCA-VERMELHA.png",
];

const dores = [
  "Você posta quando dá e o perfil fica parado nos dias de correria",
  "A coleção chega, mas o conteúdo não acompanha o lançamento",
  "Stories sem sequência, que não levam a cliente para a conversa",
  "Medo de depender só do rosto da dona para aparecer",
  "Peça boa com foto fraca, que não passa o desejo que ela merece",
  "A concorrente vende mais com produto pior, porque aparece melhor",
];

const entregas = [
  {
    titulo: "Estratégia e calendário",
    texto: "Posicionamento, pilares de conteúdo e calendário pensado no ritmo da moda: lançamento, desejo, prova, conversa e venda, mês a mês.",
  },
  {
    titulo: "Roteiros que a equipe executa",
    texto: "Provador, look completo, GRWM, bastidor e carrossel com roteiro claro, para gravar sem travar e sem depender de ideia na hora.",
  },
  {
    titulo: "Captação e shooting",
    texto: "Direção e produção de foto e vídeo para coleção, campanha e conteúdo da semana, com a cara da sua marca e foco na peça que precisa girar.",
  },
  {
    titulo: "Stories com sequência",
    texto: "Stories escritos para gerar conversa todo dia: enquete, desejo, prova, chamada para o direct e caminho curto até a compra.",
  },
  {
    titulo: "Posts e Reels com grade",
    texto: "Grade planejada, artes, legendas e Reels em ritmo semanal, para o perfil parecer uma marca e não um álbum de fotos soltas.",
  },
  {
    titulo: "Gestão e análise",
    texto: "Leitura do que gerou conversa e venda, ajuste da semana seguinte e plano do mês com base no que a cliente respondeu.",
  },
];

const passos = [
  ["Diagnóstico", "A gente lê seu perfil, suas peças, seu canal de venda e seu momento de coleção antes de propor qualquer coisa."],
  ["Planejamento", "Estratégia, pilares, calendário e roteiros definidos com antecedência, para a semana não depender de improviso."],
  ["Criação", "Captação, artes, legendas, Stories e Reels produzidos com direção e identidade da sua marca."],
  ["Gestão e otimização", "Publicação, leitura de resposta e ajuste contínuo do que empurra desejo, conversa e venda."],
];

const feeds = [
  ["Amiche", "/feed_amiche.jpg", "moda feminina"],
  ["Alit", "/feed-alit.jpg", "moda fitness"],
  ["Flora Minha", "/feed_flora.jpeg", "moda infantil"],
  ["Del Carmen", "/feed_delcarmen.jpeg", "cliente Dua"],
  ["Doce Caju", "/feed_docecaju.jpeg", "cliente Dua"],
  ["Mysla", "/feed_mysla.jpeg", "cliente Dua"],
];

const faq = [
  ["Preciso aparecer nos vídeos?", "Não precisa ser só o seu rosto. A gente monta formatos com provador, equipe, clientes, bastidor e produto em cena. Quando a dona aparece, é com roteiro e direção, sem exposição forçada."],
  ["Quem cria o conteúdo?", "A equipe da Dua cuida de estratégia, calendário, roteiros, artes, legendas e direção. A captação é produzida com a sua marca, na loja, no estúdio ou em locação, conforme a coleção e a cidade."],
  ["Vocês atendem fora de Fortaleza?", "Sim. A Dua fica em Fortaleza e atende marcas de moda de outras cidades com planejamento, roteiros e produção combinada. Na reunião a gente confirma o formato ideal para a sua operação."],
  ["Em quanto tempo a gente começa?", "Depois da reunião e do fechamento, a gente faz o diagnóstico e monta o primeiro planejamento. O prazo exato depende do momento da coleção e é alinhado com você antes de começar."],
  ["Quanto custa a gestão de social?", "O investimento é apresentado na reunião de vendas, depois de entender sua marca, seu canal e o escopo que faz sentido. Sem pacote genérico e sem preço solto que não conversa com o seu momento."],
  ["Tem contrato e fidelidade?", "As condições de contrato, prazo e aviso são apresentadas com clareza na proposta, antes de qualquer assinatura. Você decide sabendo exatamente o que está contratando."],
  ["E se eu ainda estou começando?", "Para marca em lançamento ou com pouco investimento, o Plano 90 Dias entrega a direção completa em PDF por R$ 297. Quando a marca ganha tração, a gestão entra para executar com você."],
];

function PostCard({ nome, img, nicho }: { nome: string; img: string; nicho: string }) {
  return (
    <figure className="overflow-hidden rounded-3xl bg-black shadow-[0_18px_50px_rgba(0,0,0,0.16)] ring-1 ring-black/5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={`Post real da ${nome}, cliente de social media da Dua`} loading="lazy" className="block h-auto w-full" />
      <figcaption className="flex items-baseline gap-2 bg-white px-4 py-3">
        <span className="text-sm font-bold">{nome}</span>
        <span className="text-xs text-zinc-500">{nicho}</span>
      </figcaption>
    </figure>
  );
}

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

export default function SocialPage() {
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
            <span className="hidden truncate text-sm text-zinc-500 lg:block">Social media para marcas de moda</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#entregas" className="hover:opacity-60">O que fazemos</a>
            <a href="#methodology" className="hover:opacity-60">Método</a>
            <a href="#cases" className="hover:opacity-60">Cases</a>
          </nav>
          <a href="#contact" className="shrink-0 rounded-full bg-black px-4 py-2.5 text-sm font-bold text-white sm:px-5">Agendar reunião <span className="text-[#C8F169]">→</span></a>
        </div>
      </header>

      <section id="top" className="px-5 pb-14 pt-32 sm:pt-40">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mx-auto w-fit rounded-full bg-black px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C8F169]">Social media para marcas de moda</p>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Sua marca postando com direção, gerando desejo todo dia.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            A Dua cuida do conteúdo da sua marca de moda: estratégia, calendário, roteiros, captação, Stories e grade planejada para a cliente desejar, conversar e comprar.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#contact" className="w-full rounded-full bg-black px-7 py-4 text-base font-bold text-white sm:w-auto">Quero conteúdo com direção <span className="text-[#C8F169]">→</span></a>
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
              {[["Alit", "/phone-alit.png", "moda fitness"], ["Amiche", "/phone-amiche.png", "moda feminina"], ["Flora Minha", "/phone-flora.png", "moda infantil"]].map(([nome, img, nicho], i) => (
                <figure key={nome} className="min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`Celular com o feed da ${nome}, cliente da Dua`} loading={i === 1 ? "eager" : "lazy"} className={`mx-auto block h-auto w-full drop-shadow-[0_30px_50px_rgba(0,0,0,0.25)] ${i === 1 ? "max-w-[320px]" : "max-w-[280px]"}`} />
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

      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Hoje é improviso. Com direção, o conteúdo vende.</h2>
          <p className="mt-4 max-w-2xl text-zinc-600">Se você se reconhece no primeiro lado, o problema não é a sua peça. É postar sem sequência pensada antes, sem roteiro e sem saber qual conteúdo empurra a cliente para a conversa.</p>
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
                <PostCard nome="Amiche" img="/post-amiche.jpg" nicho="moda feminina" />
                <PostCard nome="FAV" img="/post-fav.jpg" nicho="moda infantil" />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-zinc-600">Posts reais de clientes de social media da Dua. Não é post solto bonito, é conteúdo dentro de uma grade planejada, com cada foto no lugar certo e cada semana empurrando a cliente para a conversa e para a venda.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="entregas" className="bg-black px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8F169]">O que a Dua faz todo mês</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Conteúdo completo, sem você precisar pensar no post de amanhã.</h2>
          <p className="mt-4 max-w-2xl text-zinc-400">Ritmo semanal, grade planejada e direção de moda. O escopo exato é montado para o seu momento e apresentado na reunião, sem pacote genérico.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {entregas.map((e) => (
              <article key={e.titulo} className="rounded-3xl bg-zinc-900 p-6 ring-1 ring-white/10">
                <h3 className="text-lg font-extrabold tracking-tight">{e.titulo}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{e.texto}</p>
              </article>
            ))}
          </div>
          <a href="#contact" className="mt-10 inline-block rounded-full bg-[#C8F169] px-7 py-4 font-bold text-black">Quero esse conteúdo na minha marca →</a>
        </div>
      </section>

      <section id="methodology" className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Como funciona</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Do diagnóstico à grade no ar, em quatro passos.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Feeds reais, com direção de verdade.</h2>
          <p className="mt-4 max-w-2xl text-zinc-600">Grades completas de clientes de social media da Dua. É esse padrão de ritmo, identidade e sequência que a gente desenha para a sua marca.</p>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {feeds.map(([nome, img, nicho]) => <FeedCard key={nome} nome={nome} img={img} nicho={nicho} />)}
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
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-7 ring-1 ring-black/5 sm:p-9">
              <h2 className="text-2xl font-extrabold tracking-tight">É para você se</h2>
              <ul className="mt-5 space-y-3 text-zinc-700">
                <li>✓ Sua marca já vende e quer crescer com conteúdo profissional</li>
                <li>✓ Você fatura acima de R$ 50 mil e quer direção, não só post</li>
                <li>✓ Está crescendo e quer sair do improviso com ritmo semanal</li>
                <li>✓ Topa planejar coleção, campanha e conteúdo com antecedência</li>
              </ul>
            </div>
            <div className="rounded-[2rem] bg-white p-7 ring-1 ring-black/5 sm:p-9">
              <h2 className="text-2xl font-extrabold tracking-tight">Não é para você se</h2>
              <ul className="mt-5 space-y-3 text-zinc-700">
                <li>✕ Você procura só o menor preço para postar qualquer coisa</li>
                <li>✕ Espera que um post resolva a venda da coleção inteira</li>
                <li>✕ Não quer mostrar produto, processo e bastidor da marca</li>
                <li>✕ Ainda não vende e precisa primeiro validar a marca</li>
              </ul>
            </div>
          </div>

          <article className="mt-6 grid items-center gap-6 rounded-[2rem] bg-[#C8F169] p-7 sm:p-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em]">Ainda está começando?</p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">Plano 90 Dias de conteúdo, pronto para executar.</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-zinc-800">Direção, calendário de 12 semanas, roteiros, legendas e Stories em PDF, feito para a sua marca e entregue em até 24h no WhatsApp. O caminho certo antes da gestão mensal.</p>
            </div>
            <div className="rounded-3xl bg-black p-6 text-center text-white">
              <p className="text-4xl font-extrabold">R$ 297</p>
              <p className="mt-1 text-sm text-zinc-400">pagamento único no Pix</p>
              <a href="https://crm.duacriativa.com.br/plano-90-dias" className="mt-5 block rounded-full bg-[#C8F169] px-6 py-3.5 font-bold text-black">Quero meu plano →</a>
            </div>
          </article>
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
              <h2 className="mt-7 text-3xl font-extrabold tracking-tight sm:text-5xl">Sua marca merece conteúdo que vende, com direção.</h2>
              <p className="mt-4 max-w-md leading-relaxed text-zinc-400">Preencha o cadastro e a gente te chama no WhatsApp para agendar a reunião estratégica e entender o momento da sua marca.</p>
              <p className="mt-8 text-sm text-zinc-500">Av. Santos Dumont, 5335, Sala 817, Papicu, Fortaleza · suporte@duacriativa.com · @duacriativa</p>
            </div>
            <div className="rounded-3xl bg-white p-6 text-zinc-950 sm:p-8">
              <h3 className="text-2xl font-extrabold tracking-tight">Agendar reunião estratégica</h3>
              <p className="mb-7 mt-2 text-sm text-zinc-500">Conte sobre a sua marca. O retorno chega no seu WhatsApp.</p>
              <Suspense fallback={<div className="flex h-40 items-center justify-center animate-pulse font-bold">Carregando...</div>}>
                <LeadFormInterativo clientSlug="dua-criativa" origem="LP Social e Conteúdo" origemSlug="lp-social-conteudo" interesseInicial={["Conteúdo e redes sociais"]} />
              </Suspense>
            </div>
          </div>
        </div>
        <footer className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-2 pt-10 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/dua/logo-dua-preta.png" alt="dua." loading="lazy" className="h-6 w-auto object-contain" />
          <p className="text-sm text-zinc-500">Social media para marcas de moda · Fortaleza · © 2026 Dua Criativa</p>
        </footer>
      </section>
    </main>
  );
}
