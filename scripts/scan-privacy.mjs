import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const roots = ["src", "public"];
const patterns = [
  /bearer\s+[A-Za-z0-9._-]{12,}/i,
  /eyJ[A-Za-z0-9_-]{15,}/,
  /(?:password|passwd|senha|token|secret|credential)\w*\s*[:=]\s*["'][^"']{4,}["']/i,
  /https?:\/\/[^\s"']+/i,
];
const approvedUrls = new Set([
  "https://github.com/yurifr0807",
  "https://www.linkedin.com/in/yuri-figueiredo-864189240/",
  "https://github.com/microsoft/playwright/issues/37766",
  "https://github.com/microsoft/playwright/issues/43949",
  "https://github.com/yurifr0807/qa-automation-portfolio/actions/runs/52755825109",
]);
async function filesIn(directory) {
  try {
    const entries = await readdir(directory, { withFileTypes: true });
    const nested = await Promise.all(
      entries.map((entry) => {
        const path = join(directory, entry.name);
        return entry.isDirectory() ? filesIn(path) : [path];
      }),
    );
    return nested.flat();
  } catch {
    return [];
  }
}
const files = (await Promise.all(roots.map(filesIn))).flat();
const findings = [];
for (const file of files) {
  const text = await readFile(file, "utf8");
  for (const pattern of patterns) {
    if (!pattern.test(text)) continue;
    const matches = text.match(/https?:\/\/[^\s"']+/gi) ?? [];
    const unapprovedUrls = matches.filter((url) => !approvedUrls.has(url));
    if (pattern.source.includes("https?:") && unapprovedUrls.length === 0) continue;
    findings.push(`${file}: ${pattern}`);
  }
}
if (findings.length) {
  console.error(findings.join("\n"));
  process.exit(1);
}
console.log(`Privacy scan passed: ${files.length} source files checked`);
