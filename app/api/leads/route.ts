import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      whatsapp,
      email,
      instagram,
      faturamento,
      modelo,
      tipoMarca,
      canalVenda,
      tipoVenda,
      source,
      marca,
      origem,
      origemSlug,
      interesse,
      interesses,
      cidade,
      urgencia,
      roteamento,
      rota,
      observacoes,
    } = body;

    // Extrair UTMs da URL de origem
    let utmSource = "-";
    let utmMedium = "-";
    let utmCampaign = "-";
    let utmContent = body.utm_content || "-";
    let utmTerm = body.utm_term || "-";
    if (source) {
      try {
        const url = new URL(source);
        utmSource = url.searchParams.get("utm_source") || "-";
        utmMedium = url.searchParams.get("utm_medium") || "-";
        utmCampaign = url.searchParams.get("utm_campaign") || "-";
        utmContent = body.utm_content || url.searchParams.get("utm_content") || "-";
        utmTerm = body.utm_term || url.searchParams.get("utm_term") || "-";
      } catch {
        // URL inválida, mantém "-"
      }
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: "suporte@duacriativa.com",
        pass: process.env.DUA_SMTP_PASS,
      },
    });

    const emailBody = `Qual é o seu nome?
${name}

Qual o seu WhatsApp?
${whatsapp}

Informe seu melhor e-mail
${email}

Insta da sua marca:
${instagram || "Não informado"}

Qual o seu faturamento mensal?
${faturamento}

Qual o seu modelo de venda?
${modelo}

Tipo de marca:
${tipoMarca || "Não informado"}

Canal de venda:
${canalVenda || "Não informado"}

Vende no:
${tipoVenda || "Não informado"}

Nome da marca:
${marca || "Não informado"}

Origem:
${origem || origemSlug || "Não informado"}

Interesse:
${interesse || (Array.isArray(interesses) ? interesses.join(", ") : "Não informado")}

Cidade:
${cidade || "Não informado"}

Urgência:
${urgencia || "Não informado"}

Rota sugerida:
${roteamento || rota || "Não informado"}

Observações:
${observacoes || "Não informado"}

Source:
${source || "Não informado"}

---
UTMs:
Source: ${utmSource}
Medium: ${utmMedium}
Campaign: ${utmCampaign}
Content: ${utmContent}
Term: ${utmTerm}`;

    await transporter.sendMail({
      from: "Dua Criativa <suporte@duacriativa.com>",
      to: "suporte@duacriativa.com",
      subject: "Respostas do Formulário",
      text: emailBody,
    });

    // Envia lead para o Dua CRM
    try {
      await fetch("https://renewed-youth-production-7d32.up.railway.app/api/v1/webhooks/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          whatsapp,
          email,
          instagram,
          faturamento,
          modelo,
          tipoMarca,
          canalVenda,
          tipoVenda,
          clientSlug: body.clientSlug || "dua-criativa",
          stageName: body.stageName || "Novo Cadastro",
          utmSource,
          utmMedium,
          utmCampaign,
          utmContent,
          utmTerm,
          marca,
          origem,
          origemSlug,
          interesse,
          interesses: Array.isArray(interesses) ? interesses : interesse ? [interesse] : [],
          cidade,
          urgencia,
          roteamento,
          rota,
          observacoes,
          source,
        }),
      });
    } catch (e) {
      console.error("CRM webhook error:", e);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Lead API error:", error);
    return NextResponse.json({ error: "Erro ao enviar" }, { status: 500 });
  }
}
