export type HighlightQuadrant = "TopLeft" | "TopRight" | "BottomLeft" | "BottomRight" | "None";
export type MatrixThemeId = "editorial-paper" | "uretir-dark" | "monochrome-print";
export type ExportRatioId = "1:1" | "4:5";

export interface MatrixPoint {
  id: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
}

export interface MatrixDocument {
  title: string;
  axisTop: string;
  axisBottom: string;
  axisLeft: string;
  axisRight: string;
  cornerTopLeft: string;
  cornerTopRight: string;
  cornerBottomLeft: string;
  cornerBottomRight: string;
  highlightQuadrant: HighlightQuadrant;
  sourceNote: string;
  brandTag: string;
  points: MatrixPoint[];
}

export interface DesktopExportMatrixJson {
  title: string;
  axisTop: string;
  axisBottom: string;
  axisLeft: string;
  axisRight: string;
  cornerTopLeft: string;
  cornerTopRight: string;
  cornerBottomLeft: string;
  cornerBottomRight: string;
  highlightQuadrant: HighlightQuadrant;
  sourceNote: string;
  brandTag: string;
  points: Array<{
    title: string;
    subtitle: string;
    x: number;
    y: number;
  }>;
}

export interface MatrixThemeSpec {
  id: MatrixThemeId;
  name: string;
  description: string;
  bg: string;
  ink: string;
  axis: string;
  subtitle: string;
  corner: string;
  dotColor: string;
  halo: string;
  selectionAccent: string;
  swatchBg: string;
  swatchDot: string;
}

export interface ExportRatioSpec {
  id: ExportRatioId;
  label: string;
  detail: string;
  width: number;
  height: number;
}

export interface MatrixPreset {
  id: string;
  label: string;
  shortTag: string;
  defaultTheme: MatrixThemeId;
  document: MatrixDocument;
}

export const MATRIX_THEMES: Record<MatrixThemeId, MatrixThemeSpec> = {
  "editorial-paper": {
    id: "editorial-paper",
    name: "Editoryal Kâğıt",
    description: "Kemik beyazı zemin, kömür siyahı tipografi ve mercan nokta kadranı.",
    bg: "#FAFAFA",
    ink: "#111111",
    axis: "#181818",
    subtitle: "#666666",
    corner: "#9C9C9C",
    dotColor: "rgba(214, 96, 118, 0.34)",
    halo: "rgba(250, 250, 250, 0.94)",
    selectionAccent: "#D66076",
    swatchBg: "#FAFAFA",
    swatchDot: "#D66076",
  },
  "uretir-dark": {
    id: "uretir-dark",
    name: "Üretir Koyu",
    description: "Derin stüdyo laciverti, net beyaz yazı ve turuncu nokta vurgusu.",
    bg: "#120C31",
    ink: "#FFFFFF",
    axis: "#E8E4FA",
    subtitle: "#B8B0DC",
    corner: "#8980B8",
    dotColor: "rgba(239, 95, 24, 0.36)",
    halo: "rgba(18, 12, 49, 0.94)",
    selectionAccent: "#EF5F18",
    swatchBg: "#120C31",
    swatchDot: "#EF5F18",
  },
  "monochrome-print": {
    id: "monochrome-print",
    name: "Monokrom Baskı",
    description: "Saf beyaz zemin, yüksek kontrastlı siyah mürekkep ve antrasit ızgara.",
    bg: "#FFFFFF",
    ink: "#0D0D0D",
    axis: "#0D0D0D",
    subtitle: "#595959",
    corner: "#8C8C8C",
    dotColor: "rgba(24, 24, 24, 0.22)",
    halo: "rgba(255, 255, 255, 0.95)",
    selectionAccent: "#111111",
    swatchBg: "#FFFFFF",
    swatchDot: "#181818",
  },
};

export const MATRIX_THEME_LIST: MatrixThemeSpec[] = [
  MATRIX_THEMES["editorial-paper"],
  MATRIX_THEMES["uretir-dark"],
  MATRIX_THEMES["monochrome-print"],
];

export const EXPORT_RATIOS: Record<ExportRatioId, ExportRatioSpec> = {
  "1:1": {
    id: "1:1",
    label: "1:1 Kare",
    detail: "2048×2048 PNG",
    width: 2048,
    height: 2048,
  },
  "4:5": {
    id: "4:5",
    label: "4:5 Dikey",
    detail: "1440×1800 PNG",
    width: 1440,
    height: 1800,
  },
};

