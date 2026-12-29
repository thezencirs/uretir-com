import { NextResponse } from "next/server";
import {
  ALLOWED_LANG_CODES,
  estimateCefr,
  extractCandidateEnglishWords,
  looksTurkish,
  type ExtractedWordItem,
  type TranslationApiResponse,
} from "@/lib/ceviri/engine";

const MAX_TEXT_LENGTH = 4500;
const CACHE = new Map<string, { value: TranslationApiResponse; expiresAt: number }>();
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 dk
const MAX_CACHE_ENTRIES = 500;

interface RawTranslateResult {
  translatedText: string;
  detectedSourceLang: string;
  alternatives: string[];
  romanization: string;
}

async function fetchWithTimeout(url: string, timeoutMs = 6500): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) UretirCeviri/2.1",
        Accept: "application/json",
      },
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

async function translatePrimary(text: string, sl: string, tl: string): Promise<RawTranslateResult | null> {
  try {
    const url =
      `https://translate.googleapis.com/translate_a/single?client=gtx` +
      `&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(tl)}` +
      `&dt=t&dt=bd&dt=rm&q=${encodeURIComponent(text)}`;
    const res = await fetchWithTimeout(url, 6000);
    if (!res.ok) return null;
    const data = (await res.json()) as unknown[];
    if (!Array.isArray(data) || !Array.isArray(data[0])) return null;

    let translated = "";
    let romanization = "";
    for (const seg of data[0] as unknown[]) {
      if (!Array.isArray(seg)) continue;
      if (typeof seg[0] === "string") translated += seg[0];
      if (typeof seg[2] === "string" && seg[2].trim()) {
        romanization = seg[2].trim();
      }
    }

    const detected = typeof data[2] === "string" && data[2].trim() ? data[2].trim() : sl === "auto" ? "en" : sl;

    const alternatives: string[] = [];
    if (Array.isArray(data[1])) {
      for (const group of data[1] as unknown[]) {
        if (!Array.isArray(group) || !Array.isArray(group[1])) continue;
        for (const item of group[1] as unknown[]) {
          if (typeof item === "string" && item.trim() && !alternatives.includes(item.trim()) && alternatives.length < 6) {
            alternatives.push(item.trim());
          }
        }
      }
    }

    translated = translated.trim();
    if (!translated) return null;

    return {
      translatedText: translated,
      detectedSourceLang: detected,
      alternatives,
      romanization,
    };
  } catch {
    return null;
  }
}

