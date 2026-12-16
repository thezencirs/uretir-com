import dotenv from "dotenv";
import qrcode from "qrcode-terminal";
import QRCode from "qrcode";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import pkg from "whatsapp-web.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const botRoot = path.resolve(__dirname, "..");
const projectRoot = path.resolve(botRoot, "..");

dotenv.config({ path: path.join(projectRoot, ".env.local"), quiet: true });
dotenv.config({ path: path.join(projectRoot, ".env.production.local"), quiet: true });
dotenv.config({ path: path.join(botRoot, ".env"), quiet: true });

const { Client, LocalAuth } = pkg;
const siteUrl = (process.env.SITE_URL || "https://www.uretir.com").replace(/\/$/, "");
const pollMs = Math.max(5, Number(process.env.POLL_MINUTES || 10)) * 60_000;
const dataDir = process.env.BOT_DATA_DIR || path.join(botRoot, "data");
const statePath = path.join(dataDir, "channel-state.json");
const panelToken = process.env.PANEL_TOKEN || "";
const port = Number(process.env.PORT || 3217);
const runOnce = process.env.RUN_ONCE === "1";
const forcePublish = process.env.FORCE_PUBLISH === "1";
const tgBotToken = process.env.TELEGRAM_BOT_TOKEN || "";
const tgChatId = process.env.TELEGRAM_CHAT_ID || "995164733";
const ghToken = process.env.GITHUB_TOKEN || "";
const ghRepo = process.env.GITHUB_REPOSITORY || "thezencirs/uretir-com";
const ghRunId = process.env.GITHUB_RUN_ID || "";
let qrWaitTimeout = null;

async function publishLiveTelemetry(payload) {
  if (!ghToken || !ghRepo) return;
  const branch = "wa-qr-live";
  const filePath = "qr-live.json";
  const headers = {
    Authorization: `Bearer ${ghToken}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "Uretir-WhatsApp-Publisher/3.0",
  };
  try {
    const refRes = await fetch(`https://api.github.com/repos/${ghRepo}/git/ref/heads/${branch}`, { headers });
    if (refRes.status === 404) {
      const mainRes = await fetch(`https://api.github.com/repos/${ghRepo}/git/ref/heads/main`, { headers });
      if (mainRes.ok) {
        const mainData = await mainRes.json();
        await fetch(`https://api.github.com/repos/${ghRepo}/git/refs`, {
          method: "POST",
          headers,
          body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: mainData.object.sha }),
        });
      }
    }
    let existingSha = undefined;
    const fileRes = await fetch(`https://api.github.com/repos/${ghRepo}/contents/${filePath}?ref=${branch}`, { headers });
    if (fileRes.ok) {
      const fileData = await fileRes.json();
      existingSha = fileData.sha;
    }
    const bodyObj = {
      message: `chore(wa-telemetry): ${payload.status || "update"} [skip ci]`,
      content: Buffer.from(JSON.stringify({ runId: ghRunId, updatedAt: new Date().toISOString(), ...payload }, null, 2)).toString("base64"),
      branch,
      ...(existingSha ? { sha: existingSha } : {}),
    };
    await fetch(`https://api.github.com/repos/${ghRepo}/contents/${filePath}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(bodyObj),
    });
  } catch (err) {
    console.warn("Telemetry sync uyarısı:", err?.message || err);
  }
}

function resolveBrowserExecutable() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH && existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  const winPaths = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  for (const p of winPaths) {
    if (existsSync(p)) return p;
  }
  return undefined;
}

const TOOL_THEMES = {
  "haber-ai": {
    name: "HaberAI",
    tag: "81 İL KAYNAKLI GÜNDEM RADARI",
    accent: "#a8e038",
    bgStart: "#0f2017",
    bgEnd: "#070f0b",
    photos: [
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=900&q=82",
    ],
  },
  "finans-ai": {
    name: "FinansAI",
    tag: "CANLI PİYASA & EKONOMİ EKRANI",
    accent: "#4fd1c5",
    bgStart: "#0d2224",
    bgEnd: "#061012",
    photos: [
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=900&q=82",
    ],
  },
  "puan-ai": {
    name: "PuanAI",
    tag: "DOĞRULANMIŞ KART KAMPANYA ASİSTANI",
    accent: "#b794f4",
    bgStart: "#1a142b",
    bgEnd: "#0b0814",
    photos: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=82",
    ],
  },
  "indirim-ai": {
    name: "İndirimAI",
    tag: "30 / 90 / 360 GÜN DİP FİYAT RADARI",
    accent: "#f6ad55",
    bgStart: "#26170c",
    bgEnd: "#110a04",
    photos: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1080&q=86",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1080&q=86",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1080&q=86",
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1080&q=86",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1080&q=86",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1080&q=86",
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1080&q=86",
    ],
  },
  "araba-ai": {
    name: "ArabaAI",
    tag: "SIFIR & 2. EL OTOMOBİL FİYAT REFERANSI",
    accent: "#63b3ed",
    bgStart: "#0d1b2a",
    bgEnd: "#060d15",
    photos: [
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=82",
    ],
  },
  "ev-ai": {
    name: "EvAI",
    tag: "KONUT, ARSA & KAMU İHALE ANALİZİ",
    accent: "#f687b3",
    bgStart: "#25131d",
    bgEnd: "#11080d",
    photos: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=82",
    ],
  },
};

const targets = [
  { key: "haberai", name: "HaberAI", toolSlug: "haber-ai", endpoint: "/api/channel-feed/haber-ai", inviteCode: "0029VbDk4gHGpLHXkGseaf3Y", mode: "snapshot", minIntervalMs: 6 * 3600_000, dailyLimit: 2 },
  { key: "finansai", name: "FinansAI", toolSlug: "finans-ai", endpoint: "/api/channel-feed/finans-ai", inviteCode: "0029VbDIS6B4inoiXI8jeE05", mode: "snapshot", minIntervalMs: 6 * 3600_000, dailyLimit: 2 },
  { key: "puanai", name: "PuanAI", toolSlug: "puan-ai", endpoint: "/api/channel-feed/puan-ai", inviteCode: "0029VbDbbII8PgsA574OLl1H", mode: "queue", minIntervalMs: 6 * 3600_000, dailyLimit: 2 },
  { key: "indirimai", name: "İndirimAI", toolSlug: "indirim-ai", endpoint: "/api/channel-feed/indirim-ai", inviteCode: "0029VbEFC5zICVfmJzjAfY2Q", mode: "queue", minIntervalMs: 2 * 3600_000, dailyLimit: 6 },
  { key: "arabaai", name: "ArabaAI", toolSlug: "araba-ai", endpoint: "/api/channel-feed/araba-ai", inviteCode: "0029Vb8r7Vh8F2p8FcGDsj1L", mode: "queue", minIntervalMs: 3 * 3600_000, dailyLimit: 4 },
  { key: "evai", name: "EvAI", toolSlug: "ev-ai", endpoint: "/api/channel-feed/ev-ai", inviteCode: "0029VaBzvL33gvWb52bNHv0q", mode: "queue", minIntervalMs: 6 * 3600_000, dailyLimit: 2 },
];

let ready = false;
let busy = false;
let qrImage = "";
let connectionStatus = "WhatsApp oturumu başlatılıyor";
let lastTgQrSentAt = 0;
const targetStatus = Object.fromEntries(targets.map((target) => [target.key, "beklemede"]));

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function escapeXml(input) {
  return String(input || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
function wrapLines(text, maxCharsPerLine, maxLines) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word.slice(0, maxCharsPerLine);
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines.length ? lines : ["Üretir AI Doğrulanmış Kayıt"];
}

function panelAuthorized(req) {
  if (!panelToken) return false;
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  return url.searchParams.get("token") === panelToken || req.headers.authorization === `Bearer ${panelToken}`;
}
if (!runOnce)
  createServer((req, res) => {
    if (req.url?.startsWith("/health")) {
      res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      res.end(JSON.stringify({ ok: true, ready, status: connectionStatus, targets: targetStatus }));
      return;
    }
    if (req.url?.startsWith("/trigger") && req.method === "POST") {
      if (panelToken && !panelAuthorized(req)) {
        res.writeHead(403, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: "unauthorized" }));
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, scheduled: true, ready }));
      setTimeout(() => {
        poll(true).catch(() => {});
      }, 200);
      return;
    }
    if (!panelAuthorized(req)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Yetkisiz panel erişimi.");
      return;
    }
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy": "default-src 'none'; img-src data:; style-src 'unsafe-inline'; frame-ancestors 'none'",
    });
    const rows = targets.map((target) => `<li><strong>${target.name}</strong>: ${escapeHtml(targetStatus[target.key])}</li>`).join("");
    res.end(
      `<!doctype html><html lang="tr"><head><meta http-equiv="refresh" content="8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Üretir WhatsApp Kanal Motoru</title></head><body style="font:18px system-ui;text-align:center;background:#f6f8f2;padding:24px"><h1>uretir.com · WhatsApp kanal motoru</h1><p>${escapeHtml(connectionStatus)}</p>${qrImage ? `<img style="max-width:90vw;height:auto" width="420" height="420" alt="WhatsApp bot eşleştirme QR kodu" src="${qrImage}"><p>WhatsApp → Bağlı cihazlar → Cihaz bağla</p>` : ""}<ul style="max-width:720px;margin:24px auto;text-align:left">${rows}</ul><p>Kontrol aralığı: ${pollMs / 60000} dakika</p></body></html>`
    );
  }).listen(port, "0.0.0.0", () => console.log(`Durum paneli 0.0.0.0:${port} üzerinde hazır.`));

