import { describe, expect, it } from "vitest";
import {
  buildVisitorHash,
  detectDeviceType,
  isBotUserAgent,
  normalizeTrafficPath,
  parseReferrerHost,
} from "@/lib/traffic-store";

describe("first-party privacy-safe traffic store helpers", () => {
  it("normalizes public paths while excluding admin, API, and static assets", () => {
    expect(normalizeTrafficPath("/")).toBe("/");
    expect(normalizeTrafficPath("/haber-ai/?il=34#detay")).toBe("/haber-ai");
    expect(normalizeTrafficPath("/yonetim")).toBeNull();
    expect(normalizeTrafficPath("/yonetici")).toBeNull();
    expect(normalizeTrafficPath("/puan-ai/admin/otomasyon")).toBeNull();
    expect(normalizeTrafficPath("/api/traffic")).toBeNull();
    expect(normalizeTrafficPath("/icon.svg")).toBeNull();
  });

  it("extracts external referrer hosts and ignores self-referrals", () => {
    expect(parseReferrerHost("https://www.google.com.tr/search?q=uretir")).toBe("google.com.tr");
    expect(parseReferrerHost("https://www.uretir.com/haber-ai")).toBe("");
    expect(parseReferrerHost("")).toBe("");
  });

  it("classifies devices and filters automated crawlers", () => {
    const mobileUa = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148";
    const desktopUa = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/128.0.0.0 Safari/537.36";
    expect(detectDeviceType(mobileUa)).toBe("mobile");
    expect(detectDeviceType(desktopUa)).toBe("desktop");
    expect(isBotUserAgent(desktopUa)).toBe(false);
    expect(isBotUserAgent("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")).toBe(true);
  });

  it("rotates privacy-safe visitor hashes daily without exposing raw IP", () => {
    const h1 = buildVisitorHash("203.0.113.10", "Mozilla/5.0 Desktop", "2026-12-12");
    const h2 = buildVisitorHash("203.0.113.10", "Mozilla/5.0 Desktop", "2026-12-13");
    expect(h1).toHaveLength(24);
    expect(h1).not.toBe(h2);
    expect(h1).not.toContain("203.0.113.10");
  });
});
