"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Layers,
  MoveHorizontal,
  Ruler,
  ShieldCheck,
  Sliders,
  Sparkles,
  Tv,
  Video,
} from "lucide-react";

const PDF_URL = "/downloads/THEZENCIRSAI_0TL_Studyo_Tasarim_Rehberi.pdf";

type StudioMode = "haber" | "yayinci" | "mimar" | "podcast";
type PaletteId = "blue-gold" | "navy-ice" | "travertine-amber" | "anthracite-emerald";
type PromptLang = "en" | "tr";
type PreviewMode = "haber" | "yayinci";

const MODES: Record<
  StudioMode,
  {
    label: string;
    short: string;
    desc: string;
    enSet: string;
    trSet: string;
    enPair: string;
    trPair: string;
  }
> = {
  haber: {
    label: "Haber Spikeri",
    short: "HABER",
    desc: "Lacivert akustik paneller, arkada 50 mm f/2 flu gece şehri ekranı ve otoriter yayın ışığı.",
    enSet:
      "a national TV news-anchor broadcast studio wall: full-width floor-to-ceiling matte dark midnight-navy acoustic panels with recessed vertical slots, a centered backlit frosted broadcast panel displaying softly defocused abstract night-city light bokeh (no readable shapes or text), one thin cool horizontal LED accent line at shoulder height, and vertical edge accent light strips",
    trSet:
      "ulusal haber spikeri stüdyosu duvarı: tavandan yere uzanan koyu lacivert mat akustik paneller, paneller arasında ince dikey ışık yarıkları, ortada 50 mm f/2 flu gece şehri ışıkları gösteren arkadan aydınlatmalı mat yayın paneli (okunabilir yazı/şekil yok), omuz hizasında tek ince yatay LED çizgisi ve kenarlarda dikey vurgu şeritleri",
    enPair:
      "an energetic live-streamer broadcast studio using the exact same wall layout and floor line: replace side panels with a grid of matte hexagonal acoustic tiles with subtle glowing edges, switch the center panel to a softly defocused abstract swirling dual-tone light glow, and add two small high floating matte black shelves above 1.8 m on the outer columns holding minimal abstract geometric objects",
    trPair:
      "aynı duvar planı ve zemin çizgisini koruyan enerjik yayıncı stüdyosu: yan panelleri ince ışıklı kenarlı mat altıgen akustik karolara çevir, orta paneli iki renkli yumuşak flu ışık girdabına dönüştür ve dış kolonlarda 1.8 m üstüne iki küçük mat siyah yüzer raf ile sade geometrik objeler ekle",
  },
  yayinci: {
    label: "Yayıncı / Streamer",
    short: "YAYINCI",
    desc: "Işıklı altıgen akustik karolar, canlı çift renkli arka panel ve modern yayıncı enerjisi.",
    enSet:
      "a modern high-end creator and live-streamer broadcast wall: matte dark acoustic side columns covered in hexagonal tiles with thin softly glowing edges, a centered backlit frosted panel showing a softly defocused abstract dual-tone light flow, clean horizontal and vertical LED accent strips, and two small high floating matte black shelves above 1.8 m on the outer sides holding minimal abstract geometric pieces",
    trSet:
      "modern profesyonel yayıncı stüdyosu duvarı: yan kolonlarda kenarları yumuşak ışıklı mat altıgen akustik paneller, ortada iki renkli akışkan flu ışık gösteren arkadan aydınlatmalı panel, yatay ve dikey ince LED vurgu şeritleri ve iki kenarda 1.8 m üstünde iki küçük mat siyah raf üstünde sade geometrik objeler",
    enPair:
      "a calm, authoritative TV news-anchor broadcast studio using the exact same wall architecture and floor line: replace the hexagonal tiles with smooth matte dark midnight-navy acoustic panels with clean vertical shadow gaps, remove the shelves, and switch the center panel to softly defocused night-city light bokeh",
    trPair:
      "aynı duvar mimarisi ve zemin çizgisini koruyan sakin ve otoriter haber spikeri stüdyosu: altıgen panelleri düz koyu lacivert mat akustik panellere çevir, üst rafları kaldır ve orta paneli flu gece şehri ışıklarına dönüştür",
  },
  mimar: {
    label: "Mimar Ofisi",
    short: "OFİS",
    desc: "Mat traverten, dikey ceviz ahşap çıtalar, 4000K gizli LED ve sade mimari derinlik.",
    enSet:
      "a quiet-luxury architect studio backdrop: matte honed natural travertine stone wall panels framed by fine vertical matte walnut wood slats on both sides, recessed architectural ceiling and side cove wash lighting at 4000K warm-neutral white, clean shadow-gap joints, no clutter and no living-room TV cabinet",
    trSet:
      "sade lüks mimar ofisi arka planı: ortada mat doğal traverten taş paneller, iki yanda dikey mat ceviz ahşap çıtalar, tavan ve yan gizli kanallarda 4000K sıcak-nötr beyaz mimari LED yıkama ışığı, ince derz çizgileri; ev mobilyası veya TV ünitesi olmadan temiz stüdyo duvarı",
    enPair:
      "an evening cinema-mood version of the exact same architect studio wall: keep every travertine joint and walnut slat pixel-aligned, dim the ambient light into a deeper dusk tone, and warm the hidden vertical LED coves into a rich 2700K golden glow",
    trPair:
      "aynı mimar ofisi duvarının akşam sinema modu: tüm traverten derzleri ve ceviz çıtalar piksel-kilitli kalsın, genel ortam ışığı loşlaşsın ve gizli dikey LED kanalları 2700K sıcak altın tonunda parlasın",
  },
  podcast: {
    label: "Podcast / Minimal",
    short: "PODCAST",
    desc: "Sıcak akustik kumaş duvar, gözü yormayan tek vurgu ışığı ve röportaj derinliği.",
    enSet:
      "a refined minimalist podcast and commentary studio backdrop: floor-to-ceiling matte ribbed charcoal acoustic wall panels with fine shadow-line channels, two subtle recessed vertical warm-accent light tubes framing the outer edges, deep calm contrast behind the center speaker zone, no furniture or clutter",
    trSet:
      "sade ve prestijli podcast/yorum stüdyosu arka planı: tavandan yere ince oluklu mat antrasit akustik duvar panelleri, iki dış kenarda gömme dikey sıcak ışık hatları, konuşmacı arkasında gözü yormayan derin sakin kontrast; mobilya ve kalabalık obje yok",
    enPair:
      "a sharper broadcast-analysis mode of the exact same acoustic wall: keep all panel lines pixel-aligned and shift the vertical recessed light accents to crisp studio blue with a subtle backlit depth glow at the center",
    trPair:
      "aynı akustik duvarın canlı yayın analiz modu: tüm panel çizgileri piksel-kilitli kalsın, dikey gizli ışık hatları net stüdyo mavisine dönsün ve merkezde yumuşak bir arka derinlik ışığı açılsın",
  },
};

