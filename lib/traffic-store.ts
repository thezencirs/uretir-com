import { createHash } from "node:crypto";
import { db } from "@/lib/members/store";
import { todayInTurkey } from "@/lib/site-content-model";

const EXCLUDED_PREFIXES = [
  "/api",
  "/_next",
  "/yonetim",
  "/yonetici",
  "/puan-ai/admin",
  "/favicon",
  "/opengraph-image",
  "/icon.svg",
  "/apple-icon",
  "/robots.txt",
  "/sitemap.xml",
  "/feed.xml",
];

const STATIC_EXT_RE = /\.(?:svg|png|jpe?g|gif|webp|avif|ico|css|js|mjs|map|json|xml|txt|woff2?|ttf)$/i;
const BOT_UA_RE =
  /bot|crawler|spider|slurp|bingpreview|headless|lighthouse|pagespeed|pingdom|uptimerobot|curl|wget|python-requests|go-http-client|vercel-screenshot|facebookexternalhit|whatsapp|telegrambot/i;

export type DeviceType = "mobile" | "tablet" | "desktop";

export type TrafficSummary = {
  configured: boolean;
  generatedAt: string;
  totals: {
    todayViews: number;
    todayVisitors: number;
    last24hViews: number;
    last24hVisitors: number;
    last7dViews: number;
    last7dVisitors: number;
    last30dViews: number;
    last30dVisitors: number;
  };
  dailySeries: Array<{ day: string; views: number; visitors: number }>;
  topPages: Array<{ path: string; views: number; visitors: number }>;
  topReferrers: Array<{ referrer: string; views: number }>;
  devices: Array<{ device: string; views: number }>;
  recentHits: Array<{ path: string; referrer: string; device: string; createdAt: string }>;
};

