import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { getPrisma } from "@/lib/puan-ai/db";
import manifestJson from "@/lib/masaustu-manifest.json";

export type DesktopAppManifestEntry = {
  slug: string;
  name: string;
  exeName: string;
  version: string;
  tag: string;
  category: string;
  runtime: string;
  license: string;
  summary: string;
  highlights: string[];
  notes: string;
  zipName: string;
  sizeBytes: number;
  sha256: string;
  downloadUrl: string;
  sumsUrl: string;
  pageUrl: string;
  fullZipName?: string;
  fullSizeBytes?: number;
  fullSha256?: string;
  fullDownloadUrl?: string;
};

export type DesktopManifestDocument = {
  updatedAt: string;
  releaseTag: string;
  runtimeUrl: string;
  apps: DesktopAppManifestEntry[];
};

export type DesktopBugReportRecord = {
  id: string;
  ticketId: string;
  appSlug: string;
  appName: string;
  appVersion: string;
  osVersion: string | null;
  category: string;
  summary: string;
  details: string;
  contactEmail: string | null;
  stackTrace: string | null;
  source: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  adminNote: string | null;
  createdAt: string;
  updatedAt: string;
};

const VALID_SLUGS = new Set(manifestJson.apps.map((a) => a.slug));

export const desktopBugReportInputSchema = z.object({
  appSlug: z
    .string()
    .trim()
    .min(2)
    .max(64)
    .transform((v) => v.toLowerCase()),
  appName: z.string().trim().min(2).max(120).optional(),
  appVersion: z.string().trim().min(1).max(32).default("2.0.0"),
  osVersion: z.string().trim().max(180).optional().default(""),
  category: z.string().trim().min(2).max(64).default("Hata / Çalışmıyor"),
  summary: z.string().trim().min(3, "Lütfen kısa bir başlık yazın.").max(200),
  details: z.string().trim().max(6000).optional().default(""),
  contactEmail: z
    .string()
    .trim()
    .max(160)
    .optional()
    .default("")
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Geçerli bir e-posta adresi girin."),
  stackTrace: z.string().max(15000).optional().default(""),
  source: z.enum(["desktop", "web"]).optional().default("desktop"),
  website: z.string().max(120).optional().default(""), // honeypot
});

export const desktopBugReportPatchSchema = z.object({
  id: z.string().min(4).max(80),
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]),
  adminNote: z.string().max(2000).optional().default(""),
});

export function getDesktopManifest(): DesktopManifestDocument {
  return {
    updatedAt: manifestJson.updatedAt,
    releaseTag: manifestJson.releaseTag,
    runtimeUrl: manifestJson.runtimeUrl ?? "https://dotnet.microsoft.com/en-us/download/dotnet/10.0",
    apps: manifestJson.apps as DesktopAppManifestEntry[],
  };
}

export function getDesktopAppBySlug(slug: string): DesktopAppManifestEntry | null {
  const clean = slug.trim().toLowerCase();
  const normalized = clean === "uretir-rar" ? "uretir-arsiv" : clean;
  return getDesktopManifest().apps.find((a) => a.slug === normalized) ?? null;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1).replace(".", ",")} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2).replace(".", ",")} MB`;
}

function generateTicketId(): string {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`;
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `URT-${datePart}-${rand}`;
}

const fallbackFilePath = path.join(process.cwd(), ".local", "masaustu-hata-raporlari.jsonl");

