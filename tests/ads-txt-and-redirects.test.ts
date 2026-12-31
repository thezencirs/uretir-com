import { describe, expect, it } from "vitest";
import { CANONICAL_GOOGLE_ADS_TXT, resolveAdsTxtBody } from "@/lib/ads-txt";
import nextConfig from "@/next.config";

describe("AdSense ads.txt ve GSC 404 yonlendirme korumasi", () => {
  it("resmi Google AdSense TAG ID (f08c47fec0942fa0) satirini garanti eder", () => {
    expect(CANONICAL_GOOGLE_ADS_TXT).toBe("google.com, pub-6221523566311714, DIRECT, f08c47fec0942fa0");
    expect(resolveAdsTxtBody("")).toBe(CANONICAL_GOOGLE_ADS_TXT);
    expect(resolveAdsTxtBody(undefined)).toBe(CANONICAL_GOOGLE_ADS_TXT);
    // Eski yazim hatasi (f08c475fec0942fa) otomatik duzeltilmelidir
    expect(resolveAdsTxtBody("google.com, pub-6221523566311714, DIRECT, f08c475fec0942fa")).toBe(
      CANONICAL_GOOGLE_ADS_TXT,
    );
  });

  it("GSC'de gorunen 404 kisayol ve birlesik slug URL'lerini 301 ile yonlendirir", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    expect(redirects.some((r) => r.source === "/81" && r.destination === "/81-il" && r.permanent)).toBe(true);
    expect(
      redirects.some((r) => r.source === "/puan-ai/uygulama" && r.destination === "/puan-ai" && r.permanent),
    ).toBe(true);
    expect(redirects.some((r) => r.destination === "/:slug" && r.source.includes("ihracat-ai") && r.permanent)).toBe(
      true,
    );
  });
});
