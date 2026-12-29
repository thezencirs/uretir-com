// Copyright (c) 2026 uretir.com / thezencirs
// Pure domain logic for Uretir Çeviri (Web + Desktop JSON-compatible SM-2 vocabulary trainer)

export interface CeviriLanguage {
  code: string;
  label: string;
  speechLocale: string;
}

export const CEVIRI_LANGUAGES: readonly CeviriLanguage[] = [
  { code: "auto", label: "Otomatik Algıla", speechLocale: "en-US" },
  { code: "tr", label: "Türkçe", speechLocale: "tr-TR" },
  { code: "en", label: "İngilizce", speechLocale: "en-US" },
  { code: "de", label: "Almanca", speechLocale: "de-DE" },
  { code: "fr", label: "Fransızca", speechLocale: "fr-FR" },
  { code: "es", label: "İspanyolca", speechLocale: "es-ES" },
  { code: "it", label: "İtalyanca", speechLocale: "it-IT" },
  { code: "ru", label: "Rusça", speechLocale: "ru-RU" },
  { code: "ar", label: "Arapça", speechLocale: "ar-SA" },
  { code: "ja", label: "Japonca", speechLocale: "ja-JP" },
  { code: "ko", label: "Korece", speechLocale: "ko-KR" },
  { code: "zh-CN", label: "Çince", speechLocale: "zh-CN" },
  { code: "pt", label: "Portekizce", speechLocale: "pt-PT" },
  { code: "nl", label: "Felemenkçe", speechLocale: "nl-NL" },
] as const;

export const ALLOWED_LANG_CODES = new Set(CEVIRI_LANGUAGES.map((l) => l.code));

export interface ExtractedWordItem {
  word: string;
  translation: string;
  phonetic: string;
  partOfSpeech: string;
  cefrLevel: "A2" | "B1" | "B2" | "C1";
}

export interface TranslationApiResponse {
  ok: boolean;
  sourceText: string;
  translatedText: string;
  detectedSourceLang: string;
  effectiveTargetLang: string;
  autoFlipped: boolean;
  alternatives: string[];
  romanization: string;
  extractedWords: ExtractedWordItem[];
  engineLabel: string;
  error?: string;
}

/**
 * Desktop UretirCeviri.exe (VocabStore.cs) ile %100 birebir uyumlu JSON şeması.
 * Masaüstünden dışa aktarılan JSON web'e, web'den aktarılan JSON masaüstüne kayıpsız yüklenir.
 */
export interface CeviriVocabEntry {
  Id: string;
  Word: string;
  Translation: string;
  Phonetic: string;
  PartOfSpeech: string;
  CefrLevel: string;
  ContextSentence: string;
  ContextTranslation: string;
  Repetitions: number;
  IntervalDays: number;
  EaseFactor: number;
  NextReviewUtc: string;
  CreatedUtc: string;
  ReviewCount: number;
  CorrectCount: number;
}

export interface CeviriVocabDatabase {
  StreakDays: number;
  LastStudyDateYmd: string;
  TotalReviews: number;
  Words: CeviriVocabEntry[];
}

export interface CeviriHistoryItem {
  id: string;
  sourceText: string;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  createdAt: string;
}

export type Sm2Rating = 1 | 2 | 3 | 4; // 1=Tekrar, 2=Zor, 3=İyi, 4=Kolay

const ENGLISH_STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "your", "have", "will", "would", "could", "should",
  "there", "their", "they", "them", "been", "were", "what", "when", "where", "which", "while", "about",
  "into", "over", "after", "before", "under", "again", "further", "then", "once", "here", "some", "such",
  "only", "same", "than", "very", "just", "also", "more", "most", "other", "make", "like", "time", "know",
  "take", "people", "year", "good", "well", "because", "through", "being", "does", "doing", "done", "each",
  "both", "between", "under", "without", "within", "cannot", "cant", "dont", "doesnt", "didnt", "wont",
  "wasnt", "werent", "hasnt", "havent", "hadnt", "isnt", "arent", "youre", "theyre", "were", "thats",
]);

export function getLanguageLabel(code: string): string {
  const found = CEVIRI_LANGUAGES.find((l) => l.code.toLowerCase() === code.toLowerCase());
  return found ? found.label : code.toUpperCase();
}

