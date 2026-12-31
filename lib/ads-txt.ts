export const CANONICAL_GOOGLE_ADS_TXT = "google.com, pub-6221523566311714, DIRECT, f08c47fec0942fa0";

export function resolveAdsTxtBody(rawEnv = process.env.ADS_TXT): string {
  const raw = rawEnv?.trim();
  if (!raw) return CANONICAL_GOOGLE_ADS_TXT;
  // Google AdSense resmi TAG sertifika kimligi f08c47fec0942fa0'dir;
  // eski ortam degiskeninde yazim hatasi (f08c475fec0942fa) varsa otomatik duzeltilir.
  const normalized = raw.replace(/\bf08c475fec0942fa\b/gi, "f08c47fec0942fa0");
  return normalized.includes("pub-6221523566311714")
    ? normalized
    : `${CANONICAL_GOOGLE_ADS_TXT}\n${normalized}`;
}
