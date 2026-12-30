import type { Project } from "../schema";

export const projects: Project[] = [
  {
    slug: "qa-automation-performance",
    featured: true,
    status: "demo",
    kind: "performance-case-study",
    stack: ["Playwright", "TypeScript", "k6"],
    titleKey: "qaAutomation",
    summaryKey: "qaAutomationSummary",
    sections: {
      context: { i18nKey: "qaAutomationContext", verification: "demo" },
      approach: { i18nKey: "qaAutomationApproach", verification: "demo" },
      tradeoffs: { i18nKey: "qaAutomationTradeoffs", verification: "demo" },
    },
    metrics: [],
    snippets: [
      {
        language: "typescript",
        isDemo: true,
        code: `import { test, expect } from "@playwright/test";

test("shows a stable health state", async ({ page }) => {
  await page.goto("/health");
  await expect(page.getByRole("status")).toHaveText("ok");
});`,
      },
      {
        language: "javascript",
        isDemo: true,
        code: `import http from "k6/http";

export default function () {
  http.get(__ENV.BASE_URL + "/health");
}`,
      },
    ],
  },
  {
    slug: "playwright-webkit-ci-cd",
    featured: true,
    status: "confirmed",
    kind: "webkit-case-study",
    stack: ["Playwright", "WebKit", "GitHub Actions"],
    titleKey: "webkitCiCd",
    summaryKey: "webkitCiCdSummary",
    sections: {
      context: { i18nKey: "webkitCiCdContext", verification: "confirmed" },
      evidence: { i18nKey: "webkitCiCdEvidence", verification: "confirmed" },
      tradeoffs: { i18nKey: "webkitCiCdTradeoffs", verification: "confirmed" },
    },
    metrics: [],
    snippets: [],
  },
  {
    slug: "santiago-trip-2026",
    featured: true,
    status: "confirmed",
    kind: "santiago-case-study",
    stack: ["React", "TypeScript", "Playwright", "Vitest"],
    repoVisibility: "private",
    titleKey: "santiagoTrip",
    summaryKey: "santiagoTripSummary",
    sections: {
      context: { i18nKey: "santiagoTripContext", verification: "confirmed" },
      evidence: { i18nKey: "santiagoTripEvidence", verification: "confirmed" },
    },
    metrics: [],
    snippets: [],
  },
  {
    slug: "big-data-quality",
    featured: true,
    status: "confirmed",
    kind: "big-data-quality-case-study",
    stack: ["Python", "Pandas", "pytest", "PostgreSQL", "Terraform"],
    titleKey: "bigData",
    summaryKey: "bigDataSummary",
    sections: {
      context: { i18nKey: "bigDataContext", verification: "confirmed" },
    },
    metrics: [],
    snippets: [],
  },
  {
    slug: "olist-api",
    featured: true,
    status: "confirmed",
    kind: "olist-api-case-study",
    stack: ["Java 17", "Spring Boot 3.2.5", "MongoDB", "Maven"],
    titleKey: "olistApi",
    summaryKey: "olistApiSummary",
    sections: {
      context: { i18nKey: "olistApiContext", verification: "pending" },
    },
    metrics: [],
    snippets: [],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
