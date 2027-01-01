"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type LabTab = "crash" | "press" | "flood";

export function SimulasyonPhysicsLab() {
  const [tab, setTab] = useState<LabTab>("crash");

  // 1. Araç Çarpışma & Fren Mesafesi
  const [speedKmh, setSpeedKmh] = useState(125);
  const [massKg, setMassKg] = useState(1600);
  const [surface, setSurface] = useState<"dry" | "wet" | "ice">("wet");

  // 2. Hidrolik Pres MPa
  const [pressTons, setPressTons] = useState(500);
  const [areaCm2, setAreaCm2] = useState(250);

  // 3. Sel Suyu & Deprem
  const [waterCm, setWaterCm] = useState(35);
  const [floodCarKg, setFloodCarKg] = useState(1600);

  // Hesaplar — Araç Çarpışma
  const speedMs = speedKmh / 3.6;
  const kineticKj = (0.5 * massKg * speedMs * speedMs) / 1000;
  const equivDropMeters = (speedMs * speedMs) / (2 * 9.81);
  const equivFloors = Math.max(1, Math.round(equivDropMeters / 3.0));
  const mu = surface === "dry" ? 0.8 : surface === "wet" ? 0.48 : 0.16;
  const reactionM = speedMs * 1.0;
  const brakingM = (speedMs * speedMs) / (2 * mu * 9.81);
  const totalStopM = reactionM + brakingM;
  const impactG = (speedMs * speedMs) / (2 * 0.65 * 9.81); // ~65 cm modern ezilme bölgesi

  // Hesaplar — Hidrolik Pres
  const forceN = pressTons * 1000 * 9.81;
  const areaM2 = Math.max(0.001, areaCm2 / 10000);
  const stressMpa = forceN / areaM2 / 1_000_000;

  const materials = [
    { name: "Kırmızı Tuğla", limit: 15 },
    { name: "C30 Betonarme", limit: 30 },
    { name: "Temperli Cam", limit: 140 },
    { name: "Yapısal Çelik (S235)", limit: 235 },
    { name: "Titanyum Alaşım (Ti-6Al-4V)", limit: 880 },
  ];

  // Hesaplar — Sel Suyu
  // Yaklaşık binek araç su altı taban alanı ~7.2 m², taban yüksekliği 15 cm
  const submergedDepthM = Math.max(0, (waterCm - 14) / 100);
  const buoyancyKg = Math.min(floodCarKg, Math.round(submergedDepthM * 7.2 * 1000));
  const remainingGripPct = Math.max(0, Math.round(((floodCarKg - buoyancyKg) / floodCarKg) * 100));
  const floodRisk =
    waterCm >= 50 || remainingGripPct <= 35
      ? { label: "KRİTİK — ARAÇ YÜZER VE SÜRÜKLENİR", color: "#ef4444" }
      : waterCm >= 28 || remainingGripPct <= 68
        ? { label: "YÜKSEK RİSK — AKINTIDA TUTUNMA KAYBOLUR", color: "#f97316" }
        : { label: "DİKKAT — MOTOR SU EMME VE GİZLİ ÇUKUR RİSKİ", color: "#eab308" };

  return (
    <section className="mx-auto max-w-5xl px-4 pb-12 pt-4">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#120c31] text-white shadow-2xl">
        {/* Üst Başlık + 3B Gerçek Render Vitrini */}
        <div className="border-b border-white/10 bg-gradient-to-r from-[#171042] via-[#1d1352] to-[#171042] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ef5f18]/40 bg-[#ef5f18]/15 px-3 py-1 text-xs font-semibold text-[#ff935c]">
                ● 3B FİZİK DENEY MASASI
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Rakamlarla Kendin Dene: Kendi Hızını, Tonajını ve Suyu Test Et
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-white/75">
                Aşağıdaki çubukları kaydır; 140&apos;la çarpmanın kaçıncı kattan düşmeye denk geldiğini, 500 ton presin hangi malzemeyi parçaladığını ve 30 santim sel suyunun arabayı nasıl hafiflettiğini anında gör.
              </p>
            </div>
            <Link
              href="/iletisim"
              className="rounded-xl border border-[#ef5f18] bg-[#ef5f18] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#ff732e]"
            >
              Özel 3B Simülasyon İste →
            </Link>
          </div>

          {/* Kendi Telifsiz 3B Fizik Render Vitrinimiz */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0826]">
              <div className="relative aspect-video w-full">
                <Image
                  src="/simulasyon/arac-duvar-carpisma-3b.jpg"
                  alt="125 km/s hızla sağlam tuğla bariyere çarpan 3B otomobil ve hacimsel toz simülasyonu"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <figcaption className="flex items-center justify-between px-4 py-3 text-xs text-white/80">
                <span><strong>Araç Bariyer Çarpışma Testi</strong> · 125 km/s · 3B Katı Cisim &amp; Toz</span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] text-[#ff935c]">Özgün 3B</span>
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0826]">
              <div className="relative aspect-video w-full">
                <Image
                  src="/simulasyon/bina-yikimi-3b.jpg"
                  alt="5 katlı betonarme binanın kademeli kolon kırılması ve kontrollü yıkım 3B fizik simülasyonu"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <figcaption className="flex items-center justify-between px-4 py-3 text-xs text-white/80">
                <span><strong>Kontrollü Yapısal Yıkım</strong> · 5 Kat · Kolon Kırılma Mekaniği</span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] text-[#ff935c]">Özgün 3B</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Sekmeler */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#171042]/70 px-6 py-3">
          {[
            { id: "crash" as const, label: "🚗 Araç Çarpışma & Fren Mesafesi" },
            { id: "press" as const, label: "⚙️ 1000 Ton Hidrolik Pres (MPa)" },
            { id: "flood" as const, label: "🌊 Sel Suyu Araç Sürüklenme Testi" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                tab === item.id
                  ? "bg-[#ef5f18] text-white shadow"
                  : "bg-[#261a66]/80 text-white/75 hover:bg-[#261a66] hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Hesaplayıcı İçeriği */}
        <div className="p-6 sm:p-8">
          {tab === "crash" && (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-5">
                <div>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-white/80">Çarpışma Hızı</span>
                    <strong className="text-[#ff935c]">{speedKmh} km/s ({speedMs.toFixed(1)} m/s)</strong>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={220}
                    step={5}
                    value={speedKmh}
                    onChange={(e) => setSpeedKmh(Number(e.target.value))}
                    className="w-full accent-[#ef5f18]"
                  />
                </div>
                <div>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-white/80">Araç Kütlesi (Sürücü + Yük)</span>
                    <strong className="text-[#ff935c]">{massKg} kg</strong>
                  </div>
                  <input
                    type="range"
                    min={900}
                    max={2800}
                    step={50}
                    value={massKg}
                    onChange={(e) => setMassKg(Number(e.target.value))}
                    className="w-full accent-[#ef5f18]"
                  />
                </div>
                <div>
                  <span className="mb-2 block text-sm text-white/80">Zemin Durumu</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "dry" as const, label: "Kuru Asfalt" },
                      { id: "wet" as const, label: "Islak Asfalt" },
                      { id: "ice" as const, label: "Buzlu Yol" },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSurface(s.id)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          surface === s.id
                            ? "border-[#ef5f18] bg-[#ef5f18]/20 text-white"
                            : "border-white/15 bg-white/5 text-white/70 hover:text-white"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#171042] p-4">
                  <div className="text-xs text-white/65">Kinetik Çarpma Enerjisi</div>
                  <div className="mt-1 text-2xl font-bold text-[#ff935c]">{kineticKj.toFixed(0)} kJ</div>
                  <div className="mt-1 text-[11px] text-white/60">E = ½ · m · v²</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#171042] p-4">
                  <div className="text-xs text-white/65">Eşdeğer Düşüş Yüksekliği</div>
                  <div className="mt-1 text-2xl font-bold text-white">{equivDropMeters.toFixed(1)} m</div>
                  <div className="mt-1 text-[11px] text-[#ff935c]">≈ {equivFloors} katlı binadan düşüş</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#171042] p-4">
                  <div className="text-xs text-white/65">Toplam Durma Mesafesi</div>
                  <div className="mt-1 text-2xl font-bold text-white">{totalStopM.toFixed(1)} m</div>
                  <div className="mt-1 text-[11px] text-white/60">
                    Tepki {reactionM.toFixed(0)} m + Fren {brakingM.toFixed(0)} m
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#171042] p-4">
                  <div className="text-xs text-white/65">Ortalama Darbe İvmesi</div>
                  <div className="mt-1 text-2xl font-bold text-white">{impactG.toFixed(0)} G</div>
                  <div className="mt-1 text-[11px] text-white/60">65 cm ezilme bölgesinde</div>
                </div>
              </div>
            </div>
          )}

          {tab === "press" && (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-5">
                <div>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-white/80">Hidrolik Pres Kuvveti</span>
                    <strong className="text-[#ff935c]">{pressTons} Ton</strong>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={1000}
                    step={25}
                    value={pressTons}
                    onChange={(e) => setPressTons(Number(e.target.value))}
                    className="w-full accent-[#ef5f18]"
                  />
                </div>
                <div>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-white/80">Numune Temas Alanı</span>
                    <strong className="text-[#ff935c]">{areaCm2} cm²</strong>
                  </div>
                  <input
                    type="range"
                    min={25}
                    max={1200}
                    step={25}
                    value={areaCm2}
                    onChange={(e) => setAreaCm2(Number(e.target.value))}
                    className="w-full accent-[#ef5f18]"
                  />
                </div>
                <div className="rounded-2xl border border-[#ef5f18]/35 bg-[#171042] p-4">
                  <div className="text-xs text-white/65">Oluşan Yüzey Gerilmesi (σ = F / A)</div>
                  <div className="mt-1 text-3xl font-bold text-[#ff935c]">{stressMpa.toFixed(1)} MPa</div>
                  <div className="mt-1 text-xs text-white/70">
                    Kuvvet: {(forceN / 1000).toFixed(0)} kN · 1 MPa ≈ 10.2 kgf/cm²
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {materials.map((m) => {
                  const crushed = stressMpa >= m.limit;
                  const pct = Math.min(100, Math.round((stressMpa / m.limit) * 100));
                  return (
                    <div key={m.name} className="rounded-xl border border-white/10 bg-[#171042] p-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">{m.name} ({m.limit} MPa)</span>
                        <span className={crushed ? "font-bold text-red-400" : "font-bold text-emerald-400"}>
                          {crushed ? `KIRILIR (${(stressMpa / m.limit).toFixed(1)}×)` : `DAYANIR (%${pct})`}
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: crushed ? "#ef4444" : "#22c55e",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "flood" && (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-5">
                <div>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-white/80">Akan Sel Suyu Yüksekliği</span>
                    <strong className="text-[#ff935c]">{waterCm} cm</strong>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={90}
                    step={5}
                    value={waterCm}
                    onChange={(e) => setWaterCm(Number(e.target.value))}
                    className="w-full accent-[#ef5f18]"
                  />
                </div>
                <div>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-white/80">Araç Ağırlığı</span>
                    <strong className="text-[#ff935c]">{floodCarKg} kg</strong>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={2600}
                    step={50}
                    value={floodCarKg}
                    onChange={(e) => setFloodCarKg(Number(e.target.value))}
                    className="w-full accent-[#ef5f18]"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-white/10 bg-[#171042] p-4">
                  <div className="text-xs font-bold" style={{ color: floodRisk.color }}>
                    {floodRisk.label}
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-xs text-white/65">Arşimed Kaldırma Etkisi</div>
                      <div className="text-xl font-bold text-white">~{buoyancyKg} kg</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/65">Kalan Zemin Tutunması</div>
                      <div className="text-xl font-bold text-[#ff935c]">%{remainingGripPct}</div>
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-white/70">
                  AFAD güvenlik kuralı: 30 cm hareketli sel suyu çoğu binek otomobili, 60 cm akıntı ise ağır SUV araçları sürükleyebilir. Derinliğini görmediğiniz akan suya girmeyin.
                </p>
              </div>
            </div>
          )}

          <p className="mt-6 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-white/55">
            Kısa Not: Buradaki 3B sahneler ve hesaplar işin fiziğini gözle görülür kılmak için hazırlandı. Gerçek bir bina için karot/yapı denetim raporu veya bir kaza dosyası için resmî bilirkişi raporu yerine geçmez.
          </p>
        </div>
      </div>
    </section>
  );
}
