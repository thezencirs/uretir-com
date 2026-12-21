export type ProfessionGuide = {
  slug: string;
  title: string;
  shortTitle: string;
  sector: string;
  shortAnswer: string;
  weeklyHoursSaved: { min: number; max: number };
  beginnerTip: string;
  readyTasks: Array<{ title: string; scenario: string; taskText: string; timeSavedMinutes: number }>;
  threeMistakes: string[];
  recommendedTools: Array<{ label: string; href: string; reason: string }>;
  faq: Array<{ question: string; answer: string }>;
  updatedAt: string;
};

export const PROFESSION_GUIDES: ProfessionGuide[] = [
  {
    "slug": "ogretmen",
    "title": "Öğretmenler İçin Yapay Zekâ",
    "shortTitle": "Öğretmenler",
    "sector": "Eğitim",
    "shortAnswer": "Ders hazırlığında aynı konuyu farklı seviyelerde anlatabilir, kısa ölçme soruları hazırlayabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "İlk taslağı sınıfta en sık duyduğun soruyla başlat.",
    "readyTasks": [
      {
        "title": "Kesir dersi",
        "scenario": "Kesir dersi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Beşinci sınıfa yarım ve çeyreği bir simitle anlatan on dakikalık etkinlik yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Ders sonu",
        "scenario": "Ders sonu için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Su döngüsü için üç kısa soru hazırla, cevapları ayrı ver.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Veli buluşması",
        "scenario": "Veli buluşması için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Cuma 15’teki veli görüşmesine sıcak bir davet yaz, sınıf bilgisini boş bırak.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Okuma saati",
        "scenario": "Okuma saati için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Sekiz yaş için dayanışma üzerine 90 kelimelik öykü ve iki soru yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Proje sunumu",
        "scenario": "Proje sunumu için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Grup sunumunu açıklık, kaynak ve iş bölümü açısından değerlendiren üç seviyeli tablo yap.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Öğrenci adı girmek",
      "Çözümleri sınamamak",
      "Yaş düzeyini atlamak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Kesir dersi için ilk denemeyi yapmak"
      },
      {
        "label": "İnsanAI",
        "href": "/insan-ai",
        "reason": "Sınıfta iletişim fikirleri"
      }
    ],
    "faq": [
      {
        "question": "Soru zor gelirse?",
        "answer": "Önce tek işlemli bir sürüm iste."
      },
      {
        "question": "Ödevi nasıl kontrol ederim?",
        "answer": "Her kazanım için bir ölçüt yaz."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "esnaf-ve-kobi",
    "title": "Esnaf ve KOBİ Sahipleri İçin Yapay Zekâ",
    "shortTitle": "Esnaf ve KOBİ Sahipleri",
    "sector": "Ticaret",
    "shortAnswer": "Siparişleri toparlayabilir, müşteriye kısa cevaplar yazabilir ve eksik stokları ayırabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Bir günlük temsili satışla başla.",
    "readyTasks": [
      {
        "title": "Stok sayımı",
        "scenario": "12 bardaktan 8 sattım, rafta en az 6 olmalı.",
        "taskText": "12 bardaktan 8 sattım, rafta en az 6 olmalı. Eksik adedi hesapla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Vitrin",
        "scenario": "Vitrin için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Mahalle kırtasiyem için okul açılışına uygun üç kısa vitrin yazısı öner.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Geciken sipariş",
        "scenario": "Geciken sipariş için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Kargosu bir gün geciken müşteriye yeni tarih uydurmadan özür mesajı yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Tedarik",
        "scenario": "Tedarik için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "50 bez çanta için baskı, teslim ve taşıma ücretini soran teklif talebi yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Kapanış",
        "scenario": "Kapanış için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Kasa, raf ve ertesi gün siparişleri için akşam kapanış listesi hazırla.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Maliyet atlamak",
      "İzinsiz müşteri verisi girmek",
      "Stokta olmayanı vaat etmek"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Stok sayımı için ilk denemeyi yapmak"
      },
      {
        "label": "FiyatAI",
        "href": "/fiyat-ai",
        "reason": "Ürün fiyatlarını takip etmek"
      }
    ],
    "faq": [
      {
        "question": "Fiyatı kim belirler?",
        "answer": "Masrafları kontrol edip son fiyatı sen koy."
      },
      {
        "question": "Küçük dükkânda nereden başlayayım?",
        "answer": "En sık gelen soruya iki cevap hazırla."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "mimar-ve-ic-mimar",
    "title": "Mimar ve İç Mimarlar İçin Yapay Zekâ",
    "shortTitle": "Mimar ve İç Mimarlar",
    "sector": "Tasarım",
    "shortAnswer": "İlk görüşmeden malzeme seçimine kadar müşteri beklentilerini düzenleyip alternatifleri anlaşılır biçimde sunabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Ölçülmemiş yerleri taslakta işaretle.",
    "readyTasks": [
      {
        "title": "Keşif",
        "scenario": "Keşif için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Küçük bir mutfağın ilk keşfinde ölçülecek yerleri sırala.",
        "timeSavedMinutes": 10
      },
      {
        "title": "İhtiyaçlar",
        "scenario": "İhtiyaçlar için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Evden çalışan iki kişilik aileye çalışma köşesi için yedi soru hazırla.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Malzeme",
        "scenario": "Malzeme için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Mutfak zemini için seramik ve doğal taşı bakım açısından karşılaştır.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Sunum",
        "scenario": "Sunum için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Açık meşe ve krem tonlu salon fikrini müşteriye üç sade cümleyle anlat.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Revizyon",
        "scenario": "Depo büyüsün, antre aydınlansın, bütçe aynı kalsın.",
        "taskText": "Depo büyüsün, antre aydınlansın, bütçe aynı kalsın. Talepleri ve açık soruları ayır.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Ölçü tahmin etmek",
      "Taslağı uygulama projesi saymak",
      "Müşteri adresini paylaşmak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Keşif için ilk denemeyi yapmak"
      },
      {
        "label": "MimarAI",
        "href": "/mimar-ai",
        "reason": "Mekân fikirlerini araştırmak"
      }
    ],
    "faq": [
      {
        "question": "Görseli nasıl sunayım?",
        "answer": "Temsili olduğunu yazıp kesinleşen seçimleri ayır."
      },
      {
        "question": "Ölçü eksikse?",
        "answer": "Yerinde kontrol listesine ekle."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "muhasebeci",
    "title": "Muhasebeci ve Mali Müşavirler İçin Yapay Zekâ",
    "shortTitle": "Muhasebeci ve Mali Müşavirler",
    "sector": "Finans",
    "shortAnswer": "Evrak takibi, eksik belge hatırlatmaları ve ön kontroller için düzenli taslaklar çıkarabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Gerçek defter yerine örnek satırlarla dene.",
    "readyTasks": [
      {
        "title": "Ay sonu",
        "scenario": "Ay sonu için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Alış, satış ve banka belgeleri için teslim durumu çizelgesi hazırla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Eksik evrak",
        "scenario": "Eksik evrak için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Kasım ayı gider belgelerini isteyen nazik bir hatırlatma yaz.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Çift kayıt",
        "scenario": "Çift kayıt için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "A12 450 TL, B03 300 TL, A12 450 TL satırlarında olası tekrarları silmeden göster.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Mutabakat",
        "scenario": "Mutabakat için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "İki cari hesap listesini karşılaştırmadan önce alan adlarını eşleştirme planı çıkar.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Ofis eğitimi",
        "scenario": "Ofis eğitimi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Yeni çalışana fişleri tarih ve belge türüne göre dosyalamayı beş adımda anlat.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Vergi numarası girmek",
      "Eski oranı kullanmak",
      "Toplamı kontrol etmemek"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Ay sonu için ilk denemeyi yapmak"
      },
      {
        "label": "FinansAI",
        "href": "/finans-ai",
        "reason": "Ekonomi gündemini izlemek"
      }
    ],
    "faq": [
      {
        "question": "Mevzuatı nereden teyit ederim?",
        "answer": "Güncel resmî metne bak."
      },
      {
        "question": "Hatalı satırı sileyim mi?",
        "answer": "Önce asıl belgeyle karşılaştır."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "emlak-danismani",
    "title": "Emlak Danışmanları İçin Yapay Zekâ",
    "shortTitle": "Emlak Danışmanları",
    "sector": "Gayrimenkul",
    "shortAnswer": "İlan bilgilerini düzenleyip ev gezisinde yanıt bekleyen soruları listeleyebilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Yalnızca yerinde gördüğün özellikleri yaz.",
    "readyTasks": [
      {
        "title": "İlan",
        "scenario": "İlan için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Ankara’da 2+1, net 80 metrekare, balkonlu daire için yalnızca bu bilgilerle ilan yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Ev gezisi",
        "scenario": "Ev gezisi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Kiracının ev gezisinde ısınma ve bakım hakkında soracağı altı soru hazırla.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Karşılaştırma",
        "scenario": "A evi 90 metrekare asansörsüz, B evi 75 metrekare asansörlü.",
        "taskText": "A evi 90 metrekare asansörsüz, B evi 75 metrekare asansörlü. Farkları tabloya koy.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Randevu",
        "scenario": "Randevu için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Cumartesi 11 veya 14 için daire gösterim saati soran mesaj yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Portföy",
        "scenario": "Portföy için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Konut portföyü için son teyit tarihi de olan boş takip tablosu hazırla.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Brüt alanı net yazmak",
      "Getiri garantisi vermek",
      "Açık adres yayımlamak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "İlan için ilk denemeyi yapmak"
      },
      {
        "label": "EmlakAI",
        "href": "/emlak-ai",
        "reason": "Konut gündemini takip etmek"
      }
    ],
    "faq": [
      {
        "question": "Eksik aidat ne olur?",
        "answer": "Teyit beklediğini belirt."
      },
      {
        "question": "Fotoğrafı düzenleyeyim mi?",
        "answer": "Kusurları gizleme ve temsili görüntüleri etiketle."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "avukat",
    "title": "Avukatlar ve Hukuk Ofisleri İçin Yapay Zekâ",
    "shortTitle": "Avukatlar ve Hukuk Ofisleri",
    "sector": "Hukuk",
    "shortAnswer": "Olayları tarih sırasına koyabilir, görüşme sorularını hazırlayabilir ve yazı dilini sadeleştirebilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Kurgusal olayla başlayıp her atfı asıl metninde ara.",
    "readyTasks": [
      {
        "title": "Kronoloji",
        "scenario": "Teslim 8 Mayıs, sipariş 2 Mayıs, itiraz 10 Mayıs.",
        "taskText": "Teslim 8 Mayıs, sipariş 2 Mayıs, itiraz 10 Mayıs. Olayları yorum eklemeden sırala.",
        "timeSavedMinutes": 10
      },
      {
        "title": "İlk görüşme",
        "scenario": "İlk görüşme için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Kurgusal bir teslimat uyuşmazlığında olayları netleştiren sekiz tarafsız soru yaz.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Belge dizini",
        "scenario": "Belge dizini için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Dosya ekleri için belge, tarih, kaynak ve sayfa alanlı boş dizin hazırla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Sade anlatım",
        "scenario": "Sade anlatım için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "“Evrakın tarafımıza iletilmesi rica olunur” cümlesini gündelik Türkçeyle yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Atıf kontrolü",
        "scenario": "Atıf kontrolü için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Bir karar alıntısını asıl metinle karşılaştırmak için kontrol listesi hazırla.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Dosya sırrını paylaşmak",
      "Karar numarasına güvenmek",
      "Süre hesabını devretmek"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Kronoloji için ilk denemeyi yapmak"
      },
      {
        "label": "HaberAI",
        "href": "/haber-ai",
        "reason": "Gündemdeki gelişmeleri izlemek"
      }
    ],
    "faq": [
      {
        "question": "Karar özeti yeter mi?",
        "answer": "İlgili gerekçeyi tam metinden oku."
      },
      {
        "question": "Danışana gönderebilir miyim?",
        "answer": "Önce sorumlu avukat incelemeli."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "ogrenci",
    "title": "Lise ve Üniversite Öğrencileri İçin Yapay Zekâ",
    "shortTitle": "Lise ve Üniversite Öğrencileri",
    "sector": "Eğitim",
    "shortAnswer": "Kendi yanıtını sınayabilir, çalışma saatlerini bölebilir ve anlamadığın noktaya ipucu alabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "İlk denemeyi kendin yap.",
    "readyTasks": [
      {
        "title": "Tekrar",
        "scenario": "Tekrar için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Üç akşam yirmişer dakika ile hücre konusunu tekrar etmem için plan yap.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Sözlü prova",
        "scenario": "Sözlü prova için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Kurtuluş Savaşı hakkında tek tek beş soru sor, her seferinde yanıtımı bekle.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Matematik",
        "scenario": "Matematik için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "2x + 5 = 17 denklemini çözmem için sadece ilk ipucunu ver.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Sunum",
        "scenario": "Sunum için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Su tasarrufu sunumum için giriş, iki ana fikir ve kapanış sorusu öner.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Yazı kontrolü",
        "scenario": "Yazı kontrolü için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Paragrafımı benden iste, yeniden yazmadan anlaşılmayan iki yeri göster.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Ödevi aynen teslim etmek",
      "Kaynağı okumamak",
      "Cevaba erken bakmak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Tekrar için ilk denemeyi yapmak"
      },
      {
        "label": "HaberAI",
        "href": "/haber-ai",
        "reason": "Ders için güncel tartışma konuları bulmak"
      }
    ],
    "faq": [
      {
        "question": "Kopyaya kaçmadan nasıl çalışırım?",
        "answer": "Çözüm yerine ipucu iste."
      },
      {
        "question": "Kaynakça hazır mı?",
        "answer": "Yalnızca açıp okuduğun kaynakları yaz."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "ev-ve-aile-yonetimi",
    "title": "Ev ve Aile Yönetimi İçin Yapay Zekâ",
    "shortTitle": "Ev ve Aile Yönetimi",
    "sector": "Günlük yaşam",
    "shortAnswer": "Eldeki malzemeleri, ortak işleri ve aile takvimini tek listede toplayabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 2
    },
    "beginnerTip": "Önce evdekilerin uygun saatlerini sor.",
    "readyTasks": [
      {
        "title": "Akşam yemeği",
        "scenario": "Akşam yemeği için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Nohut, soğan ve pirinçle dört kişilik iki menü öner.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Ev işleri",
        "scenario": "Ev işleri için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "İki yetişkin için temizlik, yemek ve alışverişi haftaya dengeli dağıt.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Pazar listesi",
        "scenario": "Pazar listesi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Mercimek çorbası ve çoban salata için alışverişi tezgâhlara göre sırala.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Misafir",
        "scenario": "Misafir için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Altı kişilik çay saati için bir saatlik hazırlık sırası yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Gezi çantası",
        "scenario": "Gezi çantası için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Yağmurlu havada çocuklarla günübirlik gezi için hafif çanta listesi çıkar.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Bütçeyi atlamak",
      "Çocuk bilgisi vermek",
      "İşleri tek kişiye yüklemek"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Akşam yemeği için ilk denemeyi yapmak"
      },
      {
        "label": "İndirimAI",
        "href": "/indirim-ai",
        "reason": "Alışveriş öncesi fırsatları incelemek"
      }
    ],
    "faq": [
      {
        "question": "Liste uzarsa?",
        "answer": "Önce bugün gerekenleri ayır."
      },
      {
        "question": "Plan değişirse?",
        "answer": "Sabit saatleri koruyarak kalan işleri taşı."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "ciftci-ve-tarim",
    "title": "Çiftçi ve Tarım Üreticileri İçin Yapay Zekâ",
    "shortTitle": "Çiftçi ve Tarım Üreticileri",
    "sector": "Tarım",
    "shortAnswer": "Tarla notlarını düzenleyebilir, hasat kayıtlarını karşılaştırabilir ve uzmana sorulacak soruları hazırlayabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 2
    },
    "beginnerTip": "Her kayda tarih ve ölçü birimi ekle.",
    "readyTasks": [
      {
        "title": "Hasat",
        "scenario": "İlk gün 18, ikinci gün 22 kasa domates topladık.",
        "taskText": "İlk gün 18, ikinci gün 22 kasa domates topladık. Günlük ortalamayı hesapla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Tarla günlüğü",
        "scenario": "Tarla günlüğü için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Sulama saati, parsel ve gözlem için haftalık boş çizelge yap.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Kooperatif",
        "scenario": "Kooperatif için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Kasaların cuma sabahı teslim alınacağını bildiren kısa duyuru yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Uzman ziyareti",
        "scenario": "Uzman ziyareti için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Biber yapraklarındaki lekeleri uzmana anlatmadan önce kaydedeceğim bilgileri sırala.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Giderler",
        "scenario": "Mazot 900, kasa 400, taşıma 600 TL.",
        "taskText": "Mazot 900, kasa 400, taşıma 600 TL. Toplamı ve kalemleri göster.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Tahmini hasat saymak",
      "Fotoğraftan ilaç seçmek",
      "Dönümle hektarı karıştırmak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Hasat için ilk denemeyi yapmak"
      },
      {
        "label": "TeşvikAI",
        "href": "/tesvik-ai",
        "reason": "Tarımsal destek duyurularını izlemek"
      }
    ],
    "faq": [
      {
        "question": "Hastalık şüphesinde ne yapayım?",
        "answer": "Gözlemleri ziraat uzmanına ilet."
      },
      {
        "question": "Verimi nasıl kıyaslarım?",
        "answer": "Aynı alan ve dönem birimini kullan."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "ihracatci",
    "title": "İhracatçı ve Dış Ticaret Uzmanları İçin Yapay Zekâ",
    "shortTitle": "İhracatçı ve Dış Ticaret Uzmanları",
    "sector": "Ticaret",
    "shortAnswer": "Yabancı alıcıya yazacağın mesajı sadeleştirip tekliflerde açık kalan konuları bulabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Miktarı ve para birimini her çeviriden sonra karşılaştır.",
    "readyTasks": [
      {
        "title": "İlk temas",
        "scenario": "İlk temas için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Pamuklu havlu üreten atölyem için kısa İngilizce tanışma mesajı yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Teklif",
        "scenario": "500 adet, birim fiyat 4 avro.",
        "taskText": "500 adet, birim fiyat 4 avro. İngilizce teklif taslağı yaz, teslim tarihini boş bırak.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Numune",
        "scenario": "Numune için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Alıcıdan numune rengi ve ölçüsü isteyen nazik İngilizce mesaj yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Paketleme",
        "scenario": "Paketleme için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "20 kolinin ağırlık ve ölçülerini kaydetmek için boş tablo hazırla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Fuar",
        "scenario": "Fuar için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Fuarda görüştüğüm alıcıya ürün kataloğu isteyip istemediğini soran takip mesajı yaz.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Teslim sözü eklemek",
      "Para birimini değiştirmek",
      "Belge şartını varsaymak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "İlk temas için ilk denemeyi yapmak"
      },
      {
        "label": "İhracatAI",
        "href": "/ihracat-ai",
        "reason": "Dış pazar gündemini izlemek"
      }
    ],
    "faq": [
      {
        "question": "Çeviriyi nasıl kontrol ederim?",
        "answer": "Rakamları kaynak teklifle eşleştir."
      },
      {
        "question": "Belge listesini kim teyit eder?",
        "answer": "İlgili yetkili kurumdan güncel koşulları sor."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "e-ticaret-saticisi",
    "title": "E-Ticaret Satıcıları İçin Yapay Zekâ",
    "shortTitle": "E-Ticaret Satıcıları",
    "sector": "Ticaret",
    "shortAnswer": "Ürün sayfasını düzenleyebilir, yorumları gruplandırabilir ve sık sorulan sorulara tutarlı cevaplar hazırlayabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Önce tek üründe doğrulanmış özelliklerle dene.",
    "readyTasks": [
      {
        "title": "Ürün kartı",
        "scenario": "Ürün kartı için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "35 cm çaplı el örmesi sepet için üç kısa başlık yaz, malzemeyi tahmin etme.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Yorumlar",
        "scenario": "Yorumlar için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "“Geç geldi”, “renk güzel”, “kutu ezik” yorumlarını konuya göre ayır.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Ölçü rehberi",
        "scenario": "Ölçü rehberi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Çanta eni ve boyunun nasıl ölçüleceğini müşteriye iki cümlede anlat.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Paket",
        "scenario": "Paket için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Seramik kupa siparişi için paket kapanmadan yapılacak kontrolleri sırala.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Yanıt",
        "scenario": "Yanıt için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Renk değişimi isteyen müşteriye ürün adını soran kısa cevap yaz.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Özellik uydurmak",
      "Sahte yorum yazmak",
      "Teslim süresi varsaymak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Ürün kartı için ilk denemeyi yapmak"
      },
      {
        "label": "FiyatAI",
        "href": "/fiyat-ai",
        "reason": "Ürün fiyatlarını incelemek"
      }
    ],
    "faq": [
      {
        "question": "Başlığı nasıl seçeyim?",
        "answer": "Ürün adı ve ayırt edici özelliği başa koy."
      },
      {
        "question": "İade mesajında ne yazayım?",
        "answer": "Onaylı süreci sade dille aktar."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "restoran-ve-kafe",
    "title": "Restoran ve Kafe İşletmecileri İçin Yapay Zekâ",
    "shortTitle": "Restoran ve Kafe İşletmecileri",
    "sector": "Yeme içme",
    "shortAnswer": "Servis öncesi işleri dağıtabilir, menü dilini sadeleştirip rezervasyonları planlayabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Menü metnini mutfaktaki gerçek tarifle karşılaştır.",
    "readyTasks": [
      {
        "title": "Menü",
        "scenario": "Menü için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Domates, biber ve yumurtalı menemeni menüye tek cümlede yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Servis",
        "scenario": "Servis için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Üç görevli için masa, karşılama ve sipariş işlerini dönüşümlü planla.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Rezervasyon",
        "scenario": "Rezervasyon için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Saat 19 için dört kişilik rezervasyon teyidi yaz, isim kullanma.",
        "timeSavedMinutes": 10
      },
      {
        "title": "İsraf takibi",
        "scenario": "İsraf takibi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Gün sonunda kalan ekmek ve çorbayı kaydetmek için birimli tablo hazırla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Geri bildirim",
        "scenario": "Geri bildirim için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Servisin yavaş olduğunu söyleyen konuğa savunmaya geçmeden kısa yanıt yaz.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Alerjen tahmin etmek",
      "Gramaj uydurmak",
      "Rezervasyonu iki kez saymak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Menü için ilk denemeyi yapmak"
      },
      {
        "label": "BeslenmeAI",
        "href": "/beslenme-ai",
        "reason": "Yemek içerikleri için fikir almak"
      }
    ],
    "faq": [
      {
        "question": "Alerjeni kim kontrol eder?",
        "answer": "Mutfak sorumlusu reçete ve etiketleri incelemeli."
      },
      {
        "question": "Günü nasıl kapatayım?",
        "answer": "Kalan ürünleri ve yarının ihtiyaçlarını ayır."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "insan-kaynaklari",
    "title": "İnsan Kaynakları ve İşe Alım İçin Yapay Zekâ",
    "shortTitle": "İnsan Kaynakları ve İşe Alım",
    "sector": "İnsan kaynakları",
    "shortAnswer": "İlanları anlaşılır hâle getirebilir, adaylara ortak sorular hazırlayabilir ve ilk hafta planı kurabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Kişisel özellikler yerine görevin gerektirdiği becerileri yaz.",
    "readyTasks": [
      {
        "title": "İlan",
        "scenario": "İlan için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Depo görevlisi için stok sayımı ve kayıt becerilerine odaklanan ilan yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Görüşme",
        "scenario": "Görüşme için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Müşteri temsilcisine sorulacak beş açık uçlu iş sorusu hazırla.",
        "timeSavedMinutes": 5
      },
      {
        "title": "İlk hafta",
        "scenario": "İlk hafta için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Yeni ekip üyesi için beş günlük tanışma ve eğitim takvimi çıkar.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Davet",
        "scenario": "Davet için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Çarşamba saat 10 için çevrim içi görüşme daveti yaz, bağlantıyı boş bırak.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Ekip anketi",
        "scenario": "Ekip anketi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Toplantı verimini ölçmek için kimlik bilgisi istemeyen dört soru yaz.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Adayları otomatik elemek",
      "Özgeçmiş paylaşmak",
      "Ön yargılı ölçüt seçmek"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "İlan için ilk denemeyi yapmak"
      },
      {
        "label": "İnsanAI",
        "href": "/insan-ai",
        "reason": "Çalışma hayatı konularını takip etmek"
      }
    ],
    "faq": [
      {
        "question": "Adayları nasıl kıyaslayayım?",
        "answer": "Aynı görevle ilgili somut örnekleri değerlendir."
      },
      {
        "question": "Geri bildirimi kim verir?",
        "answer": "İşe alım sorumlusu gözden geçirip iletir."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "pazarlama-ve-icerik",
    "title": "Pazarlama ve İçerik Üreticileri İçin Yapay Zekâ",
    "shortTitle": "Pazarlama ve İçerik Üreticileri",
    "sector": "İletişim",
    "shortAnswer": "Bir fikri farklı okurlara uyarlayabilir, yayın takvimini ve metin kontrollerini düzenleyebilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Okurun yazıyı bitirince ne yapacağını belirt.",
    "readyTasks": [
      {
        "title": "Takvim",
        "scenario": "Takvim için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Mahalle kitabevi için haftada üç paylaşımlık iki haftalık plan yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Başlık",
        "scenario": "Başlık için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Bisiklet bakım atölyesine abartısız beş davet başlığı öner.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Röportaj",
        "scenario": "Röportaj için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Bir çömlek ustasına mesleğini anlatması için altı soru hazırla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Duyuru",
        "scenario": "Duyuru için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Pazar 11’de ücretsiz bahçe buluşmasını ailelere ve öğrencilere ayrı ayrı duyur.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Son okuma",
        "scenario": "Son okuma için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Tanıtım metnimi iste, kanıt gerektiren iddiaları işaretle.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Kanıtsız üstünlük iddiası",
      "İzinsiz alıntı",
      "Tek tip başlık"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Takvim için ilk denemeyi yapmak"
      },
      {
        "label": "HaberAI",
        "href": "/haber-ai",
        "reason": "Güncel konu başlıklarını araştırmak"
      }
    ],
    "faq": [
      {
        "question": "Özgünlük nasıl artar?",
        "answer": "Kendi gözlemini ve örneklerini ekle."
      },
      {
        "question": "Yayın öncesi neye bakayım?",
        "answer": "Her sayıyı kaynağıyla eşleştir."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "grafik-ve-urun-tasarimi",
    "title": "Grafik ve Ürün Tasarımcıları İçin Yapay Zekâ",
    "shortTitle": "Grafik ve Ürün Tasarımcıları",
    "sector": "Tasarım",
    "shortAnswer": "Müşteri isteğini açık bir plana dönüştürüp farklı tasarım yönlerini ve deneme sorularını çıkarabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Önce ürünün nerede kullanılacağını yaz.",
    "readyTasks": [
      {
        "title": "Afiş",
        "scenario": "Afiş için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Köy şenliği afişinde tarih, yer ve programı okunma sırasına diz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Ambalaj",
        "scenario": "Ambalaj için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Zeytinyağı şişesi için iki farklı etiket fikrini renk ve yazı açısından anlat.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Kullanım testi",
        "scenario": "Kullanım testi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Yeni kupa sapını deneyenlere yönlendirmeden sorulacak beş soru yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Baskı",
        "scenario": "Baskı için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Kartviziti baskıya vermeden ölçü, kenar ve yazı kontrol listesi çıkar.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Görsel tarifi",
        "scenario": "Görsel tarifi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Sade bir masa lambası için gün ışığında üç ürün çekim açısı tarif et.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Kullanım iznini atlamak",
      "Baskı ölçüsünü unutmak",
      "Okunurluğu sınamamak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Afiş için ilk denemeyi yapmak"
      },
      {
        "label": "MimarAI",
        "href": "/mimar-ai",
        "reason": "Mekân ve renk uyumunu incelemek"
      }
    ],
    "faq": [
      {
        "question": "Rengi nasıl seçeyim?",
        "answer": "Gerçek yüzeyde örnek gör."
      },
      {
        "question": "İlk taslağı kim denesin?",
        "answer": "Ürünü kullanacak birkaç kişiden gözlem al."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "muhendis-ve-yazilimci",
    "title": "Mühendis ve Yazılımcılar İçin Yapay Zekâ",
    "shortTitle": "Mühendis ve Yazılımcılar",
    "sector": "Mühendislik",
    "shortAnswer": "Gereksinimleri netleştirebilir, olağan dışı durumları listeleyip teknik notları sadeleştirebilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Küçük ve gizli bilgi içermeyen örnekle başla.",
    "readyTasks": [
      {
        "title": "Deneme",
        "scenario": "Deneme için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "1 ile 100 arası tam sayı kabul eden alan için sınır değerlerini ve beklenen sonuçları yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Hata kaydı",
        "scenario": "Kaydet tuşuna iki kez basınca çift kayıt oluşuyor.",
        "taskText": "Kaydet tuşuna iki kez basınca çift kayıt oluşuyor. Tekrarlama adımlarını yaz.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Birimler",
        "scenario": "Birimler için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "2 metre, 45 santimetre ve 80 milimetreyi tek birimde göster, hesabı ekle.",
        "timeSavedMinutes": 10
      },
      {
        "title": "İş tanımı",
        "scenario": "İş tanımı için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Stok sıfırsa sipariş alınmaması için üç kabul ölçütü yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Teslim",
        "scenario": "Teslim için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Bir bakım işini devrederken açık işler ve son kontroller için şablon hazırla.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Gizli anahtar paylaşmak",
      "Denemeden kullanmak",
      "Birim farkını atlamak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Deneme için ilk denemeyi yapmak"
      },
      {
        "label": "İnşaatAI",
        "href": "/insaat-ai",
        "reason": "Saha uygulamalarını takip etmek"
      }
    ],
    "faq": [
      {
        "question": "Öneriyi nasıl sınarım?",
        "answer": "Beklenen sonucu önceden bilinen örnek kullan."
      },
      {
        "question": "Hatayı nasıl anlatırım?",
        "answer": "Beklenenle gerçekleşeni ayrı yaz."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "saglik-ve-diyetisyen",
    "title": "Diyetisyen ve Sağlık Danışmanları İçin Yapay Zekâ",
    "shortTitle": "Diyetisyen ve Sağlık Danışmanları",
    "sector": "Sağlık",
    "shortAnswer": "Eğitim materyali, randevu hazırlığı ve anlaşılır bilgilendirme metinleri oluşturabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Örneklerde danışan kaydı kullanma.",
    "readyTasks": [
      {
        "title": "Seminer",
        "scenario": "Seminer için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Gıda etiketi okumaya giriş için 15 dakikalık eğitim akışı hazırla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Davet",
        "scenario": "Davet için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Yarınki grup eğitimine not defteri getirilmesini hatırlatan mesaj yaz.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Sade dil",
        "scenario": "Sade dil için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "“Besin tüketim kaydı” ifadesini gündelik dille açıkla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Boş form",
        "scenario": "Boş form için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Saat, öğün ve not alanlı boş bir günlük hazırla, kişisel bilgi isteme.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Etkinlik",
        "scenario": "Etkinlik için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Hayalî iki ambalajda porsiyon sayısını bulma alıştırması yaz, sağlık yorumu yapma.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Tanıyı araca bırakmak",
      "Kişisel rapor yüklemek",
      "Kaynağı incelememek"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Seminer için ilk denemeyi yapmak"
      },
      {
        "label": "BeslenmeAI",
        "href": "/beslenme-ai",
        "reason": "Genel beslenme başlıklarını incelemek"
      }
    ],
    "faq": [
      {
        "question": "Kişisel plan çıkarılır mı?",
        "answer": "Kişiye özel değerlendirmeyi yetkili uzman yapmalı."
      },
      {
        "question": "Broşürü nasıl sınarım?",
        "answer": "Okurdan ana fikri kendi sözüyle anlatmasını iste."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "turizm-ve-otelcilik",
    "title": "Turizm ve Otelcilik İşletmeleri İçin Yapay Zekâ",
    "shortTitle": "Turizm ve Otelcilik İşletmeleri",
    "sector": "Turizm",
    "shortAnswer": "Konukların sık sorularına yanıt hazırlayabilir, vardiya notlarını düzenleyip gezi alternatifleri sunabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Saatleri işletmenin güncel çizelgesinden al.",
    "readyTasks": [
      {
        "title": "Karşılama",
        "scenario": "Kahvaltı 8 ile 10 arası, çıkış 12’de.",
        "taskText": "Kahvaltı 8 ile 10 arası, çıkış 12’de. Türkçe ve İngilizce karşılama notu yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Vardiya",
        "scenario": "Havlu bekleniyor, bahçe hazır, lamba kontrol edilecek.",
        "taskText": "Havlu bekleniyor, bahçe hazır, lamba kontrol edilecek. Tamamlanan ve açık işleri ayır.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Yağmurlu gün",
        "scenario": "Yağmurlu gün için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Bursa’da yağmurlu bir gün için üç kapalı alan etkinliği türü öner.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Rezervasyon",
        "scenario": "Rezervasyon için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Ek yatak isteğini aldığımızı ve uygunluğu kontrol edeceğimizi İngilizce yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Anket",
        "scenario": "Anket için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Konaklama sonrası temizlik, sessizlik ve karşılama hakkında üç soru hazırla.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Kapalı yeri önermek",
      "Oda numarası paylaşmak",
      "Olmayan hizmeti sunmak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Karşılama için ilk denemeyi yapmak"
      },
      {
        "label": "HaberAI",
        "href": "/haber-ai",
        "reason": "Yerel etkinlik gündemini izlemek"
      }
    ],
    "faq": [
      {
        "question": "Çeviri nasıl denetlenir?",
        "answer": "Saatleri ve ek ücretleri iki dilde karşılaştır."
      },
      {
        "question": "Gezi önerisi güncel mi?",
        "answer": "Ziyaret öncesi açılış bilgisini teyit et."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "lojistik-ve-nakliye",
    "title": "Lojistik ve Nakliye Firmaları İçin Yapay Zekâ",
    "shortTitle": "Lojistik ve Nakliye Firmaları",
    "sector": "Ulaşım",
    "shortAnswer": "Sevkiyat notlarını toparlayıp teslimat değişikliklerini müşteriye açıkça anlatabilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 3
    },
    "beginnerTip": "Adresleri örnek bölge kodlarıyla değiştir.",
    "readyTasks": [
      {
        "title": "Sevkiyat",
        "scenario": "A bölgesi 12, B bölgesi 9, A bölgesi 4 koli.",
        "taskText": "A bölgesi 12, B bölgesi 9, A bölgesi 4 koli. Bölge toplamlarını çıkar.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Gecikme",
        "scenario": "Gecikme için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Yol çalışması nedeniyle gecikmeyi kesin saat vermeden müşteriye bildir.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Depo",
        "scenario": "Depo için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Çıkıştan önce koli etiketi, adet ve evrak için kontrol listesi yap.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Hasar kaydı",
        "scenario": "Hasar kaydı için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Ambalaj hasarı gözlemini yorum katmadan kaydetmek için boş form hazırla.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Devir",
        "scenario": "İki teslimat bitti, üçü bekliyor.",
        "taskText": "İki teslimat bitti, üçü bekliyor. Akşam vardiyasına kısa devir notu yaz.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Canlı trafik varsaymak",
      "Yük birimini unutmak",
      "Kesin saat vaat etmek"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Sevkiyat için ilk denemeyi yapmak"
      },
      {
        "label": "ArabaAI",
        "href": "/araba-ai",
        "reason": "Araç gündemini izlemek"
      }
    ],
    "faq": [
      {
        "question": "Rota kesin mi?",
        "answer": "Sürücü güncel yol koşullarını kontrol etmeli."
      },
      {
        "question": "Teslim nasıl doğrulanır?",
        "answer": "Onaylı teslim kaydına bak."
      }
    ],
    "updatedAt": "2026-12-21"
  },
  {
    "slug": "emekli-ve-gunluk-yasam",
    "title": "Emekliler ve Günlük Yaşam İçin Yapay Zekâ",
    "shortTitle": "Emekliler ve Günlük Yaşam",
    "sector": "Günlük yaşam",
    "shortAnswer": "Duyuruları sadeleştirebilir, gezilerini planlayabilir ve anılarını kendi sesinle yazıya dökebilirsin. Süreler tahminidir, kontrol için ayırdığın zamana göre değişir.",
    "weeklyHoursSaved": {
      "min": 1,
      "max": 2
    },
    "beginnerTip": "Tek kısa soruyla başla, anlaşılmazsa daha sade anlatmasını iste.",
    "readyTasks": [
      {
        "title": "Anı defteri",
        "scenario": "Anı defteri için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Çocukluğumun bayramlarını yazmak için bana tek tek beş soru sor.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Gezi",
        "scenario": "Gezi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Eskişehir’de sık dinlenmeli yarım günlük yürüyüş planı tasarla.",
        "timeSavedMinutes": 5
      },
      {
        "title": "Duyuru",
        "scenario": "Duyuru için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Özel bilgileri çıkardığım duyuruyu benden iste, tarih ve yapılacak işi ayır.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Hobi",
        "scenario": "Hobi için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Balkonda nane yetiştirmek için başlangıç malzemelerini kısa maddelerle yaz.",
        "timeSavedMinutes": 10
      },
      {
        "title": "Aile buluşması",
        "scenario": "Aile buluşması için ilk taslağa ihtiyaç duyduğunda.",
        "taskText": "Pazar kahvaltısına gelirken herkesin bir şey getirmesini nazikçe rica eden davet yaz.",
        "timeSavedMinutes": 15
      }
    ],
    "threeMistakes": [
      "Şifre paylaşmak",
      "Eski habere güvenmek",
      "Şüpheli bağlantıyı açmak"
    ],
    "recommendedTools": [
      {
        "label": "UretirAI",
        "href": "/uretir-ai",
        "reason": "Anı defteri için ilk denemeyi yapmak"
      },
      {
        "label": "EmekliAI",
        "href": "/emekli-ai",
        "reason": "Emeklilik duyurularını izlemek"
      }
    ],
    "faq": [
      {
        "question": "Sesle sorabilir miyim?",
        "answer": "Ses girişi varsa konuşup yazıyı kontrol edebilirsin."
      },
      {
        "question": "Tarih doğru mu?",
        "answer": "Kurumun kendi duyurusundan karşılaştır."
      }
    ],
    "updatedAt": "2026-12-21"
  }
];

export function getProfessionGuide(slug: string): ProfessionGuide | undefined {
  return PROFESSION_GUIDES.find(guide => guide.slug === slug);
}

export function getProfessionSectors(): string[] {
  return Array.from(new Set(PROFESSION_GUIDES.map(guide => guide.sector)));
}
