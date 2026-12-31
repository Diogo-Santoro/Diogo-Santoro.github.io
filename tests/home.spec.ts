import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test("renders editorial hero, flagship software release launchpad, featured work, and CTA", async ({
    page,
  }) => {
    const consoleWarnings: string[] = [];
    const consoleErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "warning") consoleWarnings.push(msg.text());
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/");

    await expect(page).toHaveTitle(/Diogo Santoro/);

    // Verify 3-plane spatial backdrop canvas is mounted with non-zero dimensions
    const backdropCanvas = page.getByTestId("spatial-backdrop-canvas");
    await expect(backdropCanvas).toBeAttached();
    const box = await backdropCanvas.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThan(0);
    expect(box!.height).toBeGreaterThan(0);

    const heroHeading = page.locator("h1").first();
    await expect(heroHeading).toBeVisible();
    await expect(heroHeading).toContainText(/Software Engineer/i);

    // Flagship Software Release Launchpad interactions
    const releaseSection = page.locator("#latest-release");
    await expect(releaseSection).toBeVisible();
    await expect(releaseSection).toContainText("Project Sovereign");

    // Switch architecture stage
    await releaseSection.getByRole("tab", { name: /STAGE 02/i }).click();
    await expect(releaseSection).toContainText(/TLS Termination & Public Shield/i);

    // Switch inspector tabs
    await releaseSection.getByRole("tab", { name: /Runtime & Code/i }).click();
    await expect(releaseSection).toContainText("oci_core_security_list");

    await releaseSection.getByRole("tab", { name: /Release Notes/i }).click();
    await expect(releaseSection).toContainText(
      /GitOps reconciliation where live cluster state strictly mirrors main branch/i
    );

    // Switch to another flagship software release
    await releaseSection.getByRole("button", { name: /Santoro Serviços/i }).click();
    await expect(releaseSection).toContainText(/Clinical Edge/i);

    // Featured Work ledger
    const featuredSection = page.locator("section").filter({ hasText: "Featured Work" });
    await expect(featuredSection).toBeVisible();
    expect(await featuredSection.locator("a").count()).toBeGreaterThan(0);

    // CTA band
    const ctaSection = page
      .locator("section")
      .filter({ hasText: /Have a challenging engineering problem/i });
    await expect(ctaSection).toBeVisible();

    const ctaLink = ctaSection.locator("a", { hasText: /Schedule a Chat/i });
    await ctaLink.click();
    await expect(page).toHaveURL(/.*\/contact/);

    expect(consoleWarnings).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test("has zero horizontal overflow on mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(375);
  });
});
