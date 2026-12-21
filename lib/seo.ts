export const SITE_URL = "https://www.uretir.com";
export const SITE_NAME = "Üretir";
export const DEFAULT_TITLE = "Üretir — Yapay Zekâyı Anlama, Günlük AI Araçları ve Canlı Veri Merkezi";
export const DEFAULT_DESCRIPTION =
  "Yapay zekâ ile günlük hayatın en sade Türkçe köprüsü: teknik terimsiz AI sözlüğü, 20 meslek rehberi, 45 saniyelik AI testi, 6 ücretsiz Üretir ürünü ve saatlik canlı veri araçları.";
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
