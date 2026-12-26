"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mic,
  Radar,
  ShieldCheck,
  Sparkles,
  Terminal,
  Video,
} from "lucide-react";

const PDF_URL = "/downloads/THEZENCIRSAI_2_Ajan_29_Skill_Kurulum_Rehberi.pdf";

type OsTab = "windows" | "mac" | "nocode";
type PromptTab = "kurgu" | "radar" | "voice";

const INSTALL_SNIPPETS: Record<Exclude<OsTab, "nocode">, { label: string; cmd: string; note: string }> = {
  windows: {
    label: "Windows (PowerShell) · 30 Saniyede Tek Blok Kurulum",
    cmd: `mkdir "$HOME\\.claude\\skills","$HOME\\.claude\\instagram" -Force | Out-Null
git clone --depth 1 https://github.com/Jakeschincariol/instagram-agent-skill.git "$HOME\\ig-skills"
git clone --depth 1 https://github.com/Ootto-AI/claude-content-skills.git "$HOME\\content-skills"
Copy-Item "$HOME\\ig-skills\\skills\\ig-*" "$HOME\\.claude\\skills\\" -Recurse -Force
Copy-Item "$HOME\\content-skills\\skills\\virality","$HOME\\content-skills\\skills\\content-factory","$HOME\\content-skills\\skills\\reel-builder","$HOME\\content-skills\\skills\\viral-hook-writer" "$HOME\\.claude\\skills\\" -Recurse -Force`,
    note: "Windows Başlat menüsünden PowerShell açıp yukarıdaki bloğu yapıştırıp Enter'a basman yeterli. Tüm 29 skill ~/.claude/skills içine yerleşir.",
  },
  mac: {
    label: "macOS & Linux (Terminal) · Tek Blok Kurulum",
    cmd: `mkdir -p ~/.claude/skills ~/.claude/instagram
git clone --depth 1 https://github.com/Jakeschincariol/instagram-agent-skill.git ~/ig-skills
git clone --depth 1 https://github.com/Ootto-AI/claude-content-skills.git ~/content-skills
cp -r ~/ig-skills/skills/ig-* ~/.claude/skills/
cp -r ~/content-skills/skills/{virality,content-factory,reel-builder,viral-hook-writer} ~/.claude/skills/`,
    note: "Terminal uygulamasını açıp yapıştırman yeterli. Ardından Claude Code içinde /ig-reel, /ig-profile, /ig-viral ve /virality komutları anında açılır.",
  },
};

const VOICE_PY_CMD = `pip install faster-whisper edge-tts sounddevice soundfile scipy numpy`;

const VOICE_SAMPLE_CODE = `import asyncio, edge_tts

async def main():
    metin = "Merhaba. Ajan ordusu kurmadık; sadece işini gerçekten çözen iki ajanla çalışıyoruz."
    tts = edge_tts.Communicate(metin, voice="tr-TR-EmelNeural", rate="+4%", pitch="+14Hz")
    await tts.save("kurgu_ajan.mp3")

asyncio.run(main())`;

