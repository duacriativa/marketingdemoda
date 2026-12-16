"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

const DUA_WA = "5585989011558";

const INTERESSE_OPTIONS = [
  "Conteúdo e redes sociais",
  "Tráfego pago",
  "Shooting e captação",
  "Criação de e-commerce",
  "CRM e recompra",
  "Ainda não sei, quero orientação",
];

const TIPO_MARCA_OPTIONS = [
  "Fabricante",
  "Revendedora",
  "Marca própria com produção terceirizada",
];

const CANAL_VENDA_OPTIONS = [
  "Loja física",
  "Loja online",
  "Loja física e online",
  "Só Instagram e WhatsApp",
];

const TIPO_VENDA_OPTIONS = ["Varejo", "Atacado", "Varejo e atacado"];

const FATURAMENTO_OPTIONS = [
  "Ainda não faturo",
  "Menos de R$ 10 mil",
  "R$ 10 mil a R$ 20 mil",
  "R$ 20 mil a R$ 30 mil",
  "R$ 30 mil a R$ 50 mil",
  "Acima de R$ 50 mil",
];

const CIDADE_OPTIONS = ["Fortaleza", "Outra cidade do Ceará", "Outro estado"];

const URGENCIA_OPTIONS = [
  "Preciso resolver agora",
  "Nas próximas semanas",
  "Nos próximos meses",
  "Só pesquisando por enquanto",
];

function calcularRota(faturamento: string, cidade: string, urgencia: string) {
  if (faturamento === "Ainda não faturo" || faturamento === "Menos de R$ 10 mil") {
    return {
      slug: "plano-90-dias",
      label: "Plano 90 Dias",
      titulo: "Seu próximo passo é o Plano 90 Dias",
      texto: "Para o momento da sua marca, o caminho mais inteligente é começar com direção pronta para executar, sem assumir um contrato mensal agora. O Plano 90 Dias custa R$ 297 no Pix e chega em PDF no seu WhatsApp em até 24h.",
      cta: "Quero meu Plano 90 Dias por R$ 297",
      href: "https://crm.duacriativa.com.br/plano-90-dias",
    };
  }
  if (faturamento === "R$ 10 mil a R$ 20 mil" && cidade === "Fortaleza") {
    return {
      slug: "shooting-fortaleza",
      label: "Shooting e captação em Fortaleza",
      titulo: "Vamos falar de produção presencial",
      texto: "Como sua marca está em Fortaleza, shooting e captação avulsa fazem sentido para elevar o conteúdo sem começar por um contrato grande. Abrimos seu WhatsApp para a equipe entender suas peças e montar o próximo passo.",
      cta: "Continuar no WhatsApp",
      href: "",
    };
  }
  if (faturamento === "R$ 10 mil a R$ 20 mil") {
    return {
      slug: "trafego-com-direcao-conteudo",
      label: "Tráfego pago com direção de conteúdo",
      titulo: "Vamos aumentar a demanda com direção",
      texto: "Fora de Fortaleza, o caminho é tráfego pago para trazer mais gente, com direção de conteúdo junto para o anúncio não queimar orçamento. O Plano 90 Dias pode guiar esse conteúdo enquanto a campanha roda. Abrimos seu WhatsApp para montar esse caminho.",
      cta: "Continuar no WhatsApp",
      href: "",
    };
  }
  if (faturamento === "Acima de R$ 50 mil") {
    return {
      slug: urgencia === "Preciso resolver agora" ? "call-prioritaria-icp-urgente" : "call-prioritaria-icp",
      label: urgencia === "Preciso resolver agora" ? "Call prioritária ICP, urgência agora" : "Call prioritária ICP",
      titulo: "Sua marca tem perfil para conversar com a Dua",
      texto: "Recebemos seu cadastro com prioridade pelo momento da marca. Abrimos seu WhatsApp para a equipe seguir com o agendamento da reunião estratégica.",
      cta: "Continuar no WhatsApp",
      href: "",
    };
  }
  return {
    slug: "call-comercial",
    label: "Call comercial",
    titulo: "Vamos conversar sobre o próximo passo",
    texto: "Pelo faturamento da sua marca, já faz sentido uma conversa comercial para entender peças, canal de venda e a frente certa para começar. Abrimos seu WhatsApp para seguir com o agendamento.",
    cta: "Continuar no WhatsApp",
    href: "",
  };
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function trackPixelLead(faturamento: string) {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "Lead", {
      content_category: faturamento,
      content_name: "dua-criativa-form",
    });
  }
}

