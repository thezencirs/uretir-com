import { describe, expect, it } from "vitest";
import { companies } from "@/lib/companies";
import { getContentAuthorityReport } from "@/lib/content-authority";
import { createArticleDocument, createCompanyDocument } from "@/lib/content-factory";
import { hubGuides } from "@/lib/content-hubs";
import { getEditorialReadinessIssues } from "@/lib/editorial-engine";
import { createHubGuideDocument } from "@/lib/hub-guide-document";
import { posts } from "@/lib/posts";
import { isIndexableReference } from "@/lib/publication";

describe("unlocked reference content gates", () => {
  it("keeps all 12 hub guides, 6 blog posts, and 5 company profiles indexable", () => {
    const guideDocs = hubGuides.map(createHubGuideDocument);
    const postDocs = posts.map(createArticleDocument);
    const companyDocs = companies.map(createCompanyDocument);

    expect(guideDocs.length).toBeGreaterThanOrEqual(12);
    expect(postDocs.length).toBeGreaterThanOrEqual(6);
    expect(companyDocs.length).toBeGreaterThanOrEqual(5);

    for (const doc of [...guideDocs, ...postDocs, ...companyDocs]) {
      const edIssues = doc.editorial ? getEditorialReadinessIssues(doc.editorial) : [{ field: "editorial", message: "missing" }];
      const authIssues = getContentAuthorityReport(doc).blocking;
      expect(
        isIndexableReference(doc),
        `Expected ${doc.id} to be indexable. editorial=${JSON.stringify(edIssues)} authority=${JSON.stringify(authIssues)}`
      ).toBe(true);
    }
  });
});
