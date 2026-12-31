import { test, expect } from "@playwright/test";

test.describe("Navigation & Command Palette", () => {
  test("navigates across main pages on desktop", async ({ page }) => {
    await page.goto("/");

    await page.click('nav[aria-label="Main navigation"] >> text=About');
    await expect(page).toHaveURL(/.*\/about/);
    await expect(page.locator("h1").first()).toContainText(/about/i);

    await page.click('nav[aria-label="Main navigation"] >> text=Projects');
    await expect(page).toHaveURL(/.*\/projects/);
    await expect(page.locator("h1").first()).toContainText(/Things I've built/i);

    await page.click('nav[aria-label="Main navigation"] >> text=Contact');
    await expect(page).toHaveURL(/.*\/contact/);
    await expect(page.locator("h1").first()).toContainText(/Let's build/i);
  });

  test("supports mobile navigation drawer and command palette", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    await page.click('button[aria-label="Open menu"]');
    await page.click('nav[aria-label="Mobile navigation"] >> text=Projects');
    await expect(page).toHaveURL(/.*\/projects/);

    // Open Command Palette via header trigger
    await page.click('button[aria-label="Open command palette"]');
    const dialog = page.getByRole("dialog", { name: /Command palette/i });
    await expect(dialog).toBeVisible();

    const input = dialog.getByLabel(/Search commands and projects/i);
    await input.fill("Project Sovereign");
    await expect(dialog).toContainText("Project Sovereign");

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});
