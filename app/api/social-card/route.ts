import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { getSocialChannelBySlug } from "@/lib/social-channels";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function escapeXml(input: string): string {
  return String(input || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word.slice(0, maxChars);
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines.length ? lines : ["Üretir AI Kanalı"];
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const slug = sp.get("channel") || "hukuk-ai";
  const channel = getSocialChannelBySlug(slug);
  if (!channel) {
    return NextResponse.json({ error: "Kanal bulunamadı." }, { status: 404 });
  }

  const ratio = sp.get("ratio") === "9x16" ? "9x16" : "4x5";
  const wantPng = sp.get("format") !== "svg";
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

  const headLines = wrapLines(headline, 21, 4);
  const bodyLines = wrapLines(body, 38, 4);
  const legalLines = wrapLines(channel.legalShield.shortBanner, 58, 3);

  const headStartY = ratio === "9x16" ? 458 : 334;
  const bodyStartY = headStartY + headLines.length * 76 + 34;
  const bulletsStartY = bodyStartY + bodyLines.length * 46 + 40;
  const legalBoxY = height - 282;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${channel.bgStart}" />
      <stop offset="100%" stop-color="${channel.bgEnd}" />
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="14%" r="65%">
      <stop offset="0%" stop-color="${channel.accent}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${channel.accent}" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#bg)" />
  <rect width="${width}" height="${height}" fill="url(#glow)" />

  <g stroke="#ffffff" stroke-opacity="0.06" stroke-width="1">
    <line x1="72" y1="0" x2="72" y2="${height}" />
    <line x1="${width - 72}" y1="0" x2="${width - 72}" y2="${height}" />
    <line x1="0" y1="158" x2="${width}" y2="158" />
    <line x1="0" y1="${height - 110}" x2="${width}" y2="${height - 110}" />
  </g>

  <!-- Header -->
  <circle cx="116" cy="96" r="34" fill="${channel.avatarBg}" stroke="${channel.accent}" stroke-width="2.5" />
  <text x="116" y="106" text-anchor="middle" fill="${channel.accent}" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="24" font-weight="900">${escapeXml(channel.monogram)}</text>
  <text x="170" y="92" fill="#ffffff" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="30" font-weight="800">${escapeXml(channel.name)}</text>
  <text x="170" y="124" fill="${channel.accent}" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="20" font-weight="700">${escapeXml(channel.handle)} · üretir.com/${escapeXml(channel.slug)}</text>

  <rect x="${width - 230}" y="68" width="158" height="48" rx="24" fill="#ffffff" fill-opacity="0.08" stroke="${channel.accent}" stroke-opacity="0.55" />
  <text x="${width - 151}" y="100" text-anchor="middle" fill="${channel.accent}" font-family="monospace, system-ui" font-size="22" font-weight="800">${escapeXml(slideLabel)}</text>

  <!-- Topic Badge -->
  <rect x="72" y="196" width="480" height="46" rx="23" fill="${channel.accent}" fill-opacity="0.16" stroke="${channel.accent}" stroke-opacity="0.45" />
  <text x="98" y="227" fill="${channel.accent}" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" letter-spacing="1.4">${escapeXml(badgeText.toUpperCase().slice(0, 34))}</text>
  <text x="72" y="${headStartY - 72}" fill="#cbd5e1" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="1.2">${escapeXml(eyebrow.toUpperCase().slice(0, 48))}</text>

  <!-- Main Headline -->
  ${headLines
    .map(
      (line, idx) =>
        `<text x="72" y="${headStartY + idx * 76}" fill="#ffffff" font-family="Georgia, serif" font-size="64" font-weight="700">${escapeXml(line)}</text>`
    )
    .join("\n  ")}

  <!-- Body -->
  ${bodyLines
    .map(
      (line, idx) =>
        `<text x="72" y="${bodyStartY + idx * 46}" fill="#d8e0ea" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="31" font-weight="500">${escapeXml(line)}</text>`
    )
    .join("\n  ")}

  <!-- Bullets -->
  ${bullets
    .map((bullet, idx) => {
      const y = bulletsStartY + idx * 82;
      const bLines = wrapLines(bullet, 44, 2);
      return `<rect x="72" y="${y - 34}" width="${width - 144}" height="66" rx="16" fill="#ffffff" fill-opacity="0.06" stroke="#ffffff" stroke-opacity="0.12" />
  <circle cx="104" cy="${y - 1}" r="7" fill="${channel.accent}" />
  <text x="128" y="${y + 8}" fill="#f1f5f9" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="25" font-weight="600">${escapeXml(bLines[0] || "")}</text>`;
    })
    .join("\n  ")}

  <!-- Mandatory Legal Shield Footer Box -->
  <rect x="72" y="${legalBoxY}" width="${width - 144}" height="148" rx="18" fill="#ffffff" fill-opacity="0.05" stroke="${channel.accent}" stroke-opacity="0.38" />
  <text x="98" y="${legalBoxY + 34}" fill="${channel.accent}" font-family="monospace, system-ui" font-size="18" font-weight="800">YASAL BİLGİLENDİRME · ${escapeXml(channel.legalShield.badge.toUpperCase())}</text>
  ${legalLines
    .map(
      (line, idx) =>
        `<text x="98" y="${legalBoxY + 68 + idx * 28}" fill="#cbd5e1" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="19" font-weight="500">${escapeXml(line)}</text>`
    )
    .join("\n  ")}

  <!-- Bottom Bar -->
  <text x="72" y="${height - 46}" fill="#ffffff" font-family="Georgia, serif" font-size="38" font-weight="700">üretir<tspan fill="${channel.accent}">.</tspan></text>
  <text x="${width - 72}" y="${height - 48}" text-anchor="end" fill="#cbd5e1" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="22" font-weight="700">uretir.com/${escapeXml(channel.slug)} · Kaydet &amp; Ajana Sor</text>
</svg>`;

  if (wantPng) {
    try {
      const pngBuffer = await sharp(Buffer.from(svg)).png({ compressionLevel: 6 }).toBuffer();
      return new NextResponse(new Uint8Array(pngBuffer), {
        status: 200,
        headers: {
          "Content-Type": "image/png",
          "Cache-Control": "public, max-age=3600, s-maxage=3600",
          "Content-Disposition": `inline; filename="${channel.slug}-${ratio}.png"`,
        },
      });
    } catch {
      // Fallback to SVG if sharp rendering fails
    }
  }

  return new NextResponse(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
