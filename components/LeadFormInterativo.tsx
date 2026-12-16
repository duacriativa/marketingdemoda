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

const MODELO_OPTIONS = [
  "E-commerce próprio",
  "Instagram/WhatsApp",
  "Marketplace (Shopee, Mercado Livre)",
  "Loja física + online",
  "Atacado",
];

const FATURAMENTO_OPTIONS = [
  "Menos de R$ 50k/mês",
  "R$ 50k a R$ 100k/mês",
  "R$ 100k a R$ 150k/mês",
  "Acima de R$ 150k/mês",
];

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
};

export default function LeadFormInterativo({
  clientSlug,
  origem = "LP oficial Dua",
  origemSlug = "lp-oficial-dua",
}: Props) {
  const searchParams = useSearchParams();
  const [passo, setPasso] = useState(0);
  const [form, setForm] = useState({
    interesse: "",
    modelo: "",
    faturamento: "",
    name: "",
    instagram: "",
    whatsapp: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const totalPassos = 5;
  const progresso = Math.round(((passo + 1) / totalPassos) * 100);

  function escolher(campo: "interesse" | "modelo" | "faturamento", valor: string) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setError("");
    setTimeout(() => setPasso((p) => Math.min(p + 1, totalPassos - 1)), 180);
  }

  function validarPasso(): boolean {
    if (passo === 3 && form.name.trim().length < 2) {
      setError("Conta pra gente o seu nome para continuar.");
      return false;
    }
    if (passo === 4) {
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
    const sourceUrl = new URL(window.location.href);
    sourceUrl.searchParams.set("origem", origemSlug);
    sourceUrl.searchParams.set("interesse", form.interesse);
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
          modelo: form.modelo,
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
        `Olá! Me chamo ${form.name} e acabei de preencher o formulário da Dua Criativa.\n\nOrigem: ${origem} (${window.location.pathname})\nInteresse: ${form.interesse}\nInstagram: ${form.instagram || "Não informado"}\nFaturamento: ${form.faturamento}\nModelo de venda: ${form.modelo}${utmTexto ? `\nUTM: ${utmTexto}` : ""}\n\nQuero agendar minha reunião estratégica!`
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
    return (
      <div className="py-8 text-center">
        <div className="mb-4 text-4xl">🎉</div>
        <h4 className="mb-2 text-xl font-extrabold text-zinc-950">Perfeito! Abrindo seu WhatsApp…</h4>
        <p className="text-sm text-zinc-500">Nosso time vai confirmar em até 10 minutos.</p>
      </div>
    );
  }

  const opcoesPasso =
    passo === 0
      ? { campo: "interesse" as const, opcoes: INTERESSE_OPTIONS, titulo: "O que você procura para a sua marca?" }
      : passo === 1
        ? { campo: "modelo" as const, opcoes: MODELO_OPTIONS, titulo: "Como sua marca vende hoje?" }
        : passo === 2
          ? { campo: "faturamento" as const, opcoes: FATURAMENTO_OPTIONS, titulo: "Qual o faturamento mensal aproximado?" }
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

      {passo === 3 && (
        <div className="space-y-4">
          <h4 className="text-lg font-extrabold tracking-tight text-zinc-950">Como a gente te chama?</h4>
          <div>
            <label htmlFor="lead-name" className="mb-1 block text-xs font-bold uppercase tracking-wide text-zinc-400">Nome e sobrenome *</label>
            <input id="lead-name" type="text" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Seu nome" className={inputClass} />
          </div>
          <div>
            <label htmlFor="lead-instagram" className="mb-1 block text-xs font-bold uppercase tracking-wide text-zinc-400">Instagram da sua marca</label>
            <input id="lead-instagram" type="text" autoComplete="off" value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} placeholder="@suamarca" className={inputClass} />
          </div>
          <button type="button" onClick={avancar} className="w-full rounded-full bg-black py-4 font-extrabold text-white transition hover:bg-zinc-800">Continuar</button>
        </div>
      )}

      {passo === 4 && (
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