export const HIGHLIGHT_QUADRANT_OPTIONS: Array<{ value: HighlightQuadrant; label: string }> = [
  { value: "BottomRight", label: "Sağ Alt" },
  { value: "TopRight", label: "Sağ Üst" },
  { value: "TopLeft", label: "Sol Üst" },
  { value: "BottomLeft", label: "Sol Alt" },
  { value: "None", label: "Yok" },
];

export const MATRIX_PRESETS: MatrixPreset[] = [
  {
    id: "ice-donuk-kisisel-marka",
    label: "İçe dönük kişisel marka",
    shortTag: "14 nokta",
    defaultTheme: "editorial-paper",
    document: {
      title: "içe dönük biri için kişisel marka",
      axisTop: "akılda kalır",
      axisBottom: "kaydırılıp geçilir",
      axisLeft: "herkesin ağzından çıkar",
      axisRight: "senin imzan olur",
      cornerTopLeft: "işe yarar ama kimin yazdığı unutulur",
      cornerTopRight: "adı geçince bu akla gelir",
      cornerBottomLeft: "yazması kolay, geçmesi de",
      cornerBottomRight: "sana ait, güven zamanla oturur",
      highlightQuadrant: "BottomRight",
      sourceNote: "yerleşim anlatıma göre, ölçüm değil.",
      brandTag: "@uretirai",
      points: [
        {
          id: "km-1",
          title: "düşünce imzası",
          subtitle: "adını görünce durup okurlar",
          x: 46,
          y: 80,
        },
        {
          id: "km-2",
          title: "insanlara aldırdığın sonuç",
          subtitle: "gerçek sonuç her sözün önüne geçer",
          x: 24,
          y: 56,
        },
        {
          id: "km-3",
          title: "beş büyük fikri yüz açıdan anlatmak",
          subtitle: "o konu açılınca ilk sen akla gelirsin",
          x: 78,
          y: 48,
        },
        {
          id: "km-4",
          title: "neye karşı durduğun",
          subtitle: "net çizgisi olan ses unutulmaz",
          x: 74,
          y: 17,
        },
        {
          id: "km-5",
          title: "denenmiş paylaşım kurgusu",
          subtitle: "iyi fikir temiz yapıyla okunur",
          x: -58,
          y: 68,
        },
        {
          id: "km-6",
          title: "aynı fikri beş açıdan yazmak",
          subtitle: "örnek, liste, itiraz ve saha notu",
          x: -30,
          y: 38,
        },
        {
          id: "km-7",
          title: "kapak ve ilk cümle",
          subtitle: "gözü durdurur ama tek başına yetmez",
          x: -68,
          y: 16,
        },
        {
          id: "km-8",
          title: "logo, renk ve slogan",
          subtitle: "tek başına değil, hatırlatıcı olur",
          x: -68,
          y: -22,
        },
        {
          id: "km-9",
          title: "gündem dalgasına göre yazmak",
          subtitle: "herkes aynı gün aynı cümleyi kurar",
          x: -34,
          y: -46,
        },
        {
          id: "km-10",
          title: "hazır motivasyon sözleri",
          subtitle: "her yerde dönen sahipsiz cümleler",
          x: -64,
          y: -76,
        },
        {
          id: "km-11",
          title: "konu ağacı kurmak",
          subtitle: "üç ana başlık ve onların dalları",
          x: 28,
          y: -20,
        },
        {
          id: "km-12",
          title: "haftalık bülten ve uzun yazı",
          subtitle: "gerçek güveni asıl bu kurar",
          x: 74,
          y: -36,
        },
        {
          id: "km-13",
          title: "yüz göstermeden yazmak",
          subtitle: "içe dönük biri için temiz yazı yeter",
          x: 24,
          y: -56,
        },
        {
          id: "km-14",
          title: "işinin yanında büyüyen arşiv",
          subtitle: "tek işyerine bağlı kalmayan itibar",
          x: 68,
          y: -76,
        },
      ],
    },
  },
  {
    id: "yapay-zeka-icerikleri",
    label: "Yapay zekâ içerikleri",
    shortTag: "12 nokta",
    defaultTheme: "editorial-paper",
    document: {
      title: "yapay zekâ içerikleri: şov mu, kalıcı değer mi?",
      axisTop: "gerçek iş çözer",
      axisBottom: "gösterişte kalır",
      axisLeft: "herkes iki tıkla basar",
      axisRight: "emek ve bağlam ister",
      cornerTopLeft: "hızlı iş görür ama çabuk eskir",
      cornerTopRight: "kaydedilir, tekrar açılır",
      cornerBottomLeft: "gürültü üretir, güven aşındırır",
      cornerBottomRight: "niş ama kalıcı etki bırakır",
      highlightQuadrant: "TopRight",
      sourceNote: "yerleşim anlatıma göre, ölçüm değil.",
      brandTag: "@uretirai",
      points: [
        {
          id: "yz-1",
          title: "gerçek veriyle kurulan rehber",
          subtitle: "resmî sayı ve kaynakla doğrulanır",
          x: 42,
          y: 78,
        },
        {
          id: "yz-2",
          title: "tekrar kullanılabilir araç",
          subtitle: "okuyan kendi verisiyle dener",
          x: 76,
          y: 48,
        },
        {
          id: "yz-3",
          title: "saha deneyimiyle yazılan not",
          subtitle: "deneyip yanılanın sesini taşır",
          x: 34,
          y: 22,
        },
        {
          id: "yz-4",
          title: "hızlı özet listesi",
          subtitle: "ilk bakışta işe yarar, çabuk unutulur",
          x: -54,
          y: 66,
        },
        {
          id: "yz-5",
          title: "hazır şablon derlemesi",
          subtitle: "başlangıç verir, fark yaratmaz",
          x: -34,
          y: 34,
        },
        {
          id: "yz-6",
          title: "temel kavram kartı",
          subtitle: "yeni başlayana kapı aralar",
          x: -70,
          y: 18,
        },
        {
          id: "yz-7",
          title: "kopyala yapıştır liste seli",
          subtitle: "her hesapta aynı on madde döner",
          x: -64,
          y: -24,
        },
        {
          id: "yz-8",
          title: "abartılı başlık avı",
          subtitle: "tıklatır ama ikinci kez açılmaz",
          x: -34,
          y: -50,
        },
        {
          id: "yz-9",
          title: "kaynaksız uydurma istatistik",
          subtitle: "bir hata bütün güveni götürür",
          x: -66,
          y: -78,
        },
        {
          id: "yz-10",
          title: "uzun deneme günlüğü",
          subtitle: "az kişi okur, okuyan unutmaz",
          x: 32,
          y: -24,
        },
        {
          id: "yz-11",
          title: "açık kodlu küçük yardımcı",
          subtitle: "sessizce yayılır, yıllarca çalışır",
          x: 74,
          y: -48,
        },
        {
          id: "yz-12",
          title: "sektöre özel sözlük",
          subtitle: "yavaş büyür, kaynak kitap olur",
          x: 42,
          y: -76,
        },
      ],
    },
  },
  {
    id: "is-ve-girisim-kaldirac",
    label: "İş ve girişim kaldıracı",
    shortTag: "12 nokta",
    defaultTheme: "uretir-dark",
    document: {
      title: "iş ve girişim: zaman tuzağı mı, kalıcı kaldıraç mı?",
      axisTop: "sen uyurken de çalışır",
      axisBottom: "sen durunca durur",
      axisLeft: "kolay kopyalanır",
      axisRight: "zor taklit edilir",
      cornerTopLeft: "hızlı gelir ama rekabet serttir",
      cornerTopRight: "bileşik büyüyen asıl kaldıraç",
      cornerBottomLeft: "günü kurtarır, yorar",
      cornerBottomRight: "ustalık ister, zamanla ölçeklenir",
      highlightQuadrant: "TopRight",
      sourceNote: "yerleşim anlatıma göre, ölçüm değil.",
      brandTag: "@uretirai",
      points: [
        {
          id: "ig-1",
          title: "sorun çözen sade yazılım",
          subtitle: "bir kez kurulur, bin kişi kullanır",
          x: 46,
          y: 78,
        },
        {
          id: "ig-2",
          title: "güvene dayalı marka ağı",
          subtitle: "müşteri seni kendisi çağırır",
          x: 78,
          y: 48,
        },
        {
          id: "ig-3",
          title: "tekrarlanabilir üretim düzeni",
          subtitle: "kişiye değil sisteme bağlı çalışır",
          x: 34,
          y: 22,
        },
        {
          id: "ig-4",
          title: "hazır paket şablon satışı",
          subtitle: "ilk gelir hızlı, taklit eden çok",
          x: -56,
          y: 66,
        },
        {
          id: "ig-5",
          title: "düşük marjlı al sat",
          subtitle: "fiyat savaşına hemen girer",
          x: -36,
          y: 34,
        },
        {
          id: "ig-6",
          title: "tek seferlik reklam trafiği",
          subtitle: "bütçe bitince akış kesilir",
          x: -70,
          y: 16,
        },
        {
          id: "ig-7",
          title: "kapsamsız ucuz iş almak",
          subtitle: "saatleri yer, büyüme bırakmaz",
          x: -64,
          y: -24,
        },
        {
          id: "ig-8",
          title: "sürekli toplantı ve rapor",
          subtitle: "meşgul gösterir, çıktı üretmez",
          x: -34,
          y: -50,
        },
        {
          id: "ig-9",
          title: "son dakika yangın söndürmek",
          subtitle: "plan olmayınca her gün kriz olur",
          x: -66,
          y: -78,
        },
        {
          id: "ig-10",
          title: "butik uzmanlık danışmanlığı",
          subtitle: "değerli iş ama saate bağlı",
          x: 34,
          y: -24,
        },
        {
          id: "ig-11",
          title: "özel tasarım tekil üretim",
          subtitle: "kalitesi yüksek, devri zor",
          x: 74,
          y: -48,
        },
        {
          id: "ig-12",
          title: "ekip içi usta çırak aktarımı",
          subtitle: "yavaş büyür, kültürü sağlam kurar",
          x: 42,
          y: -76,
        },
      ],
    },
  },
  {
    id: "aile-ve-hayat-hatira",
    label: "Aile ve 100 yıllık hatıra",
    shortTag: "12 nokta",
    defaultTheme: "monochrome-print",
    document: {
      title: "aile ve hayat: anlık haz mı, 100 yıllık hatıra mı?",
      axisTop: "yıllar geçse de kalır",
      axisBottom: "ertesi gün unutulur",
      axisLeft: "tek başına tüketilir",
      axisRight: "aileyle paylaşılır",
      cornerTopLeft: "kişisel iz bırakır",
      cornerTopRight: "torunlara kalan asıl miras",
      cornerBottomLeft: "zamanı sessizce eritir",
      cornerBottomRight: "o an güzel, sonrası uçar",
      highlightQuadrant: "TopRight",
      sourceNote: "yerleşim anlatıma göre, ölçüm değil.",
      brandTag: "@uretirai",
      points: [
        {
          id: "ah-1",
          title: "büyüklerin gerçek ses kaydı",
          subtitle: "yıllar sonra bile odada yankılanır",
          x: 44,
          y: 78,
        },
        {
          id: "ah-2",
          title: "aile sofrası ve bayram sabahı",
          subtitle: "çocukların ilk hatırladığı sahne",
          x: 76,
          y: 48,
        },
        {
          id: "ah-3",
          title: "ilk araba ve yadigâr hikâyesi",
          subtitle: "eşyayı müzeye çeviren şey anısıdır",
          x: 34,
          y: 22,
        },
        {
          id: "ah-4",
          title: "elle yazılmış günlük",
          subtitle: "kendinle dürüst kaldığın sessiz kayıt",
          x: -54,
          y: 66,
        },
        {
          id: "ah-5",
          title: "bitirdiğin zor bir zanaat",
          subtitle: "eline bakınca emeğini görürsün",
          x: -36,
          y: 34,
        },
        {
          id: "ah-6",
          title: "fotoğraf arkasına tarih düşmek",
          subtitle: "bir satır not elli yıl sonra konuşur",
          x: -70,
          y: 16,
        },
        {
          id: "ah-7",
          title: "gece yarısı sonsuz akış",
          subtitle: "iki saat geçer, tek kare kalmaz",
          x: -64,
          y: -24,
        },
        {
          id: "ah-8",
          title: "plansız anlık alışveriş",
          subtitle: "paketi açınca hevesi söner",
          x: -34,
          y: -50,
        },
        {
          id: "ah-9",
          title: "telefon başında geçen akşam",
          subtitle: "aynı odada ayrı dünyalarda kalmak",
          x: -66,
          y: -78,
        },
        {
          id: "ah-10",
          title: "ekran başında toplu izleme",
          subtitle: "hoş vakit ama sohbet açmaz",
          x: 32,
          y: -24,
        },
        {
          id: "ah-11",
          title: "hızlı tatil fotoğrafı yarışı",
          subtitle: "anı yaşamak yerine poz aramak",
          x: 74,
          y: -48,
        },
        {
          id: "ah-12",
          title: "kalabalık hafta sonu turu",
          subtitle: "yorgunluk bırakır, hikâye bırakmaz",
          x: 42,
          y: -76,
        },
      ],
    },
  },
];

