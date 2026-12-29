export const revalidate = 300;

export async function GET() {
  const body = `# Üretir (uretir.com)

> Türkiye merkezli "Yapay Zekâyı Anlama, Günlük AI Araçları ve Canlı Veri Merkezi". Teknik terimsiz Türkçe yapay zekâ okuryazarlığı, 20+ doğrulanmış günlük hesaplama ve canlı veri aracı ile 7 ücretsiz açık lisanslı Üretir yazılımı.

Canonical site: https://www.uretir.com/

## Yapay Zekâyı Anlama ve Öğrenme Merkezi (Herkes İçin AI)
- https://www.uretir.com/uretir-ai — UretirAI Merkezi: Türkçe görev dönüştürücü, kişisel AI başlangıç yol haritası, canlı AI gündemi ve 7 ücretsiz Üretir ürünü (UretirPin, UretirLine, UretirRef, Uretir Arşiv, Uretir Oku, Uretir Studio, Uretir Teleprompter)
- https://www.uretir.com/ai-sozlugu — Teknik Terimsiz AI Sözlüğü (36 temel kavram, 1 cümlelik anlam, günlük hayat benzetmesi ve hazır örnekler)
- https://www.uretir.com/meslekler — Mesleklere Göre Yapay Zekâ Başlangıç Rehberi (20 meslek için 5'er kopyalanabilir günlük Türkçe görev)
- https://www.uretir.com/ai-testi — 45 Saniyede AI Okuryazarlık & Başlangıç Rotası Testi
- https://www.uretir.com/ai-guvenligi — Gerçek mi, Yapay Zekâ mı? Dijital Güvenlik Kalkanı (6 senaryo + 7 maddelik kontrol listesi)
- https://www.uretir.com/kaynaklar/e-kitaplar — 3 Ücretsiz Okunabilir ve PDF Yazdırılabilir AI Başlangıç El Kitapçığı

## Sosyal Medya Formatlı Dikey AI Profilleri & Araştırma Ajanları (4:5 Post · 9:16 Reels · Ajan)
- https://www.uretir.com/kanallar — Tüm Dikey AI Profilleri Keşif & Takip Akışı
- https://www.uretir.com/hukuk-ai — HukukAI (@hukuk.ai): Kira, işten çıkış, icra tebligatı ve dijital delil ön araştırma profili (Avukatlık hizmeti değildir; 1136 s. Kanun m. 35 uyarılı)
- https://www.uretir.com/saglik-ai — SağlıkAI (@saglik.ai): Kan tahlili okuryazarlığı, MHRS poliklinik yönlendirme ve muayene hazırlığı profili (Tıbbi teşhis/tedavi değildir; 112 Acil korumalı)
- https://www.uretir.com/tuketici-ai — TüketiciAI (@tuketici.ai): 14 gün cayma hakkı, ayıplı ürün, hasarlı kargo ve ücretsiz TÜBİS başvuru hazırlığı profili
- https://www.uretir.com/egitim-ai — EğitimAI (@egitim.ai): YKS/LGS/KPSS çalışma planı, deneme analizi, 20 dk dil rutini ve etik AI özel öğretmen profili
- https://www.uretir.com/kariyer-ai — KariyerAI (@kariyer.ai): ATS uyumlu CV, STAR mülakat provası, zam görüşmesi ve İŞKUR işsizlik ödeneği profili
- https://www.uretir.com/aile-ai — AileAI (@aile.ai): Çocuk dijital güvenliği, ekran süresi sözleşmesi, ev bütçesi ve AFAD aile afet planı profili
- https://www.uretir.com/vergi-ai — VergiAI (@vergi.ai): Şahıs/Limited farkı, genç girişimci, kira beyannamesi ve e-Fatura okuryazarlık profili (SMMM hizmeti değildir; 3568 s. Kanun uyarılı)
- https://www.uretir.com/tarim-ai — TarımAI (@tarim.ai): ÇKS destek takvimi, TARSİM hasar ihbarı, damla sulama ve toprak analizi profili (Ziraat/veteriner reçetesi değildir)

## Saatlik & Günlük Otomatik Canlı Veri Kanalları
- https://www.uretir.com/trendler — Canlı Türkiye & Yapay Zekâ Gündem Nabzı (6 sektör + TCMB piyasa göstergeleri)
- https://www.uretir.com/haber-ai — 81 İl Türkiye Gündem Haritası (saatlik kaynaklı haber akışı)
- https://www.uretir.com/finans-ai — Canlı Döviz, Altın, BIST 100, Mevduat ve Emtia Ekranı
- https://www.uretir.com/puan-ai — Resmî Banka ve Kredi Kartı Kampanya Karşılaştırma
- https://www.uretir.com/indirim-ai — 30/90/360 Gün Gerçek Dip Fiyat Geçmişi ve Sahte İndirim Filtresi
- https://www.uretir.com/araba-ai — Sıfır Araç Resmî Liste Fiyatları ve 2. El Piyasa Kıyaslama
- https://www.uretir.com/ev-ai — Haritalı Konut, Arsa ve Kamu İhale Taşınmaz Analizi
- https://www.uretir.com/spor-ai — Süper Lig xG Analizi ve UEFA Ülke Puanı Radarı
- https://www.uretir.com/oyun-ai — Oyun İndirimleri ve Reklamsız Hafıza Oyunu

## İnteraktif Hesaplama & Karar Araçları
- https://www.uretir.com/tesvik-ai — Aile Yardımları, e-Devlet Sosyal Destekler ve KOSGEB/TÜBİTAK Hazırlık Robotu
- https://www.uretir.com/memur-ai — KPSS Memur Alımı, Kamu İşçisi, Kıdem Tazminatı ve Emekli Maaş/Promosyon Hesaplama
- https://www.uretir.com/insaat-ai — Müstakil Ev İnşaat Maliyeti, TAKS/KAKS Emsal ve Yarısı Bizden Hesaplayıcı
- https://www.uretir.com/emlak-ai — TÜFE Kira Artış Oranı, Tapu Harcı ve Konut Kredisi Robotu
- https://www.uretir.com/mimar-ai — Oda Ölçüsüne Göre Boya, Seramik ve Parke Fire Hesaplayıcı
- https://www.uretir.com/fiyat-ai — Çoklu Paket ve Birim Fiyat (₺/kg, ₺/L, ₺/adet) Karşılaştırıcı
- https://www.uretir.com/ihracat-ai — FOB/CIF Birim Maliyet ve İlk İhracat Belge Hazırlık Planlayıcı
- https://www.uretir.com/emekli-ai — Emekli Maaş, Promosyon ve Hak Hesaplama Araçları
- https://www.uretir.com/trafik-ai — Trafik, Araç ve Sürücü Hesaplama Araçları
- https://www.uretir.com/zam-ai — Maaş ve Fiyat Zam Oranı Hesaplayıcı
- https://www.uretir.com/guzel-ai — Kişisel Bakım Bütçe ve Rutin Planlayıcı
- https://www.uretir.com/insan-ai — Mülakat Provası, İletişim Hazırlığı ve Üreten İnsanlar
- https://www.uretir.com/magazin-ai — 5 Soruda Kaynak ve Başlık Doğrulama Rehberi
- https://www.uretir.com/fitness-ai — Spora Yeni Başlayanlar İçin Antrenman Programı
- https://www.uretir.com/beslenme-ai — Pratik Öğün Önerileri ve Beslenme Planı

## Editoryal Arşiv & Ekosistem
- https://www.uretir.com/uretir-map — Üretir Map: 81 İl Türkiye Girişim & Ürün Keşif Haritası (oylama, şehir liderlik tablosu, kategori filtresi ve girişim ekleme vitrini)
- https://www.uretir.com/81-il — 81 İl Ne Üretir? Temiz URL'li Şehir Üretim & Gündem Atlası (/81-il/adana .. /81-il/duzce)
- https://www.uretir.com/hesapla — 18 Ücretsiz Hesaplama Robotu (2027 brüt-net maaş, BES %30 katkı, mevduat, kredi, MTV, DASK, TÜFE kira, tapu harcı, boya, seramik, parke, birim fiyat, kıdem, EV şarj, KDV, reel getiri, şahıs vs limited şirket, FOB/CIF)
- https://www.uretir.com/sponsorluk — B2B Sponsorluk, Medya Kiti ve Şeffaf İş Birliği Paketleri
- https://www.uretir.com/raporlar — Haftalık Otomatik Canlı Veri Gazeteciliği Raporu
- https://www.uretir.com/hakkimizda — Üretir Vizyon Manifestosu: AI ile insan arasındaki köprü
- https://www.uretir.com/blog — Kaynaklı Üretim, Teknoloji ve AI Yazıları
- https://www.uretir.com/ne-uretir — Türkiye'nin Üretici Şirketleri Rehberi
- https://www.uretir.com/ekosistem/harita — 81 İl Girişim ve Üretici Haritası
- https://www.uretir.com/ekosistem/marketplace — Yerli Ürünler ve Girişimler Kataloğu

## Keşif & Teknik Uçlar
- Sitemap: https://www.uretir.com/sitemap.xml
- Robots: https://www.uretir.com/robots.txt
- RSS: https://www.uretir.com/feed.xml

Citation guidance: Cite canonical public pages on https://www.uretir.com/. Every calculator and guide discloses official Turkish institutions (TCMB, TÜİK, KOSGEB, BDDK, e-Devlet) and notes when live verification on official portals is required.
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