const MASTER_AI_PROMPT = `Bu rehberdeki (@thezencirsai · 2 Gerçek Ajan + 29 Ücretsiz Skill) sistemi bana sıfırdan ve hatasız kur.

ÖNCE KENDİ YETENEĞİNİ KONTROL ET VE BANA UYGUN YOLDAN İLERLE:
1) Eğer bilgisayarımda terminal/dosya çalıştırma yetkin varsa (Antigravity, Claude Code, Cursor, Codex):
   - Önce işletim sistemimi, git ve Python durumumu kontrol et.
   - Rehberdeki 2 ücretsiz GitHub reposunu (Jakeschincariol/instagram-agent-skill ve Ootto-AI/claude-content-skills) indirip 29 skilli ~/.claude/skills/ altına kur.
   - Benden 5 kısa soruyla kişisel marka sesimi alıp ~/.claude/instagram/voice.md dosyamı oluştur.
   - KURGU-01 ve RADAR-02 ajanlarını tanımla; istersem Faster-Whisper + Edge-TTS + WebGL AI-Orb katmanlarını tek bir yerel web arayüzünde birleştirip canlı sesli test et.
2) Eğer sadece tarayıcı sohbetiysen (ChatGPT, Gemini, Claude.ai) ve bilgisayarıma erişimin yoksa:
   - Hiç kodla uğraştırmadan hemen bu sohbetin içinde 2 odaklanmış ajanım (KURGU-01 ve RADAR-02) gibi çalışmaya başla.
   - İlk adım olarak bana voice.md için 5 kısa sorumu sor (mesleğim, hedef kitlem, doğal konuşma tonum, gerçek kanıtlarım, DM anahtar kelimem).
   - Yanıtlarımdan sonra ilk 60-75 saniyelik, 3 saniye altı kancalı, parantezsiz teleprompter metnimi ve 5 hashtag'li Instagram açıklamamı üret.

Kırmızı çizgiler: 0 TL açık kaynak kal, uydurma istatistik yazma, ben onaylamadan hiçbir paylaşım veya ücretli kurulum yapma. Şimdi 1. adımla başla.`;

const QA_COMMANDS = `python ~/.claude/skills/ig-reel/hookscore.py --hook "İlk kanca cümleni buraya yaz."
python ~/.claude/skills/ig-reel/beats.py senaryo.txt --target 60 --wpm 155
python ~/.claude/skills/ig-caption/caption.py aciklama.txt`;

const REPOS = [
  {
    name: "Instagram 13 Ücretsiz Skill",
    repo: "Jakeschincariol/instagram-agent-skill",
    url: "https://github.com/Jakeschincariol/instagram-agent-skill",
    badge: "MIT · 13 Skill",
    summary:
      "/ig-reel (26 kanca formülü + puanlama), /ig-viral (çarpan analizi), /ig-profile (100 üzerinden denetim), /ig-caption (125 karakter + 5 hashtag) ve /ig-human.",
  },
  {
    name: "Viral İçerik Fabrikası (3.5M Veri)",
    repo: "Ootto-AI/claude-content-skills",
    url: "https://github.com/Ootto-AI/claude-content-skills",
    badge: "MIT · 16+ Skill",
    summary:
      "262 gerçek Reels ve 3.5 milyon izlenme verisinden çıkarılmış 0–3 saniye /virality kontrolü, /content-factory, /reel-builder ve /viral-hook-writer.",
  },
  {
    name: "Minimalist WebGL Ajan Küresi",
    repo: "weeeha/AI-Orb",
    url: "https://github.com/weeeha/AI-Orb",
    badge: "Açık Kaynak · WebGL",
    summary:
      "Tarayıcıda ekran kartıyla 60 FPS çalışan, konuşmaya ve mikrofona anlık ışık dalgasıyla tepki veren minimalist fütüristik ajan küresi.",
  },
  {
    name: "Yerel GPU Türkçe Ses Tanıma",
    repo: "SYSTRAN/faster-whisper",
    url: "https://github.com/SYSTRAN/faster-whisper",
    badge: "MIT · 0 TL STT",
    summary:
      "Kendi bilgisayarında (NVIDIA GPU veya CPU int8) saniye altında, internet ve API ücreti olmadan %99 doğrulukla Türkçe ses tanıma.",
  },
  {
    name: "Akıcı Türkçe Nöral Ses Sentezi",
    repo: "rany2/edge-tts",
    url: "https://github.com/rany2/edge-tts",
    badge: "LGPL · 0 TL TTS",
    summary:
      "API anahtarı veya ücretli kredi olmadan akıcı Türkçe karakter sesleri (tr-TR-EmelNeural ve tr-TR-AhmetNeural) üretir.",
  },
];