export function clampCoord(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(-100, Math.min(100, Math.round(value)));
}

export function clonePresetDocument(preset: MatrixPreset): MatrixDocument {
  return {
    ...preset.document,
    points: preset.document.points.map((pt) => ({ ...pt })),
  };
}

export function serializeForDesktop(doc: MatrixDocument): DesktopExportMatrixJson {
  return {
    title: doc.title.trim(),
    axisTop: doc.axisTop.trim(),
    axisBottom: doc.axisBottom.trim(),
    axisLeft: doc.axisLeft.trim(),
    axisRight: doc.axisRight.trim(),
    cornerTopLeft: doc.cornerTopLeft.trim(),
    cornerTopRight: doc.cornerTopRight.trim(),
    cornerBottomLeft: doc.cornerBottomLeft.trim(),
    cornerBottomRight: doc.cornerBottomRight.trim(),
    highlightQuadrant: doc.highlightQuadrant,
    sourceNote: doc.sourceNote.trim(),
    brandTag: doc.brandTag.trim(),
    points: doc.points.map((pt) => ({
      title: pt.title.trim(),
      subtitle: pt.subtitle.trim(),
      x: clampCoord(pt.x),
      y: clampCoord(pt.y),
    })),
  };
}

const VALID_QUADRANTS = new Set<HighlightQuadrant>([
  "TopLeft",
  "TopRight",
  "BottomLeft",
  "BottomRight",
  "None",
]);

