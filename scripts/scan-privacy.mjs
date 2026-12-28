import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const roots = ["src", "public"];
const patterns = [
  /bearer\s+[A-Za-z0-9._-]{12,}/i,
  /eyJ[A-Za-z0-9_-]{15,}/,
  /(?:password|passwd|senha|token|secret|credential)\w*\s*[:=]\s*["'][^"']{4,}["']/i,
  /https?:\/\/[^\s"']+/i,
];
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
  for (const pattern of patterns) if (pattern.test(text)) findings.push(`${file}: ${pattern}`);
}
if (findings.length) {
  console.error(findings.join("\n"));
  process.exit(1);
}
console.log(`Privacy scan passed: ${files.length} source files checked`);