export function normalizeTrafficPath(rawPath: unknown): string | null {
  if (typeof rawPath !== "string") return null;
  const clean = rawPath.trim().split(/[?#]/)[0] ?? "";
  if (!clean.startsWith("/") || clean.startsWith("//") || clean.length > 200 || /[\s<>"]/.test(clean)) {
    return null;
  }
  const normalized = clean.length > 1 ? clean.replace(/\/+$/, "") || "/" : "/";
  if (EXCLUDED_PREFIXES.some((prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`))) {
    return null;
  }
  if (STATIC_EXT_RE.test(normalized)) return null;
  return normalized;
}

export function parseReferrerHost(rawReferrer: unknown, ownHost = "uretir.com"): string {
  if (typeof rawReferrer !== "string" || !rawReferrer.trim()) return "";
  try {
    const host = new URL(rawReferrer).hostname.toLowerCase().replace(/^www\./, "");
    if (!host || host === ownHost || host.endsWith(`.${ownHost}`)) return "";
    return host.slice(0, 120);
  } catch {
    return "";
  }
}

export function detectDeviceType(userAgent: string): DeviceType {
  if (/ipad|tablet|playbook|silk|(?:android(?!.*mobile))/i.test(userAgent)) return "tablet";
  if (/mobi|iphone|ipod|android/i.test(userAgent)) return "mobile";
  return "desktop";
}

export function isBotUserAgent(userAgent: string): boolean {
  const trimmed = userAgent.trim();
  if (trimmed.length < 12) return true;
  return BOT_UA_RE.test(trimmed);
}

export function buildVisitorHash(ip: string, userAgent: string, day = todayInTurkey()): string {
  const salt = (process.env.PUANAI_SESSION_SECRET ?? "uretir-traffic").slice(0, 16);
  return createHash("sha256").update(`${day}|${ip}|${userAgent}|${salt}`).digest("hex").slice(0, 24);
}

let tableReady: Promise<void> | null = null;

async function ensureTrafficTable(): Promise<void> {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL missing");
  if (!tableReady) {
    tableReady = (async () => {
      await db().query(`
        CREATE TABLE IF NOT EXISTS site_traffic_events (
          id BIGSERIAL PRIMARY KEY,
          path TEXT NOT NULL,
          referrer_host TEXT NOT NULL DEFAULT '',
          device_type TEXT NOT NULL DEFAULT 'desktop',
          visitor_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS idx_site_traffic_created_at ON site_traffic_events (created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_site_traffic_path ON site_traffic_events (path);
      `);
    })().catch((err) => {
      tableReady = null;
      throw err;
    });
  }
  await tableReady;
}

export async function recordTrafficHit(input: {
  path: unknown;
  referrer?: unknown;
  ip: string;
  userAgent: string;
}): Promise<boolean> {
  if (!process.env.DATABASE_URL) return false;
  if (isBotUserAgent(input.userAgent)) return false;
  const path = normalizeTrafficPath(input.path);
  if (!path) return false;

  const referrerHost = parseReferrerHost(input.referrer);
  const deviceType = detectDeviceType(input.userAgent);
  const visitorHash = buildVisitorHash(input.ip, input.userAgent);

  await ensureTrafficTable();
  await db().query(
    "INSERT INTO site_traffic_events (path, referrer_host, device_type, visitor_hash) VALUES ($1, $2, $3, $4)",
    [path, referrerHost, deviceType, visitorHash],
  );
  return true;
}

export async function getTrafficSummary(): Promise<TrafficSummary> {
  const empty: TrafficSummary = {
    configured: Boolean(process.env.DATABASE_URL),
    generatedAt: new Date().toISOString(),
    totals: {
      todayViews: 0,
      todayVisitors: 0,
      last24hViews: 0,
      last24hVisitors: 0,
      last7dViews: 0,
      last7dVisitors: 0,
      last30dViews: 0,
      last30dVisitors: 0,
    },
    dailySeries: [],
    topPages: [],
    topReferrers: [],
    devices: [],
    recentHits: [],
  };
  if (!process.env.DATABASE_URL) return empty;

  await ensureTrafficTable();
  const pool = db();

  const [totalsRes, seriesRes, pagesRes, refRes, devRes, recentRes] = await Promise.all([
    pool.query<{
      today_views: number;
      today_visitors: number;
      h24_views: number;
      h24_visitors: number;
      d7_views: number;
      d7_visitors: number;
      d30_views: number;
      d30_visitors: number;
    }>(`
      SELECT
        COUNT(*) FILTER (WHERE (created_at AT TIME ZONE 'Europe/Istanbul')::date = (NOW() AT TIME ZONE 'Europe/Istanbul')::date)::int AS today_views,
        COUNT(DISTINCT visitor_hash) FILTER (WHERE (created_at AT TIME ZONE 'Europe/Istanbul')::date = (NOW() AT TIME ZONE 'Europe/Istanbul')::date)::int AS today_visitors,
        COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '24 hours')::int AS h24_views,
        COUNT(DISTINCT visitor_hash) FILTER (WHERE created_at >= NOW() - INTERVAL '24 hours')::int AS h24_visitors,
        COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS d7_views,
        COUNT(DISTINCT visitor_hash) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS d7_visitors,
        COUNT(*)::int AS d30_views,
        COUNT(DISTINCT visitor_hash)::int AS d30_visitors
      FROM site_traffic_events
      WHERE created_at >= NOW() - INTERVAL '30 days'
    `),
    pool.query<{ day: string; views: number; visitors: number }>(`
      WITH days AS (
        SELECT generate_series(
          (NOW() AT TIME ZONE 'Europe/Istanbul')::date - INTERVAL '6 days',
          (NOW() AT TIME ZONE 'Europe/Istanbul')::date,
          INTERVAL '1 day'
        )::date AS day
      )
      SELECT
        to_char(d.day, 'YYYY-MM-DD') AS day,
        COUNT(e.id)::int AS views,
        COUNT(DISTINCT e.visitor_hash)::int AS visitors
      FROM days d
      LEFT JOIN site_traffic_events e
        ON (e.created_at AT TIME ZONE 'Europe/Istanbul')::date = d.day
      GROUP BY d.day
      ORDER BY d.day ASC
    `),
    pool.query<{ path: string; views: number; visitors: number }>(`
      SELECT path, COUNT(*)::int AS views, COUNT(DISTINCT visitor_hash)::int AS visitors
      FROM site_traffic_events
      WHERE created_at >= NOW() - INTERVAL '7 days'
      GROUP BY path
      ORDER BY views DESC, path ASC
      LIMIT 12
    `),
    pool.query<{ referrer: string; views: number }>(`
      SELECT
        CASE WHEN referrer_host = '' THEN 'Doğrudan / Yer İşareti' ELSE referrer_host END AS referrer,
        COUNT(*)::int AS views
      FROM site_traffic_events
      WHERE created_at >= NOW() - INTERVAL '7 days'
      GROUP BY 1
      ORDER BY views DESC
      LIMIT 8
    `),
    pool.query<{ device: string; views: number }>(`
      SELECT device_type AS device, COUNT(*)::int AS views
      FROM site_traffic_events
      WHERE created_at >= NOW() - INTERVAL '7 days'
      GROUP BY device_type
      ORDER BY views DESC
    `),
    pool.query<{ path: string; referrer: string; device: string; created_at: Date | string }>(`
      SELECT path, referrer_host AS referrer, device_type AS device, created_at
      FROM site_traffic_events
      ORDER BY created_at DESC
      LIMIT 10
    `),
  ]);

  const row = totalsRes.rows[0];
  return {
    configured: true,
    generatedAt: new Date().toISOString(),
    totals: {
      todayViews: Number(row?.today_views ?? 0),
      todayVisitors: Number(row?.today_visitors ?? 0),
      last24hViews: Number(row?.h24_views ?? 0),
      last24hVisitors: Number(row?.h24_visitors ?? 0),
      last7dViews: Number(row?.d7_views ?? 0),
      last7dVisitors: Number(row?.d7_visitors ?? 0),
      last30dViews: Number(row?.d30_views ?? 0),
      last30dVisitors: Number(row?.d30_visitors ?? 0),
    },
    dailySeries: seriesRes.rows.map((r) => ({
      day: r.day,
      views: Number(r.views),
      visitors: Number(r.visitors),
    })),
    topPages: pagesRes.rows.map((r) => ({
      path: r.path,
      views: Number(r.views),
      visitors: Number(r.visitors),
    })),
    topReferrers: refRes.rows.map((r) => ({
      referrer: r.referrer,
      views: Number(r.views),
    })),
    devices: devRes.rows.map((r) => ({
      device: r.device,
      views: Number(r.views),
    })),
    recentHits: recentRes.rows.map((r) => ({
      path: r.path,
      referrer: r.referrer || "Doğrudan",
      device: r.device,
      createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
    })),
  };
}