export function parseMatrixJson(raw: string): { doc?: MatrixDocument; error?: string } {
  try {
    const parsed = JSON.parse(raw) as Partial<DesktopExportMatrixJson>;
    if (!parsed || typeof parsed !== "object") {
      return { error: "Geçerli bir JSON nesnesi bulunamadı." };
    }
    if (!Array.isArray(parsed.points)) {
      return { error: "JSON içinde points dizisi eksik." };
    }
    const quadrant: HighlightQuadrant = VALID_QUADRANTS.has(parsed.highlightQuadrant as HighlightQuadrant)
      ? (parsed.highlightQuadrant as HighlightQuadrant)
      : "BottomRight";

    const points: MatrixPoint[] = parsed.points
      .filter((item) => item && typeof item === "object")
      .slice(0, 32)
      .map((item, idx) => ({
        id: `imp-${idx + 1}-${Date.now()}`,
        title: typeof item.title === "string" && item.title.trim() ? item.title.trim() : `nokta ${idx + 1}`,
        subtitle: typeof item.subtitle === "string" ? item.subtitle.trim() : "",
        x: clampCoord(typeof item.x === "number" ? item.x : Number(item.x ?? 0)),
        y: clampCoord(typeof item.y === "number" ? item.y : Number(item.y ?? 0)),
      }));

    return {
      doc: {
        title: typeof parsed.title === "string" ? parsed.title : "yeni 2×2 matris",
        axisTop: typeof parsed.axisTop === "string" ? parsed.axisTop : "yüksek etki",
        axisBottom: typeof parsed.axisBottom === "string" ? parsed.axisBottom : "düşük etki",
        axisLeft: typeof parsed.axisLeft === "string" ? parsed.axisLeft : "sıradan",
        axisRight: typeof parsed.axisRight === "string" ? parsed.axisRight : "özgün",
        cornerTopLeft: typeof parsed.cornerTopLeft === "string" ? parsed.cornerTopLeft : "",
        cornerTopRight: typeof parsed.cornerTopRight === "string" ? parsed.cornerTopRight : "",
        cornerBottomLeft: typeof parsed.cornerBottomLeft === "string" ? parsed.cornerBottomLeft : "",
        cornerBottomRight: typeof parsed.cornerBottomRight === "string" ? parsed.cornerBottomRight : "",
        highlightQuadrant: quadrant,
        sourceNote:
          typeof parsed.sourceNote === "string"
            ? parsed.sourceNote
            : "yerleşim anlatıma göre, ölçüm değil.",
        brandTag: typeof parsed.brandTag === "string" ? parsed.brandTag : "@uretirai",
        points,
      },
    };
  } catch {
    return { error: "JSON ayrıştırılamadı. Dosya biçimini kontrol edin." };
  }
}

export function slugifyFilename(title: string): string {
  const trMap: Record<string, string> = {
    ç: "c",
    ğ: "g",
    ı: "i",
    İ: "i",
    ö: "o",
    ş: "s",
    ü: "u",
    Ç: "c",
    Ğ: "g",
    Ö: "o",
    Ş: "s",
    Ü: "u",
  };
  const ascii = title.replace(/[çğıİöşüÇĞÖŞÜ]/g, (ch) => trMap[ch] ?? ch);
  const slug = ascii
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return slug || "matris";
}