async function translateFallback(text: string, sl: string, tl: string): Promise<RawTranslateResult | null> {
  try {
    const effectiveSl = sl === "auto" ? (looksTurkish(text) ? "tr" : "en") : sl;
    const shortText = text.slice(0, 480);
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(shortText)}&langpair=${encodeURIComponent(effectiveSl)}|${encodeURIComponent(tl)}`;
    const res = await fetchWithTimeout(url, 6000);
    if (!res.ok) return null;
    const data = (await res.json()) as { responseData?: { translatedText?: string } };
    const translated = data.responseData?.translatedText?.trim();
    if (!translated) return null;
    return {
      translatedText: translated,
      detectedSourceLang: effectiveSl,
      alternatives: [],
      romanization: "",
    };
  } catch {
    return null;
  }
}

async function lookupDictionary(word: string): Promise<{ phonetic: string; partOfSpeech: string }> {
  try {
    const res = await fetchWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, 2200);
    if (!res.ok) return { phonetic: "", partOfSpeech: "" };
    const data = (await res.json()) as Array<{
      phonetic?: string;
      phonetics?: Array<{ text?: string }>;
      meanings?: Array<{ partOfSpeech?: string }>;
    }>;
    const first = Array.isArray(data) ? data[0] : undefined;
    if (!first) return { phonetic: "", partOfSpeech: "" };
    const phonetic =
      first.phonetic?.trim() ||
      first.phonetics?.find((p) => typeof p.text === "string" && p.text.trim())?.text?.trim() ||
      "";
    const partOfSpeech = first.meanings?.[0]?.partOfSpeech?.trim() || "";
    return { phonetic, partOfSpeech };
  } catch {
    return { phonetic: "", partOfSpeech: "" };
  }
}

async function extractAndEnrichWords(englishText: string): Promise<ExtractedWordItem[]> {
  const candidates = extractCandidateEnglishWords(englishText, 8);
  if (candidates.length === 0) return [];

  const batchResult = await translatePrimary(candidates.join("\n"), "en", "tr");
  const lines = (batchResult?.translatedText ?? "")
    .split(/\r?\n/)
    .map((s) => s.trim());

  const dictLookups = await Promise.all(
    candidates.map((w, idx) => (idx < 4 ? lookupDictionary(w) : Promise.resolve({ phonetic: "", partOfSpeech: "" })))
  );

  const items: ExtractedWordItem[] = [];
  for (let i = 0; i < candidates.length; i++) {
    const word = candidates[i];
    const translation = lines[i] || "";
    if (!translation || translation.toLowerCase() === word.toLowerCase()) continue;
    items.push({
      word,
      translation,
      phonetic: dictLookups[i].phonetic,
      partOfSpeech: dictLookups[i].partOfSpeech,
      cefrLevel: estimateCefr(word),
    });
  }

  return items;
}

async function runTranslation(
  rawText: string,
  rawSourceLang: string,
  rawTargetLang: string,
  extractVocab: boolean
): Promise<TranslationApiResponse> {
  const text = rawText.trim().slice(0, MAX_TEXT_LENGTH);
  const sl = ALLOWED_LANG_CODES.has(rawSourceLang) ? rawSourceLang : "auto";
  const tl = ALLOWED_LANG_CODES.has(rawTargetLang) && rawTargetLang !== "auto" ? rawTargetLang : "tr";

  const cacheKey = `${sl}|${tl}|${extractVocab ? "1" : "0"}|${text}`;
  const hit = CACHE.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) {
    return hit.value;
  }

  let effectiveTarget = tl;
  let autoFlipped = false;

  // Akıllı yön: kaynak zaten Türkçe ise ve hedef de Türkçe seçiliyse otomatik İngilizce'ye çevir
  if (sl === "auto" && tl === "tr" && looksTurkish(text)) {
    effectiveTarget = "en";
    autoFlipped = true;
  }

  let raw = await translatePrimary(text, sl, effectiveTarget);
  if (!raw) {
    raw = await translateFallback(text, sl, effectiveTarget);
  }

  if (!raw) {
    return {
      ok: false,
      sourceText: text,
      translatedText: "",
      detectedSourceLang: sl,
      effectiveTargetLang: effectiveTarget,
      autoFlipped,
      alternatives: [],
      romanization: "",
      extractedWords: [],
      engineLabel: "Uretir Anlık Çeviri",
      error: "Çeviri servisine şu an ulaşılamadı. Lütfen birkaç saniye sonra tekrar deneyin.",
    };
  }

  // API tarafında Türkçe algılandıysa (Türkçe karakter içermeyen Türkçe cümleler gibi) otomatik EN'e çevir
  if (!autoFlipped && sl === "auto" && effectiveTarget === "tr" && raw.detectedSourceLang.toLowerCase().startsWith("tr")) {
    const flipped = await translatePrimary(text, "tr", "en");
    if (flipped) {
      raw = flipped;
      effectiveTarget = "en";
      autoFlipped = true;
    }
  }

  let extractedWords: ExtractedWordItem[] = [];
  if (extractVocab) {
    const englishSource = raw.detectedSourceLang.toLowerCase().startsWith("en")
      ? text
      : effectiveTarget.toLowerCase().startsWith("en")
        ? raw.translatedText
        : "";
    if (englishSource) {
      extractedWords = await extractAndEnrichWords(englishSource);
    }
  }

  const response: TranslationApiResponse = {
    ok: true,
    sourceText: text,
    translatedText: raw.translatedText,
    detectedSourceLang: raw.detectedSourceLang,
    effectiveTargetLang: effectiveTarget,
    autoFlipped,
    alternatives: raw.alternatives,
    romanization: raw.romanization,
    extractedWords,
    engineLabel: "Uretir Anlık Çeviri",
  };

  if (CACHE.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = CACHE.keys().next().value;
    if (oldestKey) CACHE.delete(oldestKey);
  }
  CACHE.set(cacheKey, { value: response, expiresAt: Date.now() + CACHE_TTL_MS });

  return response;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      text?: unknown;
      sourceLang?: unknown;
      targetLang?: unknown;
      extractVocab?: unknown;
    };
    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (!text) {
      return NextResponse.json({ ok: false, error: "Çevirmek için bir metin yazın." }, { status: 400 });
    }
    const sourceLang = typeof body.sourceLang === "string" ? body.sourceLang : "auto";
    const targetLang = typeof body.targetLang === "string" ? body.targetLang : "tr";
    const extractVocab = body.extractVocab !== false;

    const result = await runTranslation(text, sourceLang, targetLang, extractVocab);
    return NextResponse.json(result, { status: result.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false, error: "Geçersiz istek gövdesi." }, { status: 400 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const text = (searchParams.get("q") ?? "").trim();
  if (!text) {
    return NextResponse.json({ ok: false, error: "q parametresi gerekli." }, { status: 400 });
  }
  const sourceLang = searchParams.get("sl") ?? "auto";
  const targetLang = searchParams.get("tl") ?? "tr";
  const extractVocab = searchParams.get("vocab") !== "0";

  const result = await runTranslation(text, sourceLang, targetLang, extractVocab);
  return NextResponse.json(result, { status: result.ok ? 200 : 502 });
}