export function getSpeechLocale(code: string): string {
  const found = CEVIRI_LANGUAGES.find((l) => l.code.toLowerCase() === code.toLowerCase());
  return found ? found.speechLocale : "en-US";
}

export function looksTurkish(text: string): boolean {
  const clean = text.trim();
  if (!clean) return false;
  if (/[ğĞüÜşŞıİöÖçÇ]/.test(clean)) return true;
  const words = clean.toLowerCase().split(/\s+/);
  const trHints = new Set([
    "bir", "ve", "bu", "icin", "ile", "olarak", "daha", "cok", "nasil", "neden", "lutfen", "tesekkur",
    "merhaba", "gunaydin", "sorun", "hata", "dosya", "ekran", "ceviri", "kelime", "uygulama", "bilgisayar",
  ]);
  let hits = 0;
  for (const w of words) {
    if (trHints.has(w.replace(/[^a-z]/g, ""))) hits++;
  }
  return hits >= 2 || (words.length <= 3 && hits >= 1);
}

export function estimateCefr(word: string): "A2" | "B1" | "B2" | "C1" {
  const w = word.toLowerCase();
  if (w.length >= 11 || /(tion|ment|ability|ously|iveness|ization)$/.test(w)) return "C1";
  if (w.length >= 8 || /(ing|ive|ful|less|able|ible|ance|ence|ship)$/.test(w)) return "B2";
  if (w.length >= 6) return "B1";
  return "A2";
}