const PALETTES: Record<
  PaletteId,
  { label: string; swatches: [string, string]; en: string; tr: string }
> = {
  "blue-gold": {
    label: "Mavi + 2700K Altın",
    swatches: ["#3b82f6", "#f5b700"],
    en: "balanced deep studio blue and warm 2700K golden-yellow ambient lighting",
    tr: "dengeli derin stüdyo mavisi ve 2700K sıcak altın sarısı ortam ışığı",
  },
  "navy-ice": {
    label: "Lacivert + Buz Mavisi",
    swatches: ["#1e3a8a", "#38bdf8"],
    en: "crisp midnight-navy shadows with cool ice-blue broadcast edge lighting",
    tr: "koyu lacivert yüzeyler ve net buz mavisi yayın kenar ışığı",
  },
  "travertine-amber": {
    label: "Traverten + Kehribar",
    swatches: ["#d6cbb8", "#d97706"],
    en: "warm architectural stone neutrals with soft 3000K amber cove lighting",
    tr: "sıcak doğal taş tonları ve yumuşak 3000K kehribar gizli ışık",
  },
  "anthracite-emerald": {
    label: "Antrasit + Zümrüt",
    swatches: ["#1f2937", "#10b981"],
    en: "deep matte charcoal architecture with restrained emerald-teal and warm white edge accents",
    tr: "koyu mat antrasit mimari yüzeyler ve ölçülü zümrüt + sıcak beyaz ışık vurguları",
  },
};

