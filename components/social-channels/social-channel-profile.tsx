"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Bell,
  BellRing,
  Film,
  Images,
  MessageSquareText,
  Scale,
  Share2,
  Check,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import type { SocialAiChannel } from "@/lib/social-channels/types";
import { VerticalCarouselCard } from "./vertical-carousel-card";
import { VerticalReelPlayer } from "./vertical-reel-player";
import { ChannelAgentBox } from "./channel-agent-box";

type TabId = "posts" | "reels" | "agent";

type Props = {
  channel: SocialAiChannel;
  siblingChannels: Array<{
    slug: string;
    name: string;
    handle: string;
    shortTagline: string;
    monogram: string;
    accent: string;
    avatarBg: string;
  }>;
};

const FOLLOW_STORAGE_KEY = "uretir_followed_ai_channels";

export function SocialChannelProfile({ channel, siblingChannels }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>("posts");
  const [followed, setFollowed] = useState(false);
  const [copiedProfile, setCopiedProfile] = useState(false);
  const [legalExpanded, setLegalExpanded] = useState(false);
  const [prefilledQuery, setPrefilledQuery] = useState("");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(FOLLOW_STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw) as string[];
        setFollowed(list.includes(channel.slug));
      }
    } catch {
      // ignore
    }
  }, [channel.slug]);

  const toggleFollow = () => {
    setFollowed((prev) => {
      const next = !prev;
      try {
        const raw = window.localStorage.getItem(FOLLOW_STORAGE_KEY);
        const list = raw ? (JSON.parse(raw) as string[]) : [];
        const updated = next ? [...new Set([...list, channel.slug])] : list.filter((s) => s !== channel.slug);
        window.localStorage.setItem(FOLLOW_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const shareProfile = async () => {
    const url = `${window.location.origin}/${channel.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${channel.name} — Üretir`, text: channel.bio, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopiedProfile(true);
        setTimeout(() => setCopiedProfile(false), 1800);
      }
    } catch {
      // cancelled
    }
  };

  const openAgentWithPrompt = (prompt: string) => {
    setPrefilledQuery(prompt);
    setActiveTab("agent");
    setTimeout(() => {
      document.getElementById("channel-workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const jumpToPost = (postId: string) => {
    setActiveTab("posts");
    setHighlightedId(postId);
    setTimeout(() => {
      document.getElementById(`post-${postId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const jumpToReel = (reelId: string) => {
    setActiveTab("reels");
    setHighlightedId(reelId);
    setTimeout(() => {
      document.getElementById(`reel-${reelId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  return (
    <div className="page-reveal">
      <div className="section-wrap py-8 md:py-12">
        <Breadcrumbs
          items={[
            { label: "AI Kanalları", href: "/kanallar" },
            { label: channel.name },
          ]}
        />

        {/* Social Media Style Verified AI Profile Header */}
        <header className="mt-8 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-9">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              {/* Editorial Avatar with Accent Ring */}
              <div
                className="grid h-20 w-20 shrink-0 place-items-center rounded-full text-2xl font-black shadow-lg sm:h-24 sm:w-24"
                style={{
                  backgroundColor: channel.avatarBg,
                  color: channel.accent,
                  border: `3px solid ${channel.accent}`,
                }}
              >
                {channel.monogram}
              </div>

              <div className="min-w-0 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{channel.name}</h1>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    style={{
                      backgroundColor: `${channel.accent}1f`,
                      color: channel.accent,
                      border: `1px solid ${channel.accent}55`,
                    }}
                  >
                    <BadgeCheck size={13} aria-hidden="true" /> {channel.verifiedLabel}
                  </span>
                </div>

                <p className="mt-1 font-mono text-xs font-semibold text-muted">
                  {channel.handle} · {channel.category}
                </p>

                <p className="mt-3 text-sm leading-6 text-[var(--foreground)]">{channel.bio}</p>

                {/* Social Profile Stats Strip */}
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--line)] pt-4 text-xs">
                  <div>
                    <strong className="font-display text-lg text-[var(--foreground)]">
                      {channel.carousels.length}
                    </strong>{" "}
                    <span className="text-muted">Dikey Post (4:5)</span>
                  </div>
                  <div>
                    <strong className="font-display text-lg text-[var(--foreground)]">
                      {channel.reels.length}
                    </strong>{" "}
                    <span className="text-muted">Kısa Video / Reels (9:16)</span>
                  </div>
                  <div>
                    <strong className="font-display text-lg text-[var(--foreground)]">
                      {channel.playbooks.length}
                    </strong>{" "}
                    <span className="text-muted">Araştırma Senaryosu</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile CTA Buttons */}
            <div className="flex flex-wrap gap-2.5 md:flex-col md:items-stretch">
              <button
                type="button"
                onClick={() => openAgentWithPrompt("")}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#c8f560] px-5 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
              >
                <MessageSquareText size={15} aria-hidden="true" />
                Ajana Sor / Araştır
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={toggleFollow}
                  aria-pressed={followed}
                  className={`inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full border px-4 text-xs font-bold transition ${
                    followed
                      ? "border-[#c8f560] bg-[#c8f560]/15 text-[var(--foreground)]"
                      : "border-[var(--line)] bg-[var(--background)] text-[var(--foreground)] hover:border-[#c8f560]"
                  }`}
                >
                  {followed ? <BellRing size={14} /> : <Bell size={14} />}
                  {followed ? "Takip Ediliyor" : "Takip Et"}
                </button>
                <button
                  type="button"
                  onClick={shareProfile}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--background)] px-4 text-xs font-bold text-muted transition hover:text-[var(--foreground)]"
                >
                  {copiedProfile ? <Check size={14} /> : <Share2 size={14} />}
                  {copiedProfile ? "Kopyalandı" : "Paylaş"}
                </button>
              </div>
            </div>
          </div>

          {/* Unmissable Professional Legal Shield Strip */}
          <div className="mt-6 rounded-2xl border border-amber-500/35 bg-amber-500/[0.07] p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Scale size={17} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
                <div className="space-y-1 text-xs leading-relaxed">
                  <p className="font-bold text-[var(--foreground)]">
                    Yasal Zemin &amp; Profesyonel Sınır · {channel.legalShield.badge}
                  </p>
                  <p className="text-muted">
                    {legalExpanded ? channel.legalShield.fullNotice : channel.legalShield.shortBanner}
                  </p>
                  {legalExpanded && (
                    <p className="pt-1 text-[11px] font-medium text-muted">
                      {channel.legalShield.authorityBasis}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setLegalExpanded((v) => !v)}
                  className="font-bold text-[var(--foreground)] underline underline-offset-4"
                >
                  {legalExpanded ? "Özetle" : "Detayı Gör"}
                </button>
                <Link
                  href="/kullanim-kosullari#ai-kanallari-yasal-uyari"
                  className="font-semibold text-muted underline underline-offset-4 hover:text-[var(--foreground)]"
                >
                  Kullanım Koşulları
                </Link>
              </div>
            </div>

            {/* Verified Official Institutions Strip */}
            <div className="mt-3.5 flex flex-wrap gap-2 border-t border-amber-500/20 pt-3">
              {channel.legalShield.officialInstitutions.map((inst) => (
                <a
                  key={inst.name}
                  href={inst.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold text-[var(--foreground)] transition hover:border-[#c8f560]"
                >
                  <ShieldCheck size={12} className="text-[#769d32]" aria-hidden="true" />
                  {inst.name} · {inst.contact}
                  <ArrowUpRight size={11} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* Social Media Profile Navigation Tabs */}
        <div id="channel-workspace" className="mt-8 scroll-mt-24">
          <div
            role="tablist"
            aria-label={`${channel.name} içerik ve ajan sekmeleri`}
            className="grid grid-cols-3 gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "posts"}
              onClick={() => setActiveTab("posts")}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-xs font-bold transition ${
                activeTab === "posts"
                  ? "bg-[#c8f560] text-[#172013]"
                  : "text-muted hover:text-[var(--foreground)]"
              }`}
            >
              <Images size={15} aria-hidden="true" />
              <span>Kaydırmalı Postlar ({channel.carousels.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "reels"}
              onClick={() => setActiveTab("reels")}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-xs font-bold transition ${
                activeTab === "reels"
                  ? "bg-[#c8f560] text-[#172013]"
                  : "text-muted hover:text-[var(--foreground)]"
              }`}
            >
              <Film size={15} aria-hidden="true" />
              <span>Kısa Videolar · Reels ({channel.reels.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "agent"}
              onClick={() => setActiveTab("agent")}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-xs font-bold transition ${
                activeTab === "agent"
                  ? "bg-[#c8f560] text-[#172013]"
                  : "text-muted hover:text-[var(--foreground)]"
              }`}
            >
              <MessageSquareText size={15} aria-hidden="true" />
              <span>AI Ajanı · Araştır</span>
            </button>
          </div>

          {/* Tab Panel 1: Strict Vertical 4:5 Carousels */}
          {activeTab === "posts" && (
            <div className="mt-7 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                    DİKEY 4:5 KAYDIRMALI GÖNDERİLER
                  </p>
                  <h2 className="mt-1 font-display text-2xl md:text-3xl">
                    Kaydırarak öğren, takıldığın noktayı anında ajana sor.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("reels")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-muted underline underline-offset-4 hover:text-[var(--foreground)]"
                >
                  9:16 Kısa Videolara Geç <ArrowUpRight size={13} />
                </button>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {channel.carousels.map((post, idx) => (
                  <VerticalCarouselCard
                    key={post.id}
                    channel={channel}
                    post={post}
                    postIndex={idx}
                    highlighted={highlightedId === post.id}
                    onAskAgent={openAgentWithPrompt}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Tab Panel 2: Strict Vertical 9:16 Reels */}
          {activeTab === "reels" && (
            <div className="mt-7 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                    DİKEY 9:16 KISA VİDEOLAR · REELS AKIŞI
                  </p>
                  <h2 className="mt-1 font-display text-2xl md:text-3xl">
                    30 saniyede özünü anla, dikey kapağı ve akış metnini indir.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("agent")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-muted underline underline-offset-4 hover:text-[var(--foreground)]"
                >
                  Kendi Durumunu Ajana Sor <ArrowUpRight size={13} />
                </button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {channel.reels.map((reel, idx) => (
                  <VerticalReelPlayer
                    key={reel.id}
                    channel={channel}
                    reel={reel}
                    reelIndex={idx}
                    highlighted={highlightedId === reel.id}
                    onAskAgent={openAgentWithPrompt}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Tab Panel 3: Interactive Research Agent */}
          {activeTab === "agent" && (
            <div className="mt-7">
              <ChannelAgentBox
                channel={channel}
                prefilledQuery={prefilledQuery}
                onPrefillConsumed={() => setPrefilledQuery("")}
                onJumpToPost={jumpToPost}
                onJumpToReel={jumpToReel}
              />
            </div>
          )}

          {/* Quick Teaser to Agent when viewing Posts/Reels */}
          {activeTab !== "agent" && (
            <div className="mt-10 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                    {channel.name} ARAŞTIRMA AJANI HAZIR
                  </p>
                  <h3 className="mt-1 font-display text-2xl">
                    Kendi yaşadığın özel bir durum mu var?
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Sorunu günlük dille yaz; ilgili genel dayanakları, güvenli adımları ve yetkili kuruma hazırlık taslağını çıkar.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openAgentWithPrompt("")}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c8f560] px-5 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
                >
                  <MessageSquareText size={15} /> {channel.name} Ajanını Aç
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {channel.quickQuestions.slice(0, 4).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => openAgentWithPrompt(q)}
                    className="rounded-full border border-[var(--line)] bg-[var(--background)] px-3.5 py-1.5 text-xs font-medium text-[var(--foreground)] transition hover:border-[#c8f560]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Existing Üretir Tools */}
        {channel.relatedExistingTools.length > 0 && (
          <section className="mt-12 border-t border-[var(--line)] pt-10">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-muted">
              MEVCUT ÜRETİR ARAÇLARIYLA BİRLİKTE KULLAN
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {channel.relatedExistingTools.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition hover:border-[#c8f560]"
                >
                  <div>
                    <p className="font-display text-xl font-bold">{tool.name}</p>
                    <p className="mt-1.5 text-xs leading-5 text-muted">{tool.reason}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#769d32]">
                    Aracı aç <ArrowUpRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Sibling Social AI Channels Discovery */}
        <section className="mt-12 border-t border-[var(--line)] pt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
                DİĞER ÜRETİR AI PROFİLLERİ
              </p>
              <h2 className="mt-1 font-display text-2xl md:text-3xl">
                Günlük hayatın her alanı için dikey AI kanalları
              </h2>
            </div>
            <Link
              href="/kanallar"
              className="inline-flex items-center gap-1 text-xs font-bold underline underline-offset-4 hover:text-[#769d32]"
            >
              Tüm AI Kanalları Akışı <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siblingChannels.map((sib) => (
              <Link
                key={sib.slug}
                href={`/${sib.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 transition hover:border-[#c8f560]"
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-xs font-black"
                  style={{
                    backgroundColor: sib.avatarBg,
                    color: sib.accent,
                    border: `2px solid ${sib.accent}`,
                  }}
                >
                  {sib.monogram}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--foreground)] group-hover:text-[#769d32]">
                    {sib.name}
                  </p>
                  <p className="truncate font-mono text-[10px] text-muted">{sib.handle}</p>
                  <p className="mt-0.5 truncate text-[11px] text-muted">{sib.shortTagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
