export const SITE_URL = "https://www.uretir.com";
export const SITE_NAME = "Üretir";
export const DEFAULT_TITLE =
  "Üretir — Devlet Yardımları, KPSS Memur, İnşaat & Emlak Maliyeti, Finans ve 81 İl Haber Hesaplama";
export const DEFAULT_DESCRIPTION =
  "e-Devlet aile ve doğum yardımı (TeşvikAI), KPSS şartsız memur alımı ve maaş/promosyon (MemurAI), müstakil ev inşaat maliyeti ve Yarısı Bizden (İnşaatAI), TÜFE kira zammı ve tapu harcı (EmlakAI), banka puan karşılaştırma (PuanAI) ve 81 il canlı gündem haritası.";
export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: DEFAULT_TITLE,
};

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function safeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
