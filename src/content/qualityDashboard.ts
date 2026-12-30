export type EvidenceStatus = "confirmed" | "historical" | "local" | "demonstrative";

export type QualityEvidence = {
  id: string;
  project: string;
  metric: string;
  value: string;
  unit: string;
  asOf: string;
  version: string;
  tool: string;
  environment: string;
  source: string;
  scope: string;
  limitation: string;
  status: EvidenceStatus;
};

export type QualityProject = {
  slug: string;
  technologies: string[];
  testTypes: string[];
  tools: string[];
  evidence: string;
  result: string;
  limitation: string;
};

export const ci22RunUrl =
  "https://github.com/yurifr0807/qa-automation-portfolio/actions/runs/52755825109";

export const qualityEvidence: QualityEvidence[] = [
  {
    id: "portfolio-unit-tests",
    project: "Portfolio",
    metric: "Unit tests",
    value: "10",
    unit: "approved",
    asOf: "2026-12-30",
    version: "main / F5.2.5",
    tool: "Vitest",
    environment: "local validation",
    source: "Local test execution recorded in the project roadmap",
    scope: "Portfolio application tests",
    limitation: "Snapshot of the last verified phase; not a live counter.",
    status: "confirmed",
  },
  {
    id: "portfolio-e2e-scenarios",
    project: "Portfolio",
    metric: "E2E scenarios",
    value: "14",
    unit: "logical scenarios",
    asOf: "2026-12-30",
    version: "main / F5.2.5",
    tool: "Playwright 1.57.0",
    environment: "Chromium, Firefox and WebKit",
    source: "e2e/f4.spec.ts test inventory",
    scope: "Public portfolio routes and regressions",
    limitation: "Scenarios are distinct from the 42 browser executions.",
    status: "confirmed",
  },
  {
    id: "portfolio-e2e-executions",
    project: "Portfolio",
    metric: "E2E executions",
    value: "42",
    unit: "14 scenarios × 3 browsers",
    asOf: "2026-12-30",
    version: "CI/CD #22 · 4888c0d",
    tool: "Playwright 1.57.0",
    environment: "GitHub Actions",
    source: ci22RunUrl,
    scope: "Chromium, Firefox and WebKit matrix",
    limitation: "The dashboard stores the verified snapshot; it does not query Actions at runtime.",
    status: "confirmed",
  },
  {
    id: "api-tests",
    project: "QA Automation & Performance",
    metric: "API tests",
    value: "7",
    unit: "approved",
    asOf: "2026-12-29",
    version: "F5.2.2",
    tool: "Playwright + TypeScript",
    environment: "Local synthetic in-memory API",
    source: "demo/qa-automation-performance/api.spec.ts",
    scope: "Create, query, delete and validation flows",
    limitation: "Demonstration only; no production service or SLA is represented.",
    status: "local",
  },
  {
    id: "k6-smoke",
    project: "QA Automation & Performance",
    metric: "Smoke requests",
    value: "36,972",
    unit: "requests · p95 593.5 µs",
    asOf: "2026-12-29",
    version: "k6 v2.2.0",
    tool: "k6",
    environment: "Windows / local synthetic in-memory API",
    source: "Local k6 smoke execution recorded in the roadmap",
    scope: "Smoke profile; 0% HTTP failures and 100% functional checks",
    limitation: "Measured locally; not production performance or an SLA.",
    status: "local",
  },
  {
    id: "k6-load",
    project: "QA Automation & Performance",
    metric: "Load requests",
    value: "343,809",
    unit: "requests · p95 997.7 µs",
    asOf: "2026-12-29",
    version: "k6 v2.2.0",
    tool: "k6",
    environment: "Windows / local synthetic in-memory API",
    source: "Local k6 load execution recorded in the roadmap",
    scope: "Load profile; 0% HTTP failures and 100% functional checks",
    limitation: "Measured locally; not production performance or an SLA.",
    status: "local",
  },
  {
    id: "bundle",
    project: "Portfolio",
    metric: "Main bundle",
    value: "248.86",
    unit: "kB",
    asOf: "2026-12-30",
    version: "feature/f5-3-quality-dashboard local build",
    tool: "Vite build + bundle budget script",
    environment: "Local production build",
    source: "Build validation in this worktree",
    scope: "JavaScript main bundle, budget ≤ 256 kB",
    limitation: "Local production build; the CI snapshot is not queried at runtime.",
    status: "local",
  },
];

export const qualityProjects: QualityProject[] = [
  {
    slug: "playwright-webkit-ci-cd",
    technologies: ["Playwright", "WebKit", "GitHub Actions"],
    testTypes: ["E2E", "cross-browser", "regression"],
    tools: ["Playwright", "traces", "CI/CD"],
    evidence: "Historical investigation, CI runs and documented upstream references",
    result: "Playwright 1.57.0 stabilized the earlier WebKit reload regression",
    limitation: "The later theme-persistence hotfix does not prove a root cause experimentally.",
  },
  {
    slug: "qa-automation-performance",
    technologies: ["Playwright", "TypeScript", "k6"],
    testTypes: ["API", "E2E", "performance"],
    tools: ["Playwright", "k6", "Vitest"],
    evidence: "7 API tests and local k6 smoke/load executions",
    result: "100% functional checks; 0% HTTP failures in both k6 profiles",
    limitation: "Synthetic in-memory API; metrics are laboratory demonstrations.",
  },
  {
    slug: "santiago-trip-2026",
    technologies: ["React", "TypeScript", "Playwright", "Vitest"],
    testTypes: ["unit", "E2E", "responsive"],
    tools: ["Vitest", "Playwright", "axe"],
    evidence: "Historical version 0.1.0 evidence, anonymized for publication",
    result: "32 unit tests and 78 browser executions were documented historically",
    limitation: "Private source repository and raw evidence are not published.",
  },
  {
    slug: "big-data-quality",
    technologies: ["Python", "Pandas", "PostgreSQL", "Terraform"],
    testTypes: ["ETL", "data quality", "integrity"],
    tools: ["pytest", "SQL", "Terraform"],
    evidence: "Public repository analysis and isolated pytest execution",
    result: "112 passed and 11 skipped in the recorded validation",
    limitation: "No production database or Terraform apply was used.",
  },
  {
    slug: "olist-api",
    technologies: ["Java 17", "Spring Boot", "MongoDB", "Maven"],
    testTypes: ["model validation", "compilation analysis"],
    tools: ["JUnit 5", "Bean Validation", "Maven"],
    evidence: "Original project analysis plus isolated experimental model tests",
    result: "6 synthetic JUnit tests approved in the isolated validation copy",
    limitation: "Controllers and services were absent in the analyzed original commit.",
  },
];

export const qualityPipelineSteps = [
  "lint",
  "typecheck",
  "format",
  "unit",
  "privacy",
  "build",
  "e2e",
  "deploy",
] as const;
