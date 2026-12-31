import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/map", destination: "/harita", permanent: true },
      { source: "/puanai", destination: "/puan-ai", permanent: true },
      { source: "/tesvikai", destination: "/tesvik-ai", permanent: true },
      { source: "/fiyatai", destination: "/fiyat-ai", permanent: true },
      { source: "/ihracatai", destination: "/ihracat-ai", permanent: true },
      { source: "/uretirai", destination: "/uretir-ai", permanent: true },
      // GSC 404 temizligi: kisa/eski yollar ve birlesik slug+etiket URL'leri (orn. /haber-aiHaberAI -> /haber-ai)
      { source: "/81", destination: "/81-il", permanent: true },
      { source: "/puan-ai/uygulama", destination: "/puan-ai", permanent: true },
      {
        source:
          "/:slug(ihracat-ai|haber-ai|finans-ai|emekli-ai|insan-ai|fiyat-ai|araba-ai|insaat-ai|tesvik-ai|beslenme-ai|uretir-ai|mimar-ai|emlak-ai|ev-ai|spor-ai|oyun-ai|puan-ai|indirim-ai|memur-ai|hukuk-ai|saglik-ai|vergi-ai|aile-ai|egitim-ai|kariyer-ai|tarim-ai|tuketici-ai):extra([^/]+)",
        destination: "/:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "X-DNS-Prefetch-Control", value: "off" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        { key: "Cross-Origin-Resource-Policy", value: "same-site" },
        { key: "Origin-Agent-Cluster", value: "?1" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      ],
    }];
  },
};

export default nextConfig;
