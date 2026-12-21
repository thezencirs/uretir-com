"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Bell, BellRing, Film, Images, MessageSquareText, Scale } from "lucide-react";
import type { SocialAiChannel } from "@/lib/social-channels/types";

type Props = {
  channels: SocialAiChannel[];
};

const FOLLOW_STORAGE_KEY = "uretir_followed_ai_channels";

export function ChannelsDirectoryClient({ channels }: Props) {
  const [followedSlugs, setFollowedSlugs] = useState<string[]>([]);
  const [filterMode, setFilterMode] = useState<"all" | "following">("all");
  const [feedType, setFeedType] = useState<"profiles" | "posts" | "reels">("profiles");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(FOLLOW_STORAGE_KEY);
      if (raw) setFollowedSlugs(JSON.parse(raw) as string[]);
    } catch {
      // ignore
    }
  }, []);

  const toggleFollow = (slug: string) => {
    setFollowedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        window.localStorage.setItem(FOLLOW_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const visibleChannels = useMemo(() => {
    if (filterMode === "following") {
      return channels.filter((c) => followedSlugs.includes(c.slug));
    }
    return channels;
  }, [channels, filterMode, followedSlugs]);

  const mixedVerticalPosts = useMemo(
    () =>
      visibleChannels.flatMap((ch) =>
        ch.carousels.slice(0, 1).map((post, idx) => ({ channel: ch, post, postIndex: idx }))
      ),
    [visibleChannels]
  );

  const mixedVerticalReels = useMemo(
    () =>
      visibleChannels.flatMap((ch) =>
        ch.reels.slice(0, 1).map((reel, idx) => ({ channel: ch, reel, reelIndex: idx }))
      ),
    [visibleChannels]
  );

  return (
    <div className="space-y-8">
      {/* Filter & View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--line)] py-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFeedType("profiles")}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition ${
              feedType === "profiles"
                ? "bg-[#c8f560] text-[#172013]"
                : "border border-[var(--line)] bg-[var(--surface)] text-muted hover:text-[var(--foreground)]"
            }`}
          >
            AI Profilleri ({channels.length})
          </button>
          <button
            type="button"
            onClick={() => setFeedType("posts")}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition ${
              feedType === "posts"
                ? "bg-[#c8f560] text-[#172013]"
                : "border border-[var(--line)] bg-[var(--surface)] text-muted hover:text-[var(--foreground)]"
            }`}
          >
            <Images size={14} /> Dikey Post Akışı (4:5)
          </button>
          <button
            type="button"
            onClick={() => setFeedType("reels")}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition ${
              feedType === "reels"
                ? "bg-[#c8f560] text-[#172013]"
                : "border border-[var(--line)] bg-[var(--surface)] text-muted hover:text-[var(--foreground)]"
            }`}
          >
            <Film size={14} /> Dikey Reels Akışı (9:16)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterMode("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              filterMode === "all"
                ? "bg-[var(--foreground)] text-[var(--background)]"
                : "border border-[var(--line)] text-muted"
            }`}
          >
            Tümü
          </button>
          <button
            type="button"
            onClick={() => setFilterMode("following")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              filterMode === "following"
                ? "bg-[var(--foreground)] text-[var(--background)]"
                : "border border-[var(--line)] text-muted"
            }`}
          >
            Takip Ettiklerim ({followedSlugs.length})
          </button>
        </div>
      </div>

      {visibleChannels.length === 0 ? (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
          <p className="font-display text-2xl">Henüz takip ettiğin bir AI profili yok.</p>
          <p className="mt-2 text-xs text-muted">
            İlgilendiğin kanallarda &ldquo;Takip Et&rdquo; butonuna basarak kendi kişisel AI akışını oluşturabilirsin.
          </p>
          <button
            type="button"
            onClick={() => setFilterMode("all")}
            className="mt-4 inline-flex min-h-10 items-center rounded-full bg-[#c8f560] px-5 text-xs font-bold text-[#172013]"
          >
            Tüm AI Profillerini Göster
          </button>
        </div>
      ) : feedType === "profiles" ? (
        <div className="grid gap-5 md:grid-cols-2">
          {visibleChannels.map((ch) => {
            const isFollowed = followedSlugs.includes(ch.slug);
            return (
              <article
                key={ch.slug}
                className="flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:border-[#c8f560]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span
                        className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-base font-black"
                        style={{
                          backgroundColor: ch.avatarBg,
                          color: ch.accent,
                          border: `2.5px solid ${ch.accent}`,
                        }}
                      >
                        {ch.monogram}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <Link href={`/${ch.slug}`} className="font-display text-2xl font-bold hover:text-[#769d32]">
                            {ch.name}
                          </Link>
                          <BadgeCheck size={15} style={{ color: ch.accent }} aria-hidden="true" />
                        </div>
                        <p className="font-mono text-[11px] font-semibold text-muted">
                          {ch.handle} · {ch.category}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFollow(ch.slug)}
                      aria-pressed={isFollowed}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition ${
                        isFollowed
                          ? "border-[#c8f560] bg-[#c8f560]/15 text-[var(--foreground)]"
                          : "border-[var(--line)] text-muted hover:text-[var(--foreground)]"
                      }`}
                    >
                      {isFollowed ? <BellRing size={12} /> : <Bell size={12} />}
                      {isFollowed ? "Takipte" : "Takip Et"}
                    </button>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-[var(--foreground)]">{ch.bio}</p>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                    <span className="rounded-full border border-[var(--line)] bg-[var(--background)] px-3 py-1 font-semibold">
                      {ch.carousels.length} Dikey Post (4:5)
                    </span>
                    <span className="rounded-full border border-[var(--line)] bg-[var(--background)] px-3 py-1 font-semibold">
                      {ch.reels.length} Dikey Reels (9:16)
                    </span>
                    <span className="rounded-full border border-[var(--line)] bg-[var(--background)] px-3 py-1 font-semibold">
                      {ch.playbooks.length} Araştırma Senaryosu
                    </span>
                  </div>

                  <p className="mt-4 flex items-start gap-1.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-3 py-2 text-[11px] text-muted">
                    <Scale size={13} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-300" />
                    <span>
                      <strong className="text-[var(--foreground)]">{ch.legalShield.badge}:</strong>{" "}
                      {ch.legalShield.shortBanner}
                    </span>
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-4">
                  <Link
                    href={`/${ch.slug}`}
                    className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#c8f560] px-4 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
                  >
                    <MessageSquareText size={14} /> Profili &amp; Ajanı Aç
                  </Link>
                  <Link
                    href={`/${ch.slug}#channel-workspace`}
                    className="inline-flex min-h-10 items-center gap-1 rounded-full border border-[var(--line)] px-4 text-xs font-bold text-[var(--foreground)] hover:border-[#c8f560]"
                  >
                    Post &amp; Reels <ArrowUpRight size={13} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : feedType === "posts" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mixedVerticalPosts.map(({ channel, post }) => {
            const cover = post.slides[0];
            return (
              <Link
                key={`${channel.slug}-${post.id}`}
                href={`/${channel.slug}#post-${post.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition hover:border-[#c8f560]"
              >
                <div
                  className="flex aspect-[4/5] flex-col justify-between p-5 text-white"
                  style={{
                    background: `radial-gradient(circle at 85% 15%, ${channel.accent}38 0%, transparent 55%), linear-gradient(155deg, ${channel.bgStart} 0%, ${channel.bgEnd} 100%)`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold" style={{ color: channel.accent }}>
                      {channel.handle}
                    </span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[9px] font-bold">
                      4:5 · {post.slides.length} SLAYT
                    </span>
                  </div>
                  <div className="my-auto space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-[.12em] text-white/75">{post.topicTag}</p>
                    <h3 className="font-display text-2xl font-bold leading-tight">{cover?.headline || post.title}</h3>
                    <p className="text-xs leading-relaxed text-white/80">{cover?.body}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-white/70">
                    <span>{channel.legalShield.badge}</span>
                    <span className="font-bold" style={{ color: channel.accent }}>
                      Aç &amp; Kaydır →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mixedVerticalReels.map(({ channel, reel }) => (
            <Link
              key={`${channel.slug}-${reel.id}`}
              href={`/${channel.slug}#reel-${reel.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition hover:border-[#c8f560]"
            >
              <div
                className="flex aspect-[9/16] flex-col justify-between p-5 text-white"
                style={{
                  background: `radial-gradient(circle at 82% 18%, ${channel.accent}42 0%, transparent 58%), linear-gradient(165deg, ${channel.bgStart} 0%, ${channel.bgEnd} 100%)`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold" style={{ color: channel.accent }}>
                    {channel.handle}
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[9px] font-bold">
                    9:16 · {reel.durationLabel}
                  </span>
                </div>
                <div className="my-auto space-y-2.5">
                  <span
                    className="inline-block rounded-full px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[.12em]"
                    style={{ backgroundColor: `${channel.accent}24`, color: channel.accent }}
                  >
                    {reel.topicTag}
                  </span>
                  <h3 className="font-display text-2xl font-bold leading-tight">{reel.title}</h3>
                  <p className="text-xs leading-relaxed text-white/80">{reel.hookLine}</p>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-white/75">
                  <span>{channel.legalShield.badge}</span>
                  <span className="font-bold" style={{ color: channel.accent }}>
                    İzle ▶
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
