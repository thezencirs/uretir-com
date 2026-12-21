import { describe, expect, it } from "vitest";
import {
  GLOSSARY_TERMS, GLOSSARY_CATEGORIES, getGlossaryTerm, getRelatedGlossaryTerms, searchGlossary,
} from "../../lib/ai-literacy/glossary";
import { PROFESSION_GUIDES, getProfessionGuide, getProfessionSectors } from "../../lib/ai-literacy/professions";
import {
  AI_QUIZ_QUESTIONS, AI_SAFETY_CHECKLIST, AI_SAFETY_SCENARIOS, STARTER_BOOKLETS, evaluateAiQuiz,
} from "../../lib/ai-literacy/quiz-and-safety";

function checkSlugs(entries: { slug: string }[]) {
  expect(new Set(entries.map(e => e.slug)).size).toBe(entries.length);
  for (const { slug } of entries) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
}

describe("Sözlük", () => {
  it("her maddeden geçerli komşulara ulaşılır", () => {
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(36);
    checkSlugs(GLOSSARY_TERMS);
    for (const t of GLOSSARY_TERMS) {
      expect(getGlossaryTerm(t.slug)).toBe(t);
      expect(GLOSSARY_CATEGORIES).toContain(t.category);
      expect(t.updatedAt).toBe("2026-12-21");
      expect(t.faq).toHaveLength(2);
      const length = t.shortAnswer.trim().split(/\s+/).length;
      expect(length).toBeGreaterThanOrEqual(35);
      expect(length).toBeLessThanOrEqual(55);
      expect([2, 3]).toContain(t.relatedSlugs.length);
      expect(new Set(t.relatedSlugs).size).toBe(t.relatedSlugs.length);
      expect(t.relatedSlugs).not.toContain(t.slug);
      expect(getRelatedGlossaryTerms(t.slug).map(r => r.slug)).toEqual(t.relatedSlugs);
    }
    expect(getGlossaryTerm("yok")).toBeUndefined();
    expect(getRelatedGlossaryTerms("yok")).toEqual([]);
  });

  it("Türkçe harfleri ve kategori seçimini destekler", () => {
    for (const [query, slug] of [
      [" İSTEK METNİ ", "istek-metni"], ["İŞ AKIŞI", "is-akisi"], ["BAĞLAM", "baglam-penceresi"],
      ["DÜŞÜNME", "adim-adim-dusunme"], ["GÖRSEL", "sentetik-gorsel"], ["ÇEVİRİ", "ceviri-ve-ton"],
      ["baglam penceresi", "baglam-penceresi"]
    ]) {
      expect(searchGlossary(query).map(t => t.slug)).toContain(slug);
      expect(searchGlossary(query)).toEqual(searchGlossary(query.toLocaleLowerCase("tr")));
    }
    expect(searchGlossary(" ", "Tümü")).toEqual(GLOSSARY_TERMS);
    for (const c of GLOSSARY_CATEGORIES) {
      expect(searchGlossary("", c)).toEqual(GLOSSARY_TERMS.filter(t => t.category === c));
    }
    expect(searchGlossary("zzz999")).toEqual([]);
  });
});

it("mesleklerin görevleri ve araçları eksiksizdir", () => {
  const paths = new Set("uretir haber finans puan indirim fiyat ev araba mimar tesvik ihracat guzel insan magazin spor oyun memur insaat emlak emekli fitness beslenme".split(" ").map(s => "/" + s + "-ai"));
  expect(PROFESSION_GUIDES.length).toBeGreaterThanOrEqual(20);
  checkSlugs(PROFESSION_GUIDES);
  expect(getProfessionSectors()).toEqual(Array.from(new Set(PROFESSION_GUIDES.map(g => g.sector))));
  expect(getProfessionGuide("yok")).toBeUndefined();
  for (const g of PROFESSION_GUIDES) {
    expect(getProfessionGuide(g.slug)).toBe(g);
    expect(g.updatedAt).toBe("2026-12-21");
    expect(g.readyTasks).toHaveLength(5);
    expect(new Set(g.readyTasks.map(t => t.taskText)).size).toBe(5);
    for (const t of g.readyTasks) {
      expect(t.taskText.trim().length).toBeGreaterThan(15);
      expect(t.timeSavedMinutes).toBeGreaterThan(0);
    }
    expect(g.threeMistakes).toHaveLength(3);
    expect(g.faq).toHaveLength(2);
    expect([2, 3]).toContain(g.recommendedTools.length);
    for (const tool of g.recommendedTools) expect(paths.has(tool.href)).toBe(true);
  }
});

