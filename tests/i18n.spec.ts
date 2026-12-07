import { test, expect } from "@playwright/test";

test.describe("Tri-lingual i18n (EN / PT / ES)", () => {
  test("switches to Portuguese, persists across routes and reload, and switches to Spanish", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    // Switch to Portuguese via Header switcher
    await page.getByRole("button", { name: "Switch language to Portuguese" }).click();

    await expect(page.locator("html")).toHaveAttribute("lang", "pt");
    await expect(page.locator("h1").first()).toContainText(/Engenheiro de Software/i);
    await expect(page.locator("#latest-release")).toContainText(/LANÇAMENTOS DE SOFTWARE/i);

    // Navigate to Projects and verify persistence
    await page.click('nav[aria-label="Main navigation"] >> text=Projetos');
    await expect(page).toHaveURL(/.*\/projects/);
    await expect(page.locator("h1").first()).toContainText(/Sistemas que construí/i);

    // Reload and verify localStorage persistence
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "pt");
    await expect(page.locator("h1").first()).toContainText(/Sistemas que construí/i);

    // Switch to Spanish
    await page.getByRole("button", { name: "Mudar idioma para Espanhol" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator("h1").first()).toContainText(/Sistemas que he construido/i);
    await expect(page.locator('nav[aria-label="Main navigation"]')).toContainText("Sobre mí");
  });

  test("supports ?lang= query parameter deep-linking", async ({ page }) => {
    await page.goto("/?lang=es");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator("h1").first()).toContainText(/Ingeniero de Software/i);

    await page.goto("/about?lang=pt");
    await expect(page.locator("html")).toHaveAttribute("lang", "pt");
    await expect(page.locator("h1").first()).toContainText(/sobre mim/i);
  });

  test("auto-detects locale from browser location/country (ES, PT, EN)", async ({ browser }) => {
    const cases: {
      timezoneId: string;
      locale: string;
      expectedLang: string;
      expectedHeading: RegExp;
    }[] = [
      {
        timezoneId: "Europe/Madrid",
        locale: "en-US",
        expectedLang: "es",
        expectedHeading: /Ingeniero de Software/i,
      },
      {
        timezoneId: "America/Bogota",
        locale: "en-US",
        expectedLang: "es",
        expectedHeading: /Ingeniero de Software/i,
      },
      {
        timezoneId: "America/Sao_Paulo",
        locale: "en-US",
        expectedLang: "pt",
        expectedHeading: /Engenheiro de Software/i,
      },
      {
        timezoneId: "Europe/Lisbon",
        locale: "en-GB",
        expectedLang: "pt",
        expectedHeading: /Engenheiro de Software/i,
      },
      {
        timezoneId: "Europe/Berlin",
        locale: "de-DE",
        expectedLang: "en",
        expectedHeading: /Software Engineer/i,
      },
    ];

    for (const c of cases) {
      const context = await browser.newContext({
        timezoneId: c.timezoneId,
        locale: c.locale,
      });
      const page = await context.newPage();
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", c.expectedLang);
      await expect(page.locator("h1").first()).toContainText(c.expectedHeading);
      await context.close();
    }
  });

  test("maintains zero horizontal overflow on mobile with language switcher", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(375);
  });
});