const HIDE_ITEMS = [
  { id: "ac", label: "Klima", en: "the wall-mounted air conditioner", tr: "duvardaki klima" },
  { id: "cables", label: "Priz ve kablolar", en: "wall outlets and visible cables", tr: "priz ve kablolar" },
  { id: "lamp", label: "Ev lamburu / mobilya", en: "any home floor lamp or living-room furniture", tr: "ev lamburu ve mobilyalar" },
  { id: "shelves", label: "Dağınık raf / dolap", en: "existing shelves, cabinets, or clutter", tr: "mevcut raf, dolap ve dağınıklık" },
  { id: "door", label: "Kapı / pencere kenarı", en: "door or window trim edges", tr: "kapı/pencere doğrama kenarları" },
] as const;

const STEPS = [
  {
    no: "01",
    title: "Sabit kamera noktasını kilitle",
    body: "Telefonu tripoda koy, ayakların yerini zemine bantla işaretle. Dikey 9:16 modda pozlama ve odağı kilitle; önce 5 saniye tamamen boş duvarı çek.",
  },
  {
    no: "02",
    title: "Boş duvardan stüdyonu üret",
    body: "Boş duvar fotoğrafını kullandığın görsel yapay zekâya yükle ve yukarıdaki promptu yapıştır. Çift mod istiyorsan 1. çıktıyı taban alıp 2. promptu ver.",
  },
  {
    no: "03",
    title: "Her videoda kalıcı arka plan olarak kullan",
    body: "Konuşma çekimini aynı tripod noktasından yap, videoda kendini arka plandan ayırıp ürettiğin stüdyoyu arkana koy. Sıfır dekor masrafıyla kalıcı stüdyo hazır.",
  },
];

