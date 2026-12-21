"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  MessageSquareText,
  Scale,
  Share2,
  ShieldAlert,
} from "lucide-react";
import type { SocialAiChannel, VerticalCarouselPost } from "@/lib/social-channels/types";

type Props = {
  channel: SocialAiChannel;
  post: VerticalCarouselPost;
  postIndex: number;
  highlighted?: boolean;
  onAskAgent: (prompt: string) => void;
};

const SAVE_STORAGE_KEY = "uretir_saved_social_posts";

export function VerticalCarouselCard({
  channel,
  post,
  postIndex,
  highlighted = false,
  onAskAgent,
}: Props) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [captionOpen, setCaptionOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = post.slides.length;
  const slide = post.slides[slideIndex] || post.slides[0];

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw) as string[];
        setSaved(list.includes(`${channel.slug}:${post.id}`));
      }
    } catch {
      // ignore storage failures
    }
  }, [channel.slug, post.id]);

  const toggleSave = () => {
    const key = `${channel.slug}:${post.id}`;
    setSaved((prev) => {
      const next = !prev;
      try {
        const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
        const list = raw ? (JSON.parse(raw) as string[]) : [];
        const updated = next ? [...new Set([...list, key])] : list.filter((k) => k !== key);
        window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const prevSlide = () => setSlideIndex((i) => Math.max(0, i - 1));
  const nextSlide = () => setSlideIndex((i) => Math.min(total - 1, i + 1));

  const sharePost = async () => {
    const url = `${window.location.origin}/${channel.slug}#post-${post.id}`;
    const text = `${channel.name} (${channel.handle}) — ${post.title}\n${url}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, text, url });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // cancelled share
    }
  };

  const cardPngHref = `/api/social-card?channel=${encodeURIComponent(channel.slug)}&post=${postIndex}&slide=${slideIndex}&ratio=4x5`;

  return (
    <article
      id={`post-${post.id}`}
      className={`flex flex-col overflow-hidden rounded-2xl border bg-[var(--surface)] transition ${
        highlighted ? "border-[#c8f560] ring-2 ring-[#c8f560]/30" : "border-[var(--line)]"
      }`}
    >
      {/* Top social post bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-black"
            style={{
              backgroundColor: channel.avatarBg,
              color: channel.accent,
              border: `1.5px solid ${channel.accent}`,
            }}
          >
            {channel.monogram}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[var(--foreground)]">{channel.handle}</p>
            <p className="truncate text-[10px] text-muted">
              {post.topicTag} · {post.publishedLabel}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-[var(--line)] px-2.5 py-0.5 font-mono text-[10px] font-bold text-muted">
          4:5 · {slideIndex + 1}/{total}
        </span>
      </div>

      {/* Strict Vertical 4:5 Carousel Stage */}
      <div
        role="region"
        aria-label={`${post.title} kaydırmalı gönderi`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") nextSlide();
          if (e.key === "ArrowLeft") prevSlide();
        }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
          touchStartX.current = null;
          if (delta < -36) nextSlide();
          if (delta > 36) prevSlide();
        }}
        className="relative flex aspect-[4/5] w-full select-none flex-col justify-between overflow-hidden p-5 text-[#f8fafc] outline-none focus-visible:ring-2 focus-visible:ring-[#c8f560]"
        style={{
          background: `radial-gradient(circle at 86% 12%, ${channel.accent}38 0%, transparent 56%), linear-gradient(155deg, ${channel.bgStart} 0%, ${channel.bgEnd} 100%)`,
        }}
      >
        {/* Top segmented progress bar */}
        <div className="relative z-10 flex gap-1.5">
          {post.slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Slayt ${idx + 1}`}
              onClick={() => setSlideIndex(idx)}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/20 transition"
            >
              <span
                className="block h-full rounded-full transition-all duration-300"
                style={{
                  width: idx <= slideIndex ? "100%" : "0%",
                  backgroundColor: idx === slideIndex ? channel.accent : "#ffffffb0",
                }}
              />
            </button>
          ))}
        </div>

        {/* Slide Body */}
        <div className="relative z-10 my-auto flex flex-col gap-3 py-3">
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[.12em]"
              style={{
                backgroundColor: `${channel.accent}22`,
                color: channel.accent,
                border: `1px solid ${channel.accent}55`,
              }}
            >
              {slide.kind === "legal" ? (
                <Scale size={11} aria-hidden="true" />
              ) : slide.kind === "mistake" ? (
                <ShieldAlert size={11} aria-hidden="true" />
              ) : null}
              {slide.eyebrow}
            </span>
            <span className="font-mono text-[10px] font-semibold text-white/60">
              {String(slideIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold leading-[1.12] tracking-tight text-white sm:text-[26px]">
            {slide.headline}
          </h3>

          <p className="text-[13px] leading-relaxed text-white/85">{slide.body}</p>

          {slide.bullets && slide.bullets.length > 0 && (
            <ul className="mt-1 space-y-1.5">
              {slide.bullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-xs leading-snug text-white/95"
                >
                  <span
                    className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: channel.accent }}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {slide.highlight && (
            <div
              className="rounded-xl px-3 py-2.5 text-xs font-semibold leading-snug"
              style={{
                backgroundColor: `${channel.accent}1c`,
                border: `1px solid ${channel.accent}55`,
                color: "#f8fafc",
              }}
            >
              {slide.highlight}
            </div>
          )}
        </div>

        {/* Bottom slide watermark & swipe cue */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[10px] text-white/70">
          <span className="truncate font-medium">
            {slide.footnote || `${channel.legalShield.badge} · uretir.com/${channel.slug}`}
          </span>
          <span className="shrink-0 font-bold" style={{ color: channel.accent }}>
            {slideIndex < total - 1 ? "Kaydır →" : "üretir."}
          </span>
        </div>

        {/* Left/Right Navigation Buttons */}
        {slideIndex > 0 && (
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Önceki slayt"
            className="absolute left-2.5 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur transition hover:bg-black/70"
          >
            <ChevronLeft size={16} />
          </button>
        )}
        {slideIndex < total - 1 && (
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Sonraki slayt"
            className="absolute right-2.5 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur transition hover:bg-black/70"
          >
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      {/* Action Rail below 4:5 Post */}
      <div className="flex flex-col gap-3 border-t border-[var(--line)] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleSave}
              aria-pressed={saved}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition ${
                saved
                  ? "border-[#c8f560] bg-[#c8f560]/15 text-[var(--foreground)]"
                  : "border-[var(--line)] text-muted hover:text-[var(--foreground)]"
              }`}
            >
              <Bookmark size={13} fill={saved ? "currentColor" : "none"} />
              {saved ? "Kaydedildi" : "Kaydet"}
            </button>
            <button
              type="button"
              onClick={sharePost}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-[11px] font-bold text-muted transition hover:text-[var(--foreground)]"
            >
              {copied ? <Check size={13} /> : <Share2 size={13} />}
              {copied ? "Kopyalandı" : "Paylaş"}
            </button>
          </div>
          <a
            href={cardPngHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Bu slaytı 1080×1350 (4:5) dikey PNG kart olarak aç"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1.5 text-[11px] font-semibold text-muted transition hover:border-[var(--foreground)] hover:text-[var(--foreground)]"
          >
            <Download size={12} /> 4:5 PNG
          </a>
        </div>

        <div>
          <p className="text-xs font-semibold leading-snug text-[var(--foreground)]">{post.title}</p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted">
            {captionOpen ? post.caption : `${post.caption.slice(0, 96)}${post.caption.length > 96 ? "…" : ""}`}
            {post.caption.length > 96 && (
              <button
                type="button"
                onClick={() => setCaptionOpen((v) => !v)}
                className="ml-1 font-bold text-[var(--foreground)] underline underline-offset-2"
              >
                {captionOpen ? "kısalt" : "devamı"}
              </button>
            )}
          </p>
          {captionOpen && (
            <p className="mt-1.5 text-[10px] font-medium text-[#769d32]">{post.hashtags.join(" ")}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onAskAgent(post.suggestedAgentPrompt)}
          className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#c8f560] px-4 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
        >
          <MessageSquareText size={14} aria-hidden="true" />
          Bu Konuyu {channel.name} Ajanına Sor
        </button>
      </div>
    </article>
  );
}
