import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const assetsDir = fileURLToPath(new URL("../dist/assets/", import.meta.url));
const maxBytes = 250 * 1024;
const files = await readdir(assetsDir);
const oversized = [];
for (const file of files) {
  if (!file.endsWith(".js")) continue;
  const size = (await stat(join(assetsDir, file))).size;
  if (size > maxBytes) oversized.push(`${file} (${size} bytes)`);
}
if (oversized.length) {
  console.error(`Bundle budget exceeded: ${oversized.join(", ")}`);
  process.exit(1);
}
console.log(`Bundle budget passed: JavaScript assets <= ${maxBytes} bytes`);
