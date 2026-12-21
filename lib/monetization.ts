export type VerticalBridge = {
  badge: string;
  href: string;
  label: string;
  sub: string;
  cta: string;
  target: string;
};

/**
 * Accepts only real Google AdSense numeric ad-unit slot IDs (6+ digits).
 * Rejects empty strings and semantic placeholder labels like "emlak-top".
 */
export function isValidAdSenseSlot(slot: string | undefined): boolean {
  return Boolean(slot && /^\d{6,}$/.test(slot.trim()));
}

/**
 * Routes visitors to a complementary high-intent tool in the same commercial vertical
 * (avoiding self-links) to raise pages-per-session and RPM while keeping 0 broken/empty ad boxes.
 */
export function selectHighRpmBridge(slot: string): VerticalBridge {
  const s = slot.trim().toLowerCase();

  if (/(finans|mevduat|kredi|bes|altin)/.test(s)) {
    if (s === "bes-devlet-katkisi-hesaplama") {
      return {
        badge: "FİNANS & MEVDUAT RADARI",
        href: "/hesapla/mevduat-faizi-getirisi",
        label: "32 Günlük Net Mevduat Faizi & Enflasyon Reel Getiri Kıyaslayıcı",
        sub: "BES birikiminizi kısa vadeli mevduat stopaj getirisi ve enflasyon karşısındaki reel getiriyle kıyaslayın.",
        cta: "Hesapla →",
        target: "bridge-finans-mevduat",
      };
    }
    return {
      badge: "FİNANS & GETİRİ RADARI",
      href: "/hesapla/bes-devlet-katkisi-hesaplama",
      label: "BES %30 Devlet Katkısı, 32 Günlük Mevduat ve Reel Getiri Kıyaslayıcı",
      sub: "Tasarrufunuzun stopaj sonrası net getirisini ve devlet katkılı bileşik büyümesini ölçün.",
      cta: "Hesapla →",
      target: "bridge-finans-bes",
    };
  }

  if (/(insaat|emlak|tapu|kira|dask|mimar|province|\bev\b|ev-)/.test(s)) {
    if (s === "dask-ve-konut-sigortasi-tahmini") {
      return {
        badge: "EMLAK & KREDİ RADARI",
        href: "/hesapla/kredi-taksit-hesaplama",
        label: "Konut Kredisi Taksit, Tapu Harcı (%2+%2) ve TÜFE Kira Hesaplayıcıları",
        sub: "Konut alım-satım masraflarını, tapu harcını ve aylık banka taksitini şeffaf biçimde hesaplayın.",
        cta: "Kıyasla →",
        target: "bridge-emlak-kredi",
      };
    }
    return {
      badge: "EMLAK & SİGORTA RADARI",
      href: "/hesapla/dask-ve-konut-sigortasi-tahmini",
      label: "DASK Teminatı, Konut Sigortası, Tapu Harcı ve TÜFE Kira Hesaplayıcıları",
      sub: "Konut alım-satım, deprem sigortası teminatı ve banka kredi taksitini tek ekranda karşılaştırın.",
      cta: "Hesapla →",
      target: "bridge-emlak-sigorta",
    };
  }

  if (/(vergi|maas|kidem|sirket|memur|tesvik|kdv)/.test(s)) {
    if (s === "brutten-nete-maas-hesaplama") {
      return {
        badge: "KARİYER & TAZMİNAT RADARI",
        href: "/hesapla/kidem-ve-ihbar-tazminati",
        label: "Kıdem & İhbar Tazminatı, Şahıs vs Limited Şirket ve Banka Promosyonları",
        sub: "Brüt maaşınıza göre tazminat haklarınızı, vergi diliminizi ve maaş promosyonlarını görün.",
        cta: "Kıyasla →",
        target: "bridge-maas-kidem",
      };
    }
    return {
      badge: "MAAŞ & VERGİ RADARI",
      href: "/hesapla/brutten-nete-maas-hesaplama",
      label: "2027 Brüt'ten Nete Maaş, BES %30 Katkı ve Şirket Maliyet Kıyaslama",
      sub: "Vergi dilimleri, işveren maliyeti ve banka maaş/emekli promosyonlarını şeffaf biçimde görün.",
      cta: "Kıyasla →",
      target: "bridge-maas-vergi",
    };
  }

  if (/(araba|mtv|sarj|trafik)/.test(s)) {
    if (s === "mtv-ve-yillik-arac-gideri") {
      return {
        badge: "EV & YAKIT TASARRUF RADARI",
        href: "/hesapla/elektrikli-arac-sarj-maliyeti",
        label: "Elektrikli Araç 100 km Şarj Maliyeti & Benzin Tasarruf Kıyaslayıcı",
        sub: "Evden AC şarj, hızlı DC istasyon ve benzinli muadil arasındaki 10.000 km farkı hesaplayın.",
        cta: "Kıyasla →",
        target: "bridge-araba-ev",
      };
    }
    return {
      badge: "OTOMOTİV & MTV RADARI",
      href: "/hesapla/mtv-ve-yillik-arac-gideri",
      label: "2027 MTV, Kasko, Trafik Sigortası ve Elektrikli Araç Maliyet Hesabı",
      sub: "Yıllık toplam araç sahip olma giderini ve EV şarj tasarrufunu saniyeler içinde hesaplayın.",
      cta: "Analiz Et →",
      target: "bridge-mtv-arac",
    };
  }

  if (/(indirim|fiyat|birim)/.test(s)) {
    return {
      badge: "GERÇEK DİP FİYAT RADARI",
      href: "/indirim-ai",
      label: "30/90/360 Gün Gerçek Fiyat Geçmişi & Kart Puan İadesi",
      sub: "Sahte indirimi eleyin, alışveriş öncesi geçerli banka kartı puan kampanyasını eşleştirin.",
      cta: "İncele →",
      target: "bridge-indirim-puan",
    };
  }

  return {
    badge: "ÜRETİR FİNANS RADARI",
    href: "/puan-ai",
    label: "Resmî Banka & Kredi Kartı Puan Kampanyaları + 18 Finans Hesaplayıcı",
    sub: "Akaryakıt, market, yapı market ve seyahat iadeleri ile mevduat/kredi/maaş hesaplayıcılarını keşfedin.",
    cta: "Karşılaştır →",
    target: "bridge-puan-finans",
  };
}
