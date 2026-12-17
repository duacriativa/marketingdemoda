import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.duacriativa.com" }],
        destination: "https://duacriativa.com/:path*",
        permanent: true,
      },
      {
        source: "/bio",
        destination:
          "/dualab?utm_source=instagram&utm_medium=bio&utm_campaign=dualab&utm_content=link_bio",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/v1/public/plano",
        destination: "https://crm.duacriativa.com.br/api/v1/public/plano",
      },
      {
        source: "/api/v1/public/plano/:path*",
        destination:
          "https://crm.duacriativa.com.br/api/v1/public/plano/:path*",
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 604800, // 7 days
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },
  compress: true,
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