async function readFallbackReports(): Promise<DesktopBugReportRecord[]> {
  try {
    const raw = await fs.readFile(fallbackFilePath, "utf8");
    const lines = raw.split(/\r?\n/).filter((l) => l.trim().length > 0);
    const map = new Map<string, DesktopBugReportRecord>();
    for (const line of lines) {
      try {
        const rec = JSON.parse(line) as DesktopBugReportRecord;
        if (rec?.id) map.set(rec.id, rec);
      } catch {
        // skip malformed line
      }
    }
    return [...map.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

async function appendFallbackReport(record: DesktopBugReportRecord): Promise<void> {
  await fs.mkdir(path.dirname(fallbackFilePath), { recursive: true });
  await fs.appendFile(fallbackFilePath, `${JSON.stringify(record)}\n`, "utf8");
}

function normalizeStatus(raw: string): DesktopBugReportRecord["status"] {
  if (raw === "IN_PROGRESS" || raw === "RESOLVED" || raw === "CLOSED") return raw;
  return "OPEN";
}

export async function createDesktopBugReport(
  rawInput: z.infer<typeof desktopBugReportInputSchema>
): Promise<{ record: DesktopBugReportRecord; storage: "database" | "local" }> {
  const appMeta = getDesktopAppBySlug(rawInput.appSlug);
  const resolvedSlug = appMeta?.slug ?? (VALID_SLUGS.has(rawInput.appSlug) ? rawInput.appSlug : rawInput.appSlug);
  const resolvedName = appMeta?.name ?? rawInput.appName ?? rawInput.appSlug;
  const ticketId = generateTicketId();
  const nowIso = new Date().toISOString();

  const detailsText = rawInput.details.trim() || rawInput.summary.trim();

  if (process.env.DATABASE_URL) {
    try {
      const created = await getPrisma().desktopBugReport.create({
        data: {
          ticketId,
          appSlug: resolvedSlug,
          appName: resolvedName,
          appVersion: rawInput.appVersion,
          osVersion: rawInput.osVersion || null,
          category: rawInput.category,
          summary: rawInput.summary,
          details: detailsText,
          contactEmail: rawInput.contactEmail || null,
          stackTrace: rawInput.stackTrace || null,
          source: rawInput.source,
          status: "OPEN",
        },
      });
      return {
        storage: "database",
        record: {
          id: created.id,
          ticketId: created.ticketId,
          appSlug: created.appSlug,
          appName: created.appName,
          appVersion: created.appVersion,
          osVersion: created.osVersion,
          category: created.category,
          summary: created.summary,
          details: created.details,
          contactEmail: created.contactEmail,
          stackTrace: created.stackTrace,
          source: created.source,
          status: normalizeStatus(created.status),
          adminNote: created.adminNote,
          createdAt: created.createdAt.toISOString(),
          updatedAt: created.updatedAt.toISOString(),
        },
      };
    } catch {
      // Fall back to local jsonl store if table is not yet migrated or DB is offline
    }
  }

  const localRecord: DesktopBugReportRecord = {
    id: crypto.randomUUID(),
    ticketId,
    appSlug: resolvedSlug,
    appName: resolvedName,
    appVersion: rawInput.appVersion,
    osVersion: rawInput.osVersion || null,
    category: rawInput.category,
    summary: rawInput.summary,
    details: detailsText,
    contactEmail: rawInput.contactEmail || null,
    stackTrace: rawInput.stackTrace || null,
    source: rawInput.source,
    status: "OPEN",
    adminNote: null,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
  await appendFallbackReport(localRecord);
  return { storage: "local", record: localRecord };
}

export async function listDesktopBugReports(limit = 100): Promise<DesktopBugReportRecord[]> {
  if (process.env.DATABASE_URL) {
    try {
      const rows = await getPrisma().desktopBugReport.findMany({
        orderBy: { createdAt: "desc" },
        take: limit,
      });
      return rows.map((row) => ({
        id: row.id,
        ticketId: row.ticketId,
        appSlug: row.appSlug,
        appName: row.appName,
        appVersion: row.appVersion,
        osVersion: row.osVersion,
        category: row.category,
        summary: row.summary,
        details: row.details,
        contactEmail: row.contactEmail,
        stackTrace: row.stackTrace,
        source: row.source,
        status: normalizeStatus(row.status),
        adminNote: row.adminNote,
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
      }));
    } catch {
      // Fallback below
    }
  }
  const local = await readFallbackReports();
  return local.slice(0, limit);
}

export async function updateDesktopBugReport(
  input: z.infer<typeof desktopBugReportPatchSchema>
): Promise<DesktopBugReportRecord | null> {
  if (process.env.DATABASE_URL) {
    try {
      const updated = await getPrisma().desktopBugReport.update({
        where: { id: input.id },
        data: {
          status: input.status,
          adminNote: input.adminNote || null,
        },
      });
      return {
        id: updated.id,
        ticketId: updated.ticketId,
        appSlug: updated.appSlug,
        appName: updated.appName,
        appVersion: updated.appVersion,
        osVersion: updated.osVersion,
        category: updated.category,
        summary: updated.summary,
        details: updated.details,
        contactEmail: updated.contactEmail,
        stackTrace: updated.stackTrace,
        source: updated.source,
        status: normalizeStatus(updated.status),
        adminNote: updated.adminNote,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      };
    } catch {
      // Fallback below
    }
  }

  const all = await readFallbackReports();
  const target = all.find((r) => r.id === input.id);
  if (!target) return null;
  const next: DesktopBugReportRecord = {
    ...target,
    status: input.status,
    adminNote: input.adminNote || null,
    updatedAt: new Date().toISOString(),
  };
  await appendFallbackReport(next);
  return next;
}
