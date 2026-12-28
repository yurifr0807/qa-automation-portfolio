import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { spawn } from "node:child_process";

const server = spawn(process.execPath, ["scripts/serve-dist.mjs"], {
  stdio: "ignore",
  windowsHide: true,
});
const baseUrl = "http://127.0.0.1:4173/qa-automation-portfolio";

const waitForServer = async () => {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/pt/`);
      if (response.ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error("Static server did not become ready");
};

try {
  await waitForServer();
  for (const locale of ["pt", "en"]) {
    const chrome = await launch({ chromeFlags: ["--headless", "--no-sandbox"] });
    try {
      const result = await lighthouse(`${baseUrl}/${locale}/`, {
        logLevel: "error",
        output: "json",
        port: chrome.port,
        onlyCategories: ["performance", "accessibility"],
      });
      const categories = result.lhr.categories;
      const audits = result.lhr.audits;
      console.log(
        `${locale}: performance=${categories.performance.score * 100}, accessibility=${categories.accessibility.score * 100}, lcp=${audits["largest-contentful-paint"]?.numericValue ?? "n/a"}, cls=${audits["cumulative-layout-shift"]?.numericValue ?? "n/a"}, inp=${audits["interaction-to-next-paint"]?.numericValue ?? "n/a"}`,
      );
    } finally {
      await chrome.kill();
    }
  }
} finally {
  server.kill();
}
