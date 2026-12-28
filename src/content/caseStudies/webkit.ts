export type WebkitVerification = "confirmed" | "hypothesis" | "limitation";

export type WebkitCaseStudy = {
  slug: string;
  status: "confirmed";
  references: ReadonlyArray<{
    key: "issue37766" | "issue43949";
    url: string;
  }>;
  matrix: ReadonlyArray<{
    key: string;
    verification: WebkitVerification;
  }>;
  timeline: ReadonlyArray<{
    key: string;
    verification: WebkitVerification;
  }>;
  hypotheses: ReadonlyArray<{
    key: string;
    verification: WebkitVerification;
  }>;
  attempts: ReadonlyArray<{
    key: string;
    verification: WebkitVerification;
  }>;
  snippets: ReadonlyArray<{
    key: "config" | "workflow";
    language: string;
    code: string;
  }>;
};

export const webkitCaseStudy: WebkitCaseStudy = {
  slug: "playwright-webkit-ci-cd",
  status: "confirmed",
  references: [
    {
      key: "issue37766",
      url: "https://github.com/microsoft/playwright/issues/37766",
    },
    {
      key: "issue43949",
      url: "https://github.com/microsoft/playwright/issues/43949",
    },
  ],
  matrix: [
    { key: "windows-before", verification: "confirmed" },
    { key: "actions-before", verification: "confirmed" },
    { key: "debian-assisted", verification: "confirmed" },
    { key: "actions-after", verification: "confirmed" },
  ],
  timeline: [
    { key: "baseline", verification: "confirmed" },
    { key: "reproduction", verification: "confirmed" },
    { key: "attempts", verification: "confirmed" },
    { key: "upstream", verification: "confirmed" },
    { key: "upgrade", verification: "confirmed" },
    { key: "validation", verification: "confirmed" },
  ],
  hypotheses: [
    { key: "worker-contention", verification: "hypothesis" },
    { key: "navigation-wait", verification: "hypothesis" },
    { key: "history-reload", verification: "confirmed" },
    { key: "environment-binary", verification: "confirmed" },
  ],
  attempts: [
    { key: "one-worker", verification: "confirmed" },
    { key: "domcontentloaded", verification: "confirmed" },
    { key: "trace-analysis", verification: "confirmed" },
    { key: "dependency-upgrade", verification: "confirmed" },
  ],
  snippets: [
    {
      key: "config",
      language: "typescript",
      code: `workers: process.env.CI ? 1 : undefined,
trace: "retain-on-failure",
projects: ["chromium", "firefox", "webkit"],`,
    },
    {
      key: "workflow",
      language: "yaml",
      code: `- run: npx playwright install --with-deps
- run: npm run test:e2e
- name: Upload Playwright failure evidence
  if: failure()`,
    },
  ],
};
