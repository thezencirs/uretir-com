"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  Download,
  Dumbbell,
  ExternalLink,
  Images,
  Lock,
  MessageSquareLock,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Timer,
  TrendingDown,
  X,
  ZoomIn,
} from "lucide-react";

type StepTab = "adim0" | "adim1" | "adim2" | "adim3" | "adim4";

const EXPERIENCE_PRESETS = [
  {
    id: "split_switch",
    label: "2 Hafta Tüm Vücut Bitti → Bölgesel",
    text: "2 haftadır tüm vücut (full-body) çalıştım, bugün itibarıyla bölgesel (split) programa geçiyorum",
  },
  {
    id: "beginner",
    label: "Sıfırdan Başlıyorum (Tüm Vücut)",
    text: "Spora yeni başlıyorum; ilk 2 hafta tüm vücut yapıp sonra bölgesel programa geçmek istiyorum",
  },
  {
    id: "active_split",
    label: "Zaten Bölgesel Çalışıyorum",
    text: "Düzenli spor yapıyorum, doğrudan bölgesel (split) programla takip istiyorum",
  },
] as const;

const REAL_CHAT_CARDS = [
  {
    step: "01",
    title: "İlk Mesaj · Tek Sohbet",
    caption: "110→90 kg · 2 hafta tüm vücut bitti → bölgesel",
    src: "/images/spor-kocu/01-baslangic-prompt.webp",
    w: 552,
    h: 412,
  },
  {
    step: "02",
    title: "Makine Adı Bilmeden Tarif",
    caption: "Yeşil duvar, çöp kutusu yanı → 50 kg",
    src: "/images/spor-kocu/02-cop-kutusu-tarif.webp",
    w: 850,
    h: 227,
  },
  {
    step: "03",
    title: "Kendi Makinene Anatomi",
    caption: "Attığın fotoğraftan telifsiz kas haritası",
    src: "/images/spor-kocu/04-flat-anatomi.webp",
    w: 740,
    h: 494,
  },
  {
    step: "04",
    title: "2 Adımlı Form Görseli",
    caption: "Nefes al · Sıkıştır hareket kılavuzu",
    src: "/images/spor-kocu/05-pecdeck-form.webp",
    w: 730,
    h: 474,
  },
  {
    step: "05",
    title: "18 Set Kortizol Kilidi",
    caption: "Fazlasını isteyince bilimsel sınırla durdurdu",
    src: "/images/spor-kocu/06-18set-kortizol.webp",
    w: 850,
    h: 330,
  },
  {
    step: "06",
    title: "1. Gün Karnesi · 60 Dk",
    caption: "18 set + 14 dk %9 eğim (34 → 200 kcal)",
    src: "/images/spor-kocu/07-gun1-karne.webp",
    w: 850,
    h: 535,
  },
] as const;

