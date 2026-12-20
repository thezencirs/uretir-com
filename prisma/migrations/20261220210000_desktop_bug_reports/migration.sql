-- CreateTable
CREATE TABLE IF NOT EXISTS "desktop_bug_reports" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "ticketId" TEXT NOT NULL,
    "appSlug" TEXT NOT NULL,
    "appName" TEXT NOT NULL,
    "appVersion" TEXT NOT NULL,
    "osVersion" TEXT,
    "category" TEXT NOT NULL DEFAULT 'Hata',
    "summary" TEXT NOT NULL,
    "details" TEXT NOT NULL,
    "contactEmail" TEXT,
    "stackTrace" TEXT,
    "source" TEXT NOT NULL DEFAULT 'desktop',
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "adminNote" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "desktop_bug_reports_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "desktop_bug_reports_ticketId_key" ON "desktop_bug_reports"("ticketId");

-- CreateIndex
CREATE INDEX IF NOT EXISTS "desktop_bug_reports_appSlug_createdAt_idx" ON "desktop_bug_reports"("appSlug", "createdAt" DESC);

-- CreateIndex
CREATE INDEX IF NOT EXISTS "desktop_bug_reports_status_createdAt_idx" ON "desktop_bug_reports"("status", "createdAt" DESC);