function mascaraWhatsapp(valor: string) {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

type Props = {
  clientSlug: string;
  origem?: string;
  origemSlug?: string;
  interesseInicial?: string[];
};

export default function LeadFormInterativo({
  clientSlug,
  origem = "LP oficial Dua",
  origemSlug = "lp-oficial-dua",
  interesseInicial = [],
}: Props) {
  const searchParams = useSearchParams();
  const [passo, setPasso] = useState(0);
  const [interesses, setInteresses] = useState<string[]>(interesseInicial);
  const [form, setForm] = useState({
    tipoMarca: "",
    canalVenda: "",
    tipoVenda: "",
    faturamento: "",
    cidade: "",
    urgencia: "",
    name: "",
    marca: "",
    instagram: "",
    whatsapp: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const totalPassos = 9;
  const progresso = Math.round(((passo + 1) / totalPassos) * 100);

  const interesseTexto = interesses.join(", ");
  const modeloTexto = [form.tipoMarca, form.canalVenda, form.tipoVenda]
    .filter(Boolean)
    .join(", ");

  function alternarInteresse(valor: string) {
    setError("");
    setInteresses((prev) => {
      if (valor === "Ainda não sei, quero orientação") {
        return prev.includes(valor) ? [] : [valor];
      }
      const semOrientacao = prev.filter((i) => i !== "Ainda não sei, quero orientação");
      return semOrientacao.includes(valor)
        ? semOrientacao.filter((i) => i !== valor)
        : [...semOrientacao, valor];
    });
  }

  function escolher(campo: "tipoMarca" | "canalVenda" | "tipoVenda" | "faturamento" | "cidade" | "urgencia", valor: string) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setError("");
    setTimeout(() => setPasso((p) => Math.min(p + 1, totalPassos - 1)), 180);
  }

  function validarPasso(): boolean {
    if (passo === 0 && interesses.length === 0) {
      setError("Escolhe pelo menos uma frente para continuar.");
      return false;
    }
    if (passo === 7 && form.name.trim().length < 2) {
      setError("Conta pra gente o seu nome para continuar.");
      return false;
    }
    if (passo === 8) {
      if (form.whatsapp.replace(/\D/g, "").length < 10) {
        setError("Confere o WhatsApp com DDD para a gente conseguir te chamar.");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setError("Confere o e-mail, parece que faltou alguma parte.");
        return false;
      }
    }
    setError("");
    return true;
  }

  function avancar() {
    if (validarPasso()) setPasso((p) => Math.min(p + 1, totalPassos - 1));
  }

  function voltar() {
    setError("");
    setPasso((p) => Math.max(p - 1, 0));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validarPasso()) return;
    setLoading(true);
    setError("");

    const utms: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => {
      const v = searchParams.get(k);
      if (v) utms[k] = v;
    });

    // A API atual le as UTMs da URL enviada em source e repassa
    // utm_source, utm_medium e utm_campaign para o CRM.
    // Origem e interesse vao embutidos nessa mesma URL e na
    // mensagem do WhatsApp, sem campo novo e sem quebrar schema.
    const rota = calcularRota(form.faturamento, form.cidade, form.urgencia);
    const observacoes = `Origem: ${origem} (${window.location.pathname}) | Interesse: ${interesseTexto} | Tipo de marca: ${form.tipoMarca} | Canal de venda: ${form.canalVenda} | Vende no: ${form.tipoVenda} | Faturamento: ${form.faturamento} | Cidade: ${form.cidade} | Urgência: ${form.urgencia} | Rota sugerida: ${rota.label}`;
    const sourceUrl = new URL(window.location.href);
    sourceUrl.searchParams.set("origem", origemSlug);
    sourceUrl.searchParams.set("interesse", interesseTexto);
    sourceUrl.searchParams.set("tipo_marca", form.tipoMarca);
    sourceUrl.searchParams.set("canal_venda", form.canalVenda);
    sourceUrl.searchParams.set("tipo_venda", form.tipoVenda);
    sourceUrl.searchParams.set("cidade", form.cidade);
    sourceUrl.searchParams.set("urgencia", form.urgencia);
    sourceUrl.searchParams.set("rota", rota.slug);
    Object.entries(utms).forEach(([k, v]) => sourceUrl.searchParams.set(k, v));
    if (document.referrer) sourceUrl.searchParams.set("referrer", document.referrer);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          whatsapp: form.whatsapp,
          email: form.email,
          instagram: form.instagram,
          faturamento: form.faturamento,
          modelo: modeloTexto,
          tipoMarca: form.tipoMarca,
          canalVenda: form.canalVenda,
          tipoVenda: form.tipoVenda,
          marca: form.marca,
          origem,
          origemSlug,
          interesse: interesseTexto,
          interesses,
          cidade: form.cidade,
          urgencia: form.urgencia,
          roteamento: rota.label,
          rota: rota.slug,
          observacoes,
          ...utms,
          clientSlug,
          source: sourceUrl.toString(),
        }),
      });

      if (!res.ok) throw new Error("Erro ao enviar");

      setSuccess(true);
      trackPixelLead(form.faturamento);

      const utmTexto = Object.entries(utms)
        .map(([k, v]) => `${k}: ${v}`)
        .join(" | ");
      const msg = encodeURIComponent(
        `Olá! Me chamo ${form.name} e acabei de preencher o formulário da Dua Criativa.\n\nOrigem: ${origem} (${window.location.pathname})\nInteresse: ${interesseTexto}\nMarca: ${form.marca || "Não informado"}\nInstagram: ${form.instagram || "Não informado"}\nFaturamento: ${form.faturamento}\nCidade: ${form.cidade}\nUrgência: ${form.urgencia}\nRota sugerida: ${rota.label}\nTipo de marca: ${form.tipoMarca}\nCanal de venda: ${form.canalVenda}\nVende no: ${form.tipoVenda}${utmTexto ? `\nUTM: ${utmTexto}` : ""}\n\nQuero seguir com o próximo passo para a minha marca.`
      );
      setTimeout(() => {
        window.open(`https://wa.me/${DUA_WA}?text=${msg}`, "_blank");
      }, 500);
    } catch {
      setError("Ops! Não conseguimos enviar agora. Suas respostas continuam aqui, tenta de novo ou chama a gente no WhatsApp.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    const rota = calcularRota(form.faturamento, form.cidade, form.urgencia);
    return (
      <div className="py-8 text-center">
        <div className="mb-4 text-4xl">🎉</div>
        <h4 className="mb-2 text-xl font-extrabold text-zinc-950">{rota.titulo}</h4>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-zinc-500">{rota.texto}</p>
        {rota.href && (
          <a href={rota.href} className="mt-6 inline-flex rounded-full bg-black px-6 py-3.5 font-extrabold text-white transition hover:bg-zinc-800">
            {rota.cta}
          </a>
        )}
      </div>
    );
  }

  const opcoesPasso =
    passo === 1
      ? { campo: "tipoMarca" as const, opcoes: TIPO_MARCA_OPTIONS, titulo: "Sua marca é:" }
      : passo === 2
        ? { campo: "canalVenda" as const, opcoes: CANAL_VENDA_OPTIONS, titulo: "Onde você vende hoje?" }
        : passo === 3
          ? { campo: "tipoVenda" as const, opcoes: TIPO_VENDA_OPTIONS, titulo: "Você vende no:" }
          : passo === 4
            ? { campo: "faturamento" as const, opcoes: FATURAMENTO_OPTIONS, titulo: "Qual o faturamento mensal da sua marca?" }
            : passo === 5
              ? { campo: "cidade" as const, opcoes: CIDADE_OPTIONS, titulo: "Onde sua marca está?" }
              : passo === 6
                ? { campo: "urgencia" as const, opcoes: URGENCIA_OPTIONS, titulo: "Quando você quer resolver isso?" }
                : null;

  const inputClass =
    "w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-zinc-950 placeholder-zinc-400 outline-none transition focus:border-black focus:bg-white";

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-zinc-400">
        <span>Passo {passo + 1} de {totalPassos}</span>
        <span>{progresso}%</span>
      </div>
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-zinc-100" aria-hidden="true">
        <div className="h-full rounded-full bg-lime-300 transition-all duration-300" style={{ width: `${progresso}%` }} />
      </div>

      {passo === 0 && (
        <fieldset>
          <legend className="mb-1 text-lg font-extrabold tracking-tight text-zinc-950">O que você procura para a sua marca?</legend>
          <p className="mb-4 text-sm text-zinc-500">Pode escolher mais de uma frente.</p>
          <div className="space-y-2.5">
            {INTERESSE_OPTIONS.map((opcao) => {
              const ativa = interesses.includes(opcao);
              return (
                <button
                  key={opcao}
                  type="button"
                  onClick={() => alternarInteresse(opcao)}
                  aria-pressed={ativa}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left font-semibold transition ${
                    ativa
                      ? "border-black bg-black text-white"
                      : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-black hover:bg-white"
                  }`}
                >
                  <span>{opcao}</span>
                  <span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-sm font-extrabold ${ativa ? "border-lime-300 bg-lime-300 text-black" : "border-zinc-300 text-transparent"}`}>✓</span>
                </button>
              );
            })}
          </div>
          <button type="button" onClick={avancar} disabled={interesses.length === 0} className="mt-5 w-full rounded-full bg-black py-4 font-extrabold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40">
            Continuar{interesses.length > 1 ? ` com ${interesses.length} frentes` : ""}
          </button>
        </fieldset>
      )}

      {opcoesPasso && (
        <fieldset>
          <legend className="mb-4 text-lg font-extrabold tracking-tight text-zinc-950">{opcoesPasso.titulo}</legend>
          <div className="space-y-2.5">
            {opcoesPasso.opcoes.map((opcao) => {
              const ativa = form[opcoesPasso.campo] === opcao;
              return (
                <button
                  key={opcao}
                  type="button"
                  onClick={() => escolher(opcoesPasso.campo, opcao)}
                  aria-pressed={ativa}
                  className={`w-full rounded-2xl border px-4 py-3.5 text-left font-semibold transition ${
                    ativa
                      ? "border-black bg-black text-white"
                      : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-black hover:bg-white"
                  }`}
                >
                  {opcao}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {passo === 7 && (
        <div className="space-y-4">
          <h4 className="text-lg font-extrabold tracking-tight text-zinc-950">Como a gente te chama?</h4>
          <div>
            <label htmlFor="lead-name" className="mb-1 block text-xs font-bold uppercase tracking-wide text-zinc-400">Nome e sobrenome *</label>
            <input id="lead-name" type="text" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Seu nome" className={inputClass} />
          </div>
          <div>
            <label htmlFor="lead-marca" className="mb-1 block text-xs font-bold uppercase tracking-wide text-zinc-400">Nome da marca</label>
            <input id="lead-marca" type="text" autoComplete="organization" value={form.marca} onChange={(e) => setForm({ ...form, marca: e.target.value })} placeholder="Nome da sua marca" className={inputClass} />
          </div>
          <div>
            <label htmlFor="lead-instagram" className="mb-1 block text-xs font-bold uppercase tracking-wide text-zinc-400">Instagram da sua marca</label>
            <input id="lead-instagram" type="text" autoComplete="off" value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} placeholder="@suamarca" className={inputClass} />
          </div>
          <button type="button" onClick={avancar} className="w-full rounded-full bg-black py-4 font-extrabold text-white transition hover:bg-zinc-800">Continuar</button>
        </div>
      )}

      {passo === 8 && (
        <div className="space-y-4">
          <h4 className="text-lg font-extrabold tracking-tight text-zinc-950">Para onde a gente te chama?</h4>
          <div>
            <label htmlFor="lead-whatsapp" className="mb-1 block text-xs font-bold uppercase tracking-wide text-zinc-400">WhatsApp *</label>
            <input id="lead-whatsapp" type="tel" inputMode="tel" autoComplete="tel" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: mascaraWhatsapp(e.target.value) })} placeholder="(85) 99999-9999" className={inputClass} />
          </div>
          <div>
            <label htmlFor="lead-email" className="mb-1 block text-xs font-bold uppercase tracking-wide text-zinc-400">E-mail *</label>
            <input id="lead-email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="seu@email.com" className={inputClass} />
          </div>
          <button type="submit" disabled={loading} className="w-full rounded-full bg-lime-300 py-4 text-lg font-extrabold text-black transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? "Enviando..." : "Solicitar orçamento"}
          </button>
          <p className="text-center text-xs text-zinc-400">🔒 Seus dados estão seguros. Sem spam.</p>
        </div>
      )}

      {error && <p role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</p>}

      {passo > 0 && (
        <button type="button" onClick={voltar} className="mt-5 text-sm font-bold text-zinc-400 underline-offset-4 transition hover:text-zinc-950 hover:underline">
          Voltar
        </button>
      )}
    </form>
  );
}
