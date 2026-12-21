"use client";
import { useState } from "react";
import Link from "next/link";
import provinces from "@/lib/haber-ai/provinces.json";
import map from "@/lib/haber-ai/map.json";
import type { StartupEntry } from "@/lib/startup-directory";

export function StartupDirectory({
  mode,
  startupEntries,
  initialCity = "",
}: {
  mode: "harita" | "marketplace" | "marketcap";
  startupEntries: StartupEntry[];
  initialCity?: string;
}) {
  const [city, setCity] = useState(initialCity);
  const [query, setQuery] = useState("");
  const entries = startupEntries.filter(
    (e) =>
      (!city || e.cityCode === city) &&
      (!query || (e.name + " " + e.product + " " + e.description).toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR")))
  );
  const title = { harita: "Girişim & Üretici Haritası", marketplace: "Marketplace", marketcap: "Girişim Haritası" }[mode];

  return (
    <div className="section-wrap category-hub">
      <Link href="/ekosistem">← Ekosistem</Link>
      <header>
        <p className="rule-label">EKOSİSTEM / DOĞRULANMIŞ ÜRETİCİ VE GİRİŞİMLER</p>
        <h1>
          {title}
          <span>.</span>
        </h1>
        <p>
          {mode === "harita"
            ? "Türkiye genelindeki üreticileri, teknoloji girişimlerini ve Üretir ürünlerini şehirlerinden keşfedin."
            : "Bağımsız girişimlerin, yerli sanayi liderlerinin ve UretirAI ürünlerinin doğrulanmış keşif kataloğu."}
        </p>
      </header>
      <nav className="directory-tabs" aria-label="Ekosistem bölümleri">
        {(["harita", "marketplace"] as const).map((m) => (
          <Link aria-current={mode === m ? "page" : undefined} href={"/ekosistem/" + m} key={m}>
            {m === "harita" ? "Harita" : "Marketplace"}
          </Link>
        ))}
        <Link href="/ne-uretir">Ne Üretir? Atlası</Link>
      </nav>
      <p className="flex flex-wrap gap-3">
        <Link className="member-primary" href="/uretir-map">
          Yeni Üretir Map (81 İl Oylamalı Girişim Haritası) ↗
        </Link>
        <Link className="member-primary" href="/uretir-id">
          Girişimini haritaya ekle ↗
        </Link>
      </p>
      <div className="directory-filters">
        <label>
          Şehir
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">Tüm Türkiye ({startupEntries.length} kayıt)</option>
            {provinces.map((p) => (
              <option value={p.code} key={p.code}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Girişim veya ürün ara
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Örn. UretirAI, tekstil, enerji..." />
        </label>
      </div>
      {mode === "harita" && (
        <div className="directory-map">
          <svg viewBox="0 0 1007.478 527.323" aria-label="Türkiye girişim haritası">
            {map.map((p) => (
              <g
                key={p.code}
                role="button"
                tabIndex={0}
                aria-label={p.name}
                aria-pressed={city === p.code}
                className={(city === p.code ? "selected " : "") + (startupEntries.some((e) => e.cityCode === p.code) ? "has-entry" : "")}
                onClick={() => setCity(city === p.code ? "" : p.code)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setCity(city === p.code ? "" : p.code);
                  }
                }}
              >
                <title>{p.name}</title>
                {p.paths.map((d, i) => (
                  <path d={d} key={i} />
                ))}
              </g>
            ))}
          </svg>
        </div>
      )}
      <div aria-live="polite" className="directory-result">
        <h2>
          {provinces.find((p) => p.code === city)?.name ?? "Türkiye"} · {entries.length} kayıt
        </h2>
        {entries.length ? (
          entries.map((e) => {
            const isCurated = e.id.startsWith("curated-");
            const profileHref = e.internalHref ?? (isCurated ? e.website : "/ekosistem/girisim/" + e.id);
            const external = profileHref.startsWith("http");
            return (
              <article key={e.id}>
                <h3>
                  {external ? (
                    <a href={profileHref} target="_blank" rel="noopener noreferrer">
                      {e.name} ↗
                    </a>
                  ) : (
                    <Link href={profileHref}>{e.name} ↗</Link>
                  )}
                </h3>
                <p>{e.description}</p>
                <p>
                  <strong>Ürün / Alan:</strong> {e.product}
                </p>
                {external ? (
                  <a href={profileHref} target="_blank" rel="noopener noreferrer">
                    Resmî siteyi incele →
                  </a>
                ) : (
                  <Link href={profileHref}>Profili ve detayları incele →</Link>
                )}
              </article>
            );
          })
        ) : (
          <p>
            Bu şehirde henüz filtrenize uyan kayıt yok. Tüm Türkiye kayıtlarını görmek için{" "}
            <button type="button" onClick={() => { setCity(""); setQuery(""); }} className="underline">
              filtreyi temizleyin
            </button>{" "}
            veya <Link href="/uretir-id">girişiminizi ekleyin</Link>.
          </p>
        )}
      </div>
      <aside className="category-note">
        {mode === "marketplace"
          ? "Bu katalog, doğrulanmış yerli üreticiler ile ücretsiz UretirAI ürünlerini tek vitrinde sunar. Bağımsız girişiminizi Üretir ID ile ücretsiz ekleyebilirsiniz."
          : "Harita 81 ili kapsar; kurucu üreticiler resmî kaynaklarla doğrulanarak listelenir. Yeni girişimler inceleme sonrası haritaya eklenir."}
      </aside>
    </div>
  );
}