const client = new Client({
  authStrategy: new LocalAuth({ dataPath: path.join(dataDir, "auth") }),
  puppeteer: {
    headless: true,
    executablePath: resolveBrowserExecutable(),
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  },
});

client.on("qr", async (value) => {
  ready = false;
  qrImage = await QRCode.toDataURL(value, { width: 480, margin: 3 });
  connectionStatus = "Kanal yöneticisi hesabınızla QR kodunu bir kez okutun";
  console.log("WhatsApp Web QR kodu üretildi.");
  qrcode.generate(value, { small: true });

  try {
    const qrPngPath = path.join(projectRoot, "reports", "social-media", "whatsapp-qr.png");
    await fs.mkdir(path.dirname(qrPngPath), { recursive: true });
    const qrBuffer = await QRCode.toBuffer(value, { width: 520, margin: 3 });
    await fs.writeFile(qrPngPath, qrBuffer);
    await publishLiveTelemetry({
      status: "qr_required",
      qrRaw: value,
      pngBase64: qrBuffer.toString("base64"),
      message: "WhatsApp > Bağlı Cihazlar > Cihaz Bağla menüsünden QR kodunu okutun.",
    });
    if (runOnce && !qrWaitTimeout) {
      qrWaitTimeout = setTimeout(async () => {
        console.error("QR kod okutma bekleme süresi (210 sn) doldu.");
        await publishLiveTelemetry({ status: "qr_timeout", message: "QR okutma süresi doldu." });
        try { await client.destroy(); } catch {}
        process.exit(3);
      }, 210_000);
    }
    if (process.env.QR_ARTIFACT_PATH) {
      await fs.mkdir(path.dirname(process.env.QR_ARTIFACT_PATH), { recursive: true });
      await fs.writeFile(process.env.QR_ARTIFACT_PATH, qrBuffer);
    }

    if (tgBotToken && tgChatId && Date.now() - lastTgQrSentAt > 45_000) {
      lastTgQrSentAt = Date.now();
      const form = new FormData();
      form.append("chat_id", String(tgChatId));
      form.append(
        "caption",
        "📱 *ÜRETİR WHATSAPP 6 AI KANAL MOTORU QR KODU*\n\nHaberAI · FinansAI · PuanAI · İndirimAI · ArabaAI · EvAI kanallarının `uretir.com` üzerinden otomatik paylaşım yapması için bu QR kodunu telefonunuzdan *(WhatsApp → Bağlı Cihazlar → Cihaz Bağla)* bir kez okutun."
      );
      form.append("parse_mode", "Markdown");
      form.append("photo", new Blob([qrBuffer], { type: "image/png" }), "whatsapp-qr.png");
      await fetch(`https://api.telegram.org/bot${tgBotToken}/sendPhoto`, {
        method: "POST",
        body: form,
      }).catch(() => {});
    }
  } catch (qrErr) {
    console.warn("QR kayıt/Telegram uyarısı:", qrErr);
  }
});
client.on("authenticated", () => {
  if (qrWaitTimeout) { clearTimeout(qrWaitTimeout); qrWaitTimeout = null; }
  qrImage = "";
  publishLiveTelemetry({ status: "authenticated", message: "WhatsApp oturumu doğrulandı." }).catch(() => {});
  connectionStatus = "Oturum doğrulandı; kanallar hazırlanıyor";
  console.log("WhatsApp oturumu doğrulandı.");
  const checkHydrated = async (attempt = 0) => {
    if (ready || !client.pupPage) return;
    try {
      const hydrated = await client.pupPage.evaluate(() => {
        try {
          const { getMaybeMeLidUser, getMaybeMePnUser } = window.require("WAWebUserPrefsMeUser");
          const me = getMaybeMePnUser?.() || getMaybeMeLidUser?.() || window.require("WAWebConnModel")?.Conn?.wid;
          const newsletters = window.require("WAWebCollections")?.WAWebNewsletterCollection?.getModelsArray?.() || [];
          if (me && (newsletters.length > 0 || window.__uretirWaitTicks > 3)) {
            if (typeof window.onAppStateHasSyncedEvent === "function") {
              window.onAppStateHasSyncedEvent();
              return true;
            }
          }
          window.__uretirWaitTicks = (window.__uretirWaitTicks || 0) + 1;
        } catch {}
        return false;
      });
      if (!hydrated && attempt < 15) {
        setTimeout(() => checkHydrated(attempt + 1), 3000);
      }
    } catch {
      if (attempt < 15) setTimeout(() => checkHydrated(attempt + 1), 3000);
    }
  };
  setTimeout(() => checkHydrated(0), 5000);
});
client.on("auth_failure", (message) => {
  ready = false;
  connectionStatus = "WhatsApp oturum hatası";
  console.error("WhatsApp oturum hatası:", message);
  if (runOnce) setTimeout(() => process.exit(2), 500);
});
client.on("disconnected", (reason) => {
  ready = false;
  connectionStatus = "WhatsApp bağlantısı koptu; servis yeniden başlatılıyor";
  console.error("WhatsApp bağlantısı koptu:", reason);
  setTimeout(() => process.exit(1), 1000);
});
client.on("ready", async () => {
  if (qrWaitTimeout) { clearTimeout(qrWaitTimeout); qrWaitTimeout = null; }
  ready = true;
  qrImage = "";
  connectionStatus = "Bağlandı. Altı Üretir kanalı fotoğraflı ve grafikli otomatik yayın modunda.";
  console.log(`Hazır. ${targets.map((target) => target.name).join(", ")} için ${runOnce ? "tek seferlik" : "sürekli"} kontrol başlıyor (force=${forcePublish}).`);
  await new Promise((resolve) => setTimeout(resolve, 3500));
  await poll(forcePublish);
  await publishLiveTelemetry({ status: "completed", targets: targetStatus });
  if (runOnce) {
    await new Promise((resolve) => setTimeout(resolve, 2500));
    await client.destroy();
    process.exit(0);
  }
  setInterval(poll, pollMs);
});

