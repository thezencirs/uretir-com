export type StartupEntry = {
  id: string;
  name: string;
  cityCode: string;
  description: string;
  website: string;
  product: string;
  reviewedAt: string;
  internalHref?: string;
  publicFinancials?: { marketCapTRY: number; asOf: string; sourceUrl: string; risks: string[] };
};

/** Resmî kaynakları doğrulanmış kurucu üretici ve Üretir ürün kayıtları. */
export const startupEntries: StartupEntry[] = [
  {
    id: "curated-uretir-ai",
    name: "UretirAI · 6 Ücretsiz Ürün Paketi",
    cityCode: "46",
    description: "Yapay zekâ ile günlük hayatın köprüsü: UretirPin, UretirLine, UretirRef, Uretir Arşiv, Uretir Oku ve Uretir Studio.",
    website: "https://www.uretir.com/uretir-ai",
    product: "Yapay Zekâ Köprüsü & Reklamsız Üretkenlik Araçları",
    reviewedAt: "2026-12-21",
    internalHref: "/uretir-ai",
  },
  {
    id: "curated-kipas",
    name: "Kipaş Holding",
    cityCode: "46",
    description: "Kahramanmaraş merkezli entegre tekstil, kâğıt, çimento ve yenilenebilir enerji üretim grubu.",
    website: "https://www.kipas.com.tr",
    product: "İplik, Kumaş, Denim, Ev Tekstili & Yenilenebilir Enerji",
    reviewedAt: "2026-12-21",
    internalHref: "/ne-uretir/kipas-holding",
  },
  {
    id: "curated-aselsan",
    name: "ASELSAN",
    cityCode: "06",
    description: "Ankara merkezli ileri teknoloji savunma elektroniği, radar, haberleşme ve sivil teknoloji üreticisi.",
    website: "https://www.aselsan.com.tr",
    product: "Radar, Haberleşme, Elektro-Optik & Akıllı Ulaşım Sistemleri",
    reviewedAt: "2026-12-21",
    internalHref: "/ne-uretir/aselsan",
  },
  {
    id: "curated-arcelik",
    name: "Arçelik",
    cityCode: "34",
    description: "İstanbul merkezli, 145'ten fazla ülkeye ihracat yapan beyaz eşya ve tüketici elektroniği üreticisi.",
    website: "https://www.arcelikglobal.com",
    product: "Beyaz Eşya, Klima & Küçük Ev Aletleri",
    reviewedAt: "2026-12-21",
    internalHref: "/ne-uretir/arcelik",
  },
  {
    id: "curated-tupras",
    name: "TÜPRAŞ",
    cityCode: "41",
    description: "Kocaeli, İzmir, Kırıkkale ve Batman rafinerileriyle Türkiye'nin en büyük enerji ve petrokimya sanayi kuruluşu.",
    website: "https://www.tupras.com.tr",
    product: "Rafineri Yakıtları, Petrokimya & Sürdürülebilir Havacılık Yakıtı",
    reviewedAt: "2026-12-21",
    internalHref: "/ne-uretir/tupras",
  },
  {
    id: "curated-ford-otosan",
    name: "Ford Otosan",
    cityCode: "41",
    description: "Kocaeli ve Eskişehir tesisleriyle Avrupa'nın lider hafif ticari ve elektrikli ticari araç üretim merkezi.",
    website: "https://www.fordotosan.com.tr",
    product: "Ticari Araçlar, Elektrikli E-Transit & Ecotorq Motor",
    reviewedAt: "2026-12-21",
    internalHref: "/ne-uretir/ford-otosan",
  },
  {
    id: "curated-togg",
    name: "Togg",
    cityCode: "16",
    description: "Bursa Gemlik Teknoloji Kampüsünde elektrikli akıllı mobilite cihazları ve dijital ekosistem geliştiren yerli girişim.",
    website: "https://www.togg.com.tr",
    product: "Doğuştan Elektrikli Akıllı Cihaz (T10X / T10F) & Trugo",
    reviewedAt: "2026-12-21",
  },
  {
    id: "curated-vestel",
    name: "Vestel",
    cityCode: "45",
    description: "Manisa Vestel City'de tüketici elektroniği, beyaz eşya, elektrikli araç şarj istasyonu ve batarya çözümleri üretir.",
    website: "https://www.vestel.com.tr",
    product: "Televizyon, Beyaz Eşya & EV Şarj İstasyonları",
    reviewedAt: "2026-12-21",
  },
  {
    id: "curated-sisecam",
    name: "Şişecam",
    cityCode: "34",
    description: "Düz cam, cam ev eşyası, cam ambalaj ve kimyasallar alanında küresel ölçekte üretim yapan Türk sanayi kuruluşu.",
    website: "https://www.sisecam.com.tr",
    product: "Mimari Cam, Otomotiv Camı, Cam Ambalaj & Kimyasallar",
    reviewedAt: "2026-12-21",
  },
  {
    id: "curated-baykar",
    name: "Baykar Teknoloji",
    cityCode: "34",
    description: "İstanbul Özdemir Bayraktar Milli Teknoloji Merkezinde insansız hava araçları ve otonom yazılım sistemleri geliştirir.",
    website: "https://www.baykartech.com",
    product: "Otonom İnsansız Hava Araçları & Yapay Zekâ Uçuş Yazılımları",
    reviewedAt: "2026-12-21",
  },
];
