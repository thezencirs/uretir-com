"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Compass,
  Flame,
  MapPin,
  Plus,
  Search,
  Share2,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import provinces from "@/lib/haber-ai/provinces.json";
import turkeyMap from "@/lib/haber-ai/map.json";
import {
  computeProvinceCounts,
  getProvinceName,
  getRegionForCityCode,
  MAP_CATEGORIES,
  MAP_REGIONS,
  type MapRegion,
  type MapStartupCategory,
  type MapStartupItem,
} from "@/lib/uretir-map/startups";

type SortMode = "top" | "featured" | "newest" | "alpha";

type Props = {
  initialStartups: MapStartupItem[];
  initialCity?: string;
};

const VOTES_STORAGE_KEY = "uretir_map_upvoted_ids";
const USER_SUBMISSIONS_KEY = "uretir_map_local_submissions";

export function UretirMapClient({ initialStartups, initialCity = "" }: Props) {
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<MapRegion | "Tümü">("Tümü");
  const [selectedCategory, setSelectedCategory] = useState<MapStartupCategory | "Tümü">("Tümü");
  const [sortMode, setSortMode] = useState<SortMode>("top");
  const [query, setQuery] = useState("");
  const [upvotedIds, setUpvotedIds] = useState<string[]>([]);
  const [localSubmissions, setLocalSubmissions] = useState<MapStartupItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Submission Modal State
  const [submitOpen, setSubmitOpen] = useState(false);
  const [subName, setSubName] = useState("");
  const [subTagline, setSubTagline] = useState("");
  const [subCity, setSubCity] = useState("34");
  const [subCategory, setSubCategory] = useState<MapStartupCategory>("Yapay Zekâ");
  const [subWebsite, setSubWebsite] = useState("");
  const [subSuccess, setSubSuccess] = useState(false);

  useEffect(() => {
    try {
      const savedVotes = window.localStorage.getItem(VOTES_STORAGE_KEY);
      if (savedVotes) setUpvotedIds(JSON.parse(savedVotes) as string[]);
      const savedSubs = window.localStorage.getItem(USER_SUBMISSIONS_KEY);
      if (savedSubs) setLocalSubmissions(JSON.parse(savedSubs) as MapStartupItem[]);
    } catch {
      // ignore storage errors
    }
  }, []);

  const allStartups = useMemo(
    () => [...localSubmissions, ...initialStartups],
    [localSubmissions, initialStartups]
  );

  const provinceCounts = useMemo(() => computeProvinceCounts(allStartups), [allStartups]);
  const coveredProvincesCount = useMemo(() => Object.keys(provinceCounts).length, [provinceCounts]);

  const toggleUpvote = (id: string) => {
    setUpvotedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(VOTES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const getVoteCount = (item: MapStartupItem) => item.baseVotes + (upvotedIds.includes(item.id) ? 1 : 0);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return allStartups
      .filter((item) => {
        if (selectedCity && item.cityCode !== selectedCity) return false;
        if (selectedRegion !== "Tümü" && getRegionForCityCode(item.cityCode) !== selectedRegion) return false;
        if (selectedCategory !== "Tümü" && item.category !== selectedCategory) return false;
        if (q) {
          const hay = `${item.name} ${item.tagline} ${item.description} ${getProvinceName(item.cityCode)} ${item.tags.join(" ")}`.toLocaleLowerCase("tr-TR");
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortMode === "featured") {
          return Number(Boolean(b.featuredToday)) - Number(Boolean(a.featuredToday)) || getVoteCount(b) - getVoteCount(a);
        }
        if (sortMode === "newest") {
          return b.launchedAt.localeCompare(a.launchedAt) || getVoteCount(b) - getVoteCount(a);
        }
        if (sortMode === "alpha") {
          return a.name.localeCompare(b.name, "tr");
        }
        return getVoteCount(b) - getVoteCount(a);
      });
  }, [allStartups, selectedCity, selectedRegion, selectedCategory, query, sortMode, upvotedIds]);

  const provinceLeaderboard = useMemo(() => {
    return Object.entries(provinceCounts)
      .map(([code, count]) => ({ code, name: getProvinceName(code), count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "tr"))
      .slice(0, 10);
  }, [provinceCounts]);

  const totalVotes = useMemo(
    () => allStartups.reduce((sum, item) => sum + getVoteCount(item), 0),
    [allStartups, upvotedIds]
  );

  const handleProvinceClick = (code: string) => {
    setSelectedRegion("Tümü");
    setSelectedCity((prev) => (prev === code ? "" : code));
  };

  const resetFilters = () => {
    setSelectedCity("");
    setSelectedRegion("Tümü");
    setSelectedCategory("Tümü");
    setQuery("");
  };

  const shareStartup = async (item: MapStartupItem) => {
    const url = `${window.location.origin}/uretir-map?city=${item.cityCode}`;
    const text = `${item.name} (${getProvinceName(item.cityCode)}) — ${item.tagline}\n${url}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: item.name, text, url });
      } else {
        await navigator.clipboard.writeText(text);
        setCopiedId(item.id);
        setTimeout(() => setCopiedId(null), 1800);
      }
    } catch {
      // cancelled
    }
  };

  const handleSubmitStartup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = subName.trim();
    const cleanTagline = subTagline.trim();
    if (cleanName.length < 2 || cleanTagline.length < 6) return;
    const cleanUrl = subWebsite.trim().startsWith("http")
      ? subWebsite.trim()
      : subWebsite.trim()
        ? `https://${subWebsite.trim()}`
        : "https://www.uretir.com/uretir-id";

    const newItem: MapStartupItem = {
      id: `local-${Date.now()}`,
      name: cleanName,
      tagline: cleanTagline,
      description: `${getProvinceName(subCity)} şehrinden haritaya önizleme olarak eklendi. Kalıcı yayına alınması için Üretir ID doğrulama akışına iletilebilir.`,
      cityCode: subCity,
      category: subCategory,
      stage: "Canlı Ürün",
      website: cleanUrl,
      monogram: cleanName.slice(0, 2).toLocaleUpperCase("tr-TR"),
      accent: "#c8f560",
      baseVotes: 1,
      featuredToday: true,
      launchedAt: new Date().toISOString().slice(0, 10),
      tags: ["Yeni Öneri", getProvinceName(subCity)],
      verifiedSource: "Önizleme Kaydı · İnceleme Bekliyor",
    };

    const updated = [newItem, ...localSubmissions];
    setLocalSubmissions(updated);
    try {
      window.localStorage.setItem(USER_SUBMISSIONS_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    setSelectedCity(subCity);
    setSubSuccess(true);
    setSubName("");
    setSubTagline("");
    setSubWebsite("");
  };

  const getProvinceFill = (code: string) => {
    const count = provinceCounts[code] ?? 0;
    const isSelected = selectedCity === code;
    const isHovered = hoveredCity === code;
    const inRegion = selectedRegion === "Tümü" || getRegionForCityCode(code) === selectedRegion;

    if (isSelected) return "#c8f560";
    if (!inRegion) return "rgba(148, 163, 184, 0.08)";
    if (isHovered) return "#a3e635";
    if (count >= 5) return "#769d32";
    if (count >= 2) return "#537a24";
    if (count === 1) return "#365319";
    return "rgba(148, 163, 184, 0.16)";
  };

  const activeInfoCode = hoveredCity || selectedCity;

  return (
    <div className="space-y-8">
      {/* Top Interactive 81-Province Türkiye Startup Map Card */}
      <section className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[#101412] text-[#f1f2eb]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-7">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#c8f560]">
              <MapPin size={12} aria-hidden="true" /> İNTERAKTİF 81 İL TÜRKİYE GİRİŞİM HARİTASI
            </p>
            <p className="mt-1 text-xs text-[#b8bfb2]">
              Herhangi bir ile tıkla, o şehrin girişimlerini ve ürünlerini anında filtrele.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {activeInfoCode ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c8f560]/50 bg-[#c8f560]/15 px-3.5 py-1.5 text-xs font-bold text-[#c8f560]">
                <span>
                  {activeInfoCode} · {getProvinceName(activeInfoCode)}
                </span>
                <span className="text-white">({provinceCounts[activeInfoCode] ?? 0} girişim)</span>
              </span>
            ) : (
              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-[#cbd5e1]">
                {coveredProvincesCount} / 81 ilde aktif kayıt · {allStartups.length} girişim
              </span>
            )}
            {(selectedCity || selectedRegion !== "Tümü") && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-xs font-bold text-white hover:border-[#c8f560]"
              >
                <X size={13} /> Tüm Türkiye
              </button>
            )}
          </div>
        </div>

        {/* 7-Region Quick Pills */}
        <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-black/25 px-5 py-3 md:px-7">
          {(["Tümü", ...MAP_REGIONS] as const).map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => {
                setSelectedCity("");
                setSelectedRegion(region);
              }}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                selectedRegion === region
                  ? "bg-[#c8f560] text-[#172013]"
                  : "border border-white/15 text-[#cbd5e1] hover:border-white/40 hover:text-white"
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Crisp 81-Province SVG Map */}
        <div className="relative px-3 py-5 md:px-8 md:py-7">
          <svg
            viewBox="0 0 1007.478 527.323"
            role="img"
            aria-label="Üretir Map — 81 İl Türkiye Girişim Haritası"
            className="mx-auto h-auto w-full max-w-5xl"
          >
            {turkeyMap.map((prov) => {
              const count = provinceCounts[prov.code] ?? 0;
              return (
                <g
                  key={prov.code}
                  role="button"
                  tabIndex={0}
                  aria-label={`${prov.name} (${count} girişim)`}
                  aria-pressed={selectedCity === prov.code}
                  onMouseEnter={() => setHoveredCity(prov.code)}
                  onMouseLeave={() => setHoveredCity((cur) => (cur === prov.code ? null : cur))}
                  onClick={() => handleProvinceClick(prov.code)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleProvinceClick(prov.code);
                    }
                  }}
                  className="cursor-pointer outline-none transition-opacity"
                >
                  <title>{`${prov.code} ${prov.name} — ${count} girişim`}</title>
                  {prov.paths.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      fill={getProvinceFill(prov.code)}
                      stroke={selectedCity === prov.code ? "#ffffff" : "#0b0f0d"}
                      strokeWidth={selectedCity === prov.code ? 1.8 : 0.85}
                      className="transition-colors duration-200"
                    />
                  ))}
                </g>
              );
            })}
          </svg>

          {/* Map Legend */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11px] text-[#a9b2a4]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#769d32]" /> 5+ girişim
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#537a24]" /> 2–4 girişim
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#365319]" /> 1 girişim
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-white/15" /> İlk girişimini bekliyor
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubCity(selectedCity || "34");
                setSubSuccess(false);
                setSubmitOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#c8f560] px-4 py-1.5 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
            >
              <Plus size={14} /> Girişimini Haritaya Ekle
            </button>
          </div>
        </div>
      </section>

      {/* Main Launchpad Leaderboard + Sidebar */}
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Left: Ranked Startup Launchpad Feed */}
        <section className="space-y-5">
          {/* Search + Category Filter + Sort Bar */}
          <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Girişim, şehir, teknoloji veya ürün ara (ör. Konya, AI, oyun, tarım)..."
                  aria-label="Girişim veya şehir ara"
                  className="w-full rounded-xl border border-[var(--line)] bg-[var(--background)] py-2.5 pl-10 pr-4 text-xs text-[var(--foreground)] outline-none placeholder:text-muted focus:border-[#c8f560]"
                />
              </div>

              <select
                value={selectedCity}
                onChange={(e) => {
                  setSelectedRegion("Tümü");
                  setSelectedCity(e.target.value);
                }}
                aria-label="İl seç"
                className="min-h-10 rounded-xl border border-[var(--line)] bg-[var(--background)] px-3 text-xs font-semibold text-[var(--foreground)]"
              >
                <option value="">81 İl · Tüm Türkiye</option>
                {provinces.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.code} · {p.name} ({provinceCounts[p.code] ?? 0})
                  </option>
                ))}
              </select>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-1.5">
              {(["Tümü", ...MAP_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    selectedCategory === cat
                      ? "bg-[#c8f560] text-[#172013]"
                      : "border border-[var(--line)] bg-[var(--background)] text-muted hover:text-[var(--foreground)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3 text-xs">
              <p className="font-semibold text-[var(--foreground)]">
                {selectedCity ? `${getProvinceName(selectedCity)} · ` : ""}
                <strong>{filtered.length}</strong> girişim listeleniyor
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ["top", "En Çok Oy Alan"],
                    ["featured", "Günün Seçkisi"],
                    ["newest", "Yeni Eklenenler"],
                    ["alpha", "A → Z"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSortMode(key)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      sortMode === key
                        ? "bg-[var(--foreground)] text-[var(--background)]"
                        : "border border-[var(--line)] text-muted hover:text-[var(--foreground)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ranked Launch Cards (Upvoteable) */}
          {filtered.length > 0 ? (
            <div className="space-y-3">
              {filtered.map((item, idx) => {
                const upvoted = upvotedIds.includes(item.id);
                const votes = getVoteCount(item);
                const provinceName = getProvinceName(item.cityCode);

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 transition hover:border-[#c8f560] sm:flex-row sm:items-center sm:justify-between md:p-5"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      {/* Rank + Avatar */}
                      <div className="flex flex-col items-center gap-1.5 shrink-0">
                        <span
                          className="grid h-12 w-12 place-items-center rounded-2xl text-sm font-black"
                          style={{
                            backgroundColor: `${item.accent}1f`,
                            color: item.accent,
                            border: `1.5px solid ${item.accent}66`,
                          }}
                        >
                          {item.monogram}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-muted">
                          #{String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-xl font-bold leading-tight text-[var(--foreground)]">
                            {item.name}
                          </h3>
                          {item.featuredToday && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#c8f560]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-[#769d32]">
                              <Flame size={10} /> Günün Seçkisi
                            </span>
                          )}
                        </div>

                        <p className="text-xs font-medium text-[var(--foreground)]">{item.tagline}</p>
                        <p className="text-xs leading-5 text-muted">{item.description}</p>

                        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[10px]">
                          <button
                            type="button"
                            onClick={() => handleProvinceClick(item.cityCode)}
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--background)] px-2.5 py-0.5 font-bold text-[var(--foreground)] hover:border-[#c8f560]"
                          >
                            <MapPin size={10} className="text-[#769d32]" />
                            {item.cityCode} · {provinceName}
                          </button>
                          <span className="rounded-full border border-[var(--line)] px-2.5 py-0.5 font-semibold text-muted">
                            {item.category}
                          </span>
                          <span className="rounded-full border border-[var(--line)] px-2.5 py-0.5 font-semibold text-muted">
                            {item.stage}
                          </span>
                          {item.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="rounded-full bg-[var(--background)] px-2 py-0.5 text-muted">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Upvote Button + Quick Actions */}
                    <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[var(--line)] pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => toggleUpvote(item.id)}
                        aria-pressed={upvoted}
                        aria-label={`${item.name} girişimini destekle`}
                        className={`flex min-w-[78px] flex-col items-center justify-center rounded-2xl border px-3 py-2.5 text-center transition ${
                          upvoted
                            ? "border-[#c8f560] bg-[#c8f560] text-[#172013]"
                            : "border-[var(--line)] bg-[var(--background)] text-[var(--foreground)] hover:border-[#c8f560]"
                        }`}
                      >
                        <ArrowUp size={16} strokeWidth={2.6} />
                        <span className="mt-0.5 font-mono text-sm font-black leading-none">{votes}</span>
                        <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider">
                          {upvoted ? "Oylandı" : "Destekle"}
                        </span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => shareStartup(item)}
                          aria-label={`${item.name} paylaş`}
                          className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--line)] px-2.5 text-[11px] font-semibold text-muted hover:text-[var(--foreground)]"
                        >
                          {copiedId === item.id ? <Check size={12} /> : <Share2 size={12} />}
                        </button>
                        {item.internalHref ? (
                          <Link
                            href={item.internalHref}
                            className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--line)] px-3 text-[11px] font-bold text-[var(--foreground)] hover:border-[#c8f560]"
                          >
                            İncele <ArrowUpRight size={12} />
                          </Link>
                        ) : (
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--line)] px-3 text-[11px] font-bold text-[var(--foreground)] hover:border-[#c8f560]"
                          >
                            Site <ArrowUpRight size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* Pioneer Empty-Province Card */
            <div className="rounded-3xl border border-dashed border-[#c8f560]/60 bg-[var(--surface)] p-8 text-center">
              <Compass size={32} className="mx-auto text-[#769d32]" />
              <h3 className="mt-3 font-display text-2xl">
                {selectedCity
                  ? `${selectedCity} · ${getProvinceName(selectedCity)} ilk girişim rozetini bekliyor!`
                  : "Filtrene uyan kayıt bulunamadı."}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-muted">
                {selectedCity
                  ? `${getProvinceName(selectedCity)} şehrinde geliştirdiğin bir yazılım, yapay zekâ ürünü, oyun, donanım veya yerel girişim varsa haritaya ilk pini sen koy.`
                  : "Arama veya kategori filtrelerini sıfırlayarak Türkiye'nin 81 ilindeki tüm girişimleri görebilirsin."}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSubCity(selectedCity || "34");
                    setSubSuccess(false);
                    setSubmitOpen(true);
                  }}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-5 text-xs font-bold text-[#172013]"
                >
                  <Plus size={14} /> {selectedCity ? `${getProvinceName(selectedCity)} Girişimini Ekle` : "Girişimini Ekle"}
                </button>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-10 items-center rounded-full border border-[var(--line)] px-4 text-xs font-bold text-[var(--foreground)]"
                >
                  Tüm Türkiye&apos;yi Göster
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Right Sidebar: Province Leaderboard + Submit CTA + Ecosystem Links */}
        <aside className="space-y-5">
          {/* Quick Submit Card */}
          <div className="rounded-2xl border border-[#c8f560]/45 bg-[#171916] p-5 text-[#f1f2eb]">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#c8f560]">
              <Sparkles size={12} /> ÜRETİR MAP · TOPLULUK VİTRİNİ
            </p>
            <h2 className="mt-2 font-display text-2xl leading-tight">
              Türkiye&apos;de bir şey mi üretiyorsun?
            </h2>
            <p className="mt-2 text-xs leading-5 text-[#b8bfb2]">
              Uygulama, AI aracı, oyun, SaaS, donanım veya yerel girişimini şehrinle birlikte haritaya ekle; topluluktan oy ve geri bildirim al.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubCity(selectedCity || "34");
                setSubSuccess(false);
                setSubmitOpen(true);
              }}
              className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
            >
              <Plus size={14} /> Girişimini Haritaya Ekle
            </button>
            <div className="mt-3 flex items-center justify-between text-[11px] text-[#9ea698]">
              <span>Toplam {totalVotes.toLocaleString("tr-TR")} oy</span>
              <Link href="/uretir-id" className="underline hover:text-white">
                Resmî Üretir ID ↗
              </Link>
            </div>
          </div>

          {/* Province Leaderboard */}
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold">
              <Trophy size={16} className="text-[#769d32]" /> Şehir Liderlik Tablosu
            </h2>
            <p className="mt-1 text-[11px] text-muted">
              Bir şehre tıkla, haritada odaklan ve o ilin üreticilerini incele.
            </p>
            <div className="mt-4 space-y-2">
              {provinceLeaderboard.map((row, idx) => (
                <button
                  key={row.code}
                  type="button"
                  onClick={() => handleProvinceClick(row.code)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                    selectedCity === row.code
                      ? "border-[#c8f560] bg-[#c8f560]/15 font-bold"
                      : "border-[var(--line)] bg-[var(--background)] hover:border-[#c8f560]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-semibold text-[var(--foreground)]">
                      {row.code} · {row.name}
                    </span>
                  </span>
                  <span className="rounded-full bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-bold text-[#769d32]">
                    {row.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Bridge to AI Profiles & Vision */}
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 text-xs">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
              ÜRETİR EKOSİSTEMİ
            </p>
            <div className="mt-3 grid gap-2">
              <Link
                href="/kanallar"
                className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 font-bold hover:border-[#c8f560]"
              >
                <span>8 Dikey AI Profili &amp; Ajanlar</span>
                <ArrowUpRight size={13} />
              </Link>
              <Link
                href="/uretir-ai"
                className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 font-bold hover:border-[#c8f560]"
              >
                <span>UretirAI · AI Köprüsü &amp; 6 Ürün</span>
                <ArrowUpRight size={13} />
              </Link>
              <Link
                href="/harita"
                className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 font-bold hover:border-[#c8f560]"
              >
                <span>Mobil Uygulama &amp; Oyun Dizini</span>
                <ArrowUpRight size={13} />
              </Link>
              <Link
                href="/hakkimizda"
                className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 font-bold hover:border-[#c8f560]"
              >
                <span>Üretir Vizyon Manifestosu</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Add Startup Interactive Modal */}
      {submitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Girişimini Üretir Map'e ekle"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSubmitOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                  ÜRETİR MAP · YENİ GİRİŞİM PİNİ
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold">Girişimini Haritaya Ekle</h2>
              </div>
              <button
                type="button"
                onClick={() => setSubmitOpen(false)}
                aria-label="Kapat"
                className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] text-muted hover:text-[var(--foreground)]"
              >
                <X size={16} />
              </button>
            </div>

            {subSuccess ? (
              <div className="mt-5 space-y-4 rounded-2xl border border-[#c8f560]/50 bg-[#c8f560]/10 p-5 text-xs leading-6">
                <p className="text-sm font-bold text-[var(--foreground)]">
                  ✓ Girişimin haritanda anında önizlemeye eklendi!
                </p>
                <p className="text-muted">
                  Tüm Türkiye ziyaretçilerinin görmesi ve doğrulanmış rozet alması için kaydını Üretir ID veya Ürün
                  Gönder üzerinden resmî incelemeye iletebilirsin.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/uretir-id"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013]"
                  >
                    Üretir ID ile Kalıcı Yayınla <ArrowUpRight size={13} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmitOpen(false)}
                    className="inline-flex min-h-10 items-center rounded-full border border-[var(--line)] px-4 text-xs font-bold"
                  >
                    Haritaya Dön
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitStartup} className="mt-5 space-y-3.5 text-xs">
                <div>
                  <label className="font-bold text-[var(--foreground)]" htmlFor="map-sub-name">
                    Girişim / Ürün Adı
                  </label>
                  <input
                    id="map-sub-name"
                    required
                    minLength={2}
                    maxLength={80}
                    value={subName}
                    onChange={(e) => setSubName(e.target.value)}
                    placeholder="Örn. TarlaSensör, KodAtölye..."
                    className="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-[var(--foreground)] outline-none focus:border-[#c8f560]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[var(--foreground)]" htmlFor="map-sub-tagline">
                    Tek Cümlelik Özet (Ne problem çözüyor?)
                  </label>
                  <input
                    id="map-sub-tagline"
                    required
                    minLength={6}
                    maxLength={140}
                    value={subTagline}
                    onChange={(e) => setSubTagline(e.target.value)}
                    placeholder="Örn. Seralar için güneş enerjili nem ve sulama takip uygulaması."
                    className="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-[var(--foreground)] outline-none focus:border-[#c8f560]"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="font-bold text-[var(--foreground)]" htmlFor="map-sub-city">
                      Şehir (81 İl)
                    </label>
                    <select
                      id="map-sub-city"
                      value={subCity}
                      onChange={(e) => setSubCity(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)]"
                    >
                      {provinces.map((p) => (
                        <option key={p.code} value={p.code}>
                          {p.code} · {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-[var(--foreground)]" htmlFor="map-sub-cat">
                      Kategori
                    </label>
                    <select
                      id="map-sub-cat"
                      value={subCategory}
                      onChange={(e) => setSubCategory(e.target.value as MapStartupCategory)}
                      className="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)]"
                    >
                      {MAP_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-[var(--foreground)]" htmlFor="map-sub-web">
                    Web Sitesi / Mağaza Bağlantısı
                  </label>
                  <input
                    id="map-sub-web"
                    value={subWebsite}
                    onChange={(e) => setSubWebsite(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3.5 py-2.5 text-[var(--foreground)] outline-none focus:border-[#c8f560]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitOpen(false)}
                    className="min-h-10 rounded-full border border-[var(--line)] px-4 font-bold text-muted"
                  >
                    Vazgeç
                  </button>
                  <button
                    type="submit"
                    className="min-h-10 rounded-full bg-[#c8f560] px-5 font-bold text-[#172013] hover:bg-[#d8fa88]"
                  >
                    Haritada Önizle &amp; Ekle
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
