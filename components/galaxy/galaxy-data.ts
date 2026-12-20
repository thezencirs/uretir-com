export type PlanetKind = "ocean" | "terra" | "gas" | "lava" | "ice" | "violet" | "desert" | "rose";

export type GalaxyToolItem = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  href: string;
  accent: string;
  badge?: string;
};

export type GalaxyPlanet = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  href: string;
  kind: PlanetKind;
  /** Orbit ring index: 0 inner, 1 middle, 2 outer. */
  ring: 0 | 1 | 2;
  /** Start angle in radians. */
  phase: number;
  radius: number;
  ringed?: boolean;
  colors: [string, string, string];
  atmosphere: string;
  tools: GalaxyToolItem[];
};

/**
 * 6 Ana Galaksi Gezegeni — Tüm Üretir AI araçları ve Masaüstü Paketi düzenli gruplar halinde.
 * Her gezegene tıklandığında kamera o gezegene odaklanır ve grubun araçları açılır.
 */
export const galaxyPlanets: GalaxyPlanet[] = [
  {
    id: "gundem",
    title: "Gündem & Bilgi",
    tagline: "4 AI Aracı",
    description: "81 il canlı gündem haritası, doğrulanmış üretim araştırmaları ve insan hikâyeleri.",
    href: "/haber-ai",
    kind: "terra",
    ring: 0,
    phase: 0.25,
    radius: 1.16,
    colors: ["#14507a", "#3f8d3b", "#dfd094"],
    atmosphere: "#86dba4",
    tools: [
      {
        id: "haber-ai",
        name: "HaberAI",
        tagline: "81 il haber haritası",
        description: "Şehir şehir Türkiye gündemini resmî ve doğrulanmış kaynaklarla haritada izle.",
        href: "/haber-ai",
        accent: "#58c48a",
        badge: "Canlı",
      },
      {
        id: "uretir-ai",
        name: "UretirAI",
        tagline: "Üretim bilgi merkezi",
        description: "Üretim, sektör ve teknoloji sorularını kaynaklı varlık ağıyla araştır.",
        href: "/uretir-ai",
        accent: "#78a5b6",
      },
      {
        id: "insan-ai",
        name: "İnsanAI",
        tagline: "Üreten insanlar",
        description: "Türkiye'de iz bırakan üreticilerin ve mucitlerin katkı haritasını keşfet.",
        href: "/insan-ai",
        accent: "#7bc2d4",
      },
      {
        id: "magazin-ai",
        name: "MagazinAI",
        tagline: "Kültür & medya",
        description: "Kültür, tasarım ve medya dünyasından seçkin gündem akışı.",
        href: "/magazin-ai",
        accent: "#d68cb8",
      },
    ],
  },
  {
    id: "yasam",
    title: "Emlak & Araç",
    tagline: "3 AI Aracı",
    description: "Haritalı konut ve kamu ihale analizleri, sıfır/2. el otomobil kıyası ve mimari rehber.",
    href: "/ev-ai",
    kind: "rose",
    ring: 0,
    phase: 3.42,
    radius: 1.08,
    colors: ["#4e1f3a", "#d6689e", "#ffe0f0"],
    atmosphere: "#ff9ed2",
    tools: [
      {
        id: "ev-ai",
        name: "EvAI",
        tagline: "Konut, arsa & ihale",
        description: "Çoklu platform konut ilanlarını ve kamu ihale taşınmazlarını m² medyanıyla incele.",
        href: "/ev-ai",
        accent: "#e37bb2",
        badge: "Haritalı",
      },
      {
        id: "araba-ai",
        name: "ArabaAI",
        tagline: "Sıfır & 2. el kıyas",
        description: "Resmî distribütör sıfır liste fiyatları ve ikinci el piyasasını tek ekranda karşılaştır.",
        href: "/araba-ai",
        accent: "#e58c58",
        badge: "Canlı",
      },
      {
        id: "mimar-ai",
        name: "MimarAI",
        tagline: "Mimari & tasarım",
        description: "Mimari yarışmalar, proje standartları ve tasarım referansları.",
        href: "/mimar-ai",
        accent: "#c8a97e",
      },
    ],
  },
  {
    id: "finans",
    title: "Finans & Tasarruf",
    tagline: "4 AI Aracı",
    description: "Canlı piyasalar, resmî banka kart puanları ve 360 günlük gerçek dip fiyat takibi.",
    href: "/finans-ai",
    kind: "gas",
    ring: 1,
    phase: 1.32,
    radius: 1.44,
    ringed: true,
    colors: ["#6b4a1b", "#dcb568", "#f8e8c2"],
    atmosphere: "#ffd98a",
    tools: [
      {
        id: "finans-ai",
        name: "FinansAI",
        tagline: "Canlı piyasa ekranı",
        description: "Döviz, gram altın, BIST 100, mevduat ve emtia verilerini anlık izle.",
        href: "/finans-ai",
        accent: "#f2c15a",
        badge: "Canlı",
      },
      {
        id: "puan-ai",
        name: "PuanAI",
        tagline: "Kart kampanyaları",
        description: "Harcamanı ve kartını seç; doğrulanmış banka kampanyasını ve en yüksek puanı bul.",
        href: "/puan-ai",
        accent: "#60a5fa",
        badge: "Popüler",
      },
      {
        id: "indirim-ai",
        name: "İndirimAI",
        tagline: "Dip fiyat radarı",
        description: "30/90/360 günlük fiyat geçmişi ve sahte indirim filtresiyle gerçek fırsatı yakala.",
        href: "/indirim-ai",
        accent: "#fb923c",
      },
      {
        id: "fiyat-ai",
        name: "FiyatAI",
        tagline: "Hammadde & teklif",
        description: "Üretim hammaddeleri ve teklif serilerini birim maliyet bazında kıyasla.",
        href: "/fiyat-ai",
        accent: "#d97835",
      },
    ],
  },
  {
    id: "uretim",
    title: "Teşvik & Stüdyo",
    tagline: "3 AI Aracı",
    description: "Devlet teşvik ve hibe rehberi, ihracat hazırlığı ve görsel tasarım stüdyosu.",
    href: "/tesvik-ai",
    kind: "lava",
    ring: 1,
    phase: 4.46,
    radius: 1.16,
    colors: ["#2e0d07", "#d9541e", "#ffc972"],
    atmosphere: "#ff8c4c",
    tools: [
      {
        id: "tesvik-ai",
        name: "TeşvikAI",
        tagline: "Destek & hibe robotu",
        description: "Resmî devlet teşvikleri, KOSGEB/İŞKUR ve hibe programlarını adım adım planla.",
        href: "/tesvik-ai",
        accent: "#a78bfa",
      },
      {
        id: "ihracat-ai",
        name: "İhracatAI",
        tagline: "İhracat destek rotası",
        description: "Pazar hazırlığı, belge akışı ve resmî ihracat desteklerini tek noktadan incele.",
        href: "/ihracat-ai",
        accent: "#e07a5f",
      },
      {
        id: "guzel-ai",
        name: "GüzelAI",
        tagline: "Görsel & medya",
        description: "Üreticiler ve markalar için modern görsel anlatım ve tasarım araçları.",
        href: "/guzel-ai",
        accent: "#f4a261",
      },
    ],
  },
  {
    id: "eglence",
    title: "Spor & Oyun",
    tagline: "2 AI Aracı",
    description: "Süper Lig xG ve UEFA ülke puanı istatistikleri, oyun indirimleri ve hafıza oyunu.",
    href: "/spor-ai",
    kind: "violet",
    ring: 2,
    phase: 2.38,
    radius: 1.24,
    colors: ["#28105e", "#7d4ce6", "#eae0ff"],
    atmosphere: "#b69cff",
    tools: [
      {
        id: "spor-ai",
        name: "SporAI",
        tagline: "Süper Lig & UEFA",
        description: "xG gol beklentisi, UEFA ülke puanı ve canlı spor ekonomisi verileri.",
        href: "/spor-ai",
        accent: "#34d399",
        badge: "Canlı",
      },
      {
        id: "oyun-ai",
        name: "OyunAI",
        tagline: "İndirim & hafıza oyunu",
        description: "Oyun indirimlerini takip et ve reklamsız İngilizce Memo hafıza oyununu oyna.",
        href: "/oyun-ai",
        accent: "#a78bfa",
      },
    ],
  },
  {
    id: "masaustu",
    title: "Masaüstü Paketi",
    tagline: "6 Windows Aracı",
    description: "Reklamsız, SHA-256 doğrulamalı ve tek tıkla güncellenen 6 ücretsiz Windows uygulaması.",
    href: "/masaustu",
    kind: "ocean",
    ring: 2,
    phase: 5.52,
    radius: 1.28,
    colors: ["#08356e", "#2b8ce0", "#e6f5ff"],
    atmosphere: "#6bc2ff",
    tools: [
      {
        id: "masaustu-hub",
        name: "Tüm Masaüstü Paketi",
        tagline: "6 uygulama · v2.0.0",
        description: "Tek tıkla indir, SHA-256 doğrula ve uygulama içinden otomatik güncelle.",
        href: "/masaustu",
        accent: "#c8f560",
        badge: "Yeni",
      },
      {
        id: "uretir-studio",
        name: "Uretir Studio",
        tagline: "16:9 + 9:16 kayıt & kurgu",
        description: "Eşzamanlı yatay/dikey ekran kaydı, canlı toplantı ve zaman çizelgeli video kurgu.",
        href: "/masaustu#uretir-studio",
        accent: "#38bdf8",
      },
      {
        id: "uretir-oku",
        name: "Uretir Oku",
        tagline: "60+ format okuyucu",
        description: "Harici yazılım olmadan PDF, DWG/DXF CAD, Ofis, EPUB kitap ve 3B aç.",
        href: "/masaustu#uretir-oku",
        accent: "#60a5fa",
      },
      {
        id: "uretir-arsiv",
        name: "Uretir Arşiv",
        tagline: "ZIP / 7z / RAR / ISO",
        description: "Reklamsız, sağ tık menülü hafif arşiv açma ve sıkıştırma yöneticisi.",
        href: "/masaustu#uretir-arsiv",
        accent: "#818cf8",
      },
      {
        id: "uretir-pin-line-ref",
        name: "UretirPin · Line · Ref",
        tagline: "Sabitleme, ip & pano",
        description: "Pencere sabitleme, sarkaç fizikli masaüstü ipi ve sonsuz referans tuvali.",
        href: "/masaustu#uretir-pin",
        accent: "#a3e635",
      },
    ],
  },
];
