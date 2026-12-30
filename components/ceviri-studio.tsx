"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  Bookmark,
  BookOpen,
  Check,
  ClipboardPaste,
  Copy,
  Download,
  ExternalLink,
  Flame,
  GraduationCap,
  History,
  Keyboard,
  Laptop,
  Loader2,
  Plus,
  RotateCcw,
  ScanText,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  Zap,
} from "lucide-react";
import {
  CEVIRI_BOOKMARKLET_CODE,
  CEVIRI_LANGUAGES,
  STARTER_PACKS,
  createEmptyVocabDb,
  getDueWords,
  getLanguageLabel,
  getSpeechLocale,
  getVocabStats,
  mergeImportedVocabJson,
  recordSm2Review,
  upsertVocabEntry,
  type CeviriHistoryItem,
  type CeviriVocabDatabase,
  type CeviriVocabEntry,
  type ExtractedWordItem,
  type Sm2Rating,
  type TranslationApiResponse,
} from "@/lib/ceviri/engine";

const STORAGE_VOCAB_KEY = "uretir_ceviri_vocab_v1";
const STORAGE_HISTORY_KEY = "uretir_ceviri_history_v1";

const SAMPLE_SENTENCES = [
  {
    label: "Hata Mesajı (EN → TR)",
    text: "There was a problem submitting your application. Please verify your details and try again.",
  },
  {
    label: "İş E-postası (EN → TR)",
    text: "We streamlined the onboarding workflow and reached our quarterly milestone ahead of schedule.",
  },
  {
    label: "Teknik Doküman (EN → TR)",
    text: "Edge caching reduces latency and ensures resilient throughput under high traffic thresholds.",
  },
  {
    label: "Türkçe → İngilizce",
    text: "Bu uygulamayı hem tarayıcıda hem de masaüstünde tek kısayolla anında kullanabilirsiniz.",
  },
];

interface DesktopInfoProp {
  version: string;
  sizeLabel: string;
  downloadUrl: string;
  sha256: string;
}

type StudioTab = "translate" | "vocab" | "desktop";
type VocabSubTab = "flashcards" | "quiz" | "list";

interface QuizQuestion {
  target: CeviriVocabEntry;
  options: string[];
  correctIndex: number;
}

