import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getSocialChannelBySlug } from "@/lib/social-channels";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TURKISH_CHARSET =
  "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZabcçdefgğhıijklmnoöprsştuüvyzQWXYqwxy0123456789.,:;!?/%-+()·—–…'\"“”‘’@#&₺→•✓ ";

let cachedFonts: Array<{ name: string; data: ArrayBuffer; weight: 500 | 700; style: "normal" }> | null = null;

async function loadInterTurkishFonts() {
  if (cachedFonts) return cachedFonts;
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Inter:wght@500;700&text=${encodeURIComponent(TURKISH_CHARSET)}`;
    const cssRes = await fetch(cssUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
      signal: AbortSignal.timeout(6000),
    });
    if (!cssRes.ok) return [];
    const cssText = await cssRes.text();
    const matches = [...cssText.matchAll(/font-weight:\s*(500|700);[\s\S]*?src:\s*url\(([^)]+)\)\s*format\('truetype'\)/g)];
    const loaded: Array<{ name: string; data: ArrayBuffer; weight: 500 | 700; style: "normal" }> = [];
    for (const match of matches) {
      const weight = Number(match[1]) === 700 ? 700 : 500;
      const fontUrl = match[2];
      const fontRes = await fetch(fontUrl, { signal: AbortSignal.timeout(6000) });
      if (fontRes.ok) {
        loaded.push({
          name: "Inter",
          data: await fontRes.arrayBuffer(),
          weight,
          style: "normal",
        });
      }
    }
    if (loaded.length > 0) cachedFonts = loaded;
    return loaded;
  } catch {
    return [];
  }
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const slug = sp.get("channel") || "hukuk-ai";
  const channel = getSocialChannelBySlug(slug);
  if (!channel) {
    return NextResponse.json({ error: "Kanal bulunamadı." }, { status: 404 });
  }

  const ratio = sp.get("ratio") === "9x16" ? "9x16" : "4x5";
  const postIdx = Math.max(0, Number(sp.get("post") || 0) || 0);
  const slideIdx = Math.max(0, Number(sp.get("slide") || 0) || 0);
  const reelIdx = Math.max(0, Number(sp.get("reel") || 0) || 0);

  const width = 1080;
  const height = ratio === "9x16" ? 1920 : 1350;

  let eyebrow = channel.category;
  let headline = channel.shortTagline;
  let body = channel.bio;
  let bullets: string[] = [];
  let badgeText = ratio === "9x16" ? "9:16 DİKEY REELS" : "4:5 KAYDIRMALI POST";
  let slideLabel = "01 / 05";

  if (ratio === "9x16") {
    const reel = channel.reels[reelIdx] || channel.reels[0];
    const scene = reel?.scenes[slideIdx] || reel?.scenes[0];
    if (reel && scene) {
      eyebrow = `${reel.topicTag} · ${reel.durationLabel}`;
      headline = scene.headline;
      body = scene.subline;
      bullets = [scene.captionText, ...(scene.callout ? [scene.callout] : [])];
      badgeText = scene.badge;
      slideLabel = `${String(Math.min(slideIdx + 1, reel.scenes.length)).padStart(2, "0")} / ${String(reel.scenes.length).padStart(2, "0")}`;
    }
  } else {
    const post = channel.carousels[postIdx] || channel.carousels[0];
    const slide = post?.slides[slideIdx] || post?.slides[0];
    if (post && slide) {
      eyebrow = slide.eyebrow;
      headline = slide.headline;
      body = slide.body;
      bullets = (slide.bullets || []).slice(0, 4);
      badgeText = post.topicTag;
      slideLabel = `${String(Math.min(slideIdx + 1, post.slides.length)).padStart(2, "0")} / ${String(post.slides.length).padStart(2, "0")}`;
    }
  }

  const fonts = await loadInterTurkishFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: ratio === "9x16" ? "76px 72px 68px" : "60px 68px 54px",
          background: `linear-gradient(155deg, ${channel.bgStart} 0%, ${channel.bgEnd} 100%)`,
          color: "#ffffff",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {/* Top Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div
              style={{
                width: "76px",
                height: "76px",
                borderRadius: "999px",
                backgroundColor: channel.avatarBg,
                border: `3px solid ${channel.accent}`,
                color: channel.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 700,
              }}
            >
              {channel.monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "34px", fontWeight: 700, color: "#ffffff" }}>{channel.name}</span>
              <span style={{ fontSize: "21px", fontWeight: 500, color: channel.accent }}>
                {channel.handle} · uretir.com/{channel.slug}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "12px 26px",
              borderRadius: "999px",
              border: `2px solid ${channel.accent}`,
              backgroundColor: "rgba(255,255,255,0.06)",
              color: channel.accent,
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            {slideLabel}
          </div>
        </div>

        {/* Center Editorial Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: ratio === "9x16" ? "32px" : "24px",
            marginTop: "auto",
            marginBottom: "auto",
            padding: "28px 0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
            <span
              style={{
                padding: "10px 24px",
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.08)",
                border: `2px solid ${channel.accent}`,
                color: channel.accent,
                fontSize: "21px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              {badgeText.toUpperCase()}
            </span>
            <span style={{ fontSize: "22px", fontWeight: 700, color: "#cbd5e1", letterSpacing: "0.06em" }}>
              {eyebrow.toUpperCase()}
            </span>
          </div>

          <div
            style={{
              fontSize: ratio === "9x16" ? "66px" : "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              color: "#ffffff",
            }}
          >
            {headline}
          </div>

          <div
            style={{
              fontSize: ratio === "9x16" ? "34px" : "30px",
              fontWeight: 500,
              lineHeight: 1.45,
              color: "#d8e0ea",
            }}
          >
            {body}
          </div>

          {bullets.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "8px" }}>
              {bullets.map((bullet, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    padding: "18px 24px",
                    borderRadius: "18px",
                    backgroundColor: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    fontSize: "25px",
                    fontWeight: 500,
                    lineHeight: 1.38,
                    color: "#f1f5f9",
                  }}
                >
                  <span style={{ color: channel.accent, fontWeight: 700 }}>•</span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Legal Shield + Watermark */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "22px 26px",
              borderRadius: "20px",
              backgroundColor: "rgba(255,255,255,0.05)",
              border: `1.5px solid ${channel.accent}`,
            }}
          >
            <span style={{ fontSize: "19px", fontWeight: 700, color: channel.accent, letterSpacing: "0.06em" }}>
              YASAL BİLGİLENDİRME · {channel.legalShield.badge.toUpperCase()}
            </span>
            <span style={{ fontSize: "20px", fontWeight: 500, lineHeight: 1.42, color: "#cbd5e1" }}>
              {channel.legalShield.shortBanner}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(255,255,255,0.12)",
              paddingTop: "22px",
            }}
          >
            <span style={{ fontSize: "40px", fontWeight: 700, color: "#ffffff" }}>
              üretir<span style={{ color: channel.accent }}>.</span>
            </span>
            <span style={{ fontSize: "22px", fontWeight: 700, color: "#cbd5e1" }}>
              uretir.com/{channel.slug} · Kaydet &amp; Ajana Sor
            </span>
          </div>
        </div>
      </div>
    ),
    {
      width,
      height,
      fonts: fonts.length > 0 ? fonts : undefined,
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
        "Content-Disposition": `inline; filename="${channel.slug}-${ratio}.png"`,
      },
    }
  );
}
