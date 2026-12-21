"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Maximize2,
  MessageSquareText,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { SocialAiChannel, VerticalReelItem } from "@/lib/social-channels/types";

type Props = {
  channel: SocialAiChannel;
  reel: VerticalReelItem;
  reelIndex: number;
  highlighted?: boolean;
  onAskAgent: (prompt: string) => void;
};

function playSoftAmbientCue(muted: boolean) {
  if (muted || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 350);
  } catch {
    // ignore audio block
  }
}

export function VerticalReelPlayer({
  channel,
  reel,
  reelIndex,
  highlighted = false,
  onAskAgent,
}: Props) {
  const [playing, setPlaying] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [muted, setMuted] = useState(true);
  const [cinemaOpen, setCinemaOpen] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [shared, setShared] = useState(false);
  const lastTickRef = useRef<number | null>(null);

  const scenes = reel.scenes;
  const activeScene = scenes[sceneIndex] || scenes[0];

  useEffect(() => {
    if (!playing) {
      lastTickRef.current = null;
      return;
    }

    const durationMs = Math.max(3, activeScene?.durationSec || 5) * 1000;
    let rafId = 0;

    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;

      setSceneProgress((prev) => {
        const next = prev + delta / durationMs;
        if (next >= 1) {
          if (sceneIndex < scenes.length - 1) {
            setSceneIndex((s) => s + 1);
            playSoftAmbientCue(muted);
          } else {
            setPlaying(false);
            return 1;
          }
          return 0;
        }
        return next;
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [playing, sceneIndex, scenes.length, activeScene?.durationSec, muted]);

  const jumpToScene = (idx: number) => {
    const bounded = Math.max(0, Math.min(scenes.length - 1, idx));
    setSceneIndex(bounded);
    setSceneProgress(0);
    lastTickRef.current = null;
    playSoftAmbientCue(muted);
  };

  const togglePlay = () => {
    if (!playing && sceneIndex === scenes.length - 1 && sceneProgress >= 0.98) {
      setSceneIndex(0);
      setSceneProgress(0);
    }
    setPlaying((p) => !p);
  };

  const restart = () => {
    setSceneIndex(0);
    setSceneProgress(0);
    setPlaying(true);
    playSoftAmbientCue(muted);
  };

  const copyScript = async () => {
    const script = [
      `${channel.name} (${channel.handle}) — 9:16 Dikey Reels Akışı`,
      `Başlık: ${reel.title}`,
      `Süre: ${reel.durationLabel}`,
      "",
      ...reel.scenes.map(
        (s, idx) =>
          `Sahne ${idx + 1} (${s.durationSec} sn · ${s.badge}): ${s.headline}\nAlt Metin: ${s.captionText}`
      ),
      "",
      `Açıklama: ${reel.caption}`,
      reel.hashtags.join(" "),
      `Yasal Uyarı: ${channel.legalShield.shortBanner}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(script);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 1800);
    } catch {
      // ignore
    }
  };

  const shareReel = async () => {
    const url = `${window.location.origin}/${channel.slug}#reel-${reel.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: reel.title, text: reel.hookLine, url });
      } else {
        await navigator.clipboard.writeText(`${channel.name} — ${reel.title}\n${url}`);
        setShared(true);
        setTimeout(() => setShared(false), 1800);
      }
    } catch {
      // cancelled
    }
  };

  const coverPngHref = `/api/social-card?channel=${encodeURIComponent(channel.slug)}&reel=${reelIndex}&slide=${sceneIndex}&ratio=9x16`;

  const renderStage = (isModal: boolean) => (
    <div
      className={`relative flex aspect-[9/16] w-full select-none flex-col justify-between overflow-hidden text-white ${
        isModal ? "max-h-[88vh] w-auto rounded-3xl border border-white/15 shadow-2xl" : ""
      }`}
      style={{
        background: `radial-gradient(circle at ${sceneIndex % 2 === 0 ? "82% 18%" : "18% 24%"}, ${
          activeScene.emphasis === "warning"
            ? "#f59e0b44"
            : activeScene.emphasis === "legal"
              ? "#94a3b838"
              : `${channel.accent}42`
        } 0%, transparent 58%), linear-gradient(165deg, ${channel.bgStart} 0%, ${channel.bgEnd} 100%)`,
      }}
    >
      {/* Top 9:16 Segmented Reels Progress Bars */}
      <div className="relative z-20 flex gap-1 px-3.5 pt-3.5">
        {scenes.map((_, idx) => {
          const fill = idx < sceneIndex ? 100 : idx === sceneIndex ? Math.round(sceneProgress * 100) : 0;
          return (
            <button
              key={idx}
              type="button"
              aria-label={`Sahne ${idx + 1}`}
              onClick={() => jumpToScene(idx)}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
            >
              <span
                className="block h-full rounded-full transition-[width] duration-75"
                style={{ width: `${fill}%`, backgroundColor: channel.accent }}
              />
            </button>
          );
        })}
      </div>

      {/* Top channel overlay row */}
      <div className="relative z-20 flex items-center justify-between gap-2 px-4 pt-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[10px] font-black"
            style={{
              backgroundColor: channel.avatarBg,
              color: channel.accent,
              border: `1.5px solid ${channel.accent}`,
            }}
          >
            {channel.monogram}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-white">{channel.handle}</p>
            <p className="truncate font-mono text-[9px] uppercase tracking-[.12em] text-white/70">
              REELS 9:16 · {reel.durationLabel}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Ses efektini aç" : "Sesi kapat"}
            className="grid h-8 w-8 place-items-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/65"
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          {isModal ? (
            <button
              type="button"
              onClick={() => setCinemaOpen(false)}
              aria-label="Tam ekranı kapat"
              className="grid h-8 w-8 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/80"
            >
              <X size={15} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setCinemaOpen(true);
                setPlaying(true);
              }}
              aria-label="Dikey tam ekranda izle"
              className="grid h-8 w-8 place-items-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/65"
            >
              <Maximize2 size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Tap zones for previous / play-pause / next */}
      <div className="absolute inset-0 z-10 grid grid-cols-[26%_48%_26%]">
        <button
          type="button"
          aria-label="Önceki sahne"
          onClick={() => jumpToScene(sceneIndex - 1)}
          className="h-full w-full cursor-pointer bg-transparent"
        />
        <button
          type="button"
          aria-label={playing ? "Duraklat" : "Oynat"}
          onClick={togglePlay}
          className="h-full w-full cursor-pointer bg-transparent"
        />
        <button
          type="button"
          aria-label="Sonraki sahne"
          onClick={() => jumpToScene(sceneIndex + 1)}
          className="h-full w-full cursor-pointer bg-transparent"
        />
      </div>

      {/* Center Kinetic Typography Stage */}
      <div
        key={`${reel.id}-${sceneIndex}`}
        className="pointer-events-none relative z-10 my-auto flex flex-col gap-3 px-5 py-4 transition-all duration-300"
      >
        <span
          className="inline-flex w-fit items-center rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[.14em]"
          style={{
            backgroundColor: `${channel.accent}26`,
            color: channel.accent,
            border: `1px solid ${channel.accent}55`,
          }}
        >
          {activeScene.badge} · {sceneIndex + 1}/{scenes.length}
        </span>

        <h3 className="font-display text-2xl font-bold leading-[1.08] tracking-tight text-white sm:text-[27px]">
          {activeScene.headline}
        </h3>

        <p className="text-[13px] leading-relaxed text-white/85">{activeScene.subline}</p>

        {activeScene.callout && (
          <div
            className="mt-1 rounded-xl px-3.5 py-2.5 text-xs font-bold leading-snug text-white shadow-lg"
            style={{
              backgroundColor: "rgba(0,0,0,0.42)",
              borderLeft: `3px solid ${channel.accent}`,
            }}
          >
            {activeScene.callout}
          </div>
        )}

        {!playing && (
          <div className="pointer-events-auto pt-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Kısa videoyu oynat"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-xs font-bold text-white shadow-xl backdrop-blur transition hover:scale-[1.03] hover:bg-black/75"
            >
              <Play size={14} fill="currentColor" />
              <span>Reels&apos;i Oynat ({reel.durationLabel})</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom Timed Turkish Subtitles + Controls */}
      <div className="relative z-20 space-y-2.5 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 pb-4 pt-8">
        <div className="rounded-xl border border-white/15 bg-black/55 px-3 py-2 text-center text-xs font-semibold leading-snug text-white backdrop-blur">
          {activeScene.captionText}
        </div>

        <div className="flex items-center justify-between gap-2 text-[10px] text-white/80">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 font-bold text-white hover:bg-white/25"
            >
              {playing ? <Pause size={11} /> : <Play size={11} />}
              {playing ? "Duraklat" : "Oynat"}
            </button>
            <button
              type="button"
              onClick={restart}
              aria-label="Baştan oynat"
              className="grid h-6 w-6 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <RotateCcw size={11} />
            </button>
          </div>
          <span className="truncate font-mono text-[9px] uppercase tracking-[.1em]" style={{ color: channel.accent }}>
            {channel.legalShield.badge}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <article
        id={`reel-${reel.id}`}
        className={`flex flex-col overflow-hidden rounded-2xl border bg-[var(--surface)] transition ${
          highlighted ? "border-[#c8f560] ring-2 ring-[#c8f560]/30" : "border-[var(--line)]"
        }`}
      >
        {renderStage(false)}

        <div className="flex flex-col gap-3 border-t border-[var(--line)] p-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#769d32]">
              {reel.topicTag} · {reel.durationLabel} · 9:16 Dikey
            </p>
            <h4 className="mt-1 text-sm font-bold leading-snug text-[var(--foreground)]">{reel.title}</h4>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">{reel.hookLine}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={copyScript}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1 text-[11px] font-semibold text-muted transition hover:text-[var(--foreground)]"
            >
              {copiedScript ? <Check size={12} /> : <Copy size={12} />}
              {copiedScript ? "Akış Kopyalandı" : "Reels Metni"}
            </button>
            <button
              type="button"
              onClick={shareReel}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1 text-[11px] font-semibold text-muted transition hover:text-[var(--foreground)]"
            >
              {shared ? <Check size={12} /> : <Share2 size={12} />}
              {shared ? "Paylaşıldı" : "Paylaş"}
            </button>
            <a
              href={coverPngHref}
              target="_blank"
              rel="noopener noreferrer"
              title="1080×1920 (9:16) dikey Reels kapağını PNG olarak aç"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1 text-[11px] font-semibold text-muted transition hover:text-[var(--foreground)]"
            >
              <Download size={12} /> 9:16 PNG
            </a>
          </div>

          <button
            type="button"
            onClick={() => onAskAgent(reel.suggestedAgentPrompt)}
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#c8f560] px-4 text-xs font-bold text-[#172013] transition hover:bg-[#d8fa88]"
          >
            <MessageSquareText size={14} aria-hidden="true" />
            Bu Konuyu {channel.name} Ajanına Sor
          </button>
        </div>
      </article>

      {cinemaOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={reel.title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCinemaOpen(false);
          }}
        >
          {renderStage(true)}
        </div>
      )}
    </>
  );
}