export function CeviriStudio({ desktopInfo }: { desktopInfo: DesktopInfoProp }) {
  const [activeTab, setActiveTab] = useState<StudioTab>("translate");
  const [vocabSubTab, setVocabSubTab] = useState<VocabSubTab>("flashcards");

  // Translation state
  const [sourceLang, setSourceLang] = useState("auto");
  const [targetLang, setTargetLang] = useState("tr");
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState<TranslationApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedOut, setCopiedOut] = useState(false);
  const [slowSpeech, setSlowSpeech] = useState(false);

  // Word-by-word click inspector
  const [clickedWordLookup, setClickedWordLookup] = useState<{
    word: string;
    translation: string;
    phonetic: string;
    cefrLevel: string;
    loading: boolean;
  } | null>(null);

  // LocalStorage Vocab & History
  const [vocabDb, setVocabDb] = useState<CeviriVocabDatabase>(() => createEmptyVocabDb());
  const [history, setHistory] = useState<CeviriHistoryItem[]>([]);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Flashcard state
  const [practiceAllMode, setPracticeAllMode] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardRevealed, setCardRevealed] = useState(false);

  // Quiz state
  const [quizQuestion, setQuizQuestion] = useState<QuizQuestion | null>(null);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizAsked, setQuizAsked] = useState(0);
  const [quizScore, setQuizScore] = useState(0);

  // Manual word add + search
  const [manualWord, setManualWord] = useState("");
  const [manualTr, setManualTr] = useState("");
  const [manualBusy, setManualBusy] = useState(false);
  const [vocabSearch, setVocabSearch] = useState("");

  const abortRef = useRef<AbortController | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bookmarkletAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  // Load persisted data from localStorage + check ?q= query parameter
  useEffect(() => {
    try {
      const rawVocab = localStorage.getItem(STORAGE_VOCAB_KEY);
      if (rawVocab) {
        const parsed = JSON.parse(rawVocab) as CeviriVocabDatabase;
        if (parsed && Array.isArray(parsed.Words)) {
          setVocabDb(parsed);
        }
      }
      const rawHist = localStorage.getItem(STORAGE_HISTORY_KEY);
      if (rawHist) {
        const parsedH = JSON.parse(rawHist) as CeviriHistoryItem[];
        if (Array.isArray(parsedH)) setHistory(parsedH.slice(0, 40));
      }
    } catch {
      // ignore storage errors
    } finally {
      setStorageLoaded(true);
    }

    const params = new URLSearchParams(window.location.search);
    const q = params.get("q")?.trim();
    if (q) {
      setInputText(q.slice(0, 4500));
    } else {
      setInputText(SAMPLE_SENTENCES[0].text);
    }
  }, []);

  // Set bookmarklet href via DOM ref to avoid React javascript: URL warning
  useEffect(() => {
    if (bookmarkletAnchorRef.current) {
      bookmarkletAnchorRef.current.setAttribute("href", CEVIRI_BOOKMARKLET_CODE);
    }
  }, [activeTab]);

  useEffect(() => {
    if (!storageLoaded) return;
    try {
      localStorage.setItem(STORAGE_VOCAB_KEY, JSON.stringify(vocabDb));
    } catch {
      // quota exceeded
    }
  }, [vocabDb, storageLoaded]);

  useEffect(() => {
    if (!storageLoaded) return;
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history.slice(0, 40)));
    } catch {
      // ignore
    }
  }, [history, storageLoaded]);

  const runTranslate = useCallback(
    async (textToTranslate: string, sl: string, tl: string, saveToHistory = true) => {
      const clean = textToTranslate.trim();
      if (!clean) {
        setResult(null);
        setErrorMsg(null);
        return;
      }

      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setLoading(true);
      setErrorMsg(null);

      try {
        const resp = await fetch("/api/ceviri", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: clean, sourceLang: sl, targetLang: tl, extractVocab: true }),
          signal: ctrl.signal,
        });
        const data = (await resp.json()) as TranslationApiResponse;
        if (!resp.ok || !data.ok) {
          throw new Error(data.error || "Çeviri alınamadı.");
        }
        setResult(data);

        if (saveToHistory) {
          setHistory((prev) => {
            if (prev[0]?.sourceText === data.sourceText && prev[0]?.targetLang === data.effectiveTargetLang) {
              return prev;
            }
            const nextItem: CeviriHistoryItem = {
              id: `${Date.now().toString(36)}`,
              sourceText: data.sourceText,
              translatedText: data.translatedText,
              sourceLang: data.detectedSourceLang,
              targetLang: data.effectiveTargetLang,
              createdAt: new Date().toISOString(),
            };
            return [nextItem, ...prev.filter((h) => h.sourceText !== data.sourceText)].slice(0, 30);
          });
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setErrorMsg(err instanceof Error ? err.message : "Bağlantı hatası oluştu.");
      } finally {
        if (!ctrl.signal.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  // Debounced auto-translate as user types
  useEffect(() => {
    if (!inputText.trim()) {
      setResult(null);
      setErrorMsg(null);
      return;
    }
    const timer = setTimeout(() => {
      void runTranslate(inputText, sourceLang, targetLang, true);
    }, 440);
    return () => clearTimeout(timer);
  }, [inputText, sourceLang, targetLang, runTranslate]);

  const speakText = useCallback(
    (text: string, langCode: string, forceSlow?: boolean) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        showToast("Tarayıcınız sesli okuma desteklemiyor.");
        return;
      }
      const clean = text.trim();
      if (!clean) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(clean.slice(0, 420));
        utter.lang = getSpeechLocale(langCode);
        utter.rate = (forceSlow ?? slowSpeech) ? 0.72 : 0.96;
        window.speechSynthesis.speak(utter);
      } catch {
        showToast("Sesli okuma başlatılamadı.");
      }
    },
    [slowSpeech, showToast]
  );

  const wordSet = useMemo(() => new Set(vocabDb.Words.map((w) => w.Word.toLowerCase())), [vocabDb.Words]);

  const saveWordItem = useCallback(
    (item: ExtractedWordItem, ctxEn?: string, ctxTr?: string) => {
      setVocabDb((prev) => {
        const res = upsertVocabEntry(prev, {
          word: item.word,
          translation: item.translation,
          phonetic: item.phonetic,
          partOfSpeech: item.partOfSpeech,
          cefrLevel: item.cefrLevel,
          contextSentence: ctxEn ?? result?.sourceText ?? "",
          contextTranslation: ctxTr ?? result?.translatedText ?? "",
        });
        return res.db;
      });
      showToast(`"${item.word}" kelime defterine eklendi.`);
    },
    [result, showToast]
  );

  const saveAllExtracted = useCallback(() => {
    if (!result?.extractedWords.length) return;
    let addedCount = 0;
    setVocabDb((prev) => {
      let next = prev;
      for (const w of result.extractedWords) {
        const res = upsertVocabEntry(next, {
          word: w.word,
          translation: w.translation,
          phonetic: w.phonetic,
          partOfSpeech: w.partOfSpeech,
          cefrLevel: w.cefrLevel,
          contextSentence: result.sourceText,
          contextTranslation: result.translatedText,
        });
        if (res.added) addedCount++;
        next = res.db;
      }
      return next;
    });
    showToast(addedCount > 0 ? `${addedCount} yeni kelime deftere eklendi.` : "Tüm kelimeler zaten defterinizde.");
  }, [result, showToast]);

  const handleWordClickLookup = useCallback(
    async (rawToken: string) => {
      const clean = rawToken.replace(/[^a-zA-Z'-]/g, "").toLowerCase();
      if (clean.length < 2) return;
      speakText(clean, "en");
      setClickedWordLookup({ word: clean, translation: "", phonetic: "", cefrLevel: "B1", loading: true });
      try {
        const resp = await fetch(`/api/ceviri?q=${encodeURIComponent(clean)}&sl=en&tl=tr&vocab=1`);
        const data = (await resp.json()) as TranslationApiResponse;
        const enriched = data.extractedWords?.[0];
        setClickedWordLookup({
          word: clean,
          translation: data.translatedText || enriched?.translation || "Bulunamadı",
          phonetic: enriched?.phonetic || "",
          cefrLevel: enriched?.cefrLevel || "B1",
          loading: false,
        });
      } catch {
        setClickedWordLookup(null);
      }
    },
    [speakText]
  );

  // Swap languages
  const handleSwapLanguages = () => {
    const prevDetected = result?.detectedSourceLang || (sourceLang === "auto" ? "en" : sourceLang);
    const prevTarget = result?.effectiveTargetLang || targetLang;
    setSourceLang(prevTarget);
    setTargetLang(prevDetected === "auto" ? "tr" : prevDetected);
    if (result?.translatedText) {
      setInputText(result.translatedText);
    }
  };

  // Vocab stats & review queue
  const stats = useMemo(() => getVocabStats(vocabDb), [vocabDb]);
  const reviewQueue = useMemo(() => {
    const due = getDueWords(vocabDb);
    if (due.length > 0 && !practiceAllMode) return due;
    return practiceAllMode ? vocabDb.Words : [];
  }, [vocabDb, practiceAllMode]);

  const currentCard = reviewQueue[cardIndex] ?? reviewQueue[0] ?? null;

  const rateCurrentCard = useCallback(
    (rating: Sm2Rating) => {
      if (!currentCard) return;
      setVocabDb((prev) => recordSm2Review(prev, currentCard.Id, rating));
      setCardRevealed(false);
      if (practiceAllMode) {
        setCardIndex((prev) => (prev + 1 < reviewQueue.length ? prev + 1 : 0));
      } else {
        setCardIndex(0);
      }
    },
    [currentCard, practiceAllMode, reviewQueue.length]
  );

  // Keyboard shortcuts for flashcards (Space = flip, 1-4 = rate)
  useEffect(() => {
    if (activeTab !== "vocab" || vocabSubTab !== "flashcards" || !currentCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === "Space") {
        e.preventDefault();
        setCardRevealed((r) => !r);
      } else if (cardRevealed && ["1", "2", "3", "4"].includes(e.key)) {
        e.preventDefault();
        rateCurrentCard(Number(e.key) as Sm2Rating);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, vocabSubTab, currentCard, cardRevealed, rateCurrentCard]);

  // Quiz generator
  const buildNextQuizQuestion = useCallback(
    (words: CeviriVocabEntry[]) => {
      const pool: CeviriVocabEntry[] =
        words.length >= 4
          ? words
          : [
              ...words,
              ...STARTER_PACKS.business.words.map((w, i) => ({
                Id: `seed-${i}`,
                Word: w.word,
                Translation: w.translation,
                Phonetic: w.phonetic,
                PartOfSpeech: w.partOfSpeech,
                CefrLevel: w.cefrLevel,
                ContextSentence: w.contextSentence,
                ContextTranslation: w.contextTranslation,
                Repetitions: 0,
                IntervalDays: 0,
                EaseFactor: 2.5,
                NextReviewUtc: "",
                CreatedUtc: "",
                ReviewCount: 0,
                CorrectCount: 0,
              })),
            ];

      const target = pool[Math.floor(Math.random() * pool.length)];
      const distractors = pool
        .filter((w) => w.Word.toLowerCase() !== target.Word.toLowerCase() && w.Translation !== target.Translation)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((w) => w.Translation);

      const options = [target.Translation, ...distractors].sort(() => Math.random() - 0.5);
      const correctIndex = options.indexOf(target.Translation);
      setQuizQuestion({ target, options, correctIndex });
      setQuizSelected(null);
    },
    []
  );

  useEffect(() => {
    if (activeTab === "vocab" && vocabSubTab === "quiz" && !quizQuestion) {
      buildNextQuizQuestion(vocabDb.Words);
    }
  }, [activeTab, vocabSubTab, quizQuestion, vocabDb.Words, buildNextQuizQuestion]);

  const handleLoadStarterPack = (key: "business" | "tech") => {
    const pack = STARTER_PACKS[key];
    let added = 0;
    setVocabDb((prev) => {
      let next = prev;
      for (const w of pack.words) {
        const res = upsertVocabEntry(next, w);
        if (res.added) added++;
        next = res.db;
      }
      return next;
    });
    showToast(
      added > 0 ? `${pack.label}: ${added} kelime deftere eklendi.` : `${pack.label} kelimeleri zaten defterinizde.`
    );
  };

  const handleManualAdd = async (e: FormEvent) => {
    e.preventDefault();
    const w = manualWord.trim();
    if (!w) return;
    setManualBusy(true);
    try {
      let tr = manualTr.trim();
      let phonetic = "";
      let cefr = "B1";
      let pos = "";
      if (!tr) {
        const resp = await fetch(`/api/ceviri?q=${encodeURIComponent(w)}&sl=en&tl=tr&vocab=1`);
        const data = (await resp.json()) as TranslationApiResponse;
        tr = data.translatedText || "";
        const enriched = data.extractedWords?.[0];
        if (enriched) {
          phonetic = enriched.phonetic;
          cefr = enriched.cefrLevel;
          pos = enriched.partOfSpeech;
        }
      }
      if (!tr) {
        showToast("Anlam alınamadı, Türkçe karşılığını manuel yazabilirsiniz.");
        return;
      }
      setVocabDb((prev) => upsertVocabEntry(prev, { word: w, translation: tr, phonetic, partOfSpeech: pos, cefrLevel: cefr }).db);
      setManualWord("");
      setManualTr("");
      showToast(`"${w}" eklendi.`);
    } finally {
      setManualBusy(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(vocabDb, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `uretir-ceviri-kelimeler-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Kelime defteri JSON olarak indirildi (Masaüstü ile %100 uyumlu).");
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    const merged = mergeImportedVocabJson(vocabDb, text);
    if (merged.error) {
      showToast(merged.error);
      return;
    }
    setVocabDb(merged.db);
    showToast(`${merged.importedCount} yeni kelime içe aktarıldı.`);
  };

  const filteredVocabList = useMemo(() => {
    const q = vocabSearch.trim().toLowerCase();
    if (!q) return vocabDb.Words;
    return vocabDb.Words.filter(
      (w) =>
        w.Word.toLowerCase().includes(q) ||
        w.Translation.toLowerCase().includes(q) ||
        w.CefrLevel.toLowerCase().includes(q)
    );
  }, [vocabDb.Words, vocabSearch]);

  const interactiveTokens = useMemo(() => {
    if (!result) return [];
    const englishText = result.detectedSourceLang.startsWith("en")
      ? result.sourceText
      : result.effectiveTargetLang.startsWith("en")
        ? result.translatedText
        : "";
    if (!englishText || englishText.length > 360) return [];
    return englishText.split(/(\s+)/);
  }, [result]);

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-full border border-[#c8f560]/60 bg-[#111720] px-4 py-2.5 text-xs font-semibold text-[#f4f6f0] shadow-2xl md:bottom-6"
        >
          <Check size={14} className="text-[#c8f560]" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Studio Segmented Bar + Stats Pill */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border hairline bg-[color:var(--surface)] p-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Uretir Çeviri çalışma modları">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "translate"}
            onClick={() => setActiveTab("translate")}
            className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-xs font-bold transition ${
              activeTab === "translate"
                ? "bg-[#c8f560] text-[#121a0e]"
                : "border hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[#c8f560]"
            }`}
          >
            <Zap size={14} aria-hidden="true" />
            Çeviri Stüdyosu
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "vocab"}
            onClick={() => setActiveTab("vocab")}
            className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-xs font-bold transition ${
              activeTab === "vocab"
                ? "bg-[#c8f560] text-[#121a0e]"
                : "border hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[#c8f560]"
            }`}
          >
            <GraduationCap size={14} aria-hidden="true" />
            Kelime Öğretici &amp; Quiz
            {stats.due > 0 && (
              <span className="rounded-full bg-[#121a0e] px-2 py-0.5 font-mono text-[10px] text-[#c8f560]">
                {stats.due}
              </span>
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "desktop"}
            onClick={() => setActiveTab("desktop")}
            className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-xs font-bold transition ${
              activeTab === "desktop"
                ? "bg-[#c8f560] text-[#121a0e]"
                : "border hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[#c8f560]"
            }`}
          >
            <Laptop size={14} aria-hidden="true" />
            Masaüstü &amp; Tarayıcı Kısayolu
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 rounded-full border hairline bg-[color:var(--background)] px-3 py-1.5 font-semibold text-[color:var(--foreground)]">
            <BookOpen size={13} className="text-[#769d32]" />
            {stats.total} kelime
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border hairline bg-[color:var(--background)] px-3 py-1.5 font-semibold text-[color:var(--foreground)]">
            <Flame size={13} className="text-amber-500" />
            {stats.streakDays} gün seri
          </span>
        </div>
      </div>

      {/* TAB 1: TRANSLATE STUDIO */}
      {activeTab === "translate" && (
        <div className="space-y-5">
          {/* Language Controls + Samples */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="ceviri-source-lang">
                Kaynak Dil
              </label>
              <select
                id="ceviri-source-lang"
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="h-10 rounded-xl border hairline bg-[color:var(--surface)] px-3 py-0 text-xs font-semibold text-[color:var(--foreground)]"
              >
                {CEVIRI_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleSwapLanguages}
                aria-label="Kaynak ve hedef dili değiştir"
                title="Dilleri değiştir"
                className="grid h-10 w-10 place-items-center rounded-xl border hairline bg-[color:var(--surface)] text-[color:var(--foreground)] transition hover:border-[#c8f560]"
              >
                <ArrowLeftRight size={15} />
              </button>

              <label className="sr-only" htmlFor="ceviri-target-lang">
                Hedef Dil
              </label>
              <select
                id="ceviri-target-lang"
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="h-10 rounded-xl border hairline bg-[color:var(--surface)] px-3 py-0 text-xs font-semibold text-[color:var(--foreground)]"
              >
                {CEVIRI_LANGUAGES.filter((l) => l.code !== "auto").map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>

              {result?.detectedSourceLang && (
                <span className="rounded-full bg-[#c8f560]/20 px-3 py-1 text-[11px] font-bold text-[#628820] dark:text-[#c8f560]">
                  Algılanan: {getLanguageLabel(result.detectedSourceLang)}
                  {result.autoFlipped ? ` → ${getLanguageLabel(result.effectiveTargetLang)} (Oto-Yön)` : ""}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSlowSpeech((s) => !s)}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-[11px] font-bold transition ${
                  slowSpeech
                    ? "border-[#c8f560] bg-[#c8f560]/20 text-[#5c801c] dark:text-[#c8f560]"
                    : "hairline bg-[color:var(--surface)] text-muted hover:text-[color:var(--foreground)]"
                }`}
              >
                <Volume2 size={13} />
                Telaffuz: {slowSpeech ? "0.75x Yavaş" : "1.0x Normal"}
              </button>
            </div>
          </div>

          {/* Quick Sample Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[.08em] text-muted">Örnek dene:</span>
            {SAMPLE_SENTENCES.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => setInputText(sample.text)}
                className="rounded-full border hairline bg-[color:var(--surface)] px-3 py-1 text-[11px] font-medium text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
              >
                {sample.label}
              </button>
            ))}
          </div>

          {/* Split Translator Grid */}
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Source Box */}
            <div className="flex min-w-0 flex-col rounded-2xl border hairline bg-[color:var(--surface)] p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[.1em] text-muted">Kaynak Metin</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const clip = await navigator.clipboard.readText();
                        if (clip.trim()) setInputText(clip.slice(0, 4500));
                      } catch {
                        showToast("Pano izni için kutuya Ctrl+V ile yapıştırın.");
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border hairline px-2.5 py-1 text-[11px] font-semibold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
                  >
                    <ClipboardPaste size={12} />
                    Yapıştır
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInputText("");
                      setResult(null);
                      setClickedWordLookup(null);
                    }}
                    className="rounded-lg border hairline px-2.5 py-1 text-[11px] font-semibold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
                  >
                    Temizle
                  </button>
                </div>
              </div>

              <textarea
                aria-label="Çevrilecek kaynak metin"
                value={inputText}
                onChange={(e) => setInputText(e.target.value.slice(0, 4500))}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                    e.preventDefault();
                    void runTranslate(inputText, sourceLang, targetLang, true);
                  }
                }}
                rows={7}
                placeholder="İngilizce veya yabancı dildeki herhangi bir hata mesajını, e-postayı ya da cümleyi buraya yapıştırın…"
                className="w-full flex-1 resize-y rounded-xl border hairline bg-[color:var(--background)] p-3.5 text-base leading-7 text-[color:var(--foreground)] focus:border-[#769d32] focus:outline-none"
              />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-muted">{inputText.length} / 4500 karakter</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(inputText, result?.detectedSourceLang || (sourceLang === "auto" ? "en" : sourceLang))}
                    disabled={!inputText.trim()}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border hairline px-3 text-xs font-semibold text-[color:var(--foreground)] transition hover:border-[#c8f560] disabled:opacity-40"
                  >
                    <Volume2 size={14} />
                    Dinle
                  </button>
                  <button
                    type="button"
                    onClick={() => void runTranslate(inputText, sourceLang, targetLang, true)}
                    disabled={!inputText.trim() || loading}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-[#c8f560] px-4 text-xs font-bold text-[#121a0e] transition hover:bg-[#d8fa88] disabled:opacity-50"
                  >
                    {loading ? <Loader2 size={14} className="animate-spin" /> : <Zap size={14} />}
                    Çevir
                  </button>
                </div>
              </div>
            </div>

            {/* Target Output Box */}
            <div className="flex min-w-0 flex-col rounded-2xl border border-[#769d32]/40 bg-[color:var(--surface)] p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[.1em] text-[#668c22] dark:text-[#c8f560]">
                  {result ? `${getLanguageLabel(result.effectiveTargetLang)} Çeviri` : "Türkçe / Hedef Çeviri"}
                </span>
                <span className="text-[11px] text-muted">
                  {loading ? "Çevriliyor…" : result?.engineLabel || "Hazır"}
                </span>
              </div>

              <div className="flex min-h-[196px] flex-1 flex-col justify-between rounded-xl border hairline bg-[color:var(--background)] p-4">
                {errorMsg ? (
                  <p className="text-sm text-red-500">{errorMsg}</p>
                ) : result?.translatedText ? (
                  <div className="space-y-3">
                    <p className="whitespace-pre-wrap text-base font-semibold leading-7 text-[color:var(--foreground)]">
                      {result.translatedText}
                    </p>
                    {result.romanization && (
                      <p className="text-xs italic text-muted">Okunuş: {result.romanization}</p>
                    )}
                    {result.alternatives.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 border-t hairline pt-3">
                        <span className="text-[10px] font-bold uppercase tracking-[.08em] text-muted">Alternatifler:</span>
                        {result.alternatives.map((alt) => (
                          <span
                            key={alt}
                            className="rounded-md border hairline bg-[color:var(--surface)] px-2 py-0.5 text-xs text-[color:var(--foreground)]"
                          >
                            {alt}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-muted">
                    Çeviri burada anında görünür. Ctrl+Enter ile hemen çevirebilir veya yukarıdan örnek seçebilirsiniz.
                  </p>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-muted">
                  Masaüstünde çift <kbd className="rounded border hairline px-1 font-mono text-[10px]">Ctrl+C</kbd> ile her yerde
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(result?.translatedText ?? "", result?.effectiveTargetLang || targetLang)}
                    disabled={!result?.translatedText}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border hairline px-3 text-xs font-semibold text-[color:var(--foreground)] transition hover:border-[#c8f560] disabled:opacity-40"
                  >
                    <Volume2 size={14} />
                    Dinle
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!result?.translatedText) return;
                      try {
                        await navigator.clipboard.writeText(result.translatedText);
                        setCopiedOut(true);
                        setTimeout(() => setCopiedOut(false), 1800);
                      } catch {
                        showToast("Kopyalama başarısız.");
                      }
                    }}
                    disabled={!result?.translatedText}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-[color:var(--foreground)] px-4 text-xs font-bold text-[color:var(--background)] transition hover:opacity-90 disabled:opacity-40"
                  >
                    {copiedOut ? <Check size={14} /> : <Copy size={14} />}
                    {copiedOut ? "Kopyalandı" : "Kopyala"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Clickable Word-by-Word Explorer */}
          {interactiveTokens.length > 0 && (
            <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[.1em] text-muted">
                  Kelimeye Tıkla — Anında Telaffuz &amp; Anlam İncele
                </p>
                {clickedWordLookup && (
                  <div className="flex flex-wrap items-center gap-2 rounded-full border border-[#769d32]/40 bg-[#c8f560]/15 px-3 py-1 text-xs">
                    <strong className="text-[color:var(--foreground)]">{clickedWordLookup.word}</strong>
                    {clickedWordLookup.phonetic && <span className="font-mono text-muted">{clickedWordLookup.phonetic}</span>}
                    <span>→</span>
                    <span className="font-semibold text-[#5e851a] dark:text-[#c8f560]">
                      {clickedWordLookup.loading ? "aranıyor…" : clickedWordLookup.translation}
                    </span>
                    {!clickedWordLookup.loading && (
                      <button
                        type="button"
                        onClick={() =>
                          saveWordItem({
                            word: clickedWordLookup.word,
                            translation: clickedWordLookup.translation,
                            phonetic: clickedWordLookup.phonetic,
                            partOfSpeech: "",
                            cefrLevel: (clickedWordLookup.cefrLevel as ExtractedWordItem["cefrLevel"]) || "B1",
                          })
                        }
                        className="ml-1 rounded-full bg-[#c8f560] px-2 py-0.5 text-[10px] font-bold text-[#121a0e]"
                      >
                        + Öğren
                      </button>
                    )}
                  </div>
                )}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-y-1 text-sm leading-7">
                {interactiveTokens.map((tok, i) => {
                  const isEnglishWord = /[a-zA-Z]{2,}/.test(tok);
                  if (!isEnglishWord) {
                    return (
                      <span key={`${tok}-${i}`} className="whitespace-pre">
                        {tok}
                      </span>
                    );
                  }
                  return (
                    <button
                      key={`${tok}-${i}`}
                      type="button"
                      onClick={() => void handleWordClickLookup(tok)}
                      className="rounded px-1 py-0.5 transition hover:bg-[#c8f560]/25 hover:text-[#557a16] dark:hover:text-[#c8f560]"
                    >
                      {tok}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Smart Extracted Vocabulary Bar */}
          <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.1em] text-[#668c22] dark:text-[#c8f560]">
                  <Sparkles size={14} /> Cümleden Çıkarılan Öğretici Kelimeler
                </p>
                <p className="mt-1 text-xs text-muted">
                  Kelimeye tıklayarak telaffuzunu dinleyin, <strong>+ Öğren</strong> ile aralıklı tekrar (SM-2) defterinize ekleyin.
                </p>
              </div>
              {result && result.extractedWords.length > 0 && (
                <button
                  type="button"
                  onClick={saveAllExtracted}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border hairline bg-[color:var(--background)] px-3.5 text-xs font-bold text-[color:var(--foreground)] transition hover:border-[#c8f560]"
                >
                  <Plus size={14} />
                  Tümünü Deftere Ekle ({result.extractedWords.length})
                </button>
              )}
            </div>

            {result && result.extractedWords.length > 0 ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {result.extractedWords.map((w) => {
                  const saved = wordSet.has(w.word.toLowerCase());
                  return (
                    <div
                      key={w.word}
                      className="flex min-w-0 items-center justify-between gap-2 rounded-xl border hairline bg-[color:var(--background)] p-3"
                    >
                      <button
                        type="button"
                        onClick={() => speakText(w.word, "en")}
                        className="min-w-0 flex-1 text-left"
                        title="Telaffuzunu dinle"
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-bold text-[color:var(--foreground)]">{w.word}</span>
                          <span className="rounded bg-[#c8f560]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#5e851a] dark:text-[#c8f560]">
                            {w.cefrLevel}
                          </span>
                          {w.phonetic && <span className="font-mono text-[11px] text-muted">{w.phonetic}</span>}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-muted">
                          {w.partOfSpeech ? `${w.partOfSpeech} · ` : ""}
                          <span className="font-medium text-[color:var(--foreground)]/90">{w.translation}</span>
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => saveWordItem(w)}
                        className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                          saved
                            ? "border border-[#769d32]/40 bg-[#c8f560]/15 text-[#5e851a] dark:text-[#c8f560]"
                            : "bg-[#c8f560] text-[#121a0e] hover:bg-[#d8fa88]"
                        }`}
                      >
                        {saved ? "✓ Defterde" : "+ Öğren"}
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="mt-3 text-xs text-muted">
                İngilizce içeren bir metin çevirdiğinizde önemli kelimeler IPA okunuşu ve CEFR seviyesiyle burada kart olarak açılır.
              </p>
            )}
          </div>

          {/* Recent Local History Strip */}
          {history.length > 0 && (
            <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.1em] text-muted">
                  <History size={14} /> Son Çeviriler (Yalnızca Tarayıcınızda)
                </p>
                <button
                  type="button"
                  onClick={() => setHistory([])}
                  className="text-[11px] text-muted underline hover:text-[color:var(--foreground)]"
                >
                  Geçmişi temizle
                </button>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {history.slice(0, 6).map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      setSourceLang("auto");
                      setTargetLang(h.targetLang);
                      setInputText(h.sourceText);
                    }}
                    className="w-full min-w-0 overflow-hidden rounded-xl border hairline bg-[color:var(--background)] p-3 text-left transition hover:border-[#c8f560]"
                  >
                    <p className="truncate text-xs text-muted">{h.sourceText}</p>
                    <p className="mt-1 truncate text-xs font-semibold text-[color:var(--foreground)]">{h.translatedText}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: VOCABULARY TRAINER (SM-2 FLASHCARDS + 4-CHOICE QUIZ + LIST) */}
      {activeTab === "vocab" && (
        <div className="space-y-5">
          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.1em] text-muted">Toplam Kelime</p>
              <p className="mt-1 font-display text-3xl font-bold">{stats.total}</p>
            </div>
            <div className="rounded-2xl border border-[#769d32]/40 bg-[color:var(--surface)] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.1em] text-[#668c22] dark:text-[#c8f560]">
                Tekrar Bekleyen
              </p>
              <p className="mt-1 font-display text-3xl font-bold text-[#668c22] dark:text-[#c8f560]">{stats.due}</p>
            </div>
            <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.1em] text-muted">Öğrenilen (SM-2)</p>
              <p className="mt-1 font-display text-3xl font-bold text-sky-500">{stats.mastered}</p>
            </div>
            <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.1em] text-muted">Günlük Seri</p>
              <p className="mt-1 font-display text-3xl font-bold text-amber-500">{stats.streakDays} gün</p>
            </div>
          </div>

          {/* Sub-Navigation + Packs + JSON Sync */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setVocabSubTab("flashcards")}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  vocabSubTab === "flashcards"
                    ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
                    : "border hairline bg-[color:var(--surface)] text-[color:var(--foreground)]"
                }`}
              >
                Bilgi Kartları (SM-2)
              </button>
              <button
                type="button"
                onClick={() => {
                  setVocabSubTab("quiz");
                  buildNextQuizQuestion(vocabDb.Words);
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  vocabSubTab === "quiz"
                    ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
                    : "border hairline bg-[color:var(--surface)] text-[color:var(--foreground)]"
                }`}
              >
                4 Şıklı Quiz
              </button>
              <button
                type="button"
                onClick={() => setVocabSubTab("list")}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  vocabSubTab === "list"
                    ? "bg-[color:var(--foreground)] text-[color:var(--background)]"
                    : "border hairline bg-[color:var(--surface)] text-[color:var(--foreground)]"
                }`}
              >
                Kelime Listem ({vocabDb.Words.length})
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleLoadStarterPack("business")}
                className="rounded-xl border hairline bg-[color:var(--surface)] px-3 py-2 text-[11px] font-bold transition hover:border-[#c8f560]"
              >
                + İş &amp; Global Paketi
              </button>
              <button
                type="button"
                onClick={() => handleLoadStarterPack("tech")}
                className="rounded-xl border hairline bg-[color:var(--surface)] px-3 py-2 text-[11px] font-bold transition hover:border-[#c8f560]"
              >
                + Yazılım &amp; AI Paketi
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1 rounded-xl border hairline bg-[color:var(--surface)] px-3 py-2 text-[11px] font-bold transition hover:border-[#c8f560]"
              >
                <Download size={12} /> JSON Yedekle
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-xl border hairline bg-[color:var(--surface)] px-3 py-2 text-[11px] font-bold transition hover:border-[#c8f560]"
              >
                <Upload size={12} /> JSON Yükle
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  void handleImportJson(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
          </div>

          {/* SUBTAB A: SM-2 FLASHCARDS */}
          {vocabSubTab === "flashcards" && (
            <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-6 md:p-10">
              {!currentCard ? (
                <div className="mx-auto max-w-md space-y-4 text-center">
                  <p className="font-display text-2xl font-bold">
                    {vocabDb.Words.length === 0
                      ? "Kelime defteriniz henüz boş"
                      : "Bugünkü tüm SM-2 tekrarları tamamlandı!"}
                  </p>
                  <p className="text-sm leading-6 text-muted">
                    {vocabDb.Words.length === 0
                      ? "Çeviri Stüdyosu'ndan beğendiğiniz kelimeleri tek tıkla ekleyin veya yukarıdan hazır bir başlangıç paketi yükleyin."
                      : "Harika gidiyorsunuz! İsterseniz tüm kelimelerinizi serbest modda tekrar edebilirsiniz."}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    {vocabDb.Words.length === 0 ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleLoadStarterPack("business")}
                          className="rounded-xl bg-[#c8f560] px-4 py-2.5 text-xs font-bold text-[#121a0e]"
                        >
                          + İş &amp; Global Paketini Yükle (8 Kelime)
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab("translate")}
                          className="rounded-xl border hairline px-4 py-2.5 text-xs font-bold"
                        >
                          Çeviri Stüdyosuna Dön
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setPracticeAllMode(true);
                          setCardIndex(0);
                          setCardRevealed(false);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#c8f560] px-5 py-2.5 text-xs font-bold text-[#121a0e]"
                      >
                        <RotateCcw size={14} /> Tüm Kelimeleri Serbest Çalış
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="mx-auto max-w-xl space-y-5 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <span className="rounded-full bg-[#c8f560]/20 px-3 py-1 font-mono text-[11px] font-bold text-[#5e851a] dark:text-[#c8f560]">
                      {currentCard.CefrLevel}
                      {currentCard.PartOfSpeech ? ` · ${currentCard.PartOfSpeech}` : ""}
                    </span>
                    <span className="text-xs text-muted">
                      {Math.min(cardIndex + 1, reviewQueue.length)} / {reviewQueue.length}
                      {practiceAllMode ? " (Serbest Mod)" : " (Tekrar Kuyruğu)"}
                    </span>
                  </div>

                  <div>
                    <p className="font-display text-4xl font-bold tracking-tight md:text-5xl">{currentCard.Word}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                      {currentCard.Phonetic && (
                        <span className="font-mono text-sm text-muted">{currentCard.Phonetic}</span>
                      )}
                      <button
                        type="button"
                        onClick={() => speakText(currentCard.Word, "en", false)}
                        className="inline-flex items-center gap-1 rounded-full border hairline bg-[color:var(--background)] px-3 py-1 text-xs font-semibold hover:border-[#c8f560]"
                      >
                        <Volume2 size={13} /> Dinle
                      </button>
                      <button
                        type="button"
                        onClick={() => speakText(currentCard.Word, "en", true)}
                        className="inline-flex items-center gap-1 rounded-full border hairline bg-[color:var(--background)] px-3 py-1 text-xs font-semibold text-muted hover:border-[#c8f560] hover:text-[color:var(--foreground)]"
                      >
                        0.75x Yavaş
                      </button>
                    </div>
                  </div>

                  {currentCard.ContextSentence && (
                    <div className="rounded-xl border hairline bg-[color:var(--background)] p-4 text-sm italic text-muted">
                      “{currentCard.ContextSentence}”
                    </div>
                  )}

                  {cardRevealed ? (
                    <div className="space-y-4">
                      <div className="rounded-xl border border-[#769d32]/50 bg-[#c8f560]/15 p-5">
                        <p className="text-2xl font-bold text-[#4f7312] dark:text-[#c8f560]">{currentCard.Translation}</p>
                        {currentCard.ContextTranslation && (
                          <p className="mt-2 text-xs text-muted">{currentCard.ContextTranslation}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        <button
                          type="button"
                          onClick={() => rateCurrentCard(1)}
                          className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-3 text-xs font-bold text-red-600 transition hover:bg-red-500/20 dark:text-red-300"
                        >
                          1 · Tekrar (10 dk)
                        </button>
                        <button
                          type="button"
                          onClick={() => rateCurrentCard(2)}
                          className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-3 text-xs font-bold text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-300"
                        >
                          2 · Zor (1 gün)
                        </button>
                        <button
                          type="button"
                          onClick={() => rateCurrentCard(3)}
                          className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-3 text-xs font-bold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                        >
                          3 · İyi (SM-2)
                        </button>
                        <button
                          type="button"
                          onClick={() => rateCurrentCard(4)}
                          className="rounded-xl bg-[#c8f560] px-3 py-3 text-xs font-bold text-[#121a0e] transition hover:bg-[#d8fa88]"
                        >
                          4 · Kolay
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setCardRevealed(true)}
                        className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#c8f560] px-8 text-sm font-bold text-[#121a0e] transition hover:bg-[#d8fa88]"
                      >
                        Cevabı Göster (Boşluk)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* SUBTAB B: 4-CHOICE QUIZ */}
          {vocabSubTab === "quiz" && quizQuestion && (
            <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-6 md:p-10">
              <div className="mx-auto max-w-xl space-y-5 text-center">
                <p className="font-mono text-xs font-bold text-[#668c22] dark:text-[#c8f560]">
                  QUIZ SKORU: {quizScore} / {quizAsked}
                </p>

                <div>
                  <p className="font-display text-4xl font-bold">{quizQuestion.target.Word}</p>
                  <div className="mt-2 flex items-center justify-center gap-2">
                    {quizQuestion.target.Phonetic && (
                      <span className="font-mono text-xs text-muted">{quizQuestion.target.Phonetic}</span>
                    )}
                    <button
                      type="button"
                      onClick={() => speakText(quizQuestion.target.Word, "en")}
                      className="inline-flex items-center gap-1 rounded-full border hairline px-2.5 py-0.5 text-[11px] font-semibold"
                    >
                      <Volume2 size={12} /> Dinle
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-muted">Doğru Türkçe karşılığını seçin:</p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {quizQuestion.options.map((opt, idx) => {
                    const isPicked = quizSelected === idx;
                    const isRight = idx === quizQuestion.correctIndex;
                    let cls =
                      "border hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[#c8f560]";
                    if (quizSelected !== null) {
                      if (isRight) {
                        cls = "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
                      } else if (isPicked) {
                        cls = "border-red-500 bg-red-500/15 text-red-600 dark:text-red-300";
                      }
                    }

                    return (
                      <button
                        key={`${opt}-${idx}`}
                        type="button"
                        disabled={quizSelected !== null}
                        onClick={() => {
                          setQuizSelected(idx);
                          setQuizAsked((a) => a + 1);
                          const correct = idx === quizQuestion.correctIndex;
                          if (correct) setQuizScore((s) => s + 1);
                          if (!quizQuestion.target.Id.startsWith("seed-")) {
                            setVocabDb((prev) => recordSm2Review(prev, quizQuestion.target.Id, correct ? 3 : 1));
                          }
                        }}
                        className={`min-h-14 rounded-xl border px-4 py-3 text-sm font-semibold transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {quizSelected !== null && (
                  <div className="space-y-3 pt-2">
                    <p
                      className={`text-sm font-bold ${
                        quizSelected === quizQuestion.correctIndex
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {quizSelected === quizQuestion.correctIndex
                        ? "Doğru! SM-2 hafıza puanınız güncellendi."
                        : `Doğru cevap: ${quizQuestion.target.Translation}`}
                    </p>
                    <button
                      type="button"
                      onClick={() => buildNextQuizQuestion(vocabDb.Words)}
                      className="rounded-xl bg-[#c8f560] px-6 py-2.5 text-xs font-bold text-[#121a0e]"
                    >
                      Sonraki Soru →
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SUBTAB C: VOCABULARY LIST */}
          {vocabSubTab === "list" && (
            <div className="space-y-4">
              <form
                onSubmit={handleManualAdd}
                className="grid gap-2.5 rounded-2xl border hairline bg-[color:var(--surface)] p-4 sm:grid-cols-[1fr_1fr_auto]"
              >
                <input
                  type="text"
                  value={manualWord}
                  onChange={(e) => setManualWord(e.target.value)}
                  placeholder="İngilizce kelime (örn. resilient)"
                  className="min-h-10 rounded-xl border hairline bg-[color:var(--background)] px-3 text-sm"
                />
                <input
                  type="text"
                  value={manualTr}
                  onChange={(e) => setManualTr(e.target.value)}
                  placeholder="Türkçe anlamı (boş bırakırsanız otomatik çevrilir)"
                  className="min-h-10 rounded-xl border hairline bg-[color:var(--background)] px-3 text-sm"
                />
                <button
                  type="submit"
                  disabled={manualBusy || !manualWord.trim()}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#c8f560] px-4 text-xs font-bold text-[#121a0e] disabled:opacity-50"
                >
                  {manualBusy ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
                  Ekle
                </button>
              </form>

              <div className="relative">
                <Search size={14} className="pointer-events-none absolute left-3.5 top-3.5 text-muted" />
                <input
                  type="search"
                  value={vocabSearch}
                  onChange={(e) => setVocabSearch(e.target.value)}
                  placeholder="Kelime defterinizde ara (kelime, anlam veya CEFR seviyesi)…"
                  className="min-h-10 w-full rounded-xl border hairline bg-[color:var(--surface)] pl-9 pr-3 text-sm"
                />
              </div>

              {filteredVocabList.length === 0 ? (
                <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-8 text-center text-sm text-muted">
                  Henüz kayıtlı kelime bulunamadı. Yukarıdan kelime ekleyebilir veya hazır paketleri yükleyebilirsiniz.
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {filteredVocabList.map((entry) => (
                    <div
                      key={entry.Id}
                      className="flex min-w-0 items-start justify-between gap-3 rounded-xl border hairline bg-[color:var(--surface)] p-4"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-[color:var(--foreground)]">{entry.Word}</span>
                          {entry.Phonetic && <span className="font-mono text-xs text-muted">{entry.Phonetic}</span>}
                          <span className="rounded bg-[#c8f560]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#5e851a] dark:text-[#c8f560]">
                            {entry.CefrLevel}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#5e851a] dark:text-[#c8f560]">{entry.Translation}</p>
                        {entry.ContextSentence && (
                          <p className="mt-1 truncate text-xs italic text-muted">{entry.ContextSentence}</p>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => speakText(entry.Word, "en")}
                          aria-label={`${entry.Word} kelimesini dinle`}
                          className="grid h-8 w-8 place-items-center rounded-lg border hairline text-muted hover:border-[#c8f560] hover:text-[color:var(--foreground)]"
                        >
                          <Volume2 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setVocabDb((prev) => ({
                              ...prev,
                              Words: prev.Words.filter((w) => w.Id !== entry.Id),
                            }))
                          }
                          aria-label={`${entry.Word} kelimesini sil`}
                          className="grid h-8 w-8 place-items-center rounded-lg border hairline text-muted hover:border-red-500/60 hover:text-red-500"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: DESKTOP APP & BROWSER BOOKMARKLET */}
      {activeTab === "desktop" && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Desktop App Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#769d32]/40 bg-[color:var(--surface)] p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c8f560] px-3 py-1 font-mono text-[11px] font-bold text-[#121a0e]">
                  WINDOWS MASAÜSTÜ · v{desktopInfo.version}
                </span>
                <span className="font-mono text-xs text-muted">{desktopInfo.sizeLabel}</span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold">Uretir Çeviri Masaüstü</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Sağ tık menüsünde “Çevir” olmayan uygulamalarda (PDF, tasarım yazılımları, masaüstü sohbet/kod araçları,
                ekran görüntüleri) metni seçtiğiniz anda imleç yanında Türkçe çevirir.
              </p>

              <ul className="mt-5 space-y-2.5 border-t hairline pt-4 text-xs leading-5">
                <li className="flex items-start gap-2.5">
                  <Zap size={15} className="mt-0.5 shrink-0 text-[#769d32]" />
                  <span>
                    <strong>Her Uygulamada Sağ Tık → Uretir Çevir Çubuğu</strong>: Metni seçip sağ tıkladığınız anda
                    imleç yanında açılan çubuktan tek tıkla (veya menüden <strong>Kopyala</strong> deyince otomatik)
                    Türkçe anlamını görün; 3B/CAD programlarına müdahale etmez.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Keyboard size={15} className="mt-0.5 shrink-0 text-[#769d32]" />
                  <span>
                    <strong>Çift Ctrl+C</strong> veya <strong>Ctrl+Alt+C</strong>: Klavye sevenler için anında imleç
                    yanında yüzen çeviri kartı (%0 boşta CPU).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ScanText size={15} className="mt-0.5 shrink-0 text-[#769d32]" />
                  <span>
                    <strong>Ctrl+Alt+S &amp; Akıllı İmleç OCR</strong>: Seçilemeyen resim, video veya hata penceresindeki
                    yazıları yerel Windows OCR ile okuyup anında çevirir.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <GraduationCap size={15} className="mt-0.5 shrink-0 text-[#769d32]" />
                  <span>
                    <strong>Web ile %100 JSON Eşitleme + Dosya Gezgini Sağ Tık</strong>: Kelime defteriniz web ile
                    birebir uyumludur; <code className="font-mono">.txt/.srt/.md</code> dosyalarına sağ tıklayıp doğrudan
                    çevirebilirsiniz.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t hairline pt-5">
              <a
                href={desktopInfo.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#c8f560] px-4 text-xs font-bold text-[#121a0e] transition hover:bg-[#d8fa88]"
              >
                <Download size={14} /> Windows İçin İndir (v{desktopInfo.version})
              </a>
              <Link
                href="/uretir-ai#uretir-ceviri"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border hairline px-4 text-xs font-bold transition hover:border-[color:var(--foreground)]"
              >
                Tüm 8 Üretir Ürünü <ExternalLink size={13} />
              </Link>
            </div>
          </div>

          {/* 1-Click Browser Bookmarklet + Privacy */}
          <div className="flex flex-col justify-between gap-6">
            <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-[#668c22] dark:text-[#c8f560]">
                <Bookmark size={14} /> Tarayıcıda Tek Tıkla Çeviri (Eklentisiz)
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold">Yer İmleri Çubuğuna Sürükle</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Tarayıcınıza ek eklenti kurmadan herhangi bir yabancı sitede yazıyı seçip yer imine tıklayarak doğrudan{" "}
                <strong>uretir.com/ceviri</strong> ekranında çevirin ve kelimeleri defterinize kaydedin.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  ref={bookmarkletAnchorRef}
                  href="#bookmarklet"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast("Bu düğmeyi basılı tutup tarayıcınızın yer imleri çubuğuna sürükleyin.");
                  }}
                  className="inline-flex min-h-10 cursor-grab items-center gap-2 rounded-full border-2 border-dashed border-[#769d32] bg-[#c8f560]/15 px-4 text-xs font-bold text-[color:var(--foreground)] active:cursor-grabbing"
                >
                  <Zap size={13} className="text-[#769d32]" />
                  Uretir Çeviri ↗ (Çubuğa Sürükle)
                </a>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(CEVIRI_BOOKMARKLET_CODE);
                      showToast("Yer imi kodu kopyalandı.");
                    } catch {
                      showToast("Kopyalama desteklenmedi.");
                    }
                  }}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border hairline px-3.5 text-xs font-semibold text-muted hover:text-[color:var(--foreground)]"
                >
                  <Copy size={13} /> Kodu Kopyala
                </button>
              </div>
            </div>

            <div className="rounded-2xl border hairline bg-[color:var(--surface)] p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-[#668c22] dark:text-[#c8f560]">
                <ShieldCheck size={15} /> 6698 KVKK · Sıfır Hesap &amp; Yerel Gizlilik
              </div>
              <p className="mt-2.5 text-sm leading-6 text-muted">
                Kelime defteriniz, SM-2 tekrar skorlarınız ve son çevirileriniz Üretir sunucularında saklanmaz; yalnızca
                kendi cihazınızda (tarayıcıda <code className="font-mono text-xs">localStorage</code>, masaüstünde{" "}
                <code className="font-mono text-xs">%LOCALAPPDATA%\Uretir\UretirCeviri</code>) tutulur.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