function resultFor(score: number) {
  let extra = score - 6;
  const answers: Record<string, string> = {};
  for (const q of AI_QUIZ_QUESTIONS) {
    const add = Math.min(2, extra);
    answers[q.id] = q.options.find(o => o.score === 1 + add)!.id;
    extra -= add;
  }
  return evaluateAiQuiz(answers);
}

it("altı sorunun tüm puanlarını ve sınırlarını değerlendirir", () => {
  expect(AI_QUIZ_QUESTIONS).toHaveLength(6);
  expect(new Set(AI_QUIZ_QUESTIONS.map(q => q.id)).size).toBe(6);
  for (const q of AI_QUIZ_QUESTIONS) {
    expect(q.options.map(o => o.score).sort()).toEqual([1, 2, 3]);
    expect(new Set(q.options.map(o => o.id)).size).toBe(3);
  }
  const expected = ["baslangic", "baslangic", "baslangic", "baslangic", "gunluk", "gunluk", "gunluk",
    "pratik", "pratik", "pratik", "sistem", "sistem", "sistem"];
  expected.forEach((levelId, i) => {
    const result = resultFor(i + 6);
    expect(result).toMatchObject({ levelId, score: i + 6, maxScore: 18 });
    expect(result.threeSteps).toHaveLength(3);
    expect(result.shareText.trim()).toBeTruthy();
    expect(resultFor(i + 6)).toEqual(result);
  });
  expect(evaluateAiQuiz({ menu: "geçersiz" }).score).toBe(6);
});

it("güvenlik alıştırmaları ve kitapçıklar tamdır", () => {
  expect(AI_SAFETY_SCENARIOS).toHaveLength(6);
  for (const s of AI_SAFETY_SCENARIOS) expect(s.redFlags.length).toBeGreaterThan(1);
  expect(AI_SAFETY_CHECKLIST).toHaveLength(7);
  expect(STARTER_BOOKLETS).toHaveLength(3);
  for (const b of STARTER_BOOKLETS) {
    expect(b.chapters).toHaveLength(4);
    expect(b.quickChecklist).toHaveLength(5);
    for (const c of b.chapters) expect(c.bullets.length).toBeGreaterThanOrEqual(3);
  }
  expect(STARTER_BOOKLETS[1].chapters.flatMap(c => c.bullets)).toHaveLength(25);
});

it("içeriklerde dış marka adı geçmez", () => {
  const blocked = /\x63hatgpt|\x6fpenai|\x63laude|\x61nthropic|\x67emini|\x63opilot|\x6didjourney|\x67rok|\x70erplexity|\x64eepseek/i;
  const content = [GLOSSARY_TERMS, PROFESSION_GUIDES, AI_QUIZ_QUESTIONS, AI_SAFETY_SCENARIOS,
    AI_SAFETY_CHECKLIST, STARTER_BOOKLETS, ...[6, 10, 13, 18].map(resultFor)];
  JSON.stringify(content, (_, value: unknown) => {
    if (typeof value === "string") {
      expect(value.normalize("NFKD").replace(/[\s\u0300-\u036f_-]/g, "")).not.toMatch(blocked);
    }
    return value;
  });
});
