import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { AiBridgeStudio } from "@/components/ai-bridge/ai-bridge-studio";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DesktopSuiteHub } from "@/components/desktop-suite-hub";
import { galaxyPlanets } from "@/components/galaxy/galaxy-data";
import { getDesktopManifest } from "@/lib/masaustu-store";

export const metadata: Metadata = {
  title: "UretirAI — Herkes İçin Yapay Zekâ Köprüsü ve Üretir Ürünleri",
  description:
    "Yapay zekâ ile günlük hayatın köprüsü: teknik terim olmadan Türkçe görev dönüştürücü, kişisel başlangıç yol haritası, 6 ücretsiz Üretir ürünü ve kategorize edilmiş 15 AI kanalı.",
  alternates: { canonical: "/uretir-ai" },
  openGraph: {
    title: "UretirAI — Herkes İçin Yapay Zekâ ve Üretir Ürünleri",
    description:
      "Yapay zekâyı bilmeden ilk adımını at: Türkçe görev dönüştürücü, kişisel AI yol haritası, 6 ücretsiz Üretir yazılımı ve kategorize AI kanalları tek merkezde.",
    url: "/uretir-ai",
    type: "website",
  },
};

export default function UretirAIPage() {
  const manifest = getDesktopManifest();
  const totalAiChannels = galaxyPlanets.reduce(
    (sum, group) => sum + group.tools.filter((tool) => tool.id !== "uretir-ai").length,
    0
  );

  return (
    <div className="page-reveal">
      <div className="section-wrap py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Araçlar", href: "/araclar" }, { label: "UretirAI" }]} />
        <div className="mt-12 grid gap-10 border-b hairline pb-14 md:grid-cols-[1.18fr_.82fr] md:items-end md:pb-16">
          <div>
            <p className="rule-label">Üretir / UretirAI · AI ile Günlük Hayatın Köprüsü</p>
            <h1 className="mt-6 display-lg">
              UretirAI:<br />
              <span className="italic text-[#769d32]">herkes için üretir.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted">
              Yapay zekâyla yeni tanışan herkes için sakin, sade ve ücretsiz başlangıç noktası: önce{" "}
              <strong>Türkçe görev dönüştürücü</strong> ile ilk adımını at, ardından{" "}
              <strong>{manifest.apps.length} ücretsiz Üretir ürünü</strong> ve{" "}
              <strong>{totalAiChannels} kategorize AI kanalı</strong> ile işini hızlandır.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#ilk-adim"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[color:var(--foreground)] px-5 text-xs font-bold text-[color:var(--background)] transition hover:opacity-85"
              >
                AI&apos;a İlk Adımı At <ArrowDown size={14} aria-hidden="true" />
              </a>
              <a
                href="#urunler"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border hairline px-5 text-xs font-bold transition hover:border-[color:var(--foreground)] hover:bg-[color:var(--surface)]"
              >
                Üretir Ürünleri ({manifest.apps.length}) <ArrowDown size={14} aria-hidden="true" />
              </a>
              <a
                href="#ai-kanallari"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border hairline px-5 text-xs font-bold text-muted transition hover:border-[color:var(--foreground)] hover:text-[color:var(--foreground)]"
              >
                AI Kanalları ({totalAiChannels})
              </a>
            </div>
          </div>

          <div className="grid max-w-sm grid-cols-3 border-t hairline pt-5 text-sm">
            <div>
              <p className="font-display text-4xl">{String(manifest.apps.length).padStart(2, "0")}</p>
              <p className="mt-2 text-xs text-muted">Üretir ürünü</p>
            </div>
            <div>
              <p className="font-display text-4xl">{String(totalAiChannels).padStart(2, "0")}</p>
              <p className="mt-2 text-xs text-muted">AI kanalı</p>
            </div>
            <div>
              <p className="font-display text-4xl">%0</p>
              <p className="mt-2 text-xs text-muted">Reklam & takip</p>
            </div>
          </div>
        </div>
      </div>

      <AiBridgeStudio />

      <DesktopSuiteHub manifest={manifest} showAiChannels />
    </div>
  );
}