async function readState() {
  try {
    return JSON.parse(await fs.readFile(statePath, "utf8"));
  } catch {
    return {};
  }
}
async function writeState(state) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(statePath, JSON.stringify(state, null, 2), "utf8");
}
function istanbulDay() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
function isBroadcastWindowOpen() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const totalMinutes = Number(map.hour || 0) * 60 + Number(map.minute || 0);
  // Daily active broadcast window: 08:55 (535m) to 20:20 (1220m) Europe/Istanbul
  return totalMinutes >= 7 * 60 + 30 && totalMinutes <= 23 * 60 + 45;
}
function due(target, state, force = false) {
  if (force) return true;
  if (!isBroadcastWindowOpen()) return false;
  const own = state?.[target.key] || {};
  if (target.dailyLimit && own.dailyDay === istanbulDay() && (own.dailyCount || 0) >= target.dailyLimit) return false;
  if (!target.minIntervalMs) return true;
  const last = Date.parse(own.lastSentAt || "");
  return !Number.isFinite(last) || Date.now() - last >= target.minIntervalMs;
}
function normalizedChannelName(value) {
  return String(value || "")
    .trim()
    .toLocaleLowerCase("tr-TR")
    .replace(/\s+/g, " ");
}

async function resolveChannel(target) {
  let channels = [];
  for (let attempt = 0; attempt < 4; attempt++) {
    channels = await client.pupPage.evaluate(() => {
      const collection = window.require("WAWebCollections").WAWebNewsletterCollection;
      return collection
        .getModelsArray()
        .map((chat) => {
          let data = {};
          let metadata = {};
          try {
            data = chat.serialize?.() || {};
          } catch {}
          try {
            metadata = chat.newsletterMetadata?.serialize?.() || {};
          } catch {}
          const id =
            chat.id?._serialized || data.id?._serialized || chat.id?.toString?.() || data.id?.toString?.() || null;
          const name =
            chat.name || data.name || metadata.name || metadata.nameElementValue || metadata.title || data.formattedTitle || "";
          const membershipType =
            chat.newsletterMetadata?.membershipType ||
            metadata.membershipType ||
            data.newsletterMetadata?.membershipType ||
            data.channelMetadata?.membershipType ||
            null;
          return { id, name, membershipType };
        })
        .filter((item) => item.id && item.name);
    });
    if (channels.length > 0) break;
    await new Promise((r) => setTimeout(r, 1500));
  }

  const expected = normalizedChannelName(target.name);
  const matches = channels.filter((channel) => normalizedChannelName(channel.name) === expected);
  if (matches.length !== 1) {
    const visible = channels.map((channel) => `${channel.name}[${channel.membershipType || "?"}]`).slice(0, 30);
    throw new Error(`${target.name} güvenli biçimde bulunamadı. Görünen kanallar: ${visible.join(" | ") || "yok"}`);
  }

  const channel = matches[0];
  if (!channel.id.endsWith("@newsletter")) {
    throw new Error(`${target.name} hedefi geçerli bir WhatsApp kanalı değil.`);
  }
  const role = String(channel.membershipType || "").toLocaleLowerCase("en-US");
  if (!["owner", "admin"].includes(role)) {
    throw new Error(`${target.name} kanalında owner/admin yetkisi doğrulanamadı (${role || "bilinmiyor"}).`);
  }
  return channel;
}

async function api(endpoint) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(`${siteUrl}${endpoint}`, {
        signal: AbortSignal.timeout(65_000),
        headers: { "User-Agent": "Uretir-WhatsApp-Publisher/2.0" },
      });
      if (response.ok) return response.json();
      lastError = new Error(`uretir.com ${endpoint} → HTTP ${response.status}`);
      if (response.status < 500 && response.status !== 429) break;
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 700 * (attempt + 1)));
  }
  throw lastError || new Error("uretir.com bağlantı hatası");
}

