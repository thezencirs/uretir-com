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
 * 5 Ana Galaksi Gezegeni — Yapay zekâ ile günlük hayatın köprüsü.
 * Her gezegene tıklandığında kamera o gezegene odaklanır ve grubun AI kanalları açılır.
 * 7 ücretsiz Üretir ürünü ayrı bir masaüstü gezegeni yerine doğrudan UretirAI merkezinde yer alır.
 */
export const galaxyPlanets: GalaxyPlanet[] = [
  {
    id: "gundem",
    title: "Gündem & Bilgi",
    tagline: "8 AI Kanalı & Harita",
    description: "UretirAI merkezi (AI köprüsü + 8 Üretir ürünü), Uretir Çeviri (web + OCR + kelime öğretici), Üretir Map (81 il girişim haritası), HaberAI, EğitimAI ve AileAI.",
    href: "/uretir-ai",
    kind: "terra",
    ring: 2,
    phase: 5.92,
    radius: 1.32,
    colors: ["#14507a", "#3f8d3b", "#dfd094"],
    atmosphere: "#86dba4",
    tools: [
      {
        id: "uretir-ai",
        name: "UretirAI",
        tagline: "AI köprüsü & 8 ürün",
        description: "Türkçe görev dönüştürücü, kişisel AI başlangıç haritası ve 8 ücretsiz Üretir ürünü (Çeviri, Studio, Teleprompter, Oku, Arşiv, Pin, Line, Ref).",
        href: "/uretir-ai",
        accent: "#c8f560",
        badge: "8 Ürün + AI",
      },
      {
        id: "uretir-ceviri",
        name: "Uretir Çeviri",
        tagline: "Anlık çeviri & kelime öğren",
        description: "Web'de ve masaüstünde çift Ctrl+C / ekran OCR ile anlık Türkçe çeviri, IPA telaffuz, SM-2 bilgi kartları ve 4 şıklı quiz.",
        href: "/ceviri",
        accent: "#86efac",
        badge: "Web + Masaüstü",
      },
      {
        id: "uretir-map",
        name: "Üretir Map",
        tagline: "81 il girişim haritası",
        description: "Türkiye'nin tüm illerindeki teknoloji girişimlerini, AI ürünlerini ve oyun stüdyolarını haritada keşfet ve oyla.",
        href: "/uretir-map",
        accent: "#a3e635",
        badge: "81 İl Harita",
      },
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
        id: "egitim-ai",
        name: "EğitimAI",
        tagline: "Dikey Reels & sınav ajanı",
        description: "YKS/LGS/KPSS planı, deneme analizi, yabancı dil rutini ve etik AI ders yardımcısı profili.",
        href: "/egitim-ai",
        accent: "#a78bfa",
        badge: "AI Profili",
      },
      {
        id: "aile-ai",
        name: "AileAI",
        tagline: "Dijital aile & afet ajanı",
        description: "Çocuk dijital güvenliği, ev bütçesi, yaşlı bakım destek kapıları ve afet planı profili.",
        href: "/aile-ai",
        accent: "#f472b6",
        badge: "AI Profili",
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
    tagline: "3 AI Kanalı",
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
    tagline: "6 AI Kanalı",
    description: "Canlı piyasalar, banka kart puanları, dip fiyat takibi, TüketiciAI ve VergiAI dikey profilleri.",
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
        id: "tuketici-ai",
        name: "TüketiciAI",
        tagline: "Cayma, iade & TÜBİS ajanı",
        description: "14 gün cayma hakkı, ayıplı ürün, hasarlı kargo ve TÜBİS başvurusu dikey profili.",
        href: "/tuketici-ai",
        accent: "#fb923c",
        badge: "AI Profili",
      },
      {
        id: "vergi-ai",
        name: "VergiAI",
        tagline: "Şirket, e-Fatura & kira beyanı",
        description: "Şahıs/Limited farkı, genç girişimci ve kira beyannamesi mali ön araştırma profili.",
        href: "/vergi-ai",
        accent: "#facc15",
        badge: "AI Profili",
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
    tagline: "6 AI Kanalı",
    description: "HukukAI, KariyerAI, TarımAI dikey profilleri; devlet teşvikleri, ihracat hazırlığı ve görsel stüdyo.",
    href: "/tesvik-ai",
    kind: "lava",
    ring: 1,
    phase: 4.46,
    radius: 1.16,
    colors: ["#2e0d07", "#d9541e", "#ffc972"],
    atmosphere: "#ff8c4c",
    tools: [
      {
        id: "hukuk-ai",
        name: "HukukAI",
        tagline: "Dikey hak & mevzuat ajanı",
        description: "Kira, işten çıkış, icra ve dijital delil ön araştırması için 4:5 post, 9:16 Reels ve ajan.",
        href: "/hukuk-ai",
        accent: "#d4a853",
        badge: "AI Profili",
      },
      {
        id: "kariyer-ai",
        name: "KariyerAI",
        tagline: "CV, mülakat & İŞKUR ajanı",
        description: "ATS uyumlu CV, STAR mülakat provası, zam görüşmesi ve İŞKUR ön araştırma profili.",
        href: "/kariyer-ai",
        accent: "#34d399",
        badge: "AI Profili",
      },
      {
        id: "tarim-ai",
        name: "TarımAI",
        tagline: "ÇKS, TARSİM & sulama ajanı",
        description: "Çiftçiler için ÇKS destek takvimi, TARSİM hasar ihbarı ve damla sulama dikey profili.",
        href: "/tarim-ai",
        accent: "#84cc16",
        badge: "AI Profili",
      },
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
    tagline: "3 AI Kanalı",
    description: "SağlıkAI okuryazarlık profili, Süper Lig xG ve UEFA ülke puanı, oyun indirimleri ve hafıza oyunu.",
    href: "/spor-ai",
    kind: "violet",
    ring: 2,
    phase: 2.38,
    radius: 1.24,
    colors: ["#28105e", "#7d4ce6", "#eae0ff"],
    atmosphere: "#b69cff",
    tools: [
      {
        id: "saglik-ai",
        name: "SağlıkAI",
        tagline: "Tahlil & MHRS ön rehberi",
        description: "Kan tahlili okuryazarlığı, poliklinik yönlendirme ve muayene hazırlığı dikey AI profili.",
        href: "/saglik-ai",
        accent: "#38bdf8",
        badge: "AI Profili",
      },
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
];
