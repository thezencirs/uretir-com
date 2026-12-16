import { createHash } from "node:crypto";

const SHORT_ORIGIN = "https://www.uretir.com";

export function makeShortCode(key: string): string {
  const digest = createHash("sha256").update(`uretir:go:${key}`).digest();
  // 40-bit safe integer -> compact 7-char base36 code (collision-safe & URL-clean)
  const num =
    digest[0] * 0x100000000 +
    digest[1] * 0x1000000 +
    digest[2] * 0x10000 +
    digest[3] * 0x100 +
    digest[4];
  return num.toString(36).padStart(7, "0").slice(0, 7);
}

export function buildShortDealUrl(key: string): string {
  return `${SHORT_ORIGIN}/go/${makeShortCode(key)}`;
}

export function isSafeExternalHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host.endsWith(".local") ||
      /^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function appendQueryPair(url: URL, rawPair: string | undefined) {
  if (!rawPair) return;
  const idx = rawPair.indexOf("=");
  if (idx <= 0) return;
  const k = rawPair.slice(0, idx).trim();
  const v = rawPair.slice(idx + 1).trim();
  if (k && v && !url.searchParams.has(k)) {
    url.searchParams.set(k, v);
  }
}

export function applyAffiliateParams(rawUrl: string): string {
  if (!isSafeExternalHttpUrl(rawUrl)) {
    return `${SHORT_ORIGIN}/indirim-ai`;
  }
  const url = new URL(rawUrl);
  const host = url.hostname.toLowerCase();

  if (host.endsWith("amazon.com.tr") && process.env.AMAZON_TR_AFFILIATE_TAG) {
    if (!url.searchParams.has("tag")) {
      url.searchParams.set("tag", process.env.AMAZON_TR_AFFILIATE_TAG.trim());
    }
  } else if (host.endsWith("hepsiburada.com")) {
    appendQueryPair(url, process.env.HEPSIBURADA_AFFILIATE_PARAM);
  } else if (host.endsWith("trendyol.com")) {
    appendQueryPair(url, process.env.TRENDYOL_AFFILIATE_PARAM);
  } else if (host.endsWith("n11.com")) {
    appendQueryPair(url, process.env.N11_AFFILIATE_PARAM);
  }

  const deeplinkBase = process.env.AFFILIATE_DEEPLINK_BASE?.trim();
  const deeplinkDomains = (process.env.AFFILIATE_DEEPLINK_DOMAINS || "")
    .split(",")
    .map((d) => d.trim().toLowerCase())
    .filter(Boolean);

  if (
    deeplinkBase &&
    isSafeExternalHttpUrl(deeplinkBase) &&
    deeplinkDomains.some((d) => host === d || host.endsWith(`.${d}`))
  ) {
    const separator = deeplinkBase.includes("?") ? "&" : "?";
    return `${deeplinkBase}${separator}ulp=${encodeURIComponent(url.toString())}`;
  }

  return url.toString();
}