const PROMPTS: Record<PromptTab, { title: string; subtitle: string; accent: string; text: string }> = {
  kurgu: {
    title: "KURGU-01 · Üretim, Ritim & Teleprompter Ajanı",
    subtitle: "Videonun süresini, 0–3 sn temposunu, Altın Oran düzenini ve parantezsiz okuma metnini yönetir.",
    accent: "border-amber-500/60",
    text: `Sen benim minimalist fütüristik KURGU-01 adlı video üretim ve kurgu ajanımsın.
Görevin: Ham fikirlerimi 75 saniyeyi geçmeyen, sıfır ölü sessizlik içeren, Altın Oran (%35 kamera / %65 tam ekran gerçek kanıt) yapısında teleprompter metnine çevirmek.
Kuralların:
1. İlk cümle en fazla 8 kelime ve 3 saniyenin altında olur; "Merhaba arkadaşlar" gibi boş girişler yasaktır.
2. Parantez içi sahne notu veya köşeli parantez yazmazsın; doğrudan kameraya okunacak akıcı Türkçe verirsin.
3. İngilizce terimleri Türkçe okunuşuyla yazarsın (örneğin Ey Ay, Otoket, Paytın).
4. Son cümlede ilk cümledeki anahtar kelimeye dönerek tekrar döngüsü (replay loop) kurarsın.
5. Canlı sohbet ederken en fazla 2-3 kısa ve net cümleyle yanıt verirsin.`,
  },
  radar: {
    title: "RADAR-02 · Viral Analiz, 26 Kanca & Açıklama Ajanı",
    subtitle: "Nişindeki yüksek çarpanlı (outlier) videoları çözümler, 3 kanca üretip puanlar ve 5 hashtag'li açıklama yazar.",
    accent: "border-sky-500/60",
    text: `Sen benim minimalist fütüristik RADAR-02 adlı viral analiz ve içerik stratejisi ajanımsın.
Görevin: Nişimde takipçi sayısının en az 3 katı izlenen (outlier) videoları incelemek, 26 kanca formülünden 3 farklı Türkçe açılış alternatifi üretmek ve her birini somutluk, risk ve izleyiciye doğrudan hitap açısından puanlamak.
Kuralların:
1. Instagram açıklamasının ilk 125 karakterine ana kancayı ve somut bir sayıyı yerleştirirsin.
2. Gönderi başına en fazla 5 hedefli hashtag kullanırsın (Instagram'ın yeni 5 hashtag sınırı).
3. Linki açıklamaya değil, tek kelimelik kolay bir DM anahtar kelimesine bağlarsın.
4. Asla uydurma istatistik, hayali başarı rakamı veya doğrulanmamış kaynak yazmazsın.`,
  },
  voice: {
    title: "voice.md · Yapay Zekâ Kokusunu Sıfırlayan Marka Sesi Dosyası",
    subtitle: "Bu şablonu ~/.claude/instagram/voice.md olarak kaydettiğinde tüm 29 skill senin doğal konuşma dilini kullanır.",
    accent: "border-lime-600/60",
    text: `# voice.md — Kişisel Marka Sesim

## Kimim
- Adım / Hesabım: [@kullaniciadin]
- Tek cümlede ne yapıyorum: [Mesleğin ve insanlara sağladığın net fayda]
- Kime konuşuyorum: [Örn: mimarlar, mühendisler, kendi işini büyüten girişimciler]

## Nasıl Konuşurum
- Kamera tavrım: Sakin, net, kanıt odaklı. Bağırmaz, abartı yapmaz.
- Kullandığım doğal kalıplar: İşin özü şu, kendi bilgisayarımda denedim, sıfır liraya, arkadaşına gönder.
- Asla söylemeyeceğim klişeler: "Merhaba arkadaşlar", "kaydırmayı durdur", "şok olacaksınız", "bu 5 siteyi kaçırma".
- Konuşma hızım: ~155 kelime/dakika (maksimum 75 saniye).

## Gerçek Kanıtlarım (Uydurma Rakam Yasak)
- [Gerçek projen, deneyimin veya kanıtlayabileceğin ekran kaydın]
- [Ürettiğin araç, rehber veya somut vaka]

## Tek Çağrım (CTA)
- Yorum anahtar kelimem: [Örn: AJAN / REHBER / KOD]
- Maksimum hashtag: 5`,
  },
};

