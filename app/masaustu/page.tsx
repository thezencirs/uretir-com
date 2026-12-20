import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DesktopSuiteHub } from "@/components/desktop-suite-hub";
import { getDesktopManifest } from "@/lib/masaustu-store";

export const metadata: Metadata = {
  title: "Masaüstü Araçları — Uretir Paketi",
  description:
    "Ücretsiz, reklamsız ve tek tıkla güncellenen 6 Windows masaüstü aracı: UretirPin, UretirLine, UretirRef, Uretir Arşiv, Uretir Oku ve Uretir Studio.",
  alternates: { canonical: "/masaustu" },
  openGraph: {
    title: "Masaüstü Araçları — Üretir",
    description:
      "Tek tıkla indirilen, SHA-256 doğrulamalı ve kendi kendini güncelleyen 6 hafif Windows masaüstü yazılımı.",
    url: "/masaustu",
    type: "website",
  },
};

export default function MasaustuPage() {
  const manifest = getDesktopManifest();

  return (
    <div className="page-reveal">
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Araçlar", href: "/araclar" }, { label: "Masaüstü Paketleri" }]} />
        <div className="mt-12 grid gap-10 border-b hairline pb-14 md:grid-cols-[1.18fr_.82fr] md:items-end md:pb-16">
          <div>
            <p className="rule-label">Üretir / Masaüstü Paketi</p>
            <h1 className="mt-6 display-lg">
              Masaüstü<br />
              <span className="italic text-[#769d32]">araçları.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted">
              Günlük üretim, tasarım, belge okuma ve video kayıt akışlarını hızlandıran 6 hafif Windows yazılımı.
              Hepsi reklamsız, SHA-256 doğrulamalı, tek tıkla güncellenebilir ve doğrudan geri bildirim desteklidir.
            </p>
          </div>
          <div className="grid max-w-sm grid-cols-3 border-t hairline pt-5 text-sm">
            <div>
              <p className="font-display text-4xl">{String(manifest.apps.length).padStart(2, "0")}</p>
              <p className="mt-2 text-xs text-muted">Masaüstü aracı</p>
            </div>
            <div>
              <p className="font-display text-4xl">{manifest.releaseTag}</p>
              <p className="mt-2 text-xs text-muted">Aktif sürüm</p>
            </div>
            <div>
              <p className="font-display text-4xl">%0</p>
              <p className="mt-2 text-xs text-muted">Reklam & takip</p>
            </div>
          </div>
        </div>
      </div>

      <DesktopSuiteHub manifest={manifest} />
    </div>
  );
}
