import Link from "next/link";
import Script from "next/script";

const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
const verification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const sponsorTitle = process.env.NEXT_PUBLIC_SPONSOR_TITLE?.trim();
const sponsorDesc = process.env.NEXT_PUBLIC_SPONSOR_DESC?.trim();
const sponsorUrl = process.env.NEXT_PUBLIC_SPONSOR_URL?.trim();

export function GoogleMonetization() {
  if (!clientId) return null;
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`}
      crossOrigin="anonymous"
    />
  );
}

export function GoogleAnalytics() {
  if (!gaMeasurementId) return null;
  return (
    <>
      <Script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${gaMeasurementId}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}

export function GoogleSiteVerification() {
  return verification ? <meta name="google-site-verification" content={verification} /> : null;
}

export function AdSlot({ slot, format = "auto" }: { slot: string; format?: string }) {
  const normalizedSlot = slot.trim();
  const isNumericAdSlot = /^\d{6,}$/.test(normalizedSlot);
  if (clientId && isNumericAdSlot) {
    return (
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight: 90 }}
        data-ad-client={clientId}
        data-ad-slot={normalizedSlot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    );
  }

  if (sponsorTitle && sponsorUrl) {
    return (
      <aside aria-label="Sponsorlu içerik" className="rounded-2xl border hairline bg-[color:var(--surface)] p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-muted">SPONSORLU İŞ BİRLİĞİ</span>
            <p className="mt-1 text-sm font-bold">{sponsorTitle}</p>
            {sponsorDesc && <p className="mt-0.5 text-xs text-muted">{sponsorDesc}</p>}
          </div>
          <a
            href={sponsorUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center rounded-xl bg-[color:var(--foreground)] px-4 py-2 text-xs font-extrabold text-[color:var(--background)]"
          >
            İncele ↗
          </a>
        </div>
      </aside>
    );
  }

  const isPropertyOrCity = /insaat|emlak|province|ev/i.test(slot);
  const primaryHref = isPropertyOrCity ? "/puan-ai" : "/memur-ai/emekli-banka-promosyonu-karsilastirma";
  const primaryLabel = isPropertyOrCity
    ? "Banka & Kredi Kartı Puan Kampanyalarını Karşılaştır (PuanAI)"
    : "En Yüksek Emekli & Maaş Banka Promosyonlarını Gör (20.000 TL'ye Varan)";
  const primarySub = isPropertyOrCity
    ? "Yapı market, mobilya, sigorta ve fatura harcamalarında resmî banka iadelerini tek ekranda inceleyin."
    : "Kamu ve özel bankaların güncel nakit promosyon + otomatik fatura ödüllerini karşılaştırın.";

  return (
    <aside aria-label="Önerilen finansal karşılaştırma aracı" className="rounded-2xl border hairline bg-[color:var(--surface)] p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-muted">
            <span className="rounded bg-[#c8f560]/30 px-2 py-0.5 text-black dark:text-[#c8f560]">ÜRETİR FİNANS RADARI</span>
            <Link href="/iletisim" className="underline hover:opacity-80">
              Bu alanda sponsor olun
            </Link>
          </div>
          <p className="mt-1.5 text-sm font-bold">{primaryLabel}</p>
          <p className="mt-0.5 text-xs text-muted">{primarySub}</p>
        </div>
        <Link
          href={primaryHref}
          className="inline-flex shrink-0 items-center rounded-xl bg-[color:var(--foreground)] px-4 py-2.5 text-xs font-extrabold text-[color:var(--background)] transition hover:opacity-90"
        >
          Karşılaştır →
        </Link>
      </div>
    </aside>
  );
}