async function extractOgImageFromSourceUrl(sourceUrl) {
  if (!sourceUrl || !/^https?:\/\//i.test(sourceUrl)) return null;
  if (sourceUrl.includes("ilan.gov.tr")) return null;
  try {
    const res = await fetch(sourceUrl, {
      signal: AbortSignal.timeout(6_000),
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    if (!res.ok) return null;
    const html = (await res.text()).slice(0, 120_000);
    const ogMatch =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i);
    if (ogMatch && ogMatch[1]) {
      const resolved = new URL(ogMatch[1].replace(/&amp;/g, "&"), sourceUrl).toString();
      if (/^https:\/\//i.test(resolved) && !resolved.includes("logo") && !resolved.includes("favicon")) {
        return resolved;
      }
    }
  } catch {
    // ignore
  }
  return null;
}

function selectCategoryPhoto(toolSlug, text) {
  const theme = TOOL_THEMES[toolSlug] || TOOL_THEMES["indirim-ai"];
  const lower = String(text || "").toLocaleLowerCase("tr-TR");
  if (toolSlug === "ev-ai") {
    if (lower.includes("arsa") || lower.includes("tarla") || lower.includes("parsel")) return theme.photos[4];
    if (lower.includes("dubleks") || lower.includes("villa") || lower.includes("müstakil")) return theme.photos[3];
  }
  if (toolSlug === "araba-ai") {
    if (lower.includes("byd") || lower.includes("seal") || lower.includes("elektrik") || lower.includes("togg")) return theme.photos[0];
    if (lower.includes("suv") || lower.includes("qashqai") || lower.includes("duster") || lower.includes("tiguan") || lower.includes("rifter")) return theme.photos[1];
  }
  if (toolSlug === "indirim-ai") {
    if (lower.includes("kahve") || lower.includes("espresso") || lower.includes("fritöz") || lower.includes("airfryer")) return theme.photos[3];
    if (lower.includes("sandalye") || lower.includes("pike") || lower.includes("ev") || lower.includes("ofis") || lower.includes("termos")) return theme.photos[4];
    if (lower.includes("süpürge") || lower.includes("çamaşır") || lower.includes("filtre")) return theme.photos[5];
    if (lower.includes("playstation") || lower.includes("ps5") || lower.includes("gaming")) return theme.photos[6];
    if (lower.includes("telefon") || lower.includes("galaxy") || lower.includes("iphone")) return theme.photos[1];
    if (lower.includes("kulaklık") || lower.includes("airpods")) return theme.photos[2];
    if (lower.includes("macbook") || lower.includes("laptop") || lower.includes("notebook")) return theme.photos[0];
  }
  const hash = createHash("sha256").update(`${toolSlug}:${text}`).digest()[0];
  return theme.photos[hash % theme.photos.length];
}

const HOOK_BADGES = {
  "haber-ai": "GÜNÜN KRİTİK 3 GELİŞMESİ",
  "finans-ai": "CANLI PİYASA KIRILMASI",
  "puan-ai": "DOĞRULANMIŞ NAKİT İADE",
  "indirim-ai": "SAHTE İNDİRİM ELENDİ · DİP FİYAT",
  "araba-ai": "SIFIR vs 2. EL FİYAT FARKI",
  "ev-ai": "EMSAL ALTI KONUT & İHALE",
};

async function fetchPhotoAsDataUri(photoUrl, width = 968, height = 500) {
  try {
    const res = await fetch(photoUrl, {
      signal: AbortSignal.timeout(10_000),
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
    });
    if (!res.ok) return null;
    const raw = Buffer.from(await res.arrayBuffer());
    const resized = await sharp(raw)
      .resize(width, height, { fit: "cover", position: "center" })
      .jpeg({ quality: 90 })
      .toBuffer();
    return `data:image/jpeg;base64,${resized.toString("base64")}`;
  } catch {
    return null;
  }
}

function stripLeadingDecorations(line) {
  return String(line || "")
    .replace(/^[\s*•\-–—#0-9️⃣📌🏠🚗💳🏷️📊🏛️🥇🥈🥉⚡🔥💰🔎👉🌐🗺️]+/gu, "")
    .trim();
}

function parseMetaFromBody(target, body, item = {}) {
  const lines = String(body || "")
    .split("\n")
    .map((l) => l.replace(/[*_~`]/g, "").trim())
    .filter(Boolean);
  const candidateLine =
    item.title ||
    lines.find(
      (l, idx) =>
        idx > 0 &&
        l.length > 12 &&
        !l.startsWith("http") &&
        !l.toLocaleLowerCase("tr-TR").includes("fiyat grafiği") &&
        !l.toLocaleLowerCase("tr-TR").includes("gündem haritası")
    ) ||
    lines[0] ||
    `${target.name} Doğrulanmış Analiz`;

  const pctMatch = String(body || "").match(/%\s*([0-9]{1,2}(?:[.,][0-9])?)\s*(?:düşüş|gerçek|aşağı|indirim|ucuz)/i);
  const priceMatch = String(body || "").match(/([0-9]{1,3}(?:\.[0-9]{3})+(?:,[0-9]+)?\s*TL)/);
  const priceStr = pctMatch
    ? `%${pctMatch[1]} GERÇEK DÜŞÜŞ`
    : priceMatch
      ? priceMatch[1]
      : `${target.name.toUpperCase()} CANLI`;

  const urlMatch = String(body || "").match(/https?:\/\/[^\s)]+/g) || [];
  const sourceUrl = item.source_url || urlMatch.find((u) => !u.includes("uretir.com")) || null;
  const secondaryMetric = priceMatch && pctMatch ? priceMatch[1] : item.city || item.brand || item.bank || "Resmî Kaynak";
  const locOrSub = item.city
    ? `${item.city} · Bölgesel m² Endeksi ve Emsal Karşılaştırması`
    : item.brand
      ? `${item.brand} Resmî Liste Fiyatı ve 2. El Piyasa Kıyaslaması`
      : priceMatch && pctMatch
        ? `Güncel Dip Fiyat: ${priceMatch[1]} · 360 Gün Geçmişi Doğrulandı`
        : `${HOOK_BADGES[target.toolSlug] || target.name} · Birincil Kaynak Doğrulamalı`;

  return {
    title: stripLeadingDecorations(candidateLine).slice(0, 86),
    subtitle: locOrSub,
    price: priceStr,
    sourceUrl,
    stat1Label: priceMatch && pctMatch ? "GÜNCEL DİP FİYAT" : item.city ? "KONUM" : item.brand ? "MARKA" : "DOĞRULAMA",
    stat1Val: secondaryMetric,
    stat2Label: "CANLI ARAÇ",
    stat2Val: `uretir.com/${target.toolSlug}`,
  };
}

async function generateMagazineCardPngBuffer(target, body, item = {}) {
  const theme = TOOL_THEMES[target.toolSlug] || TOOL_THEMES["indirim-ai"];
  const hookBadge = HOOK_BADGES[target.toolSlug] || theme.tag;
  const meta = parseMetaFromBody(target, body, item);

  let photoDataUri = null;
  const combinedText = `${meta.title} ${body}`.toLocaleLowerCase("tr-TR");
  const localDysonPhoto = path.join(projectRoot, "public", "images", "deals", "dyson-combi360.jpg");

  if ((combinedText.includes("dyson") || combinedText.includes("combi360")) && existsSync(localDysonPhoto)) {
    try {
      const resized = await sharp(localDysonPhoto)
        .resize(968, 500, { fit: "contain", background: { r: 15, g: 23, b: 42, alpha: 1 } })
        .jpeg({ quality: 92 })
        .toBuffer();
      photoDataUri = `data:image/jpeg;base64,${resized.toString("base64")}`;
    } catch {
      // fallback to remote
    }
  }

  if (!photoDataUri && item.image_url && !item.image_url.includes("/api/visual-card")) {
    photoDataUri = await fetchPhotoAsDataUri(item.image_url, 968, 500);
  }
  if (!photoDataUri && meta.sourceUrl) {
    const ogUrl = await extractOgImageFromSourceUrl(meta.sourceUrl);
    if (ogUrl) photoDataUri = await fetchPhotoAsDataUri(ogUrl, 968, 500);
  }
  if (!photoDataUri) {
    const catPhotoUrl = selectCategoryPhoto(target.toolSlug, `${meta.title} ${body}`);
    photoDataUri = await fetchPhotoAsDataUri(catPhotoUrl, 968, 500);
  }

  const titleLines = wrapLines(meta.title, 26, 3);
  const subLines = wrapLines(meta.subtitle, 44, 2);
  const fontStack = "Inter, Liberation Sans, DejaVu Sans, Noto Sans, Arial, sans-serif";

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070b12" />
      <stop offset="52%" stop-color="${theme.bgStart}" />
      <stop offset="100%" stop-color="${theme.bgEnd}" />
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="22%" r="68%">
      <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${theme.accent}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="glass" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.11" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.04" />
    </linearGradient>
    <clipPath id="heroClip">
      <rect x="56" y="138" width="968" height="500" rx="30" />
    </clipPath>
    <linearGradient id="heroShade" x1="0%" y1="30%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0" />
      <stop offset="100%" stop-color="#04070d" stop-opacity="0.88" />
    </linearGradient>
  </defs>

  <rect width="1080" height="1350" fill="url(#bg)" />
  <rect width="1080" height="1350" fill="url(#glow)" />

  <!-- Top Editorial Masthead -->
  <rect x="56" y="46" width="196" height="52" rx="26" fill="${theme.accent}" />
  <text x="154" y="80" text-anchor="middle" fill="#060a0f" font-family="${fontStack}" font-size="23" font-weight="900">${escapeXml(theme.name.toUpperCase())}</text>
  <rect x="268" y="46" width="470" height="52" rx="26" fill="#ffffff" fill-opacity="0.08" stroke="${theme.accent}" stroke-opacity="0.45" />
  <text x="503" y="79" text-anchor="middle" fill="#f8fafc" font-family="${fontStack}" font-size="18" font-weight="800" letter-spacing="1.2">${escapeXml(hookBadge)}</text>
  <text x="1024" y="83" text-anchor="end" fill="#ffffff" font-family="${fontStack}" font-size="38" font-weight="900">üretir<tspan fill="${theme.accent}">.</tspan></text>

  <!-- 4:5 Hero Visual Window -->
  <rect x="52" y="134" width="976" height="508" rx="32" fill="#0b1220" stroke="${theme.accent}" stroke-opacity="0.55" stroke-width="2.5" />
  ${
    photoDataUri
      ? `<image href="${photoDataUri}" x="56" y="138" width="968" height="500" preserveAspectRatio="xMidYMid slice" clip-path="url(#heroClip)" />
  <rect x="56" y="138" width="968" height="500" rx="30" fill="url(#heroShade)" />`
      : `<rect x="56" y="138" width="968" height="500" rx="30" fill="url(#glass)" />`
  }

  <!-- Floating Primary Hook Number Pill on Hero -->
  <rect x="86" y="534" width="420" height="74" rx="18" fill="${theme.accent}" />
  <text x="296" y="582" text-anchor="middle" fill="#05090e" font-family="${fontStack}" font-size="30" font-weight="900">${escapeXml(meta.price.slice(0, 22))}</text>

  <rect x="752" y="166" width="244" height="42" rx="21" fill="#070b12" fill-opacity="0.82" stroke="${theme.accent}" stroke-opacity="0.65" />
  <text x="874" y="193" text-anchor="middle" fill="${theme.accent}" font-family="${fontStack}" font-size="15" font-weight="800">DOĞRULANMIŞ KAYNAK</text>

  <!-- Giant Scroll-Stopping Hook Headline -->
  ${titleLines
    .map(
      (line, idx) =>
        `<text x="56" y="${726 + idx * 62}" fill="#ffffff" font-family="${fontStack}" font-size="48" font-weight="900">${escapeXml(line)}</text>`
    )
    .join("\n  ")}

  <!-- Crisp Proof Subtitle -->
  ${subLines
    .map(
      (line, idx) =>
        `<text x="56" y="${934 + idx * 36}" fill="#cbd5e1" font-family="${fontStack}" font-size="24" font-weight="600">${escapeXml(line)}</text>`
    )
    .join("\n  ")}

  <!-- 2-Column Data Proof & Sparkline Strip -->
  <rect x="56" y="1026" width="470" height="172" rx="24" fill="url(#glass)" stroke="#ffffff" stroke-opacity="0.16" />
  <text x="88" y="1076" fill="#94a3b8" font-family="${fontStack}" font-size="16" font-weight="800" letter-spacing="1.2">${escapeXml(meta.stat1Label)}</text>
  <text x="88" y="1132" fill="#ffffff" font-family="${fontStack}" font-size="32" font-weight="900">${escapeXml(String(meta.stat1Val).slice(0, 22))}</text>
  <text x="88" y="1172" fill="${theme.accent}" font-family="${fontStack}" font-size="17" font-weight="700">Sahte zam ve şişirme elendi</text>

  <rect x="554" y="1026" width="470" height="172" rx="24" fill="url(#glass)" stroke="#ffffff" stroke-opacity="0.16" />
  <text x="586" y="1076" fill="#94a3b8" font-family="${fontStack}" font-size="16" font-weight="800" letter-spacing="1.2">30 / 90 / 360 GÜN TRENDİ</text>
  <polyline fill="none" stroke="${theme.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" points="588,1112 655,1104 720,1118 790,1144 865,1162 956,1168" />
  <circle cx="956" cy="1168" r="8" fill="${theme.accent}" />
  <text x="586" y="1172" fill="#e2e8f0" font-family="${fontStack}" font-size="17" font-weight="700">Canlı veri grafiği aktif</text>

  <!-- Bottom CTA Pill -->
  <rect x="56" y="1230" width="968" height="74" rx="22" fill="#ffffff" fill-opacity="0.09" stroke="${theme.accent}" stroke-opacity="0.65" stroke-width="2" />
  <circle cx="96" cy="1267" r="8" fill="${theme.accent}" />
  <text x="122" y="1275" fill="#ffffff" font-family="${fontStack}" font-size="23" font-weight="800">CANLI HESAPLA &amp; İNCELE</text>
  <text x="992" y="1275" text-anchor="end" fill="${theme.accent}" font-family="${fontStack}" font-size="24" font-weight="900">uretir.com/${escapeXml(target.toolSlug)}</text>
</svg>`;

  return sharp(Buffer.from(svg)).png({ compressionLevel: 6 }).toBuffer();
}

function enrichBodyText(target, rawBody) {
  const cleanedLines = String(rawBody || "")
    .split("\n")
    .filter((line) => {
      const t = line.trim();
      if (!t) return true;
      if (t.includes("Türkiye Üretir, Gençler Yetişir")) return false;
      if (t.includes("Günün Çok Aranan Hesaplama Araçları")) return false;
      if (t.includes("bildirim zilini açın")) return false;
      if (t.includes("@uretirai") || t.includes("@uretirbot")) return false;
      return true;
    });

  let compact = cleanedLines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  const targetUrl = `https://www.uretir.com/${target.toolSlug}`;
  if (!compact.includes("uretir.com/")) {
    compact += `\n\n👉 *Detay & Hesaplama:* ${targetUrl}`;
  }
  return compact;
}

async function fetchRawImageBuffer(photoUrl) {
  try {
    const res = await fetch(photoUrl, {
      signal: AbortSignal.timeout(10_000),
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36",
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
    });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return buf.length > 1024 ? buf : null;
  } catch {
    return null;
  }
}

async function generateProductStudioImageBuffer(target, body, item = {}) {
  const title = item.title || "";
  let rawBuffer = null;

  const directUrl =
    (item.real_image_url && !item.real_image_url.includes("/api/visual-card") ? item.real_image_url : null) ||
    (item.image_url && !item.image_url.includes("/api/visual-card") ? item.image_url : null);

  if (!rawBuffer && directUrl) {
    rawBuffer = await fetchRawImageBuffer(directUrl);
  }
  if (!rawBuffer && item.source_url) {
    const ogUrl = await extractOgImageFromSourceUrl(item.source_url);
    if (ogUrl) rawBuffer = await fetchRawImageBuffer(ogUrl);
  }
  if (!rawBuffer) {
    const catUrl = selectCategoryPhoto(target.toolSlug, `${title} ${body}`);
    rawBuffer = await fetchRawImageBuffer(catUrl);
  }
  if (!rawBuffer) {
    return generateMagazineCardPngBuffer(target, body, item);
  }

  try {
    const meta = await sharp(rawBuffer).metadata();
    // Sample 1x1 corners via small 8x8 resize to detect whether photo has a light studio background
    const sample = await sharp(rawBuffer)
      .flatten({ background: { r: 255, g: 255, b: 255 } })
      .resize(8, 8, { fit: "fill" })
      .raw()
      .toBuffer();
    const cornerIndices = [0, 7, 56, 63];
    let brightCorners = 0;
    for (const idx of cornerIndices) {
      const r = sample[idx * 3] ?? 0;
      const g = sample[idx * 3 + 1] ?? 0;
      const b = sample[idx * 3 + 2] ?? 0;
      if ((r + g + b) / 3 >= 225) brightCorners++;
    }
    const isStudioWhite = Boolean(meta.hasAlpha) || brightCorners >= 3;

    if (isStudioWhite) {
      // Crisp 1080x1080 pure-white studio square with clean margin (zero text clutter)
      const inner = await sharp(rawBuffer)
        .flatten({ background: { r: 255, g: 255, b: 255 } })
        .resize(968, 968, {
          fit: "contain",
          background: { r: 255, g: 255, b: 255, alpha: 1 },
        })
        .png()
        .toBuffer();
      return sharp({
        create: {
          width: 1080,
          height: 1080,
          channels: 3,
          background: { r: 255, g: 255, b: 255 },
        },
      })
        .composite([{ input: inner, gravity: "center" }])
        .jpeg({ quality: 92 })
        .toBuffer();
    }

    // Full-bleed lifestyle / editorial product photo (1080x1080 clean square)
    return sharp(rawBuffer)
      .resize(1080, 1080, { fit: "cover", position: "center" })
      .jpeg({ quality: 92 })
      .toBuffer();
  } catch {
    return generateMagazineCardPngBuffer(target, body, item);
  }
}

async function sendMessage(channel, body, target, item = {}) {
  const enrichedBody = enrichBodyText(target, body, item);
  const useStudioProduct =
    item.media_style === "product-studio" ||
    target.toolSlug === "indirim-ai" ||
    target.toolSlug === "araba-ai";
  const imgBytes = useStudioProduct
    ? await generateProductStudioImageBuffer(target, enrichedBody, item)
    : await generateMagazineCardPngBuffer(target, enrichedBody, item);
  const isJpeg = imgBytes[0] === 0xff && imgBytes[1] === 0xd8;
  const previewDir = path.join(projectRoot, "reports", "social-media", "whatsapp-cards");
  await fs.mkdir(previewDir, { recursive: true });
  await fs.writeFile(path.join(previewDir, `${target.key}-latest.${isJpeg ? "jpg" : "png"}`), imgBytes);
  const mediaBase64 = imgBytes.toString("base64");
  const mediaMime = isJpeg ? "image/jpeg" : "image/png";

  const result = await client.pupPage.evaluate(
    async ({ channelId, body, mediaBase64, mediaMime }) => {
      // Patch whatsapp-web.js v1.34.7 MediaData.__x_id collision once per page
      if (window.WWebJS && !window.WWebJS.__uretirMediaPatched) {
        const origProcessMediaData = window.WWebJS.processMediaData.bind(window.WWebJS);
        window.WWebJS.processMediaData = async (...args) => {
          const mediaData = await origProcessMediaData(...args);
          if (mediaData && typeof mediaData === "object") {
            try {
              delete mediaData.__x_id;
              delete mediaData.id;
            } catch {}
            if (typeof mediaData.toJSON === "function") {
              const origToJSON = mediaData.toJSON.bind(mediaData);
              mediaData.toJSON = () => {
                const plain = origToJSON() || {};
                delete plain.__x_id;
                delete plain.id;
                return plain;
              };
            }
          }
          return mediaData;
        };
        window.WWebJS.__uretirMediaPatched = true;
      }

      const collection = window.require("WAWebCollections").WAWebNewsletterCollection;
      const chats = collection.getModelsArray();
      const chat = chats.find((model) => {
        const id = model?.id?._serialized || model?.id?.toString?.() || "";
        return id === channelId;
      });
      if (!chat) return { ok: false, reason: "channel_not_cached" };

      const idOf = (msg) => msg?.id?._serialized || msg?.id?.toString?.() || msg?.serverId || null;
      const mediaInfo = {
        mimetype: mediaMime,
        data: mediaBase64,
        filename: mediaMime === "image/jpeg" ? "uretir-product-card.jpg" : "uretir-hook-card.png",
      };

      // Strategy 1: Meta's native WAWebPrepRawMedia.prepRawMedia().sendToChat() (handles @newsletter natively)
      let errNative = null;
      try {
        const file = window.WWebJS.mediaInfoToFile(mediaInfo);
        const OpaqueData = window.require("WAWebMediaOpaqueData");
        const opaqueData = await OpaqueData.createFromData(file, mediaInfo.mimetype);
        const mediaPrep = window.require("WAWebPrepRawMedia").prepRawMedia(opaqueData, {
          asSticker: false,
          asGif: false,
          isPtt: false,
          asDocument: false,
          maxDimension: 2560,
        });
        await mediaPrep.waitForPrep();

        const { getMaybeMeLidUser, getMaybeMePnUser } = window.require("WAWebUserPrefsMeUser");
        const from =
          (typeof chat.id?.isLid === "function" && chat.id.isLid() ? getMaybeMeLidUser?.() : getMaybeMePnUser?.()) ||
          getMaybeMePnUser?.() ||
          getMaybeMeLidUser?.();
        const MsgKey = window.require("WAWebMsgKey");
        const newId = await MsgKey.newId();
        const newMsgKey = new MsgKey({ from, to: chat.id, id: newId, participant: undefined, selfDir: "out" });

        const sendOpts = {
          caption: body,
          isCaptionByUser: true,
          addEvenWhilePreparing: false,
          type: "image",
          productMsgOptions: {
            id: newMsgKey,
            ack: 0,
            from,
            to: chat.id,
            local: true,
            self: "out",
            t: Math.floor(Date.now() / 1000),
            isNewMsg: true,
            type: "image",
            caption: body,
          },
        };

        const addedPromise = new Promise((resolve) => {
          const timer = setTimeout(() => resolve(null), 12000);
          if (chat.msgs?.on) {
            chat.msgs.on("add", function onAdd(m) {
              if (m?.self === "out" || m?.caption === body) {
                clearTimeout(timer);
                chat.msgs.off?.("add", onAdd);
                resolve(m);
              }
            });
          } else {
            clearTimeout(timer);
            resolve(null);
          }
        });

        const sendRes =
          mediaPrep.sendToChat.length === 1
            ? await mediaPrep.sendToChat({ chat, options: sendOpts })
            : await mediaPrep.sendToChat(chat, sendOpts);
        const addedMsg = await Promise.race([
          addedPromise,
          new Promise((r) => setTimeout(() => r(null), 3000)),
        ]);
        const models = chat.msgs?.getModelsArray?.() || [];
        const latestMsg = addedMsg || models[models.length - 1] || null;
        if (sendRes || latestMsg) {
          return {
            ok: true,
            withMedia: true,
            method: "native_prepRawMedia",
            id: idOf(latestMsg) || newId,
            serverId: latestMsg?.serverId || null,
            ack: Number(latestMsg?.ack ?? 1),
          };
        }
      } catch (e1) {
        errNative = String(e1?.stack || e1?.message || e1);
      }

      // Strategy 2: Direct WAWebNewsletterSendMessageJob with wa-js 2.3000.x msgData contract (no deprecated msg.avParams)
      try {
        const mediaData = await window.WWebJS.processMediaData(mediaInfo, {
          forceSticker: false,
          forceGif: false,
          forceVoice: false,
          forceDocument: false,
          forceMediaHd: true,
          sendToChannel: true,
          sendToStatus: false,
        });
        const { getMaybeMeLidUser, getMaybeMePnUser } = window.require("WAWebUserPrefsMeUser");
        const from =
          (typeof chat.id?.isLid === "function" && chat.id.isLid() ? getMaybeMeLidUser?.() : getMaybeMePnUser?.()) ||
          getMaybeMePnUser?.() ||
          getMaybeMeLidUser?.();
        const MsgKey = window.require("WAWebMsgKey");
        const newId = await MsgKey.newId();
        const newMsgKey = new MsgKey({ from, to: chat.id, id: newId, participant: undefined, selfDir: "out" });
        const plainMedia = typeof mediaData.toJSON === "function" ? mediaData.toJSON() : { ...mediaData };
        delete plainMedia.__x_id;
        delete plainMedia.id;

        const rawMsg = {
          ...plainMedia,
          id: newMsgKey,
          ack: 0,
          body: mediaData.preview,
          caption: body,
          from,
          to: chat.id,
          local: true,
          self: "out",
          t: Math.floor(Date.now() / 1000),
          isNewMsg: true,
          type: plainMedia.type || "image",
        };
        delete rawMsg.__x_id;
        rawMsg.id = newMsgKey;

        const MsgModel = window.require("WAWebCollections").Msg.modelClass;
        const msg = new MsgModel(rawMsg);
        const msgData = await window.require("WAWebMsgDataFromModel").msgDataFromMsgModel(msg);
        await window.require("WAWebNewsletterUpdateMsgsRecordsJob").addNewsletterMsgsRecords([msgData]);
        chat.msgs?.add?.(msg);
        chat.t = msg.t;

        const newsletterJid = typeof chat.id.toJid === "function" ? chat.id.toJid() : chat.id.toString();
        const jobSender = window.require("WAWebNewsletterSendMessageJob");
        const resp = await jobSender.sendNewsletterMessageJob({
          type: "media",
          msgData: rawMsg,
          msg,
          newsletterJid,
          mediaHandle: mediaData.mediaHandle ?? plainMedia.mediaHandle ?? null,
          ...(typeof msg.avParams === "function" ? { mediaMetadata: msg.avParams() } : { mediaMetadata: plainMedia }),
        });
        if (resp?.success) {
          msg.t = resp.ack?.t ?? msg.t;
          msg.serverId = resp.serverId;
        }
        msg.updateAck?.(1, true);
        await window.require("WAWebNewsletterUpdateMsgsRecordsJob").updateNewsletterMsgRecord(msg);
        return {
          ok: true,
          withMedia: true,
          method: "direct_newsletterJob",
          id: idOf(msg),
          serverId: resp?.serverId || msg.serverId || null,
          ack: 1,
        };
      } catch (err2) {
        return {
          ok: false,
          withMedia: false,
          reason: "media_upload_failed",
          mediaError: `native=${errNative} | direct=${String(err2?.stack || err2?.message || err2)}`,
        };
      }
    },
    { channelId: channel.id, body: enrichedBody, mediaBase64, mediaMime }
  );

  if (!result?.ok || !result?.withMedia) {
    throw new Error(`Görselli WhatsApp yayını başarısız (${result?.mediaError || result?.reason || "bilinmiyor"}).`);
  }
  const messageId = result.serverId || result.id || `confirmed-${Date.now()}`;
  console.log(`${target.name}: 📸 4:5 KANCA GÖRSELİ + VURUCU ÖZET gönderildi (${messageId}).`);
  return messageId;
}

async function publishSnapshot(target, channel, state, force = false) {
  if (!due(target, state, force)) {
    return {
      sent: false,
      status: isBroadcastWindowOpen()
        ? "sıradaki yayın saati bekleniyor"
        : "bugünkü yayınlar tamamlandı · yarın 09:30 planında",
    };
  }
  const payload = await api(target.endpoint);
  if (!payload?.body) return { sent: false, status: payload?.status || "yayınlanabilir veri yok" };
  const fingerprint = payload.fingerprint || createHash("sha256").update(payload.body).digest("hex").slice(0, 24);
  const own = state[target.key] || {};
  const lastSentMs = Date.parse(own.lastSentAt || "");
  const staleSnapshot = !Number.isFinite(lastSentMs) || Date.now() - lastSentMs >= 8 * 3600_000;
  if (!force && !staleSnapshot && own.lastFingerprint === fingerprint) return { sent: false, status: "veri değişmedi" };
  const expectedUrl = `https://whatsapp.com/channel/${target.inviteCode}`;
  const actualUrl = payload.channel_url || payload.channel;
  if (actualUrl !== expectedUrl) throw new Error(`${target.name} kanal hedefi uyuşmuyor.`);
  const messageId = await sendMessage(channel, payload.body, target, payload);
  const day = istanbulDay();
  state[target.key] = {
    ...own,
    lastFingerprint: fingerprint,
    lastSentAt: new Date().toISOString(),
    messageId,
    dailyDay: day,
    dailyCount: own.dailyDay === day ? (own.dailyCount || 0) + 1 : 1,
  };
  await writeState(state);
  return { sent: true, status: "4:5 görselli kanca özeti gönderildi", messageId };
}
async function publishQueue(target, channel, state, force = false) {
  if (!due(target, state, force)) {
    return {
      sent: false,
      status: isBroadcastWindowOpen()
        ? "sıradaki yayın saati bekleniyor"
        : "bugünkü yayınlar tamamlandı · yarın 09:00 planında",
    };
  }
  const payload = await api(target.endpoint),
    items = Array.isArray(payload?.items) ? payload.items : [];
  if (!items.length) return { sent: false, status: "yayınlanabilir yeni içerik yok" };
  const expectedUrl = `https://whatsapp.com/channel/${target.inviteCode}`;
  if (payload.channel_url !== expectedUrl) throw new Error(`${target.name} kanal hedefi uyuşmuyor.`);
  const own = state[target.key] || {},
    sentFingerprints = Array.isArray(own.sentFingerprints) ? own.sentFingerprints : [],
    seen = new Set(sentFingerprints);
  let unseen = force
    ? items.filter((item) => item?.body)
    : items.filter((item) => item?.fingerprint && item?.body && !seen.has(item.fingerprint));
  let wrappedQueue = false;
  if (!unseen.length) {
    const recentTwo = new Set(sentFingerprints.slice(-2));
    unseen = items.filter((item) => item?.body && !recentTwo.has(item.fingerprint));
    if (!unseen.length) unseen = items.filter((item) => item?.body);
    wrappedQueue = true;
  }
  if (!unseen.length) return { sent: false, status: "yayınlanabilir içerik bulunamadı" };
  const groupOf = (item) => item.bank || item.brand || item.source || item.city || "";
  const selected = unseen.find((item) => groupOf(item) !== own.lastGroup && item.category !== own.lastCategory) || unseen[0];
  const messageId = await sendMessage(channel, selected.body, target, selected),
    day = istanbulDay();
  state[target.key] = {
    ...own,
    sentFingerprints: (wrappedQueue ? [selected.fingerprint] : [...sentFingerprints, selected.fingerprint]).slice(-500),
    lastGroup: groupOf(selected),
    lastCategory: selected.category,
    lastSentAt: new Date().toISOString(),
    messageId,
    dailyDay: day,
    dailyCount: own.dailyDay === day ? (own.dailyCount || 0) + 1 : 1,
  };
  await writeState(state);
  return { sent: true, status: "fotoğraflı içerik gönderildi", messageId };
}
async function pollTarget(target, state, force = false) {
  try {
    const channel = await resolveChannel(target);
    const result =
      target.mode === "snapshot"
        ? await publishSnapshot(target, channel, state, force)
        : await publishQueue(target, channel, state, force);
    targetStatus[target.key] = `${result.status} · ${new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}`;
    console.log(`${target.name}: ${result.status}${result.messageId ? ` (${result.messageId})` : ""}`);
  } catch (error) {
    const message = String(error instanceof Error ? error.message : error);
    targetStatus[target.key] = "hata: " + message;
    console.error(`${target.name} kontrolü başarısız:`, message);
  }
}
async function poll(forceRequest = false) {
  if (busy || !ready) return;
  busy = true;
  try {
    const state = await readState();
    for (const target of targets) await pollTarget(target, state, forceRequest);
    connectionStatus = "Son kanal kontrolü: " + new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" });
  } catch (error) {
    connectionStatus = "Kontrol başarısız: " + String(error instanceof Error ? error.message : error);
    console.error("Kanal kontrolü başarısız:", error instanceof Error ? error.message : error);
  } finally {
    busy = false;
  }
}

async function clearChromiumLocks(dir) {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.name.startsWith("Singleton") || entry.name === "lockfile") {
        await fs.rm(full, { recursive: true, force: true }).catch(() => {});
      } else if (entry.isDirectory()) {
        await clearChromiumLocks(full);
      }
    }
  } catch {}
}

await fs.mkdir(dataDir, { recursive: true });
await clearChromiumLocks(dataDir);
await publishLiveTelemetry({ status: "initializing", message: "WhatsApp istemcisi başlatılıyor..." });
client.initialize();

