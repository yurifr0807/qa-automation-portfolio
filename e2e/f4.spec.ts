import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("F4 public static site", () => {
  for (const locale of ["pt", "en"] as const) {
    test(`opens and reloads the ${locale} route`, async ({ page }) => {
      await page.goto(`${locale}/`);
      await expect(page).toHaveTitle("Yuri Figueiredo Ribeiro — QA Automation Engineer");
      await expect(page.locator("html")).toHaveAttribute("lang", locale === "pt" ? "pt-BR" : "en");
      await expect(page.locator("h1")).toHaveText("Yuri Figueiredo Ribeiro");
      await page.reload();
      await expect(page.locator("h1")).toHaveText("Yuri Figueiredo Ribeiro");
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

  test("renders the Olist API analysis in both locales with verified limitations", async ({
    page,
  }) => {
    const response = await page.goto("pt/projects/olist-api");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: /Olist API/ })).toBeVisible();
    await expect(page.getByRole("table")).toHaveCount(2);
    await expect(page.getByText(/0 arquivos de teste encontrados/)).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations.filter((violation) =>
        ["serious", "critical"].includes(violation.impact ?? ""),
      ),
    ).toEqual([]);
    await page.getByRole("link", { name: /English/ }).click();
    await expect(page).toHaveURL(/\/en\/projects\/olist-api\/?$/);
    await expect(page.getByRole("heading", { name: /Olist API/ })).toBeVisible();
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
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("pt/projects/qa-automation-performance");
    await expect(page.getByRole("heading", { name: "QA Automation & Performance" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("link", { name: /English/ }).click();
    await expect(page).toHaveURL(/\/en\/projects\/qa-automation-performance\/?$/);
    await page.getByRole("button", { name: /theme|tema/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.getByRole("button", { name: /theme|tema/i })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");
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
    const approvedLinks = await page
      .locator('a[href^="http"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    expect(approvedLinks).toEqual([
      "https://github.com/yurifr0807",
      "https://www.linkedin.com/in/yuri-figueiredo-864189240/",
      "https://github.com/yurifr0807",
      "https://www.linkedin.com/in/yuri-figueiredo-864189240/",
    ]);
  });

  test("shows confirmed professional identity and hides unapproved resume", async ({ page }) => {
    await page.goto("pt/");
    await expect(page.getByRole("heading", { name: "Yuri Figueiredo Ribeiro" })).toBeVisible();
    await expect(page.getByText("QA Automation Engineer", { exact: true })).toBeVisible();
    await expect(page.getByText(/Salvador, Bahia, Brasil/)).toBeVisible();
    const profilePhoto = page.getByRole("img", {
      name: "Foto profissional de Yuri Figueiredo Ribeiro",
    });
    await expect(profilePhoto).toHaveAttribute("src", /images\/profile\.webp$/);
    await expect(profilePhoto).toHaveAttribute("width", "896");
    await expect(profilePhoto).toHaveAttribute("height", "1120");
    await expect(profilePhoto).toBeVisible();
    await expect(page.getByRole("link", { name: /GitHub/ }).first()).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
    await expect(page.getByRole("link", { name: /LinkedIn/ }).first()).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
    await expect(page.getByRole("link", { name: /Baixar currículo/ })).toHaveCount(0);
  });

  test("renders and reloads the WebKit CI/CD case study in both locales", async ({ page }) => {
    for (const locale of ["pt", "en"] as const) {
      await page.goto(`${locale}/projects/playwright-webkit-ci-cd`);
      await expect(page.getByRole("heading", { name: "Playwright, WebKit & CI/CD" })).toBeVisible();
      await expect(
        page.getByText(locale === "pt" ? "Caso real do portfólio" : "Real portfolio case"),
      ).toBeVisible();
      await expect(page.getByRole("table")).toBeVisible();
      await expect(page.getByRole("link", { name: /Playwright #37766/ })).toHaveAttribute(
        "href",
        "https://github.com/microsoft/playwright/issues/37766",
      );
      await page.reload();
      await expect(
        page.getByRole("heading", {
          name: locale === "pt" ? "Resumo executivo" : "Executive summary",
        }),
      ).toBeVisible();
    }
  });

  test("preserves locale, theme, and responsive layout on the WebKit case study", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("pt/projects/playwright-webkit-ci-cd");
    await expect(page.getByRole("heading", { name: "Playwright, WebKit & CI/CD" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: /theme|tema/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.getByRole("button", { name: /theme|tema/i })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");
    await page.getByRole("link", { name: /English/ }).click();
    await expect(page).toHaveURL(/\/en\/projects\/playwright-webkit-ci-cd\/?$/);
    await expect(page.getByRole("heading", { name: "Executive summary" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      390,
    );
    const externalRequests: string[] = [];
    page.on("request", (request) => {
      if (!request.url().startsWith("http://127.0.0.1:4173/")) externalRequests.push(request.url());
    });
    await page.reload();
    expect(externalRequests).toEqual([]);
  });

  test("renders the QA Automation & Performance case study in both locales", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const locale of ["pt", "en"] as const) {
      await page.goto(`${locale}/projects/qa-automation-performance`);
      await expect(
        page.getByRole("heading", { name: "QA Automation & Performance" }),
      ).toBeVisible();
      await expect(
        page.getByText(locale === "pt" ? "Estudo demonstrativo" : "Demonstration case study"),
      ).toBeVisible();
      await expect(
        page.getByRole("heading", {
          name: locale === "pt" ? "Resumo executivo" : "Executive summary",
        }),
      ).toBeVisible();
      await expect(
        page.getByRole("heading", {
          name: locale === "pt" ? "Estratégia de performance" : "Performance strategy",
        }),
      ).toBeVisible();
      await expect(page.getByRole("table")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        390,
      );

      const results = await new AxeBuilder({ page }).analyze();
      const blocking = results.violations.filter((violation) =>
        ["serious", "critical"].includes(violation.impact ?? ""),
      );
      expect(blocking, `${locale} performance case study axe violations`).toEqual([]);

      await page.getByRole("link", { name: locale === "pt" ? /English/ : /Português/ }).click();
      await expect(page).toHaveURL(
        locale === "pt"
          ? /\/en\/projects\/qa-automation-performance\/?$/
          : /\/pt\/projects\/qa-automation-performance\/?$/,
      );
    }
  });

  test("renders the Santiago quality case study in both locales with verified evidence", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const locale of ["pt", "en"] as const) {
      await page.goto(`${locale}/projects/santiago-trip-2026`);
      await expect(
        page.getByRole("heading", {
          name:
            locale === "pt"
              ? "Santiago Trip 2026 — Qualidade e Testes"
              : "Santiago Trip 2026 — Quality & Testing",
        }),
      ).toBeVisible();
      await expect(page.getByRole("table")).toBeVisible();
      await expect(
        page.getByRole("heading", {
          name: locale === "pt" ? "Estratégia de qualidade" : "Quality strategy",
        }),
      ).toBeVisible();
      await expect(page.getByText(locale === "pt" ? "26" : "32", { exact: true })).toBeVisible();
      await expect(page.getByText(locale === "pt" ? "78" : "26", { exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        390,
      );

      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.filter((violation) =>
          ["serious", "critical"].includes(violation.impact ?? ""),
        ),
        `${locale} Santiago case study axe violations`,
      ).toEqual([]);

      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("lang", locale === "pt" ? "pt-BR" : "en");
      await page.getByRole("link", { name: locale === "pt" ? /English/ : /Português/ }).click();
      await expect(page).toHaveURL(
        locale === "pt"
          ? /\/en\/projects\/santiago-trip-2026\/?$/
          : /\/pt\/projects\/santiago-trip-2026\/?$/,
      );
    }
  });

  test("renders the Big Data quality case study in PT/EN with evidence and responsive layout", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const locale of ["pt", "en"] as const) {
      await page.goto(`${locale}/projects/big-data-quality`);
      await expect(page.getByRole("heading", { name: "Big Data & Data Quality" })).toBeVisible();
      await expect(
        page.getByRole("heading", {
          name: locale === "pt" ? "Estratégia de Data Quality" : "Data Quality strategy",
        }),
      ).toBeVisible();
      await expect(page.getByRole("table")).toBeVisible();
      await expect(page.getByRole("region", { name: /ETL/ })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        390,
      );

      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.filter((violation) =>
          ["serious", "critical"].includes(violation.impact ?? ""),
        ),
        `${locale} Big Data case study axe violations`,
      ).toEqual([]);

      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("lang", locale === "pt" ? "pt-BR" : "en");
      await page.getByRole("link", { name: locale === "pt" ? /English/ : /Português/ }).click();
      await expect(page).toHaveURL(
        locale === "pt"
          ? /\/en\/projects\/big-data-quality\/?$/
          : /\/pt\/projects\/big-data-quality\/?$/,
      );
    }
  });
});
