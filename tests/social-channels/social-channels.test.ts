import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { SOCIAL_AI_CHANNELS, getSocialChannelBySlug } from "@/lib/social-channels";
import { runChannelResearchAgent } from "@/lib/social-channels/agent-engine";

const FORBIDDEN_BRAND_PATTERNS = [
  /\bchatgpt\b/i,
  /\bopenai\b/i,
  /\bclaude\b/i,
  /\bgemini\b/i,
  /\bperplexity\b/i,
  /\bmidjourney\b/i,
  /\brunway\b/i,
  /\bsora\b/i,
  /\bgrok\b/i,
  /\bcopilot\b/i,
  /\banthropic\b/i,
];

describe("Üretir Sosyal Medya Formatlı Dikey AI Profilleri & Ajanları", () => {
  it("9 temel günlük yaşam ve mühendislik AI profilini benzersiz slug ve handle ile içerir", () => {
    expect(SOCIAL_AI_CHANNELS).toHaveLength(9);
    const slugs = new Set(SOCIAL_AI_CHANNELS.map((c) => c.slug));
    const handles = new Set(SOCIAL_AI_CHANNELS.map((c) => c.handle));
    expect(slugs.size).toBe(9);
    expect(handles.size).toBe(9);
    expect(slugs.has("hukuk-ai")).toBe(true);
    expect(slugs.has("saglik-ai")).toBe(true);
    expect(slugs.has("tuketici-ai")).toBe(true);
    expect(slugs.has("egitim-ai")).toBe(true);
    expect(slugs.has("kariyer-ai")).toBe(true);
    expect(slugs.has("aile-ai")).toBe(true);
    expect(slugs.has("vergi-ai")).toBe(true);
    expect(slugs.has("tarim-ai")).toBe(true);
    expect(slugs.has("simulasyon-ai")).toBe(true);
  });

  it("her profilde 3 dikey 4:5 kaydırmalı post ve her postta yasal uyarı kapanış slaytı vardır", () => {
    for (const ch of SOCIAL_AI_CHANNELS) {
      expect(ch.carousels.length).toBeGreaterThanOrEqual(3);
      for (const post of ch.carousels) {
        expect(post.slides.length).toBeGreaterThanOrEqual(5);
        expect(post.slides[0]?.kind).toBe("cover");
        expect(post.slides[post.slides.length - 1]?.kind).toBe("legal");
      }
    }
  });

  it("her profilde 3 dikey 9:16 Reels ve her videoda yasal uyarı kapanış sahnesi vardır", () => {
    for (const ch of SOCIAL_AI_CHANNELS) {
      expect(ch.reels.length).toBeGreaterThanOrEqual(3);
      for (const reel of ch.reels) {
        expect(reel.scenes.length).toBeGreaterThanOrEqual(5);
        expect(reel.scenes[reel.scenes.length - 1]?.emphasis).toBe("legal");
      }
    }
  });

  it("her profilde 6 araştırma senaryosu ve geçerli yasal kalkan / resmî kurum bağlantıları bulunur", () => {
    for (const ch of SOCIAL_AI_CHANNELS) {
      expect(ch.playbooks.length).toBeGreaterThanOrEqual(6);
      expect(ch.legalShield.badge.length).toBeGreaterThan(5);
      expect(ch.legalShield.fullNotice.length).toBeGreaterThan(60);
      expect(ch.legalShield.officialInstitutions.length).toBeGreaterThanOrEqual(3);
      const postIds = new Set(ch.carousels.map((p) => p.id));
      const reelIds = new Set(ch.reels.map((r) => r.id));
      for (const pb of ch.playbooks) {
        if (pb.relatedPostId) expect(postIds.has(pb.relatedPostId)).toBe(true);
        if (pb.relatedReelId) expect(reelIds.has(pb.relatedReelId)).toBe(true);
      }
    }
  });

  it("HukukAI ajanı kira ve icra sorularını doğru eşleştirir, süre uyarısı ve yasal kalkan ekler", () => {
    const hukuk = getSocialChannelBySlug("hukuk-ai")!;
    const kiraRes = runChannelResearchAgent(hukuk, "Ev sahibim %120 kira zammı istiyor çıkmazsan atarım diyor");
    expect(kiraRes.matchMode).toBe("playbook");
    expect(kiraRes.matchedPlaybookId).toBe("kira-zam-tahliye");
    expect(kiraRes.mandatoryDisclaimer).toContain("1136");
    expect(kiraRes.legalTermsHref).toBe("/kullanim-kosullari#ai-kanallari-yasal-uyari");

    const icraRes = runChannelResearchAgent(hukuk, "Adıma icra ödeme emri tebligat gelmiş");
    expect(icraRes.matchedPlaybookId).toBe("icra-tebligat-itiraz");
    expect(icraRes.emergencyAlert?.severity).toBe("deadline");

    const safetyRes = runChannelResearchAgent(hukuk, "Beni ölümle tehdit ediyor darp var");
    expect(safetyRes.emergencyAlert?.severity).toBe("critical");
  });

  it("SağlıkAI ajanı acil belirtide 112 Acil kırmızı kalkanını tetikler ve tahlil okuryazarlığında teşhis koymaz", () => {
    const saglik = getSocialChannelBySlug("saglik-ai")!;
    const emergency = runChannelResearchAgent(saglik, "Şiddetli göğüs ağrısı ve nefes darlığı başladı");
    expect(emergency.emergencyAlert?.severity).toBe("critical");
    expect(emergency.emergencyAlert?.title).toContain("112");

    const tahlil = runChannelResearchAgent(saglik, "Kan tahlilimde ferritin ve crp ne anlama gelir?");
    expect(tahlil.matchedPlaybookId).toBe("tahlil-okuryazarligi");
    expect(tahlil.mandatoryDisclaimer).toContain("1219");
  });

  it("SimülasyonAI ajanı deprem, çarpışma ve hidrolik pres sorularını doğru eşleştirir ve acil kolon uyarısını tetikler", () => {
    const sim = getSocialChannelBySlug("simulasyon-ai")!;
    const eqRes = runChannelResearchAgent(sim, "Depremde yumuşak kat bina neden 4 saniyede çöker?");
    expect(eqRes.matchMode).toBe("playbook");
    expect(eqRes.matchedPlaybookId).toBe("sim-soft-story-earthquake");
    expect(eqRes.mandatoryDisclaimer).toContain("bilirkişi");

    const pressRes = runChannelResearchAgent(sim, "1000 ton hidrolik pres betonu kaç MPa basınçta kırar?");
    expect(pressRes.matchedPlaybookId).toBe("sim-hydraulic-press-materials");

    const emergency = runChannelResearchAgent(sim, "Binamda kolon çatladı ve çatırdama sesi geliyor");
    expect(emergency.emergencyAlert?.severity).toBe("critical");
  });

  it("AileAI ajanı aile hafızası ve sesli anı kasası sorularını doğru eşleştirir", () => {
    const aile = getSocialChannelBySlug("aile-ai")!;
    const memRes = runChannelResearchAgent(aile, "Dedemin gerçek sesini ve soy ağacımızı 100 yıl nasıl saklarız?");
    expect(memRes.matchMode).toBe("playbook");
    expect(memRes.matchedPlaybookId).toBe("aile-hafizasi-sesli-ani-kasasi");
    expect(memRes.mandatoryDisclaimer).toContain("ALO 183");
  });

  it("tüm kanallarda sıfır üçüncü parti AI/rakip marka adı kuralını sağlar", () => {
    const filesToCheck = [
      "lib/social-channels/types.ts",
      "lib/social-channels/agent-engine.ts",
      "lib/social-channels/data-hukuk-saglik.ts",
      "lib/social-channels/data-tuketici-egitim.ts",
      "lib/social-channels/data-kariyer-aile.ts",
      "lib/social-channels/data-vergi-tarim.ts",
      "lib/social-channels/data-simulasyon.ts",
      "components/simulasyon-physics-lab.tsx",
      "components/aile-ani-studyo.tsx",
      "components/social-channels/social-channel-profile.tsx",
      "components/social-channels/vertical-carousel-card.tsx",
      "components/social-channels/vertical-reel-player.tsx",
      "components/social-channels/channel-agent-box.tsx",
    ];
    for (const rel of filesToCheck) {
      const content = readFileSync(path.resolve(rel), "utf8");
      for (const pattern of FORBIDDEN_BRAND_PATTERNS) {
        expect(content, `${rel} matched forbidden brand ${pattern}`).not.toMatch(pattern);
      }
    }
  });
});
