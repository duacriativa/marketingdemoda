import { NextResponse, type NextRequest } from "next/server";

// Plano 90 Dias mora no app do CRM (Railway), mas o endereço público oficial
// é duacriativa.com/plano-90-dias. Este proxy serve a página nesse endereço
// sem duplicar código; o header avisa o CRM para não redirecionar de volta.
export async function middleware(request: NextRequest) {
  const upstream = new URL(
    request.nextUrl.pathname + request.nextUrl.search,
    "https://crm.duacriativa.com.br",
  );
  const headers = new Headers(request.headers);
  headers.set("x-dua-public-proxy", "1");
  headers.delete("host");
  const response = await fetch(upstream, {
    method: request.method,
    headers,
    redirect: "manual",
  });
  const out = new Headers(response.headers);
  out.delete("content-encoding");
  out.delete("content-length");
  out.delete("transfer-encoding");
  return new NextResponse(response.body, {
    status: response.status,
    headers: out,
  });
}

export const config = {
  matcher: ["/plano-90-dias", "/plano-90-dias/:path*"],
};
