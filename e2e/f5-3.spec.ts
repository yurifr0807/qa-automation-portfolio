import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("F5.3 quality dashboard", () => {
  for (const locale of ["pt", "en"] as const) {
    test(`renders the ${locale} dashboard responsively and accessibly`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 667 });
      const externalRequests: string[] = [];
      page.on("request", (request) => {
        if (!request.url().startsWith("http://127.0.0.1:4173/"))
          externalRequests.push(request.url());
      });

      await page.emulateMedia({ colorScheme: "dark" });
      await page.goto(`${locale}/quality/`);
      await expect(page).toHaveTitle("Yuri Figueiredo Ribeiro — QA Automation Engineer");
      await expect(
        page.getByRole("heading", { name: "Quality Engineering Dashboard" }),
      ).toBeVisible();
      await expect(page.getByRole("heading", { name: "Quality overview" })).toBeVisible();
      await expect(page.getByRole("table")).toBeVisible();
      await expect(
        page.getByText(locale === "pt" ? "cenários E2E lógicos" : "logical E2E scenarios"),
      ).toBeVisible();
      await expect(
        page.getByText(
          locale === "pt" ? "execuções nos 3 navegadores" : "executions across 3 browsers",
        ),
      ).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        320,
      );

      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.filter((violation) =>
          ["serious", "critical"].includes(violation.impact ?? ""),
        ),
        `${locale} dashboard axe violations`,
      ).toEqual([]);
      expect(externalRequests).toEqual([]);

      await page.getByRole("button", { name: /theme|tema/i }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      await page.reload({ waitUntil: "domcontentloaded" });
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      await expect(page).toHaveURL(new RegExp(`/${locale}/quality/?$`));
    });
  }
});