export function extractCandidateEnglishWords(text: string, maxCount = 8): string[] {
  const matches = text.match(/\b[a-zA-Z]{4,22}\b/g);
  if (!matches) return [];
  const seen = new Set<string>();
  const scored: Array<{ word: string; score: number }> = [];

  for (const raw of matches) {
    const w = raw.toLowerCase();
    if (ENGLISH_STOPWORDS.has(w) || seen.has(w)) continue;
    seen.add(w);
    let score = Math.min(w.length, 12);
    if (/(tion|ment|ing|ity|ive|able|ance|ence|ize|ise)$/.test(w)) score += 3;
    scored.push({ word: w, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxCount)
    .map((x) => x.word);
}

export function createEmptyVocabDb(): CeviriVocabDatabase {
  return {
    StreakDays: 0,
    LastStudyDateYmd: "",
    TotalReviews: 0,
    Words: [],
  };
}

export function makeVocabId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`.slice(0, 12);
}

export function upsertVocabEntry(
  db: CeviriVocabDatabase,
  input: {
    word: string;
    translation: string;
    phonetic?: string;
    partOfSpeech?: string;
    cefrLevel?: string;
    contextSentence?: string;
    contextTranslation?: string;
  },
  now = new Date()
): { db: CeviriVocabDatabase; added: boolean } {
  const cleanWord = input.word.trim();
  const cleanTr = input.translation.trim();
  if (!cleanWord || !cleanTr) return { db, added: false };

  const idx = db.Words.findIndex((w) => w.Word.toLowerCase() === cleanWord.toLowerCase());
  const nextWords = [...db.Words];

  if (idx >= 0) {
    const prev = nextWords[idx];
    nextWords[idx] = {
      ...prev,
      Translation: cleanTr,
      Phonetic: input.phonetic?.trim() || prev.Phonetic,
      PartOfSpeech: input.partOfSpeech?.trim() || prev.PartOfSpeech,
      CefrLevel: input.cefrLevel?.trim() || prev.CefrLevel,
      ContextSentence: input.contextSentence?.trim() || prev.ContextSentence,
      ContextTranslation: input.contextTranslation?.trim() || prev.ContextTranslation,
    };
    return { db: { ...db, Words: nextWords }, added: false };
  }

  const isoNow = now.toISOString();
  const entry: CeviriVocabEntry = {
    Id: makeVocabId(),
    Word: cleanWord,
    Translation: cleanTr,
    Phonetic: input.phonetic?.trim() || "",
    PartOfSpeech: input.partOfSpeech?.trim() || "",
    CefrLevel: input.cefrLevel?.trim() || estimateCefr(cleanWord),
    ContextSentence: (input.contextSentence ?? "").trim().slice(0, 260),
    ContextTranslation: (input.contextTranslation ?? "").trim().slice(0, 260),
    Repetitions: 0,
    IntervalDays: 0,
    EaseFactor: 2.5,
    NextReviewUtc: isoNow,
    CreatedUtc: isoNow,
    ReviewCount: 0,
    CorrectCount: 0,
  };

  nextWords.unshift(entry);
  return { db: { ...db, Words: nextWords }, added: true };
}

/**
 * SM-2 Spaced Repetition güncellemesi (Desktop VocabStore.RecordReview ile aynı formül)
 */
export function recordSm2Review(
  db: CeviriVocabDatabase,
  wordId: string,
  rating: Sm2Rating,
  now = new Date()
): CeviriVocabDatabase {
  const idx = db.Words.findIndex((w) => w.Id === wordId);
  if (idx < 0) return db;

  const entry = { ...db.Words[idx] };
  entry.ReviewCount += 1;

  if (rating === 1) {
    entry.Repetitions = 0;
    entry.IntervalDays = 0;
    entry.EaseFactor = Math.max(1.3, entry.EaseFactor - 0.2);
    entry.NextReviewUtc = new Date(now.getTime() + 10 * 60 * 1000).toISOString();
  } else {
    entry.CorrectCount += 1;
    const q = rating === 2 ? 3 : rating === 3 ? 4 : 5;
    entry.Repetitions += 1;
    if (entry.Repetitions === 1) {
      entry.IntervalDays = rating === 4 ? 3 : 1;
    } else if (entry.Repetitions === 2) {
      entry.IntervalDays = rating === 2 ? 3 : rating === 4 ? 8 : 6;
    } else {
      const mult = rating === 2 ? 1.2 : rating === 4 ? entry.EaseFactor * 1.25 : entry.EaseFactor;
      entry.IntervalDays = Math.max(1, Math.round(entry.IntervalDays * mult));
    }
    entry.EaseFactor = Math.max(1.3, entry.EaseFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    entry.NextReviewUtc = new Date(now.getTime() + entry.IntervalDays * 24 * 60 * 60 * 1000).toISOString();
  }

  const todayYmd = toYmd(now);
  const yesterdayYmd = toYmd(new Date(now.getTime() - 24 * 60 * 60 * 1000));
  let streak = db.StreakDays;
  if (db.LastStudyDateYmd !== todayYmd) {
    streak = db.LastStudyDateYmd === yesterdayYmd ? streak + 1 : 1;
  }

  const nextWords = [...db.Words];
  nextWords[idx] = entry;

  return {
    StreakDays: streak,
    LastStudyDateYmd: todayYmd,
    TotalReviews: db.TotalReviews + 1,
    Words: nextWords,
  };
}

function toYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getDueWords(db: CeviriVocabDatabase, now = new Date()): CeviriVocabEntry[] {
  const nowMs = now.getTime();
  return db.Words.filter((w) => {
    const t = Date.parse(w.NextReviewUtc);
    return Number.isNaN(t) || t <= nowMs;
  }).sort((a, b) => Date.parse(a.NextReviewUtc) - Date.parse(b.NextReviewUtc));
}

export function getVocabStats(db: CeviriVocabDatabase, now = new Date()) {
  const due = getDueWords(db, now).length;
  const mastered = db.Words.filter((w) => w.Repetitions >= 3 && w.IntervalDays >= 7).length;
  return {
    total: db.Words.length,
    due,
    mastered,
    streakDays: db.StreakDays,
    totalReviews: db.TotalReviews,
  };
}

export function mergeImportedVocabJson(
  current: CeviriVocabDatabase,
  rawJson: string
): { db: CeviriVocabDatabase; importedCount: number; error?: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<CeviriVocabDatabase> & { words?: CeviriVocabEntry[] };
    const list = Array.isArray(parsed.Words) ? parsed.Words : Array.isArray(parsed.words) ? parsed.words : null;
    if (!list) {
      return { db: current, importedCount: 0, error: "Geçerli Uretir Çeviri kelime yedek dosyası bulunamadı." };
    }

    let nextDb = { ...current, Words: [...current.Words] };
    let added = 0;

    for (const item of list) {
      if (!item || typeof item.Word !== "string" || typeof item.Translation !== "string") continue;
      const exists = nextDb.Words.some((w) => w.Word.toLowerCase() === item.Word.trim().toLowerCase());
      if (exists) continue;
      nextDb.Words.push({
        Id: item.Id || makeVocabId(),
        Word: item.Word.trim(),
        Translation: item.Translation.trim(),
        Phonetic: item.Phonetic ?? "",
        PartOfSpeech: item.PartOfSpeech ?? "",
        CefrLevel: item.CefrLevel || estimateCefr(item.Word),
        ContextSentence: item.ContextSentence ?? "",
        ContextTranslation: item.ContextTranslation ?? "",
        Repetitions: Number.isFinite(item.Repetitions) ? item.Repetitions : 0,
        IntervalDays: Number.isFinite(item.IntervalDays) ? item.IntervalDays : 0,
        EaseFactor: Number.isFinite(item.EaseFactor) && item.EaseFactor >= 1.3 ? item.EaseFactor : 2.5,
        NextReviewUtc: item.NextReviewUtc || new Date().toISOString(),
        CreatedUtc: item.CreatedUtc || new Date().toISOString(),
        ReviewCount: Number.isFinite(item.ReviewCount) ? item.ReviewCount : 0,
        CorrectCount: Number.isFinite(item.CorrectCount) ? item.CorrectCount : 0,
      });
      added++;
    }

    nextDb = {
      ...nextDb,
      StreakDays: Math.max(nextDb.StreakDays, Number(parsed.StreakDays) || 0),
      TotalReviews: Math.max(nextDb.TotalReviews, Number(parsed.TotalReviews) || 0),
    };

    return { db: nextDb, importedCount: added };
  } catch {
    return { db: current, importedCount: 0, error: "JSON dosyası okunamadı. Formatı kontrol edin." };
  }
}

export interface StarterPackWord {
  word: string;
  translation: string;
  phonetic: string;
  partOfSpeech: string;
  cefrLevel: "A2" | "B1" | "B2" | "C1";
  contextSentence: string;
  contextTranslation: string;
}

export const STARTER_PACKS: Record<"business" | "tech", { label: string; words: StarterPackWord[] }> = {
  business: {
    label: "İş & Global İngilizce",
    words: [
      {
        word: "application",
        translation: "başvuru / uygulama",
        phonetic: "/ˌæplɪˈkeɪʃən/",
        partOfSpeech: "noun",
        cefrLevel: "B1",
        contextSentence: "There was a problem submitting your application.",
        contextTranslation: "Başvurunuz gönderilirken bir sorun oluştu.",
      },
      {
        word: "verify",
        translation: "doğrulamak / teyit etmek",
        phonetic: "/ˈvɛrɪfaɪ/",
        partOfSpeech: "verb",
        cefrLevel: "B2",
        contextSentence: "Please verify your account details before proceeding.",
        contextTranslation: "Devam etmeden önce lütfen hesap bilgilerinizi doğrulayın.",
      },
      {
        word: "deliverable",
        translation: "teslim edilecek iş çıktısı",
        phonetic: "/dɪˈlɪvərəbəl/",
        partOfSpeech: "noun",
        cefrLevel: "C1",
        contextSentence: "We agreed on three key deliverables for this sprint.",
        contextTranslation: "Bu sprint için üç temel teslimat üzerinde anlaştık.",
      },
      {
        word: "milestone",
        translation: "kilometre taşı / aşama",
        phonetic: "/ˈmaɪlstoʊn/",
        partOfSpeech: "noun",
        cefrLevel: "B2",
        contextSentence: "Reaching ten thousand users was a major milestone.",
        contextTranslation: "On bin kullanıcıya ulaşmak önemli bir kilometre taşıydı.",
      },
      {
        word: "streamline",
        translation: "sadeleştirmek / hızlandırmak",
        phonetic: "/ˈstriːmlaɪn/",
        partOfSpeech: "verb",
        cefrLevel: "C1",
        contextSentence: "Automation helped us streamline the approval workflow.",
        contextTranslation: "Otomasyon, onay iş akışını hızlandırmamıza yardımcı oldu.",
      },
      {
        word: "stakeholder",
        translation: "paydaş / ilgili taraf",
        phonetic: "/ˈsteɪkhoʊldər/",
        partOfSpeech: "noun",
        cefrLevel: "C1",
        contextSentence: "Every stakeholder reviewed the final proposal.",
        contextTranslation: "Her paydaş nihai teklifi inceledi.",
      },
      {
        word: "proposal",
        translation: "teklif / öneri",
        phonetic: "/prəˈpoʊzəl/",
        partOfSpeech: "noun",
        cefrLevel: "B2",
        contextSentence: "The client approved our design proposal today.",
        contextTranslation: "Müşteri bugün tasarım teklifimizi onayladı.",
      },
      {
        word: "compliance",
        translation: "mevzuata uyum / uygunluk",
        phonetic: "/kəmˈplaɪəns/",
        partOfSpeech: "noun",
        cefrLevel: "C1",
        contextSentence: "Full legal compliance protects both users and creators.",
        contextTranslation: "Tam yasal uyum hem kullanıcıları hem de üreticileri korur.",
      },
    ],
  },
  tech: {
    label: "Yazılım & AI İngilizcesi",
    words: [
      {
        word: "latency",
        translation: "gecikme süresi",
        phonetic: "/ˈleɪtənsi/",
        partOfSpeech: "noun",
        cefrLevel: "C1",
        contextSentence: "Edge caching reduced API latency under 40 milliseconds.",
        contextTranslation: "Uç önbellekleme API gecikmesini 40 milisaniyenin altına indirdi.",
      },
      {
        word: "deploy",
        translation: "canlıya almak / dağıtmak",
        phonetic: "/dɪˈplɔɪ/",
        partOfSpeech: "verb",
        cefrLevel: "B2",
        contextSentence: "We will deploy the updated studio after QA verification.",
        contextTranslation: "Kalite doğrulamasından sonra güncellenen stüdyoyu canlıya alacağız.",
      },
      {
        word: "fallback",
        translation: "yedek çözüm / geri dönüş",
        phonetic: "/ˈfɔːlbæk/",
        partOfSpeech: "noun",
        cefrLevel: "B2",
        contextSentence: "Always configure a reliable fallback when an endpoint times out.",
        contextTranslation: "Bir uç nokta zaman aşımına uğradığında her zaman güvenilir bir yedek ayarlayın.",
      },
      {
        word: "throughput",
        translation: "işlem hacmi / veri akış kapasitesi",
        phonetic: "/ˈθruːpʊt/",
        partOfSpeech: "noun",
        cefrLevel: "C1",
        contextSentence: "Batch processing doubled our translation throughput.",
        contextTranslation: "Toplu işleme çeviri kapasitemizi iki katına çıkardı.",
      },
      {
        word: "deterministic",
        translation: "belirlenimci / her seferinde aynı sonucu veren",
        phonetic: "/dɪˌtɜːrmɪˈnɪstɪk/",
        partOfSpeech: "adjective",
        cefrLevel: "C1",
        contextSentence: "Deterministic builds make debugging predictable.",
        contextTranslation: "Belirlenimci derlemeler hata ayıklamayı öngörülebilir kılar.",
      },
      {
        word: "threshold",
        translation: "eşik değeri / sınır",
        phonetic: "/ˈθrɛʃhoʊld/",
        partOfSpeech: "noun",
        cefrLevel: "B2",
        contextSentence: "An alert triggers if error rate crosses the threshold.",
        contextTranslation: "Hata oranı eşik değerini aşarsa uyarı tetiklenir.",
      },
      {
        word: "resilient",
        translation: "dayanıklı / hataya dirençli",
        phonetic: "/rɪˈzɪljənt/",
        partOfSpeech: "adjective",
        cefrLevel: "C1",
        contextSentence: "Resilient systems recover gracefully from temporary outages.",
        contextTranslation: "Dayanıklı sistemler geçici kesintilerden sorunsuz toparlanır.",
      },
      {
        word: "shortcut",
        translation: "kısayol",
        phonetic: "/ˈʃɔːrtkʌt/",
        partOfSpeech: "noun",
        cefrLevel: "B1",
        contextSentence: "Press the global shortcut to translate text from any window.",
        contextTranslation: "Herhangi bir pencereden metin çevirmek için genel kısayola basın.",
      },
    ],
  },
};

export const CEVIRI_BOOKMARKLET_CODE =
  "javascript:(()=>{const t=String(window.getSelection?window.getSelection():'').trim();const q=t||prompt('Çevirmek istediğiniz metni yapıştırın:','');if(q){window.open('https://www.uretir.com/ceviri?q='+encodeURIComponent(q),'_blank','noopener,noreferrer');}})();";