const QUICK_RULES = [
  { num: "01", label: "Tek sohbet aç, adını sabitle" },
  { num: "02", label: "Makineleri 10'arlı foto at" },
  { num: "03", label: "Set arası min. 60 sn dinlen" },
  { num: "04", label: "Kardiyo bitince ekran fotosu at" },
];

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fallback below */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function CopyButton({
  text,
  label = "Kopyala",
  variant = "dark",
  openGemini = false,
}: {
  text: string;
  label?: string;
  variant?: "dark" | "lime";
  openGemini?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    const ok = await copyTextSafe(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
    if (openGemini) {
      window.open("https://gemini.google.com/app", "_blank", "noopener,noreferrer");
    }
  }

  const cls =
    variant === "lime"
      ? "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#c8f560] px-4 py-2 text-xs font-extrabold text-[#12190c] transition hover:brightness-95 active:scale-95"
      : "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20 active:scale-95";

  return (
    <button type="button" onClick={handleClick} className={cls}>
      {copied ? (
        <Check className={`h-3.5 w-3.5 ${variant === "lime" ? "text-[#12190c]" : "text-[#c8f560]"}`} />
      ) : openGemini ? (
        <ExternalLink className="h-3.5 w-3.5" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      <span>{copied ? (openGemini ? "Kopyalandı · Gemini Açıldı" : "Kopyalandı") : label}</span>
    </button>
  );
}

export function SporKocuClient() {
  const [currentKg, setCurrentKg] = useState("110");
  const [targetKg, setTargetKg] = useState("90");
  const [heightCm, setHeightCm] = useState("180");
  const [months, setMonths] = useState("8");
  const [dailyMin, setDailyMin] = useState("60");
  const [daysPerWeek, setDaysPerWeek] = useState("4");
  const [machineCount, setMachineCount] = useState("27");
  const [expId, setExpId] = useState<string>("split_switch");
  const [expText, setExpText] = useState<string>(EXPERIENCE_PRESETS[0].text);
  const [healthNote, setHealthNote] = useState("Bilinen ciddi sakatlık yok");

  const [tab, setTab] = useState<StepTab>("adim0");
  const [lightbox, setLightbox] = useState<{ src: string; title: string; caption: string } | null>(null);

  const safeCurrent = currentKg.trim() || "110";
  const safeTarget = targetKg.trim() || "90";
  const safeHeight = heightCm.trim() || "180";
  const safeMonths = months.trim() || "8";
  const safeDaily = dailyMin.trim() || "60";
  const safeDays = daysPerWeek.trim() || "4";
  const safeMachines = Math.max(5, Math.min(80, Number.parseInt(machineCount, 10) || 27));
  const safeHealth = healthNote.trim() || "Bilinen ciddi sakatlık yok";

  const batchInfo = useMemo(() => {
    const parts: string[] = [];
    let rem = safeMachines;
    let i = 1;
    while (rem > 0) {
      const take = Math.min(10, rem);
      parts.push(`${take}`);
      rem -= take;
      i += 1;
    }
    return { count: i - 1, formula: parts.join(" + ") };
  }, [safeMachines]);

  const prompts = useMemo(() => {
    const p0a = `Bu sohbeti önümüzdeki ${safeMonths} ay boyunca yalnızca kişisel spor koçum olarak ayırıyorum. Yeni sohbet açmayacağım; tüm fotoğraflarımı, makinelerimi, beslenmemi ve ağırlıklarımı hep buradan takip edeceğiz.

• Mevcut: ${safeCurrent} kg | Hedef: ${safeTarget} kg | Boy: ${safeHeight} cm | Süre: ${safeMonths} ay
• Sıklık: Haftada ${safeDays} gün | Günlük sınır: ${safeDaily} dk (ısınma + ağırlık + kardiyo)
• Geçmişim: ${expText}.
• Sağlık notu: ${safeHealth}.

Ekteki başlangıç fotoğrafımı hafızana kaydet, ${safeMonths} aylık gerçekçi yol haritamı çıkar ve sıradaki adımı bekle.`;

    const p0b = `Az önce yüklediğim başlangıç fotoğrafımdaki yüzümü, saçımı, ten rengimi ve vücut yapımı %100 koruyarak ${safeTarget} kiloya ulaştığımdaki doğal, abartısız atletik hedef formumu görselleştir.`;

    const p1a = `Salondaki makinelerin adını bilmiyorum. Toplam ~${safeMachines} aleti 10'arlı paketler halinde (${batchInfo.formula}) atıyorum.

Bu 1. PAKET (ilk 10 fotoğraf). Şimdilik program yazma; her makineyi fotoğraftaki fiziksel konumuyla (duvar rengi, pencere, çöp kutusu yanı gibi) numaralandırıp hangi kası çalıştırdığını 1 satırda yaz ve "2. paketi bekliyorum" de.`;

    const p1b = `Bu sıradaki 10'lu paket, kaldığın numaradan envantere ekle.
(Son pakette ekle: "Tüm makineler bitti, envanter tamamlandı.")`;

    const p2 = `Envanter tamamlandı. ${expText}.

Kurallar:
1. Toplam antrenman (ısınma + ağırlık + kardiyo) max ${safeDaily} dk olsun.
2. Her hareketi attığım fotoğraflardaki fiziksel konumla tarif et ve hangi kası çalıştırdığını 1 cümlede yaz.
3. Günlük bilimsel set üst sınırını (16–18 çalışma seti) aşma; fazlasını istersem beni durdur.
4. Set arası en az 60–90 sn dinlenme şartı koy; kısa tutarsam beni uyar.

Haftalık ${safeDays} günlük programı tablo halinde çıkar ve 1. Gün · 1. hareketle beni başlat.`;

    const p3a = `Biten hareket: [1. hareket] · [3×12 · 40 kg] · Dinlenme: [60 sn] · Zorluk: [7/10].
Kaydet, düzeltmem gereken bir şey varsa uyar ve sıradaki makineyi (konumu + başlangıç kilosuyla) söyle.`;

    const p3b = `Kardiyo bitti, ekran fotoğrafını attım. Mevcut kiloma (${safeCurrent} kg), eğime ve süreye göre gerçek tahmini kalori yakımımı düzelt ve bugünün antrenman karnesini kaydet.`;

    const p4 = `Haftalık kontrol · Güncel kilom: [___ kg] · Tamamlanan gün: [___/${safeDays}] (Varsa güncel form fotoğrafım ekte).
Başlangıç fotoğrafım ve geçen haftaki ağırlıklarımla kıyasla: gelecek hafta hangi hareketlerde kaç kg artırayım?`;

    return { p0a, p0b, p1a, p1b, p2, p3a, p3b, p4 };
  }, [
    safeMonths,
    safeCurrent,
    safeTarget,
    safeHeight,
    safeDays,
    safeDaily,
    expText,
    safeHealth,
    safeMachines,
    batchInfo.formula,
  ]);

  const downloadableChatPack = useMemo(() => {
    return [
      `GEMINI SPOR KOÇU — KİŞİSEL SOHBET BAŞLATICI (${safeCurrent} kg → ${safeTarget} kg · ${safeMonths} Ay)`,
      `Kaynak: https://www.uretir.com/spor-kocu  |  @thezencirs × @thezencirsai`,
      `====================================================================`,
      ``,
      `KURAL: Gemini'de SADECE 1 SOHBET açıp sabitle. Tüm adımları sırayla aynı sohbete yapıştır.`,
      ``,
      `[ADIM 0A · BAŞLANGIÇ FOTOĞRAFIYLA İLK MESAJ]`,
      prompts.p0a,
      ``,
      `[ADIM 0B · ${safeTarget} KG İDEAL HEDEF GÖRÜNTÜSÜ]`,
      prompts.p0b,
      ``,
      `[ADIM 1A · SALON MAKİNELERİ 1. PAKET (${batchInfo.formula})]`,
      prompts.p1a,
      ``,
      `[ADIM 1B · SONRAKİ 10'LU PAKETLER]`,
      prompts.p1b,
      ``,
      `[ADIM 2 · BÖLGESEL PROGRAMA GEÇİŞ]`,
      prompts.p2,
      ``,
      `[ADIM 3A · SALONDA CANLI SET TAKİBİ]`,
      prompts.p3a,
      ``,
      `[ADIM 3B · KARDİYO EKRAN FOTOĞRAFI]`,
      prompts.p3b,
      ``,
      `[ADIM 4 · HAFTALIK KONTROL]`,
      prompts.p4,
      ``,
      `====================================================================`,
      `GERÇEK 1. GÜN SOHBET ÖRNEĞİ (@thezencirs · 110 → 90 kg · 60 dk)`,
      `====================================================================`,
      `• 3. Hareket Gemini Tarifi: "Yeşil duvarın önünde, çöp kutularının hemen yanındaki iki uzun kollu siyah pinli makine · 3×12 · 50 kg"`,
      `• Dinlenme Uyarısı: "15–20 sn değil, en az 60 saniye dinlen!"`,
      `• 18 Set Sınırı: "9 göğüs + 9 arka kol = 18 set bilimsel üst sınır, fazlası kortizol artırır."`,
      `• 1. Gün Karnesi: Isınma 05:30 + Decline Press (40kg) + Flat Press (40kg) + Pec Deck (50kg) + Seated Dip (40kg) + Rope Pushdown (35kg) + Overhead Ext (20→25kg) + 14:02 %9 eğim yürüyüş (Ekran 34,6 → Gerçek ~200 kcal).`,
      ``,
      `NOT: Kişisel AI deneyidir; tıbbi tanı veya profesyonel antrenör tavsiyesi değildir.`,
    ].join("\n");
  }, [prompts, safeCurrent, safeTarget, safeMonths, batchInfo.formula]);

  function handleDownloadPersonalPack() {
    const blob = new Blob([downloadableChatPack], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gemini-spor-kocu-${safeCurrent}to${safeTarget}kg.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const stepConfig: Record<
    StepTab,
    {
      action: string;
      items: { label: string; tag: string; text: string; openGemini?: boolean }[];
    }
  > = {
    adim0: {
      action: "1 boş Gemini sohbeti aç → başlangıç fotonla 0A'yı, hemen ardından 0B'yi at.",
      items: [
        { label: "0A · Tek Sohbet Başlangıcı (Başlangıç Fotoğrafı ile)", tag: "İlk Mesaj", text: prompts.p0a, openGemini: true },
        { label: `0B · ${safeTarget} kg İdeal Hedef Görseli`, tag: "Aynı Sohbette", text: prompts.p0b },
      ],
    },
    adim1: {
      action: `Makineleri 10'arlı paket (${batchInfo.formula}) halinde aynı sohbete yükle.`,
      items: [
        { label: "1A · 1. Parti (İlk 10 Makine Fotoğrafı)", tag: "Foto 1–10", text: prompts.p1a },
        { label: "1B · Sonraki 10'lu Paketler", tag: `${batchInfo.count} Parti`, text: prompts.p1b },
      ],
    },
    adim2: {
      action: "Son makine fotosundan sonra yapıştır → haftalık bölgesel programın + 1. gün başlasın.",
      items: [
        { label: "2 · Bölgesel (Split) Geçiş + Kurallar", tag: "Ana Program", text: prompts.p2 },
      ],
    },
    adim3: {
      action: "Salonda hareket bitince 3A'yı yaz; kardiyo bitince ekran fotosuyla 3B'yi at.",
      items: [
        { label: "3A · Canlı Set & Dinlenme Raporu", tag: "Hareket Sonu", text: prompts.p3a },
        { label: "3B · Koşu Bandı Ekranı Okuma", tag: "Ekran Fotosu", text: prompts.p3b },
      ],
    },
    adim4: {
      action: "Haftada 1 tartı (ve 15 günde 1 form fotosu) ile aynı sohbete at.",
      items: [
        { label: "4 · Haftalık Karne & Ağırlık Artışı", tag: "Haftada 1", text: prompts.p4 },
      ],
    },
  };

  const active = stepConfig[tab];

  return (
    <div className="min-w-0 max-w-full space-y-10 overflow-x-clip md:space-y-14">
      {/* COMPACT VISUAL HERO */}
      <section className="grid min-w-0 gap-7 border-b hairline pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="min-w-0">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border hairline bg-surface px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#7d9f31]" />
            <span>@thezencirs × @thezencirsai · 0 TL PROMPT &amp; SOHBET PAKETİ</span>
          </div>

          <h1 className="font-display mt-4 break-words text-3xl leading-[1.06] tracking-tight sm:text-5xl">
            Tek Gemini Sohbetiyle{" "}
            <span className="underline decoration-[#c8f560] decoration-4 underline-offset-4">
              Spor Koçu
            </span>
          </h1>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            <strong>110 → 90 kg</strong> · 27 makineyi <strong>10&apos;arlı fotoğrafla</strong> tanıt, tüm takibi{" "}
            <strong>tek sabit sohbette</strong> yürüt.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href="#prompt-studyo"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c8f560] px-4 py-2.5 text-xs font-extrabold text-[#12190c] transition hover:brightness-95 sm:text-sm"
            >
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Promptunu Al</span>
            </a>
            <button
              type="button"
              onClick={handleDownloadPersonalPack}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border hairline bg-surface px-4 py-2.5 text-xs font-bold transition hover:bg-[var(--surface-strong)] sm:text-sm"
            >
              <Download className="h-4 w-4 shrink-0 text-[#769d32]" />
              <span>Gemini Sohbetini İndir (.txt)</span>
            </button>
            <CopyButton
              text={prompts.p0a}
              label="Kopyala & Gemini'de Aç"
              variant="dark"
              openGemini
            />
          </div>

          {/* 4 ULTRA-SHORT VISUAL PILLS */}
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {QUICK_RULES.map((r) => (
              <div key={r.num} className="rounded-xl border hairline bg-surface px-3 py-2.5">
                <span className="font-mono text-[10px] font-extrabold text-[#769d32]">{r.num}</span>
                <p className="mt-0.5 text-xs font-bold leading-snug">{r.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* VISUAL PROOF HERO CARD (REAL GEMINI OUTPUT!) */}
        <button
          type="button"
          onClick={() =>
            setLightbox({
              src: "/images/spor-kocu/03-incline-anatomi.webp",
              title: "Gerçek Gemini Sohbet Çıktısı · 1. Gün",
              caption: "Salondaki kendi makine fotoğrafından ürettiği telifsiz üst göğüs anatomi kartı.",
            })
          }
          className="group relative min-w-0 overflow-hidden rounded-2xl border hairline bg-[#0f1318] p-2.5 text-left transition hover:border-[#c8f560]/60"
        >
          <div className="mb-2 flex items-center justify-between gap-2 px-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#c8f560]">
              <MessageSquareLock className="h-3.5 w-3.5" />
              <span>Gerçek Sohbet Çıktısı · 1. Gün</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-white/80">
              <ZoomIn className="h-3 w-3" /> Büyüt
            </span>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10">
            <Image
              src="/images/spor-kocu/03-incline-anatomi.webp"
              alt="Gemini tarafından salondaki makine fotoğrafından üretilen Incline Chest Press anatomi kartı"
              width={740}
              height={494}
              priority
              className="h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"
            />
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-white/75">
            <span>27 Makine → Telifsiz Anatomi + Konum Tarifi</span>
            <span className="font-bold text-[#c8f560]">60 dk · 18 set</span>
          </div>
        </button>
      </section>

      {/* REAL GEMINI CHAT VISUAL GALLERY (ZERO PARAGRAPHS!) */}
      <section className="min-w-0 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#769d32]">
              GERÇEK GEMINI SOHBETİNDEN KARELER
            </p>
            <h2 className="font-display mt-1 text-2xl tracking-tight sm:text-3xl">
              Okuma, Direkt Gör: 1. Gün Ne Yaptı?
            </h2>
          </div>
          <a
            href="/downloads/Gemini_Spor_Kocu_Ornek_Sohbet_ve_Promptlar.txt"
            download
            className="inline-flex items-center gap-1.5 rounded-xl border hairline bg-surface px-3.5 py-2 text-xs font-bold transition hover:border-[#769d32]"
          >
            <Download className="h-3.5 w-3.5 text-[#769d32]" />
            <span>Örnek Sohbet Dosyası (.txt)</span>
          </a>
        </div>

        <div className="grid min-w-0 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {REAL_CHAT_CARDS.map((card) => (
            <button
              key={card.step}
              type="button"
              onClick={() => setLightbox({ src: card.src, title: `${card.step} · ${card.title}`, caption: card.caption })}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border hairline bg-[#0f1318] text-left text-white transition hover:border-[#c8f560]/60"
            >
              <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-black p-2">
                <Image
                  src={card.src}
                  alt={card.title}
                  width={card.w}
                  height={card.h}
                  className="max-h-full w-auto max-w-full rounded-lg object-contain transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute right-2.5 top-2.5 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white/85">
                  {card.step}
                </span>
              </div>
              <div className="border-t border-white/10 px-3.5 py-3">
                <p className="text-xs font-extrabold text-white">{card.title}</p>
                <p className="mt-0.5 text-[11px] text-white/65">{card.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* UNIFIED COMPACT PERSONALIZER + 5-STEP PROMPT STUDIO */}
      <section
        id="prompt-studyo"
        className="min-w-0 scroll-mt-24 overflow-hidden rounded-2xl border hairline bg-surface"
      >
        {/* TOP STRIP: COMPACT INPUTS */}
        <div className="border-b hairline p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#4c6911] dark:text-[#c8f560]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Kendi Bilgilerini Gir → Prompt Otomatik Hazırlansın</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#c8f560]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#364d0b] dark:text-[#c8f560]">
                <Lock className="h-3 w-3" /> Sunucuya veri gitmez (KVKK · Tarayıcı içi)
              </span>
            </div>
            <button
              type="button"
              onClick={handleDownloadPersonalPack}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#c8f560] px-3.5 py-2 text-xs font-extrabold text-[#12190c] transition hover:brightness-95"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Kişisel Sohbet Paketimi İndir (.txt)</span>
            </button>
          </div>

          <div className="mt-4 grid min-w-0 grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            <label className="block min-w-0">
              <span className="text-[11px] font-bold text-muted">Kilo (kg)</span>
              <input
                type="number"
                min={35}
                max={250}
                value={currentKg}
                onChange={(e) => setCurrentKg(e.target.value)}
                className="mt-1 w-full rounded-lg border hairline bg-[var(--bg)] px-3 py-2 text-sm font-bold outline-none focus:border-[#7d9f31]"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-[11px] font-bold text-muted">Hedef (kg)</span>
              <input
                type="number"
                min={35}
                max={200}
                value={targetKg}
                onChange={(e) => setTargetKg(e.target.value)}
                className="mt-1 w-full rounded-lg border hairline bg-[var(--bg)] px-3 py-2 text-sm font-bold outline-none focus:border-[#7d9f31]"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-[11px] font-bold text-muted">Boy (cm)</span>
              <input
                type="number"
                min={120}
                max={230}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="mt-1 w-full rounded-lg border hairline bg-[var(--bg)] px-3 py-2 text-sm font-bold outline-none focus:border-[#7d9f31]"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-[11px] font-bold text-muted">Süre (Ay)</span>
              <input
                type="number"
                min={1}
                max={24}
                value={months}
                onChange={(e) => setMonths(e.target.value)}
                className="mt-1 w-full rounded-lg border hairline bg-[var(--bg)] px-3 py-2 text-sm font-bold outline-none focus:border-[#7d9f31]"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-[11px] font-bold text-muted">Günlük Dk</span>
              <input
                type="number"
                min={20}
                max={150}
                value={dailyMin}
                onChange={(e) => setDailyMin(e.target.value)}
                className="mt-1 w-full rounded-lg border hairline bg-[var(--bg)] px-3 py-2 text-sm font-bold outline-none focus:border-[#7d9f31]"
              />
            </label>
            <label className="block min-w-0">
              <span className="text-[11px] font-bold text-muted">Hafta / Gün</span>
              <input
                type="number"
                min={2}
                max={7}
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(e.target.value)}
                className="mt-1 w-full rounded-lg border hairline bg-[var(--bg)] px-3 py-2 text-sm font-bold outline-none focus:border-[#7d9f31]"
              />
            </label>
            <label className="col-span-2 block min-w-0 sm:col-span-2 lg:col-span-1">
              <span className="text-[11px] font-bold text-muted">Makine ({batchInfo.count} parti)</span>
              <input
                type="number"
                min={5}
                max={80}
                value={machineCount}
                onChange={(e) => setMachineCount(e.target.value)}
                className="mt-1 w-full rounded-lg border hairline bg-[var(--bg)] px-3 py-2 text-sm font-bold outline-none focus:border-[#7d9f31]"
              />
            </label>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {EXPERIENCE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setExpId(preset.id);
                  setExpText(preset.text);
                }}
                className={`rounded-lg border px-3 py-1.5 text-[11px] font-bold transition ${
                  expId === preset.id
                    ? "border-[#12190c] bg-[#12190c] text-[#c8f560] dark:border-[#c8f560] dark:bg-[#c8f560] dark:text-[#12190c]"
                    : "hairline bg-[var(--bg)] hover:bg-[var(--surface-strong)]"
                }`}
              >
                {preset.label}
              </button>
            ))}
            <input
              type="text"
              value={healthNote}
              onChange={(e) => setHealthNote(e.target.value)}
              aria-label="Sağlık veya sakatlık notu"
              placeholder="Hassasiyet notu (isteğe bağlı)"
              className="min-w-[200px] flex-1 rounded-lg border hairline bg-[var(--bg)] px-3 py-1.5 text-xs font-medium outline-none focus:border-[#7d9f31]"
            />
          </div>
        </div>

        {/* BOTTOM STRIP: 5 STEP TABS + DARK PROMPT TERMINAL */}
        <div className="bg-[#11151a] p-4 text-white sm:p-6">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "adim0", label: `0 · Başlangıç & ${safeTarget} kg`, icon: Camera },
                { id: "adim1", label: `1 · 10'arlı Foto (${batchInfo.formula})`, icon: Images },
                { id: "adim2", label: "2 · Bölgesel Geçiş", icon: Dumbbell },
                { id: "adim3", label: "3 · Salonda Takip", icon: Timer },
                { id: "adim4", label: "4 · Haftalık Kontrol", icon: TrendingDown },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition ${
                  tab === id
                    ? "border-[#c8f560] bg-[#c8f560] text-[#12190c]"
                    : "border-white/15 bg-white/5 text-white/85 hover:bg-white/10"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <p className="mt-4 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white/90">
            <span className="font-extrabold text-[#c8f560]">Yapılacak: </span>
            {active.action}
          </p>

          <div className="mt-4 space-y-4">
            {active.items.map((item) => (
              <div
                key={item.label}
                className="min-w-0 overflow-hidden rounded-xl border border-white/15 bg-black/45"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold text-white">{item.label}</span>
                    <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#c8f560]">
                      {item.tag}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <CopyButton text={item.text} label="Kopyala" />
                    {item.openGemini && (
                      <CopyButton text={item.text} label="Kopyala & Gemini'de Aç" variant="lime" openGemini />
                    )}
                  </div>
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap break-words p-3.5 font-mono text-xs leading-relaxed text-white/85 sm:text-[13px]">
                  {item.text}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPACT 2-LINE DISCLAIMER + BRIDGE */}
      <section className="grid min-w-0 gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-muted">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <p>
            <strong className="text-[var(--ink)]">Kişisel AI Deneyi &amp; KVKK:</strong> Tıbbi tanı veya profesyonel PT tavsiyesi değildir; sağlık sorunun varsa doktoruna danış. Girdiğin değerler sunucuya gönderilmez, sadece kendi tarayıcında metin üretir.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border hairline bg-[#12190c] p-4 text-white">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#c8f560]">
            <ShieldCheck className="h-4 w-4" />
            <span>Diğer Ücretsiz Rehberler</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/profil"
              className="inline-flex items-center gap-1 rounded-lg bg-[#c8f560] px-3 py-1.5 text-xs font-extrabold text-[#12190c]"
            >
              <span>3B Profil</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/ajan"
              className="inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white"
            >
              <span>2 Ajan + 29 Skill</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL FOR REAL GEMINI SCREENSHOTS (Portal to document.body avoids ancestor transform clipping) */}
      {lightbox &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-white/20 bg-[#0f1318] p-4 text-white shadow-2xl"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-[#c8f560]">{lightbox.title}</p>
                  <p className="text-xs text-white/75">{lightbox.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Kapat"
                  className="rounded-lg bg-white/10 p-1.5 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="mx-auto max-h-[72vh] w-auto max-w-full rounded-xl border border-white/10"
              />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
