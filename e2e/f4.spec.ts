import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("F4 public static site", () => {
  for (const locale of ["pt", "en"] as const) {
    test(`opens and reloads the ${locale} route`, async ({ page }) => {
      await page.goto(`${locale}/`);
      await expect(page).toHaveTitle("Yuri Ribeiro — QA Automation Engineer");
      await expect(page.locator("html")).toHaveAttribute("lang", locale === "pt" ? "pt-BR" : "en");
      await expect(page.locator("h1")).toHaveText(
        locale === "pt" ? "Qualidade por evidência." : "Quality by evidence.",
      );
      await page.reload();
      await expect(page.locator("h1")).toHaveText(
        locale === "pt" ? "Qualidade por evidência." : "Quality by evidence.",
      );
    });
  }

  test("returns a 404 document for an invalid URL", async ({ page }) => {
    const response = await page.goto("pt/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Página não encontrada" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Voltar aos projetos" })).toHaveAttribute(
      "href",
      /\/pt\/$/,
    );
  });

  test("does not render pending inventory projects in production", async ({ page }) => {
    const response = await page.goto("pt/projects/olist-api");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "Página não encontrada" })).toBeVisible();
  });

  test("has no serious or critical axe violations on the public pages", async ({ page }) => {
    for (const locale of ["pt", "en"] as const) {
      await page.goto(`${locale}/`);
      const results = await new AxeBuilder({ page }).analyze();
      const blocking = results.violations.filter((violation) =>
        ["serious", "critical"].includes(violation.impact ?? ""),
      );
      expect(blocking, `${locale} axe violations`).toEqual([]);
    }
  });

  test("supports the mobile menu and responsive layout", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 667 });
    await page.goto("pt/");
    const menu = page.getByRole("button", { name: "Abrir menu" });
    await menu.click();
    await expect(page.getByRole("navigation")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("navigation")).toBeHidden();
    await expect(menu).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320,
    );
  });

  test("preserves the project route and theme while switching locale", async ({ page }) => {
    await page.goto("pt/projects/qa-automation-performance");
    await page.getByRole("link", { name: /English/ }).click();
    await expect(page).toHaveURL(/\/en\/projects\/qa-automation-performance\/?$/);
    await page.evaluate(() => localStorage.setItem("theme", "dark"));
    await page.reload();
    await page.getByRole("button", { name: "Toggle theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.getByRole("button", { name: "Toggle theme" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page).toHaveURL(/\/en\/projects\/qa-automation-performance\/?$/);
  });

  test("honors reduced motion and does not request external hosts", async ({ page }) => {
    const externalRequests: string[] = [];
    page.on("request", (request) => {
      if (!request.url().startsWith("http://127.0.0.1:4173/")) externalRequests.push(request.url());
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("pt/");
    expect(
      await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
    ).toBe("auto");
    expect(externalRequests).toEqual([]);
    expect(await page.locator('a[href^="http"]').count()).toBe(0);
  });
});
