import provinces from "@/lib/haber-ai/provinces.json";
import { getRegionForCityCode, type MapRegion } from "@/lib/uretir-map/startups";

export type ProvinceAtlasProfile = {
  code: string;
  name: string;
  slug: string;
  region: MapRegion;
  sectors: [string, string, string];
  summary: string;
};

const SPECIAL_SECTORS: Record<string, [string, string, string]> = {
  "01": ["Tarım & Narenciye", "Tekstil & Gıda Sanayi", "Akıllı Sulama & Lojistik"],
  "02": ["Tekstil & Konfeksiyon", "Badem & Tarım Ürünleri", "Enerji & Madencilik"],
  "03": ["Mermer & Doğal Taş", "Termal Turizm", "Gıda & Kanatlı Üretimi"],
  "06": ["Savunma & Havacılık Ar-Ge", "Yazılım & Teknoparklar", "Makine & İmalat"],
  "07": ["Turizm Teknolojileri", "Örtü Altı Seracılık", "Gıda & Yazılım"],
  "09": ["İncir & Zeytinyağı", "Jeotermal Enerji", "Tarım Makineleri"],
  "10": ["Zeytin & Süt Ürünleri", "Rüzgâr Enerjisi", "Gıda Sanayi"],
  "16": ["Otomotiv & Mobilite", "Tekstil & Makine", "Yazılım & İmalat"],
  "17": ["Rüzgâr Enerjisi", "Seramik & Gıda", "Denizcilik & Tarım"],
  "20": ["Ev Tekstili İhracatı", "Kablo & Metal", "Jeotermal & Yazılım"],
  "21": ["Tarım & Gıda İşleme", "Mermer & Yapı", "Genç Yazılım Girişimleri"],
  "23": ["Yazılım Mühendisliği", "Maden & Mermer", "Su Ürünleri & Tarım"],
  "25": ["Hayvancılık & Gıda", "Kış Turizmi", "Biyoteknoloji & Yazılım"],
  "26": ["Havacılık & Raylı Sistemler", "Seramik & Beyaz Eşya", "Oyun & Tasarım"],
  "27": ["Gıda & İhracat Sanayi", "Halı & Tekstil", "Ambalaj & Otomasyon"],
  "31": ["Demir-Çelik & Liman", "Narenciye & Zeytinyağı", "Lojistik & Yapı"],
  "32": ["Gül & Kozmetik Ar-Ge", "Elma & Tarım", "Mermer & Teknopark"],
  "33": ["Liman & Dış Ticaret", "Narenciye & Seracılık", "Gıda & Lojistik"],
  "34": ["Yapay Zekâ & SaaS", "Fintek & Oyun Stüdyoları", "Finans, Tasarım & İhracat"],
  "35": ["Mobil AI & Yazılım", "Rüzgâr & Yenilenebilir Enerji", "Liman, Kimya & İhracat"],
  "38": ["Mobilya & Ev Eşyası", "Batarya & Enerji Depolama", "Metal & Makine"],
  "41": ["Otomotiv & EV Ar-Ge", "Petrokimya & Liman", "Bilişim Vadisi & Robotik"],
  "42": ["Tarım Makineleri & Otomotiv", "Hububat & Gıda", "Robotik & Yenilenebilir Enerji"],
  "44": ["Kayısı & Kuru Gıda İhracatı", "Tekstil & Ambalaj", "Gıda Teknolojileri"],
  "45": ["Elektronik & Beyaz Eşya", "Bağcılık & Zeytin", "EV Şarj & Otomotiv Yan Sanayi"],
  "46": ["Tekstil & İplik", "Kağıt, Metal & Enerji", "Gıda & Bağımsız Yazılım"],
  "48": ["Turizm & Denizcilik", "Mermer & Arıcılık", "Narenciye & Yazılım"],
  "52": ["Fındık & Tarım İhracatı", "Bal & Gıda İşleme", "Kıyı Turizmi"],
  "53": ["Çay Üretimi & İşleme", "Su Ürünleri", "Doğa Turizmi"],
  "54": ["Otomotiv & Raylı Sistemler", "Tarım & Fındık", "Makine & Savunma"],
  "55": ["Tıbbi Cihaz & MedTech", "Liman & Lojistik", "Bafra-Çarşamba Tarımı"],
  "58": ["Optik & Savunma Alt Sistem", "Maden & Yapı", "Hayvancılık & Tarım"],
  "59": ["Organize Sanayi & Tekstil", "Ayçiçeği & Tahıl Tarımı", "Liman & Endüstri 4.0"],
  "61": ["Fındık & Su Ürünleri", "Yazılım & Denizcilik", "Turizm & Ticaret"],
  "63": ["Pamuk, Tahıl & GAP Tarımı", "Güneş Enerjisi", "Gıda İşleme & Tekstil"],
  "65": ["Hayvancılık & Gıda", "Güneş Enerjisi", "Sınır Ticareti & Yazılım"],
  "67": ["Enerji & Madencilik", "Demir-Çelik", "Liman & Lojistik"],
};

const REGION_FALLBACK_SECTORS: Record<MapRegion, [string, string, string]> = {
  Marmara: ["İmalat & Sanayi", "Lojistik & Ticaret", "Tarım & Teknoloji"],
  "İç Anadolu": ["Hububat & Tarım", "Makine & İmalat", "Güneş Enerjisi & KOBİ"],
  Ege: ["Zeytin, Bağcılık & Tarım", "Yenilenebilir Enerji", "İhracat & Turizm"],
  Akdeniz: ["Seracılık & Narenciye", "Turizm & Lojistik", "Gıda & Sanayi"],
  Karadeniz: ["Tarım & Orman Ürünleri", "Su Ürünleri & Gıda", "Doğa Turizmi & KOBİ"],
  "Güneydoğu Anadolu": ["GAP Tarım & Gıda", "Tekstil & İhracat", "Güneş Enerjisi"],
  "Doğu Anadolu": ["Hayvancılık & Süt Ürünleri", "Yenilenebilir Enerji", "Bölgesel Ticaret & Tarım"],
};

export const ALL_81_PROVINCES: ProvinceAtlasProfile[] = provinces.map((p) => {
  const region = getRegionForCityCode(p.code);
  const sectors = SPECIAL_SECTORS[p.code] ?? REGION_FALLBACK_SECTORS[region];
  return {
    code: p.code,
    name: p.name,
    slug: p.slug,
    region,
    sectors,
    summary: `${p.name} (${p.code}); ${region} bölgesinde özellikle ${sectors[0].toLocaleLowerCase("tr-TR")}, ${sectors[1].toLocaleLowerCase("tr-TR")} ve ${sectors[2].toLocaleLowerCase("tr-TR")} alanlarındaki üretim gücüyle öne çıkar.`,
  };
});

export function getProvinceProfileBySlug(slug: string): ProvinceAtlasProfile | undefined {
  return ALL_81_PROVINCES.find((p) => p.slug === slug);
}

export function getSameRegionProvinces(profile: ProvinceAtlasProfile, limit = 8): ProvinceAtlasProfile[] {
  return ALL_81_PROVINCES.filter((p) => p.region === profile.region && p.code !== profile.code).slice(0, limit);
}
