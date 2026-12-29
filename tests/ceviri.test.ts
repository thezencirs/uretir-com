import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  CEVIRI_BOOKMARKLET_CODE,
  CEVIRI_LANGUAGES,
  STARTER_PACKS,
  createEmptyVocabDb,
  estimateCefr,
  extractCandidateEnglishWords,
  getDueWords,
  getVocabStats,
  looksTurkish,
  mergeImportedVocabJson,
  recordSm2Review,
  upsertVocabEntry,
} from "@/lib/ceviri/engine";

describe("Uretir Çeviri çekirdek motor ve SM-2 kelime öğretici", () => {
  it("İngilizce cümleden stopword'leri eleyip öğretici kelimeleri çıkarır", () => {
    const words = extractCandidateEnglishWords(
      "There was a problem submitting your application. Please verify your details and try again."
    );
    expect(words).toContain("application");
    expect(words).toContain("submitting");
    expect(words).toContain("verify");
    expect(words).toContain("details");
    expect(words).not.toContain("there");
    expect(words).not.toContain("your");
  });

  it("Türkçe cümleleri akıllı yön değiştirme için doğru algılar", () => {
    expect(looksTurkish("Başvurunuz gönderilirken bir sorun oluştu.")).toBe(true);
    expect(looksTurkish("merhaba bu uygulama cok guzel")).toBe(true);
    expect(looksTurkish("There was a problem submitting your application.")).toBe(false);
  });

  it("CEFR seviye tahmini ve 14 dil desteği tutarlıdır", () => {
    expect(CEVIRI_LANGUAGES.length).toBeGreaterThanOrEqual(12);
    expect(estimateCefr("application")).toBe("C1");
    expect(estimateCefr("submitting")).toBe("B2");
    expect(estimateCefr("verify")).toBe("B1");
    expect(estimateCefr("help")).toBe("A2");
  });

  it("SM-2 aralıklı tekrar algoritması tekrar aralığını, seriyi ve öğrenilen sayısını doğru hesaplar", () => {
    const baseTime = new Date("2026-12-29T12:00:00.000Z");
    let db = createEmptyVocabDb();

    const ins = upsertVocabEntry(
      db,
      {
        word: "application",
        translation: "başvuru / uygulama",
        phonetic: "/ˌæplɪˈkeɪʃən/",
        cefrLevel: "B1",
      },
      baseTime
    );
    expect(ins.added).toBe(true);
    db = ins.db;
    const id = db.Words[0].Id;

    // İlk doğru cevap ("İyi" = 3) -> 1 gün
    db = recordSm2Review(db, id, 3, baseTime);
    expect(db.Words[0].Repetitions).toBe(1);
    expect(db.Words[0].IntervalDays).toBe(1);
    expect(db.StreakDays).toBe(1);
    expect(getDueWords(db, baseTime).length).toBe(0);

    // 2 gün sonra 2. tekrar ("İyi" = 3) -> 6 gün
    const day2 = new Date("2026-12-31T12:00:00.000Z");
    db = recordSm2Review(db, id, 3, day2);
    expect(db.Words[0].Repetitions).toBe(2);
    expect(db.Words[0].IntervalDays).toBe(6);

    // 7 gün sonra 3. tekrar ("Kolay" = 4) -> mastered >= 7 gün
    const day9 = new Date("2027-01-07T12:00:00.000Z");
    db = recordSm2Review(db, id, 4, day9);
    expect(db.Words[0].Repetitions).toBe(3);
    expect(db.Words[0].IntervalDays).toBeGreaterThanOrEqual(7);
    expect(getVocabStats(db, day9).mastered).toBe(1);

    // Yanlış ("Tekrar" = 1) -> sıfırla ve 10 dk sonraya al
    db = recordSm2Review(db, id, 1, day9);
    expect(db.Words[0].Repetitions).toBe(0);
    expect(db.Words[0].IntervalDays).toBe(0);
  });

  it("Masaüstü UretirCeviri.exe JSON yedek dosyasını kayıpsız içe aktarır ve mükerrerleri atlar", () => {
    const desktopExport = JSON.stringify({
      StreakDays: 5,
      LastStudyDateYmd: "2026-12-29",
      TotalReviews: 19,
      Words: [
        {
          Id: "abc1234567",
          Word: "resilient",
          Translation: "dayanıklı",
          Phonetic: "/rɪˈzɪljənt/",
          PartOfSpeech: "adjective",
          CefrLevel: "C1",
          ContextSentence: "Resilient systems recover gracefully.",
          ContextTranslation: "Dayanıklı sistemler sorunsuz toparlanır.",
          Repetitions: 3,
          IntervalDays: 14,
          EaseFactor: 2.6,
          NextReviewUtc: "2027-01-12T12:00:00.000Z",
          CreatedUtc: "2026-12-20T12:00:00.000Z",
          ReviewCount: 3,
          CorrectCount: 3,
        },
      ],
    });

    const first = mergeImportedVocabJson(createEmptyVocabDb(), desktopExport);
    expect(first.error).toBeUndefined();
    expect(first.importedCount).toBe(1);
    expect(first.db.StreakDays).toBe(5);
    expect(first.db.Words[0].Word).toBe("resilient");

    // İkinci kez yüklenince mükerrer eklenmemeli
    const second = mergeImportedVocabJson(first.db, desktopExport);
    expect(second.importedCount).toBe(0);
    expect(second.db.Words.length).toBe(1);
  });

  it("Hazır kelime paketleri ve tarayıcı yer imi aracı geçerlidir ve üçüncü parti rakip marka barındırmaz", () => {
    expect(STARTER_PACKS.business.words.length).toBeGreaterThanOrEqual(6);
    expect(STARTER_PACKS.tech.words.length).toBeGreaterThanOrEqual(6);
    expect(CEVIRI_BOOKMARKLET_CODE).toContain("https://www.uretir.com/ceviri?q=");

    const root = process.cwd();
    const files = ["lib/ceviri/engine.ts", "app/api/ceviri/route.ts"];
    for (const rel of files) {
      const content = fs.readFileSync(path.join(root, rel), "utf8");
      expect(content).not.toMatch(/Google Translate|DeepL|Anki|Quizlet|Duolingo/i);
    }
  });
});
