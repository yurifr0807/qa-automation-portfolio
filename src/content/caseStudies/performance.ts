export const performanceCaseStudy = {
  matrix: [
    {
      key: "api",
      environment: "Node.js local",
      tool: "HTTP API",
      scope: "Synthetic in-memory service",
    },
    {
      key: "functional",
      environment: "Local demo",
      tool: "Playwright + TypeScript",
      scope: "7 API scenarios",
    },
    { key: "smoke", environment: "Local demo", tool: "k6 smoke", scope: "1 VU / 10 s" },
    { key: "load", environment: "Local demo", tool: "k6 load", scope: "2 → 5 VUs / 40 s" },
  ],
  scenarios: ["health", "create", "validation", "listRead", "notFound", "delete", "completeFlow"],
  snippets: [
    {
      key: "playwright",
      language: "typescript",
      code: `const response = await request.post("/api/documents", { data: documentFor(id) });
expect(response.status()).toBe(201);
expect(await response.json()).toEqual({ data: { ...documentFor(id), content: null } });`,
    },
    {
      key: "k6",
      language: "javascript",
      code: `const create = http.post(
  \`${"${baseUrl}"}/api/documents\`,
  JSON.stringify({ id, title: "Synthetic load document", type: "invoice" }),
  { headers: { "Content-Type": "application/json" } },
);
check(create, { "create returns 201": (response) => response.status === 201 });`,
    },
  ],
} as const;
