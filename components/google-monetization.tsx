import Link from "next/link";
import Script from "next/script";
import { AdSenseUnit } from "@/components/adsense-unit";
import { analyticsAttributes } from "@/lib/analytics";
import { isValidAdSenseSlot, selectHighRpmBridge } from "@/lib/monetization";

const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
const verification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const sponsorTitle = process.env.NEXT_PUBLIC_SPONSOR_TITLE?.trim();
const sponsorDesc = process.env.NEXT_PUBLIC_SPONSOR_DESC?.trim();
const sponsorUrl = process.env.NEXT_PUBLIC_SPONSOR_URL?.trim();

export { isValidAdSenseSlot };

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

/**
 * KVKK & Google Consent Mode v2 uyumlu GA4 başlatıcı:
 * Kullanıcı açıkça "Tümünü Kabul Et" seçeneğini onaylayana kadar
 * ad_storage / analytics_storage / ad_user_data / ad_personalization varsayılan "denied" başlar.
 */
export function GoogleAnalytics() {
  if (!gaMeasurementId && !clientId) return null;
  return (
    <>
      <Script id="google-consent-default" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
var __uretirSaved = "";
try { __uretirSaved = localStorage.getItem("uretir-cookie-notice-v2") || ""; } catch (e) {}
var __uretirGranted = __uretirSaved.indexOf("accepted:") === 0;
gtag("consent", "default", {
  ad_storage: __uretirGranted ? "granted" : "denied",
  analytics_storage: __uretirGranted ? "granted" : "denied",
  ad_user_data: __uretirGranted ? "granted" : "denied",
  ad_personalization: __uretirGranted ? "granted" : "denied",
  wait_for_update: 500
});`}
      </Script>
      {gaMeasurementId && (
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
      )}
    </>
  );
}

export function GoogleSiteVerification() {
  return verification ? <meta name="google-site-verification" content={verification} /> : null;
}

export function AdSlot({
  slot,
  format = "auto",
  layout,
}: {
  slot: string;
  format?: string;
  layout?: "in-article";
}) {
  const normalizedSlot = slot.trim();
  if (clientId && isValidAdSenseSlot(normalizedSlot)) {
    return (
      <AdSenseUnit
        clientId={clientId}
        slot={normalizedSlot}
        format={format}
        layout={layout}
        minHeight={layout === "in-article" ? 140 : 100}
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
            {...analyticsAttributes({ event: "sponsor_cta_click", surface: "monetization", target: "active-sponsor" })}
          >
            İncele ↗
          </a>
        </div>
      </aside>
    );
  }

  const bridge = selectHighRpmBridge(slot);

  return (
    <aside aria-label="Önerilen finansal karşılaştırma aracı" className="rounded-2xl border hairline bg-[color:var(--surface)] p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-muted">
            <span className="rounded bg-[#c8f560]/30 px-2 py-0.5 text-black dark:text-[#c8f560]">{bridge.badge}</span>
            <Link
              href="/sponsorluk"
              className="underline hover:opacity-80"
              {...analyticsAttributes({ event: "sponsor_cta_click", surface: "monetization", target: "slot-sponsor-link" })}
            >
              Bu alanda sponsor olun
            </Link>
          </div>
          <p className="mt-1.5 text-sm font-bold">{bridge.label}</p>
          <p className="mt-0.5 text-xs text-muted">{bridge.sub}</p>
        </div>
        <Link
          href={bridge.href}
          className="inline-flex shrink-0 items-center rounded-xl bg-[color:var(--foreground)] px-4 py-2.5 text-xs font-extrabold text-[color:var(--background)] transition hover:opacity-90"
          {...analyticsAttributes({ event: "high_cpc_bridge_click", surface: "monetization", target: bridge.target })}
        >
          {bridge.cta}
        </Link>
      </div>
    </aside>
  );
}
