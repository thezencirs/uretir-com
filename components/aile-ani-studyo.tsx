"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type PromptCategory =
  | "Tümü"
  | "Çocukluk & Köy"
  | "Yadigâr & İlk Araba"
  | "Aşk & Evlilik"
  | "Bayramlar & Sofra"
  | "Hayat Dersi"
  | "Göç & Kökler"
  | "Torunlara Mektup";

interface FamilyPrompt {
  id: string;
  category: Exclude<PromptCategory, "Tümü">;
  question: string;
  hint: string;
}

const CATEGORIES: PromptCategory[] = [
  "Tümü",
  "Yadigâr & İlk Araba",
  "Çocukluk & Köy",
  "Aşk & Evlilik",
  "Bayramlar & Sofra",
  "Hayat Dersi",
  "Göç & Kökler",
  "Torunlara Mektup",
];

const PROMPTS: FamilyPrompt[] = [
  {
    id: "p1",
    category: "Çocukluk & Köy",
    question: "Çocukluğunuzda gözünüzü kapatınca burnunuza gelen ilk koku hangisi?",
    hint: "Tandır ekmeği, yağmur sonrası toprak ya da soba üstü portakal kabuğu...",
  },
  {
    id: "p2",
    category: "Çocukluk & Köy",
    question: "İlkokulda hiç unutmadığınız öğretmeniniz ya da sıra arkadaşınız kimdi?",
    hint: "Adını ve size öğrettiği küçük bir alışkanlığı sorun.",
  },
  {
    id: "p3",
    category: "Çocukluk & Köy",
    question: "Doğduğunuz evin odalarını kapıdan girer gibi tek tek anlatır mısınız?",
    hint: "Avlu, ocak, pencereden görünen ağaç veya komşu kapı.",
  },
  {
    id: "p4",
    category: "Aşk & Evlilik",
    question: "Eşinizi ilk gördüğünüz günü ve içinizden geçen ilk sözü hatırlıyor musunuz?",
    hint: "Nerede karşılaştınız, o gün hava nasıldı?",
  },
  {
    id: "p5",
    category: "Aşk & Evlilik",
    question: "İlk evinizi kurarken en çok sevindiğiniz ya da en zor bulunan eşya neydi?",
    hint: "İlk maaşla alınan masa, halı, radyo veya tencere takımı.",
  },
  {
    id: "p6",
    category: "Aşk & Evlilik",
    question: "Uzun bir evlilikte kırgınlığı büyümeden söndüren şey sizce nedir?",
    hint: "Kendi yaşadıkları gerçek bir akşamdan örnek isteyin.",
  },
  {
    id: "p7",
    category: "Bayramlar & Sofra",
    question: "Eski bayram sabahları evde kim en erken kalkardı, ilk ne yapılırdı?",
    hint: "Başucuna konan yeni ayakkabı, şeker toplama, el öpme sırası.",
  },
  {
    id: "p8",
    category: "Bayramlar & Sofra",
    question: "Sadece bu evde güzel pişen yemek hangisi? Püf noktası ne?",
    hint: "Ölçüden çok el ayarı ve o tarifi kimden öğrendikleri.",
  },
  {
    id: "p9",
    category: "Bayramlar & Sofra",
    question: "Bütün ailenin aynı sofrada oturduğu en kalabalık günü hatırlıyor musunuz?",
    hint: "Başköşede kim otururdu, en çok kim güldürürdü?",
  },
  {
    id: "p10",
    category: "Hayat Dersi",
    question: "Çok zorlandığınız ama bugün 'iyi ki vazgeçmemişim' dediğiniz dönem hangisi?",
    hint: "O gün onları ayakta tutan kişi ya da tek bir cümle.",
  },
  {
    id: "p11",
    category: "Hayat Dersi",
    question: "20 yaşındaki haliniz şu an karşınızda otursa ona tek bir cümle ne söylerdiniz?",
    hint: "Uzun öğüt değil, kalpten gelen kısa bir söz.",
  },
  {
    id: "p12",
    category: "Hayat Dersi",
    question: "İlk kazandığınız parayla kendinize ya da eve ne aldınız?",
    hint: "Alın terinin ilk hatırası her zaman net hatırlanır.",
  },
  {
    id: "p13",
    category: "Göç & Kökler",
    question: "Soyadımız nereden geliyor, eski köyümüz ya da aile lakabımız neymiş?",
    hint: "Kendi dedelerinden ve ninelerinden duydukları kök hikâyesi.",
  },
  {
    id: "p14",
    category: "Göç & Kökler",
    question: "Başka bir şehre taşındığınızda yanınıza aldığınız en kıymetli eşya neydi?",
    hint: "Bir fotoğraf, bir bakır sahan ya da el yazısı bir defter.",
  },
  {
    id: "p15",
    category: "Göç & Kökler",
    question: "Eski mahalle komşuluğundan bugüne tek bir adet getirebilseniz hangisi olurdu?",
    hint: "Bir tabak aşure, kapı önü çayı ya da imece.",
  },
  {
    id: "p16",
    category: "Torunlara Mektup",
    question: "50 yıl sonra bu kaydı dinleyecek torunlarınıza sesinizle ne söylemek istersiniz?",
    hint: "Sanki odada karşılarında oturuyormuş gibi konuşsunlar.",
  },
  {
    id: "p17",
    category: "Torunlara Mektup",
    question: "Ailemizin asla kaybetmemesi gereken tek özelliği sizce hangisi?",
    hint: "Dürüstlük, merhamet, sofrayı paylaşmak ya da birbirini aramak.",
  },
  {
    id: "p18",
    category: "Torunlara Mektup",
    question: "Gelecek kuşaklar adınızı andığında hangi anıyla gülümsesin istersiniz?",
    hint: "Onları en çok anlatan sıcak bir hatıra.",
  },
  {
    id: "p19",
    category: "Yadigâr & İlk Araba",
    question: "Ailemizin ilk arabasını hatırlıyor musunuz? Rengi neydi, ilk hangi yola çıkıldı?",
    hint: "Plakası, ilk uzun yol, yolda kaldığınız bir gün ya da kapısının sesi.",
  },
  {
    id: "p20",
    category: "Yadigâr & İlk Araba",
    question: "Dedenin ya da ninenin elinden düşmeyen, evde hâlâ saklanan yadigâr eşya hangisi?",
    hint: "Bir cep saati, marangoz rendesi, dikiş makinesi, bakır cezve ya da el yazısı mektup.",
  },
  {
    id: "p21",
    category: "Yadigâr & İlk Araba",
    question: "Eski aile evimiz bugün 3B bir oda olarak gezilse ilk hangi köşeyi göstermek isterdiniz?",
    hint: "Taş avlu, soba kenarı, bahçedeki incir ağacı ya da pencere önü.",
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function AileAniStudyo() {
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory>("Tümü");
  const [promptIndex, setPromptIndex] = useState(0);
  const [speakerName, setSpeakerName] = useState("");
  const [relation, setRelation] = useState("Dede / Anneanne / Babaanne");
  const [memoryYear, setMemoryYear] = useState("1978");
  const [heirloomNote, setHeirloomNote] = useState("");
  const [storyText, setStoryText] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // 100% browser-local voice recorder (never uploaded anywhere!)
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const filteredPrompts = useMemo(() => {
    if (selectedCategory === "Tümü") return PROMPTS;
    return PROMPTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activePrompt = filteredPrompts[promptIndex % filteredPrompts.length] ?? PROMPTS[0];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  function handleNextPrompt() {
    setPromptIndex((prev) => (prev + 1) % filteredPrompts.length);
  }

  async function handleToggleRecording() {
    if (isRecording) {
      recorderRef.current?.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setStatusMessage("Ses kaydı sadece tarayıcınızda tutuldu. Aşağıdan dinleyip bilgisayarınıza indirebilirsiniz.");
      return;
    }

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setStatusMessage("Bu tarayıcıda canlı mikrofon kaydı kapalı. İsterseniz yazılı anı kartını indirebilir veya masaüstü Uretir Aile Kasası ile 48 kHz WAV kaydedebilirsiniz.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || "audio/webm" });
        const nextUrl = URL.createObjectURL(blob);
        setAudioUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return nextUrl;
        });
      };
      recorderRef.current = rec;
      rec.start();
      setRecordSeconds(0);
      setIsRecording(true);
      setStatusMessage("Kayıt sürüyor. Ses hiçbir sunucuya gönderilmez, yalnızca cihazınızda kalır.");
      timerRef.current = setInterval(() => {
        setRecordSeconds((sec) => sec + 1);
      }, 1000);
    } catch {
      setStatusMessage("Mikrofon izni verilmedi. Tarayıcı adres çubuğundan mikrofon iznini açıp tekrar deneyebilirsiniz.");
    }
  }

  function handleDownloadMemoryCard() {
    const who = speakerName.trim() || "Aile Büyüğümüz";
    const rel = relation.trim() || "Aile Ferdi";
    const yr = memoryYear.trim() || "Bilinmiyor";
    const heirloom = heirloomNote.trim();
    const story =
      storyText.trim() ||
      "Bu anı kartı Uretir AileAI ile kaydedildi. Yanına ses dosyasını ve bir fotoğrafı aynı klasöre koyduğunuzda 100 yıl saklanır.";

    const heirloomBlock = heirloom
      ? `\n    <div class="heirloom"><span class="heirloom-label">🏺 Yadigâr / İlk Araba Vitrini</span><p>${escapeHtml(heirloom)}</p></div>`
      : "";

    const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(who)} | Aile Müzesi Anı Kartı</title>
<style>
  body { font-family: "Segoe UI", system-ui, sans-serif; background: #120C31; color: #fff; margin: 0; padding: 32px; }
  .card { max-width: 720px; margin: 0 auto; background: #171042; border: 2px solid #EF5F18; border-radius: 18px; padding: 28px; }
  .tag { display: inline-block; background: #EF5F18; color: #fff; font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 999px; }
  h1 { margin: 14px 0 6px; font-size: 26px; }
  .meta { color: rgba(255,255,255,0.72); font-size: 14px; margin-bottom: 18px; }
  .q { background: #261A66; border-left: 4px solid #EF5F18; padding: 14px 16px; border-radius: 10px; font-size: 16px; font-weight: 600; margin-bottom: 18px; }
  .story { font-size: 15.5px; line-height: 1.7; white-space: pre-wrap; color: rgba(255,255,255,0.92); }
  .heirloom { margin-top: 18px; background: rgba(239,95,24,0.12); border: 1px solid rgba(239,95,24,0.45); border-radius: 12px; padding: 12px 16px; }
  .heirloom-label { display: block; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #ff9563; margin-bottom: 4px; }
  .heirloom p { margin: 0; font-size: 14.5px; line-height: 1.55; color: #fff; }
  .foot { margin-top: 24px; padding-top: 14px; border-top: 1px solid #342580; font-size: 12px; color: rgba(255,255,255,0.65); }
  @media print { body { background: #fff; color: #111; } .card { background: #fff; color: #111; border-color: #222; } .q, .heirloom { background: #f4f4f4; color: #111; border-color: #444; } .heirloom-label { color: #333; } .heirloom p, .meta, .story, .foot { color: #222; } }
</style>
</head>
<body>
  <article class="card">
    <span class="tag">${escapeHtml(activePrompt.category)}</span>
    <h1>${escapeHtml(who)} (${escapeHtml(rel)})</h1>
    <div class="meta">Hatıra Yılı: ${escapeHtml(yr)} · Kayıt Tarihi: ${new Date().toLocaleDateString("tr-TR")}</div>
    <div class="q">“${escapeHtml(activePrompt.question)}”</div>
    <div class="story">${escapeHtml(story)}</div>${heirloomBlock}
    <div class="foot">Üretir AileAI · Her Ailenin Kendi Özel Müzesi · 100 Yıllık Çevrimdışı Anı Kartı · Yazdırıp saklayabilir ya da Uretir Aile Kasası'na aktarabilirsiniz.</div>
  </article>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aile-ani-karti-${yr}.html`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage("Çevrimdışı Aile Anı Kartı (.html) cihazınıza indirildi. İnternetsiz açılıp yazdırılabilir.");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="rounded-3xl border border-pink-400/25 bg-[#120C31]/95 p-6 shadow-2xl sm:p-8">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EF5F18]/20 px-3 py-1 text-xs font-semibold text-[#ff9563]">
              Her Ailenin Kendi Özel Müzesi · %100 Cihaz İçi Gizlilik
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Sadece Büyük Ailelerin Değil, Her Ailenin Kendi Özel Müzesi
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
              Büyüklerinizin gerçek sesini, eski fotoğrafları, ilk aile arabanızı, dedenin marangoz aletlerini,
              eski evinizi ve yadigâr eşyaları 100 yıl açılacak çevrimdışı 3B Aile Müzesinde saklayın. Çay eşliğinde
              beş dakika yeter. Hiçbir ses ya da not sunucularımıza gönderilmez.
            </p>
          </div>
          <Link
            href="/uretir-ai"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#EF5F18] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff702a]"
          >
            Masaüstü Uretir Aile Kasası &amp; 3B Müze
          </Link>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setPromptIndex(0);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#EF5F18] text-white"
                    : "border border-white/15 bg-[#171042] text-white/80 hover:border-[#EF5F18]/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left: Question Card + Local Mic Recorder */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#171042] p-5 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#ff9563]">
                  {activePrompt.category}
                </span>
                <button
                  type="button"
                  onClick={handleNextPrompt}
                  className="rounded-lg border border-white/15 bg-[#261A66] px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#EF5F18]"
                >
                  Başka Soru Getir
                </button>
              </div>
              <p className="mt-4 text-xl font-bold leading-snug text-white">
                “{activePrompt.question}”
              </p>
              <p className="mt-3 text-sm text-white/70">Sohbeti açan ipucu: {activePrompt.hint}</p>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#120C31] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">Yerel Sesli Anı Denemesi</p>
                  <p className="text-xs text-white/65">
                    {isRecording
                      ? `Kayıt sürüyor: ${String(Math.floor(recordSeconds / 60)).padStart(2, "0")}:${String(
                          recordSeconds % 60
                        ).padStart(2, "0")}`
                      : "Sesiniz yalnızca bu tarayıcıda kalır, sunucuya çıkmaz."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleToggleRecording}
                  className={`rounded-xl px-4 py-2 text-xs font-bold text-white transition ${
                    isRecording
                      ? "bg-rose-600 hover:bg-rose-500"
                      : "bg-[#EF5F18] hover:bg-[#ff702a]"
                  }`}
                >
                  {isRecording ? "Kaydı Bitir" : "Gerçek Sesi Kaydet"}
                </button>
              </div>

              {audioUrl && (
                <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                  <audio controls src={audioUrl} className="h-9 w-full" />
                  <a
                    href={audioUrl}
                    download={`aile-sesli-ani-${memoryYear || "kayit"}.webm`}
                    className="inline-block text-xs font-semibold text-[#ff9563] underline-offset-4 hover:underline"
                  >
                    Ses kaydını bilgisayarıma indir
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right: Printable 100-Year Offline Memory Card Builder */}
          <div className="rounded-2xl border border-white/12 bg-[#171042] p-5 lg:col-span-6">
            <h3 className="text-base font-bold text-white">100 Yıllık Çevrimdışı Anı Kartı Oluştur</h3>
            <p className="mt-1 text-xs text-white/70">
              İnternetsiz açılıp yazdırılabilen tek dosyalık HTML anı kartı üretin.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block text-xs text-white/75">
                Konuşan Büyüğümüz
                <input
                  type="text"
                  value={speakerName}
                  onChange={(e) => setSpeakerName(e.target.value)}
                  placeholder="Örn. Hasan Dede"
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#120C31] px-3 py-2 text-sm text-white outline-none focus:border-[#EF5F18]"
                />
              </label>
              <label className="block text-xs text-white/75">
                Yakınlık &amp; Hatıra Yılı
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                    placeholder="Dede / Anne"
                    className="w-full rounded-xl border border-white/15 bg-[#120C31] px-3 py-2 text-sm text-white outline-none focus:border-[#EF5F18]"
                  />
                  <input
                    type="text"
                    value={memoryYear}
                    onChange={(e) => setMemoryYear(e.target.value)}
                    placeholder="1978"
                    className="w-24 rounded-xl border border-white/15 bg-[#120C31] px-3 py-2 text-sm text-white outline-none focus:border-[#EF5F18]"
                  />
                </div>
              </label>
            </div>

            <label className="mt-3 block text-xs text-white/75">
              🏺 Yadigâr / İlk Araba Notu (İsteğe bağlı)
              <input
                type="text"
                value={heirloomNote}
                onChange={(e) => setHeirloomNote(e.target.value)}
                placeholder="Örn. İlk Arabamız: 1986 Sedan · Dedenin marangoz rendesi"
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#120C31] px-3 py-2 text-sm text-white outline-none focus:border-[#EF5F18]"
              />
            </label>

            <label className="mt-3 block text-xs text-white/75">
              Anlattığı Hikâye / Kendi Cümleleri
              <textarea
                rows={4}
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
                placeholder="Büyüğümüzün kendi ağzından dökülen cümleleri buraya not edin..."
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#120C31] px-3 py-2 text-sm text-white outline-none focus:border-[#EF5F18]"
              />
            </label>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleDownloadMemoryCard}
                className="rounded-xl bg-[#EF5F18] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff702a]"
              >
                Anı Kartını İndir (.html)
              </button>
              <span className="text-xs text-white/60">0 TL · Üyelik yok · Buluta yüklenmez</span>
            </div>

            {statusMessage && (
              <p className="mt-3 rounded-xl border border-[#EF5F18]/40 bg-[#261A66]/70 px-3 py-2 text-xs text-white">
                {statusMessage}
              </p>
            )}
          </div>
        </div>

        {/* 3-Stage Local Vault -> 3D Museum -> Future VR Home Strip */}
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#171042]/90 p-4">
            <p className="text-xs font-bold text-[#ff9563]">1. AŞAMA · YEREL AİLE KASASI</p>
            <p className="mt-1 text-sm font-semibold text-white">Ses, Soy Ağacı ve Yadigâr Vitrini</p>
            <p className="mt-1 text-xs leading-relaxed text-white/70">
              Uretir Aile Kasası masaüstü aracı tüm portreleri, 48 kHz gerçek sesleri, ilk araba fotoğraflarını ve dede yadigârı eşyaları kendi diskinizde açık klasörde tutar.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#171042]/90 p-4">
            <p className="text-xs font-bold text-[#ff9563]">2. AŞAMA · 100 YILLIK 3B AİLE MÜZESİ</p>
            <p className="mt-1 text-sm font-semibold text-white">İnternetsiz Yürünür Özel Galeri</p>
            <p className="mt-1 text-xs leading-relaxed text-white/70">
              Tek tıkla üretilen HTML aile müzesi aboneliksiz ve internetsiz açılır. Koridorda yürüyüp portrelerden gerçek sesi dinler, orta kaidelerde ilk arabanızı ve yadigâr eşyaları incelersiniz.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#171042]/90 p-4">
            <p className="text-xs font-bold text-[#ff9563]">3. AŞAMA · GEZİLEBİLİR 3B / VR AİLE EVİ</p>
            <p className="mt-1 text-sm font-semibold text-white">Yarına Hazır Açık Müze Şeması</p>
            <p className="mt-1 text-xs leading-relaxed text-white/70">
              Bugün kaydettiğiniz ses, fotoğraf ve yadigâr notları yarın eski aile evinizin 3B taraması ve VR gezintisiyle aynı açık şemada birleşir. Baştan kurmak gerekmez.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