export function StudioTasarlaClient() {
  // Interactive Before/After Hero Showcase
  const [previewMode, setPreviewMode] = useState<PreviewMode>("haber");
  const [sliderPos, setSliderPos] = useState<number>(52);

  // Prompt Generator State
  const [mode, setMode] = useState<StudioMode>("haber");
  const [palette, setPalette] = useState<PaletteId>("blue-gold");
  const [heightM, setHeightM] = useState<number>(2.0);
  const [widthM, setWidthM] = useState<number>(2.0);
  const [hideIds, setHideIds] = useState<string[]>(["ac", "cables", "lamp"]);
  const [keepPlant, setKeepPlant] = useState<boolean>(true);
  const [zeroGlare, setZeroGlare] = useState<boolean>(true);
  const [dualMode, setDualMode] = useState<boolean>(true);
  const [lang, setLang] = useState<PromptLang>("en");
  const [copiedId, setCopiedId] = useState<"p1" | "p2" | null>(null);
  const [doneSteps, setDoneSteps] = useState<string[]>(["01"]);

  function toggleHide(id: string) {
    setHideIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function toggleStep(no: string) {
    setDoneSteps((prev) => (prev.includes(no) ? prev.filter((x) => x !== no) : [...prev, no]));
  }

  const { prompt1, prompt2 } = useMemo(() => {
    const m = MODES[mode];
    const p = PALETTES[palette];
    const selectedHide = HIDE_ITEMS.filter((h) => hideIds.includes(h.id));
    const hStr = heightM.toFixed(2);
    const wStr = widthM.toFixed(2);

    if (lang === "en") {
      const hideLine =
        selectedHide.length > 0
          ? `Completely remove and hide ${selectedHide.map((x) => x.en).join(", ")} behind the new set wall.`
          : "Keep the wall completely clean and architectural.";
      const plantLine = keepPlant
        ? "Move the existing indoor plant closer to the camera in the lower-left 25% corner as soft out-of-focus foreground bokeh for depth."
        : "Keep the foreground completely clear with no plants or props.";
      const glareLine = zeroGlare
        ? "ZERO glossy reflections and ZERO hard cast shadows anywhere; use only matte surfaces and soft diffused studio lighting."
        : "Use soft natural studio lighting with controlled subtle contrast.";

      const p1 = [
        `Redesign the attached real room photo into ${m.enSet}.`,
        `HARD CONSTRAINTS: Keep the EXACT same camera position, eye-level height, vertical 9:16 framing, lens perspective, straight-on wall plane, and original floor line/parquet color. Real wall dimensions: usable width ${wStr} m, upper obstacle/clearance height ${hStr} m from the floor.`,
        hideLine,
        `Colour & lighting mood: ${p.en}.`,
        `Keep the center presenter band (30%–70% width, from floor to 1.9 m) uncluttered and calm because a speaker will stand there. Do NOT add any person, text, letters, numbers, logos, or brand names.`,
        plantLine,
        glareLine,
        `Photorealistic full-frame broadcast camera look (50 mm f/2, gently defocused background), authentic real-world material texture, no CGI plastic look and no HDR halo.`,
      ].join("\n\n");

      const p2 = [
        `Using the first generated studio image as the exact base, create a SECOND pixel-aligned mode so both images can be switched with a hard cut on a finger snap without any shift.`,
        `LOCKED GEOMETRY: Keep the exact camera, perspective, floor line, parquet wood grain, foreground plant position, and main wall framing pixel-for-pixel identical.`,
        `TRANSFORM INTO: ${m.enPair}.`,
        `Colour & lighting mood: ${p.en}. ${glareLine} Keep the center presenter zone empty. No people, no text, no logos.`,
      ].join("\n\n");

      return { prompt1: p1, prompt2: p2 };
    }

    const hideLineTr =
      selectedHide.length > 0
        ? `Yeni stüdyo duvarının arkasında şunları tamamen gizle ve temizle: ${selectedHide.map((x) => x.tr).join(", ")}.`
        : "Duvarı tamamen temiz ve mimari tut.";
    const plantLineTr = keepPlant
      ? "Mevcut saksı bitkisini sol alt köşede (%25 alan) kameraya daha yakın, yumuşak flu ön plan (bokeh) olarak konumlandır."
      : "Ön planda bitki veya ekstra obje bırakma.";
    const glareLineTr = zeroGlare
      ? "Sıfır parlak yansıma ve sıfır sert gölge olsun; tüm yüzeyler mat, ışıklar yumuşak ve dağınık olsun."
      : "Doğal ve dengeli stüdyo ışığı kullan.";

    const p1 = [
      `Yüklediğim gerçek oda fotoğrafını şu tasarıma dönüştür: ${m.trSet}.`,
      `DEĞİŞMEZ KURALLAR: Orijinal fotoğraftaki kamera konumunu, göz hizasını, dikey 9:16 kadrajı, perspektifi, zemin çizgisini ve parke tonunu birebir koru. Gerçek duvar ölçüleri: kullanılabilir genişlik ${wStr} m, üst engel/klima yüksekliği yerden ${hStr} m.`,
      hideLineTr,
      `Renk ve ışık atmosferi: ${p.tr}.`,
      `Konuşmacının duracağı orta alanı (genişliğin %30–%70 arası, yerden 1.9 m yüksekliğe kadar) sakin ve boş bırak. İnsan, yazı, harf, rakam, logo veya marka ekleme.`,
      plantLineTr,
      glareLineTr,
      `50 mm f/2 tam kare yayın kamerasıyla çekilmiş gerçek fotoğraf görünümü ver; plastik CGI veya yapay HDR görünümü olmasın.`,
    ].join("\n\n");

    const p2 = [
      `İlk ürettiğimiz stüdyo görselini taban alarak, parmak şıklatmasıyla sert kesmede sıfır kayma olacak şekilde PİKSEL-KİLİTLİ İKİNCİ MODU üret.`,
      `KİLİTLİ GEOMETRİ: Kamera açısı, zemin çizgisi, parke dokusu, ön plandaki bitki konumu ve ana duvar ızgarası piksel piksel aynı kalsın.`,
      `DÖNÜŞÜM: ${m.trPair}.`,
      `Renk ve ışık atmosferi: ${p.tr}. ${glareLineTr} Orta konuşmacı alanını boş tut. İnsan, yazı ve logo ekleme.`,
    ].join("\n\n");

    return { prompt1: p1, prompt2: p2 };
  }, [mode, palette, heightM, widthM, hideIds, keepPlant, zeroGlare, lang]);

  async function copyText(text: string, id: "p1" | "p2") {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 2000);
    } catch {
      // Fallback if clipboard blocked
    }
  }

  const afterImg = previewMode === "haber" ? "/images/tasarla/haber.jpg" : "/images/tasarla/yayinci.jpg";
  const afterLabel = previewMode === "haber" ? "SONRA · HABER" : "SONRA · YAYINCI";

  return (
    <div className="min-w-0 max-w-full space-y-14 overflow-x-clip md:space-y-20">
      {/* HERO + LIVE BEFORE/AFTER SLIDER */}
      <section className="grid min-w-0 gap-10 border-b hairline pb-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
        <div className="min-w-0">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border hairline bg-surface px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#7d9f31]" />
            <span>@thezencirsai · 1 DUVAR · 2 STÜDYO · 0 TL</span>
          </div>

          <h1 className="font-display mt-5 break-words text-4xl leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
            Klimalı Boş Duvarını{" "}
            <span className="underline decoration-[#c8f560] decoration-4 underline-offset-4">
              Sıfır Liraya
            </span>{" "}
            Yayıncı Stüdyosuna Çevir
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Yeşil perde, ışık seti ve dekor masrafı yok. Duvarının iki ölçüsünü girip tüm görsel yapay zekâlarda ve LLM&apos;lerde çalışan promptunu tek tıkla kopyala ya da görselli PDF rehberini ücretsiz indir.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={PDF_URL}
              download="THEZENCIRSAI_0TL_Studyo_Tasarim_Rehberi.pdf"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#c8f560] px-6 py-3.5 text-center text-sm font-extrabold text-[#12190c] shadow-sm transition hover:brightness-95 active:scale-[0.99] sm:w-auto"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>Görselli PDF Rehberi İndir (0 TL)</span>
            </a>
            <a
              href="#tasarim-motoru"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border hairline bg-surface px-5 py-3.5 text-center text-sm font-bold transition hover:bg-[var(--surface-strong)] sm:w-auto"
            >
              <Sliders className="h-4 w-4 shrink-0" />
              <span>Ölçüne Göre Prompt Üret</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border hairline bg-surface px-4 py-3.5 text-center text-sm font-bold transition hover:bg-[var(--surface-strong)] sm:w-auto"
            >
              <FileText className="h-4 w-4 shrink-0" />
              <span>PDF&apos;i Aç</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#7d9f31]" /> 0 TL · Tüm LLM &amp; Görsel Araçlarla Uyumlu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-[#7d9f31]" /> Piksel-Kilitli Çift Mod
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#7d9f31]" /> Kayıt &amp; Ücretli API Yok
            </span>
          </div>
        </div>

        {/* LIVE INTERACTIVE BEFORE / AFTER CARD */}
        <div className="mx-auto w-full max-w-[400px] rounded-2xl border hairline bg-[#0d1118] p-4 text-[#f4f4f0] shadow-xl">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
              CANLI ÖNCE / SONRA
            </span>
            <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.05] p-0.5 text-[11px] font-extrabold">
              <button
                type="button"
                onClick={() => setPreviewMode("haber")}
                className={`rounded-md px-2.5 py-1 transition ${
                  previewMode === "haber"
                    ? "bg-[#38bdf8] text-[#09121f]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                HABER
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("yayinci")}
                className={`rounded-md px-2.5 py-1 transition ${
                  previewMode === "yayinci"
                    ? "bg-[#f5b700] text-[#141004]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                YAYINCI
              </button>
            </div>
          </div>

          <div className="relative aspect-[9/14] w-full select-none overflow-hidden rounded-xl border border-white/10 bg-black">
            {/* AFTER (Full layer underneath) */}
            <Image
              src={afterImg}
              alt="Tasarlanan yayıncı stüdyosu arka planı"
              fill
              priority
              sizes="(max-width: 640px) 92vw, 370px"
              className="pointer-events-none object-cover"
            />
            {/* BEFORE (Clipped from left to sliderPos%) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src="/images/tasarla/once.jpg"
                alt="Gerçek klimalı boş duvar"
                fill
                priority
                sizes="(max-width: 640px) 92vw, 370px"
                className="object-cover"
              />
            </div>

            {/* Divider line + handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.7)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0d1118]/90 text-white shadow-lg">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>

            {/* Top corner pills */}
            <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
              ÖNCE · HAM DUVAR
            </span>
            <span
              className={`pointer-events-none absolute right-3 top-3 z-10 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-sm ${
                previewMode === "haber"
                  ? "bg-sky-500/85 text-[#061221]"
                  : "bg-amber-400/90 text-[#181202]"
              }`}
            >
              {afterLabel}
            </span>

            {/* Invisible accessible range overlay for silky mouse & touch dragging */}
            <input
              type="range"
              min={4}
              max={96}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Önce ve sonra karşılaştırma kaydırıcısı"
              className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400">
            <span>Çizgiyi sağa sola kaydır</span>
            <span className="font-mono text-[#c8f560]">2.00 m × 2.00 m · 0 TL</span>
          </div>
        </div>
      </section>

      {/* SECTION 1: INTERACTIVE PROMPT GENERATOR */}
      <section id="tasarim-motoru" className="scroll-mt-24 space-y-6">
        <div>
          <div className="eyebrow">ADIM 01 · KİŞİSEL STÜDYO PROMPT ÜRETİCİSİ</div>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl">
            Duvarının Ölçülerini Seç, Promptunu Tek Tıkla Al
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Aşağıdaki ayarlar değiştikçe sağdaki mimari prompt anlık güncellenir. Kamera açısını, parke zeminini ve orta konuşmacı alanını otomatik kilitler.
          </p>
        </div>

        <div className="grid min-w-0 gap-6 lg:grid-cols-[1fr_1.08fr] lg:items-start">
          {/* LEFT: CONTROLS */}
          <div className="min-w-0 space-y-6 rounded-2xl border hairline bg-surface p-5 sm:p-6">
            {/* 1. Studio Mode */}
            <div>
              <label className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted">
                1. Stüdyo Tarzın
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {(Object.keys(MODES) as StudioMode[]).map((k) => {
                  const active = mode === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setMode(k)}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                        active
                          ? "border-[#10120f] bg-[#c8f560] text-[#12190c] shadow-sm dark:border-[#c8f560]"
                          : "hairline bg-[var(--background)] hover:bg-[var(--surface-strong)]"
                      }`}
                    >
                      <span className="text-sm font-extrabold">{MODES[k].label}</span>
                      <span
                        className={`mt-1 text-[11px] leading-snug ${
                          active ? "text-[#1e2a13]" : "text-muted"
                        }`}
                      >
                        {MODES[k].desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Dimensions */}
            <div className="border-t hairline pt-5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-muted">
                <Ruler className="h-3.5 w-3.5" />
                <span>2. Duvarının 2 Ölçüsü</span>
              </div>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border hairline bg-[var(--background)] p-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-bold">Klima / Engel Yüksekliği</span>
                    <span className="font-mono text-sm font-extrabold text-[#5a761c] dark:text-[#c8f560]">
                      {heightM.toFixed(2)} m
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1.4}
                    max={2.8}
                    step={0.05}
                    value={heightM}
                    onChange={(e) => setHeightM(Number(e.target.value))}
                    className="mt-2.5 w-full accent-[#7d9f31]"
                  />
                  <div className="mt-1 flex justify-between text-[10px] text-muted">
                    <span>1.40 m</span>
                    <span>Yerden klima altına</span>
                    <span>2.80 m</span>
                  </div>
                </div>

                <div className="rounded-xl border hairline bg-[var(--background)] p-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-bold">Kullanılacak Genişlik</span>
                    <span className="font-mono text-sm font-extrabold text-[#5a761c] dark:text-[#c8f560]">
                      {widthM.toFixed(2)} m
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1.2}
                    max={4.0}
                    step={0.1}
                    value={widthM}
                    onChange={(e) => setWidthM(Number(e.target.value))}
                    className="mt-2.5 w-full accent-[#7d9f31]"
                  />
                  <div className="mt-1 flex justify-between text-[10px] text-muted">
                    <span>1.20 m</span>
                    <span>Kadrajdaki duvar eni</span>
                    <span>4.00 m</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Hide Obstacles */}
            <div className="border-t hairline pt-5">
              <label className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted">
                3. Arkada Gizlenecekler
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {HIDE_ITEMS.map((item) => {
                  const on = hideIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleHide(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                        on
                          ? "border-[#7d9f31] bg-[#c8f560]/35 text-[var(--foreground)]"
                          : "hairline bg-[var(--background)] text-muted hover:text-[var(--foreground)]"
                      }`}
                    >
                      {on ? <Check className="h-3.5 w-3.5 text-[#5a761c] dark:text-[#c8f560]" /> : null}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Palette */}
            <div className="border-t hairline pt-5">
              <label className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted">
                4. Işık &amp; Renk Atmosferi
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(Object.keys(PALETTES) as PaletteId[]).map((pid) => {
                  const active = palette === pid;
                  const [c1, c2] = PALETTES[pid].swatches;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => setPalette(pid)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                        active
                          ? "border-[#7d9f31] bg-[#c8f560]/25 text-[var(--foreground)]"
                          : "hairline bg-[var(--background)] text-muted hover:text-[var(--foreground)]"
                      }`}
                    >
                      <span className="flex shrink-0 -space-x-1">
                        <span className="h-4 w-4 rounded-full border border-white/40" style={{ background: c1 }} />
                        <span className="h-4 w-4 rounded-full border border-white/40" style={{ background: c2 }} />
                      </span>
                      <span className="truncate">{PALETTES[pid].label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Architect Quality Locks */}
            <div className="space-y-2.5 border-t hairline pt-5">
              <label className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted">
                5. Mimar Kalite Kilitleri
              </label>
              {[
                {
                  checked: keepPlant,
                  onChange: () => setKeepPlant((v) => !v),
                  label: "Mevcut bitkimi sol ön planda flu bokeh olarak koru",
                },
                {
                  checked: zeroGlare,
                  onChange: () => setZeroGlare((v) => !v),
                  label: "Sıfır yansıma ve sıfır sert gölge (tamamen mat yüzeyler)",
                },
                {
                  checked: dualMode,
                  onChange: () => setDualMode((v) => !v),
                  label: "Çift mod üret (parmak şıklatması için piksel-kilitli 2. stüdyo)",
                },
              ].map((opt) => (
                <label
                  key={opt.label}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border hairline bg-[var(--background)] px-3.5 py-2.5 text-xs font-semibold"
                >
                  <input
                    type="checkbox"
                    checked={opt.checked}
                    onChange={opt.onChange}
                    className="h-4 w-4 rounded accent-[#7d9f31]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* RIGHT: LIVE PROMPT TERMINAL */}
          <div className="min-w-0 space-y-5 rounded-2xl border hairline bg-[#0d1118] p-5 text-[#f4f4f0] shadow-lg sm:p-6 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#c8f560]">
                  HAZIR MİMARİ STÜDYO PROMPTU
                </div>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Boş duvar fotoğrafınla birlikte kullandığın görsel yapay zekâya ver.
                </p>
              </div>
              <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.05] p-0.5 text-[11px] font-extrabold">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded-md px-3 py-1.5 transition ${
                    lang === "en" ? "bg-[#c8f560] text-[#12190c]" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  İngilizce (Önerilen)
                </button>
                <button
                  type="button"
                  onClick={() => setLang("tr")}
                  className={`rounded-md px-3 py-1.5 transition ${
                    lang === "tr" ? "bg-[#c8f560] text-[#12190c]" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  Türkçe
                </button>
              </div>
            </div>

            {/* Prompt 1 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                  1. ADIM · ANA STÜDYO ({MODES[mode].short})
                </span>
                <button
                  type="button"
                  onClick={() => copyText(prompt1, "p1")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#c8f560] px-3.5 py-2 text-xs font-extrabold text-[#12190c] transition hover:brightness-95 active:scale-[0.98]"
                >
                  {copiedId === "p1" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedId === "p1" ? "Kopyalandı" : "Promptu Kopyala"}</span>
                </button>
              </div>
              <pre className="max-h-[300px] overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-white/10 bg-black/45 p-4 font-mono text-xs leading-relaxed text-zinc-200">
                {prompt1}
              </pre>
            </div>

            {/* Prompt 2 (Dual Mode) */}
            {dualMode ? (
              <div className="space-y-3 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                    2. ADIM · PİKSEL-KİLİTLİ İKİNCİ MOD
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(prompt2, "p2")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-400/15 px-3.5 py-2 text-xs font-extrabold text-amber-300 transition hover:bg-amber-400/25 active:scale-[0.98]"
                  >
                    {copiedId === "p2" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedId === "p2" ? "Kopyalandı" : "2. Modu Kopyala"}</span>
                  </button>
                </div>
                <pre className="max-h-[210px] overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-amber-400/20 bg-black/45 p-4 font-mono text-xs leading-relaxed text-zinc-200">
                  {prompt2}
                </pre>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* SECTION 2: 3-STEP ZERO-COST SETUP */}
      <section className="space-y-5">
        <div>
          <div className="eyebrow">ADIM 02 · ÇEKİM VE KALICI KURULUM</div>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl">3 Adımda 0 TL Kalıcı Arka Plan</h2>
        </div>

        <div className="grid min-w-0 gap-4 md:grid-cols-3">
          {STEPS.map((st) => {
            const done = doneSteps.includes(st.no);
            return (
              <button
                key={st.no}
                type="button"
                onClick={() => toggleStep(st.no)}
                className={`flex min-w-0 flex-col justify-between rounded-2xl border p-5 text-left transition ${
                  done
                    ? "border-[#7d9f31]/70 bg-[#c8f560]/15"
                    : "hairline bg-surface hover:bg-[var(--surface-strong)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold tracking-widest text-[#5a761c] dark:text-[#c8f560]">
                      ADIM {st.no}
                    </span>
                    <CheckCircle2
                      className={`h-5 w-5 transition ${
                        done ? "text-[#5a761c] dark:text-[#c8f560]" : "text-muted opacity-40"
                      }`}
                    />
                  </div>
                  <h3 className="mt-3 text-lg font-bold tracking-tight">{st.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{st.body}</p>
                </div>
                <div className="mt-4 text-[11px] font-bold text-muted">
                  {done ? "Tamamlandı olarak işaretlendi" : "Tamamladığında işaretle"}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: NEXT VIDEO FEATURE + URETIR ECOSYSTEM BRIDGE */}
      <section id="videoda-tasarla" className="scroll-mt-24 grid min-w-0 gap-6 lg:grid-cols-2">
        {/* Your Wall in Next Video */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border hairline bg-[#0d1118] p-6 text-[#f4f4f0] sm:p-7">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              <Tv className="h-3.5 w-3.5" />
              <span>SENİN DUVARIN SERİSİ</span>
            </div>
            <h2 className="font-display mt-4 text-3xl leading-tight">
              Bir Sonraki Videoda Senin Duvarını Tasarlayalım
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Her hafta gelen duvarlardan seçtiklerimi yeni bölümde 0 TL&apos;ye baştan tasarlıyorum. Katılmak için Instagram DM&apos;den şu 3 bilgiyi tek mesajda bırakman yeterli:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-zinc-200">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c8f560]" />
                <span>Duvarının karşıdan, telefon göğüs hizasında düz çekilmiş tek fotoğrafı</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c8f560]" />
                <span>Yerden klima/tavan yüksekliği ve kullanacağın genişlik (ör. 2 m × 2 m)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c8f560]" />
                <span>Hangi modu istediğin: HABER, YAYINCI veya MİMAR OFİSİ</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://www.instagram.com/thezencirsai/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#c8f560] px-5 py-3 text-sm font-extrabold text-[#12190c] transition hover:brightness-95"
            >
              <span>@thezencirsai DM&apos;den Gönder</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://hypreal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-zinc-400 underline underline-offset-4 transition hover:text-white"
            >
              Gerçek ofis/stüdyo mimari projesi → hypreal.com
            </a>
          </div>
        </div>

        {/* Uretir Free Ecosystem Bridge */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border hairline bg-surface p-6 sm:p-7">
          <div>
            <div className="eyebrow">ÜRETİR ÜCRETSİZ İÇERİK EKOSİSTEMİ</div>
            <h2 className="font-display mt-3 text-3xl leading-tight">
              Çekim ve Kurgu İçin Ücretsiz Masaüstü Araçları
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              Bu videoda kullandığım teleprompter, ekran kayıt stüdyosu ve 0 TL ajan kurulum rehberlerinin tamamı Üretir&apos;de ücretsiz açık.
            </p>

            <div className="mt-5 space-y-3">
              {[
                {
                  href: "/uretir-ai",
                  title: "Uretir Teleprompter & 7 Ücretsiz Masaüstü Aracı",
                  desc: "Kameradan göz kaçırmadan 120 FPS okuma, dahili 48 kHz ses kaydı ve kayıt/kurgu stüdyosu.",
                },
                {
                  href: "/ajan",
                  title: "0 TL'ye 2 Gerçek Ajan + 29 Ücretsiz Skill Rehberi",
                  desc: "Kendi bilgisayarında kanca puanlama, ritim testi ve içerik otomasyonu kurulumu.",
                },
                {
                  href: "/mimar-ai",
                  title: "MimarAI · Mimarlık & İç Mekân Araçları",
                  desc: "Mimari üretim, maliyet hesaplayıcıları ve canlı veri rehberleri.",
                },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border hairline bg-[var(--background)] p-4 transition hover:border-[#7d9f31]/70 hover:shadow-sm"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <Video className="h-4 w-4 shrink-0 text-[#7d9f31]" />
                      <span className="truncate">{link.title}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{link.desc}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--foreground)]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