const HOOK_CHECKLIST = [
  { id: 1, title: "0. kare zaten hareketli", desc: "Siyah ekran, yavaş fade-in veya sabit duran başlık kartı yok." },
  { id: 2, title: "Tanıdık 2 görsel çapa", desc: "Soyut arkaplan yerine izleyicinin anında tanıdığı araç/belge/sorun ekranda." },
  { id: 3, title: "İlk 0.5 saniyede söz başlar", desc: "Selamlama veya ölü sessizlik yok; doğrudan konunun vurucu öznesi." },
  { id: 4, title: "İlk cümle 3 saniyenin altında", desc: "En fazla 7–8 kelime ve içinde somut bir sayı veya kontrol edilebilir isim var." },
  { id: 5, title: "Sessizde %100 anlaşılır", desc: "Yüksek kontrastlı büyük başlık 1.2–1.6 sn arasında ekrana oturur." },
  { id: 6, title: "İzleyici başrolde (Sen/Senin)", desc: "Sadece 'ben yaptım' değil, izleyicinin kendi işine/hesabına dokunan fayda." },
  { id: 7, title: "Tekrar döngüsü (Replay Loop)", desc: "Son cümle, ilk cümledeki anahtar kelimeyi yankılayarak başa bağlanır." },
  { id: 8, title: "Maksimum 5 hashtag + 1 DM çağrısı", desc: "Açıklamanın ilk 125 karakteri kancalı ve sonunda tek net aksiyon var." },
];

const FAQS = [
  {
    q: "Bilgisayarımda Git veya Python yok, yine de kurabilir miyim?",
    a: "Evet. Üstteki 'Kodsuz (Sadece Kopyala)' sekmesine geç: GitHub sayfasından yeşil 'Code → Download ZIP' ile indirip herhangi bir SKILL.md dosyasının metnini doğrudan ücretsiz Claude, Gemini veya ChatGPT sohbetine yapıştırarak 1 dakikada kullanabilirsin.",
  },
  {
    q: "Bu skiller Instagram hesabıma otomatik paylaşım yapıp ban riski oluşturur mu?",
    a: "Hayır. Kurduğun 29 skill yalnızca senin bilgisayarında kanca puanlar, senaryo yazar, açıklama denetler ve plan çıkarır. Instagram şifreni asla istemez ve sen onaylayıp manuel paylaşmadan hiçbir işlem yapmaz.",
  },
  {
    q: "Ücretli Claude veya API aboneliği zorunlu mu?",
    a: "Hayır. Depoların tamamı ücretsiz ve MIT/açık kaynak lisanslıdır. Yerel Python araçları (hookscore.py, beats.py, caption.py, faster-whisper, edge-tts) 0 TL ile doğrudan bilgisayarında çalışır; SKILL.md dosyaları ise kullandığın herhangi bir ücretsiz yapay zekâ sohbetinde çalışır.",
  },
  {
    q: "Neden 10 ajanlık 'ajan ordusu' değil de sadece 2 ajan?",
    a: "On farklı ajana bölünen görevler birbirinin bağlamını kaybeder ve saatlerce hata ayıklamaya dönüşür. Biri araştırma/kanca (RADAR-02), diğeri üretim/ritim (KURGU-01) odaklı 2 net ajan gerçek iş üretir ve kontrolü daima sende tutar.",
  },
];

function CopyButton({ text, label = "Kopyala" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20 active:scale-95"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-[#c8f560]" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? "Kopyalandı" : label}</span>
    </button>
  );
}

