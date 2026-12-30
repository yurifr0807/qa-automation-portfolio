import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = path.join(projectRoot, "dist");
const template = await readFile(path.join(distRoot, "index.html"), "utf8");
const routes = [
  "/pt/",
  "/en/",
  "/pt/quality/",
  "/en/quality/",
  "/pt/projects/qa-automation-performance/",
  "/en/projects/qa-automation-performance/",
  "/pt/projects/playwright-webkit-ci-cd/",
  "/en/projects/playwright-webkit-ci-cd/",
  "/pt/projects/santiago-trip-2026/",
  "/en/projects/santiago-trip-2026/",
  "/pt/projects/big-data-quality/",
  "/en/projects/big-data-quality/",
  "/pt/projects/olist-api/",
  "/en/projects/olist-api/",
];

for (const route of routes) {
  const targetDirectory = path.join(distRoot, route);
  await mkdir(targetDirectory, { recursive: true });
  await writeFile(path.join(targetDirectory, "index.html"), template);
}

await writeFile(path.join(distRoot, "404.html"), template);
console.log(`Generated ${routes.length} static routes and dist/404.html`);
