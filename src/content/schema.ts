export type Verification = "confirmed" | "pending" | "demo";

export type ProjectSection = {
  i18nKey: string;
  verification: Verification;
};

export type ProjectMetric = {
  labelKey: string;
  value: string;
  scope: string;
  asOf: string;
  evidence: string;
  verification: Verification;
};

export type ProjectSnippet = {
  language: string;
  code: string;
  isDemo: boolean;
};

export type Project = {
  slug: string;
  featured: boolean;
  status: Verification;
  stack: string[];
  repoVisibility?: "public" | "private";
  titleKey: string;
  summaryKey: string;
  sections: Record<string, ProjectSection>;
  metrics: ProjectMetric[];
  snippets: ProjectSnippet[];
  kind?:
    | "standard"
    | "webkit-case-study"
    | "performance-case-study"
    | "santiago-case-study"
    | "big-data-quality-case-study"
    | "olist-api-case-study";
};