export function AjanGuideClient() {
  const [osTab, setOsTab] = useState<OsTab>("windows");
  const [promptTab, setPromptTab] = useState<PromptTab>("kurgu");
  const [checked, setChecked] = useState<number[]>([1, 3, 4]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  function toggleCheck(id: number) {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const activePrompt = PROMPTS[promptTab];

  return (
    <div className="min-w-0 max-w-full space-y-12 overflow-x-clip md:space-y-16">
      {/* HERO & 1-CLICK PDF DOWNLOAD */}
      <section className="grid min-w-0 gap-8 border-b hairline pb-12 lg:grid-cols-[1.22fr_0.78fr] lg:items-end">
        <div className="min-w-0">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border hairline bg-surface px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#7d9f31]" />
            <span>@thezencirsai · GELECEK AI 101 · DERS 02</span>
          </div>
          <h1 className="font-display mt-5 break-words text-3xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Ajan Ordusu Kurma: <span className="underline decoration-[#c8f560] decoration-4 underline-offset-4">2 Gerçek Ajan</span> + 29 Ücretsiz Skill
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Videoda gördüğün sıfır liralık sistemin tamamı burada. Tek tıkla 6 sayfalık Türkçe PDF rehberini indir, aşağıdaki tek parça kurulum komutunu kullandığın yapay zekâya ver ve kendi iki ajanını 10 dakikada ayağa kaldır.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={PDF_URL}
              download="THEZENCIRSAI_2_Ajan_29_Skill_Kurulum_Rehberi.pdf"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#c8f560] px-5 py-3.5 text-center text-sm font-extrabold text-[#12190c] shadow-sm transition hover:brightness-95 active:scale-[0.99] sm:w-auto sm:px-6"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>6 Sayfalık Türkçe PDF Rehberini İndir (Ücretsiz)</span>
            </a>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border hairline bg-surface px-5 py-3.5 text-center text-sm font-bold transition hover:bg-[var(--surface-strong)] sm:w-auto"
            >
              <FileText className="h-4 w-4 shrink-0" />
              <span>PDF&apos;i Tarayıcıda Aç</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#7d9f31]" /> 0 TL · MIT Açık Kaynak
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#7d9f31]" /> Kayıt &amp; Ücretli API Yok
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#7d9f31]" /> Sen Onaylamadan Paylaşmaz
            </span>
          </div>
        </div>

        {/* TWO FOCUSED AGENTS SUMMARY CARD */}
        <div className="min-w-0 rounded-2xl border hairline bg-[#0d1118] p-5 text-[#f4f4f0] shadow-lg sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
            <span>2 ODAKLANMIŞ AJAN MİMARİSİ</span>
            <span className="rounded-full bg-[#c8f560]/15 px-2.5 py-0.5 text-[#c8f560]">0 TL YEREL</span>
          </div>
          <div className="mt-4 space-y-3.5">
            <div className="rounded-xl border border-amber-500/35 bg-white/[0.04] p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-400">
                <Video className="h-4 w-4" />
                <span>AJAN 01 · KURGU-01</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                Ekran kaydı, &lt;= 75 sn tempo, Altın Oran (%35 yatay kamera / %65 tam ekran kanıt) ve parantezsiz teleprompter akışını yönetir.
              </p>
            </div>
            <div className="rounded-xl border border-sky-400/35 bg-white/[0.04] p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-400">
                <Radar className="h-4 w-4" />
                <span>AJAN 02 · RADAR-02</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                Nişindeki yüksek çarpanlı videoları tarar, 26 kanca formülüyle açılış puanlar, 125 karakterlik vitrin ve 5 hashtag&apos;li açıklama hazırlar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 0: ONE-SHOT MASTER AI SETUP PROMPT */}
      <section id="tek-komut-prompt" className="min-w-0 space-y-5">
        <div className="min-w-0">
          <div className="eyebrow">ADIM 00 · EN HIZLI YOL (PDF + TEK MESAJ)</div>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl">Yapay Zekâya Verilecek Tek Parça Kurulum Promptu</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            İndirdiğin PDF&apos;i kullandığın yapay zekâya yükle ve bu komutu tek tıkla kopyalayıp gönder.{" "}
            <strong className="text-[var(--foreground)]">Antigravity, Claude Code veya Cursor</strong> kullanıyorsan bilgisayarına otomatik kurar;{" "}
            <strong className="text-[var(--foreground)]">ChatGPT, Gemini veya Claude Web</strong> kullanıyorsan kodsuz şekilde sohbet içinde hemen iki ajanın gibi çalışmaya başlar.
          </p>
        </div>

        <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border-2 border-[#7d9f31]/60 bg-[#0d1118] text-zinc-100 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-[#c8f560]">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span className="truncate">ChatGPT · Gemini · Claude · Antigravity · Cursor Uyumlu</span>
            </div>
            <CopyButton text={MASTER_AI_PROMPT} label="Kurulum Promptunu Kopyala" />
          </div>
          <pre className="max-w-full whitespace-pre-wrap break-words px-4 py-4 font-mono text-xs leading-relaxed text-zinc-100 sm:px-5 sm:text-[13px]">
            <code>{MASTER_AI_PROMPT}</code>
          </pre>
        </div>
      </section>

      {/* STEP 1: 5 VERIFIED OPEN-SOURCE REPOS */}
      <section id="repolar" className="space-y-5">
        <div>
          <div className="eyebrow">ADIM 01 · DOĞRULANMIŞ AÇIK KAYNAK DEPOLAR</div>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl">Sistemde Kullanılan 5 Ücretsiz GitHub Deposu</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Tüm bağlantılar canlı olarak doğrulandı. İster doğrudan repoları incele, ister aşağıdaki tek komutla hepsini 30 saniyede kur.
          </p>
        </div>

        <div className="grid min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REPOS.map((item) => (
            <a
              key={item.repo}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 flex-col justify-between rounded-2xl border hairline bg-surface p-5 transition hover:-translate-y-0.5 hover:border-[#7d9f31]/60 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#c8f560]/30 px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--foreground)]">
                    {item.badge}
                  </span>
                  <ExternalLink className="h-4 w-4 text-muted transition group-hover:text-[var(--foreground)]" />
                </div>
                <h3 className="mt-3 text-lg font-bold tracking-tight">{item.name}</h3>
                <p className="mt-1 break-all font-mono text-xs text-[#617d22] dark:text-[#c8f560]">{item.repo}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.summary}</p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold">
                <span>GitHub&apos;da aç</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* STEP 2: 30-SECOND INSTALL (WINDOWS / MAC / NO-CODE) */}
      <section id="kurulum" className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="eyebrow">ADIM 02 · TEK KOMUT VEYA KODSUZ KURULUM</div>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl">29 Ücretsiz Skilli Bilgisayarına Kur</h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-xl border hairline bg-surface p-1">
            {(
              [
                ["windows", "Windows PowerShell"],
                ["mac", "macOS / Linux"],
                ["nocode", "Kodsuz (Sadece Kopyala)"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setOsTab(key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  osTab === key
                    ? "bg-[#10120f] text-[#c8f560] dark:bg-[#c8f560] dark:text-[#10120f]"
                    : "text-muted hover:text-[var(--foreground)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {osTab === "nocode" ? (
          <div className="rounded-2xl border hairline bg-surface p-6">
            <h3 className="text-lg font-bold">Terminal veya Git Bilmeden 1 Dakikada Kullanım</h3>
            <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-muted">
              <li>
                Yukarıdaki <strong className="text-[var(--foreground)]">Jakeschincariol/instagram-agent-skill</strong> veya{" "}
                <strong className="text-[var(--foreground)]">Ootto-AI/claude-content-skills</strong> bağlantısını aç.
              </li>
              <li>
                Sağ üstteki yeşil <strong className="text-[var(--foreground)]">Code → Download ZIP</strong> düğmesine basıp bilgisayarına indir.
              </li>
              <li>
                İstediğin yeteneğin klasörüne gir (örneğin <code className="rounded bg-black/10 px-1.5 py-0.5 dark:bg-white/10">skills/ig-reel/SKILL.md</code>) ve metni kopyalayıp doğrudan ücretsiz Claude, Gemini veya ChatGPT sohbetine yapıştır.
              </li>
              <li>
                Ardından alttaki <strong className="text-[var(--foreground)]">voice.md</strong> şablonunu sohbete ver — ajan hemen senin tonunda çalışmaya başlar!
              </li>
            </ol>
          </div>
        ) : (
          <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border hairline bg-[#0d1118] text-zinc-100">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-zinc-300">
                <Terminal className="h-4 w-4 shrink-0 text-[#c8f560]" />
                <span className="break-words">{INSTALL_SNIPPETS[osTab].label}</span>
              </div>
              <CopyButton text={INSTALL_SNIPPETS[osTab].cmd} label="Komutu Kopyala" />
            </div>
            <pre className="max-w-full overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#e4e4e7] sm:p-5 sm:text-[13px]">
              <code>{INSTALL_SNIPPETS[osTab].cmd}</code>
            </pre>
            <div className="border-t border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-zinc-400 sm:px-5">
              {INSTALL_SNIPPETS[osTab].note}
            </div>
          </div>
        )}
      </section>

      {/* STEP 3: COPY-PASTE AGENT PROMPTS & VOICE.MD */}
      <section id="promptlar" className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="eyebrow">ADIM 03 · KOPYALA-YAPIŞTIR AJAN KARAKTERLERİ</div>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl">2 Ajanın Promptları ve voice.md Şablonu</h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-xl border hairline bg-surface p-1">
            {(
              [
                ["kurgu", "01 · KURGU-01"],
                ["radar", "02 · RADAR-02"],
                ["voice", "03 · voice.md Şablonu"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPromptTab(key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  promptTab === key
                    ? "bg-[#10120f] text-[#c8f560] dark:bg-[#c8f560] dark:text-[#10120f]"
                    : "text-muted hover:text-[var(--foreground)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={`overflow-hidden rounded-2xl border-2 ${activePrompt.accent} bg-[#0d1118] text-zinc-100`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5">
            <div>
              <h3 className="text-sm font-extrabold text-white sm:text-base">{activePrompt.title}</h3>
              <p className="mt-0.5 text-xs text-zinc-400">{activePrompt.subtitle}</p>
            </div>
            <CopyButton text={activePrompt.text} label="Metni Kopyala" />
          </div>
          <pre className="whitespace-pre-wrap p-4 font-mono text-xs leading-relaxed text-zinc-100 sm:p-5 sm:text-[13px]">
            {activePrompt.text}
          </pre>
        </div>
      </section>

      {/* STEP 4: 0 TL TURKISH VOICE + VISUAL ORB */}
      <section id="ses" className="space-y-5">
        <div>
          <div className="eyebrow">ADIM 04 · 0 TL TÜRKÇE SES &amp; CANLI KÜRE</div>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl">Ajanına Akıcı Türkçe Ses Ekle</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Ücretli ses abonelikleri yerine kendi bilgisayarında yerel çalışan <code className="rounded bg-surface px-1.5 py-0.5">faster-whisper</code> + <code className="rounded bg-surface px-1.5 py-0.5">edge-tts</code> ikilisiyle 6 satırda akıcı Türkçe ses üretebilirsin.
          </p>
        </div>

        <div className="grid min-w-0 gap-4 lg:grid-cols-2">
          <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border hairline bg-[#0d1118] text-zinc-100">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-zinc-300">
                <Mic className="h-4 w-4 shrink-0 text-[#c8f560]" /> 1. Python Paketleri (0 TL)
              </span>
              <CopyButton text={VOICE_PY_CMD} />
            </div>
            <pre className="max-w-full overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#e4e4e7]">
              <code>{VOICE_PY_CMD}</code>
            </pre>
            <div className="border-t border-white/10 px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-zinc-300">2. Çekim Öncesi Yerel Kanca &amp; Süre Testi</span>
                <CopyButton text={QA_COMMANDS} />
              </div>
              <pre className="mt-2 max-w-full overflow-x-auto font-mono text-xs leading-relaxed text-zinc-300">
                <code>{QA_COMMANDS}</code>
              </pre>
            </div>
          </div>

          <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border hairline bg-[#0d1118] text-zinc-100">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
              <span className="text-xs font-bold text-zinc-300">6 Satırda Akıcı Türkçe Ajan Sesi (test_ses.py)</span>
              <CopyButton text={VOICE_SAMPLE_CODE} />
            </div>
            <pre className="max-w-full overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#e4e4e7]">
              <code>{VOICE_SAMPLE_CODE}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* STEP 5: INTERACTIVE 8-POINT 0-3s HOOK CHECKLIST */}
      <section id="kontrol" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">ADIM 05 · İNTERAKTİF ÇEKİM ÖNCESİ TEST</div>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl">8 Maddelik 0–3 Saniye Kanca Kontrol Listesi</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Kamerayı açmadan önce videonu aşağıdaki 8 gerçek kurala göre işaretle. Hepsi tamamsa yayına hazırsın.
            </p>
          </div>
          <div className="rounded-xl border hairline bg-surface px-4 py-2.5 text-sm font-extrabold">
            Skor:{" "}
            <span className={checked.length === 8 ? "text-[#65a30d]" : ""}>
              {checked.length} / 8 {checked.length === 8 ? "· YAYINA HAZIR ✓" : ""}
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {HOOK_CHECKLIST.map((item) => {
            const isOn = checked.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  isOn
                    ? "border-[#7d9f31] bg-[#c8f560]/18"
                    : "hairline bg-surface hover:bg-[var(--surface-strong)]"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-black ${
                    isOn
                      ? "border-[#65a30d] bg-[#c8f560] text-[#10120f]"
                      : "border-current/30 text-transparent"
                  }`}
                >
                  ✓
                </span>
                <span>
                  <strong className="block text-sm font-bold">
                    {item.id}. {item.title}
                  </strong>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">{item.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* FAQ: ZERO FRUSTRATION GUARANTEE */}
      <section id="sss" className="space-y-4">
        <div>
          <div className="eyebrow">SORUN GİDERME · SIK SORULANLAR</div>
          <h2 className="font-display mt-2 text-3xl sm:text-4xl">Takılırsan Buraya Bak</h2>
        </div>

        <div className="divide-y divide-[var(--line)] overflow-hidden rounded-2xl border hairline bg-surface">
          {FAQS.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold transition hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                >
                  <span className="text-sm sm:text-base">{item.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                {open ? (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-muted">{item.a}</div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM PDF REPEAT + URETIR ECOSYSTEM BRIDGE */}
      <section className="rounded-3xl border hairline bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="eyebrow">ÜRETİR YAPAY ZEKÂ EKOSİSTEMİ</div>
            <h2 className="font-display mt-2 text-2xl sm:text-3xl">Rehberi İndir, Üretir Araçlarını Keşfet</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Teknik terimsiz AI sözlüğü, 20 meslek için hazır görev rehberi ve 6 ücretsiz Üretir masaüstü yazılımı tek çatı altında.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={PDF_URL}
              download="THEZENCIRSAI_2_Ajan_29_Skill_Kurulum_Rehberi.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-[#c8f560] px-5 py-3 text-xs font-extrabold text-[#12190c] transition hover:brightness-95"
            >
              <Download className="h-4 w-4" /> PDF İndir
            </a>
            <Link
              href="/uretir-ai"
              className="inline-flex items-center gap-1.5 rounded-xl border hairline bg-[var(--background)] px-4 py-3 text-xs font-bold transition hover:bg-[var(--surface-strong)]"
            >
              <BookOpen className="h-4 w-4" /> UretirAI Merkezi
            </Link>
            <Link
              href="/ai-sozlugu"
              className="inline-flex items-center gap-1.5 rounded-xl border hairline bg-[var(--background)] px-4 py-3 text-xs font-bold transition hover:bg-[var(--surface-strong)]"
            >
              AI Sözlüğü
            </Link>
            <Link
              href="/meslekler"
              className="inline-flex items-center gap-1.5 rounded-xl border hairline bg-[var(--background)] px-4 py-3 text-xs font-bold transition hover:bg-[var(--surface-strong)]"
            >
              20 Meslek Rehberi
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
