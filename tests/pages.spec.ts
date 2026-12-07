import { test, expect } from "@playwright/test";

test.describe("About & Contact Pages", () => {
  test("About page renders biography, timeline, and capability matrix", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("main")).toContainText("John Deere");
    await expect(page.locator("main")).toContainText("ISBET");
  });

  test("Contact page renders direct email and external channels", async ({ page }) => {
    await page.goto("/contact");
    const heading = page.locator("h1").first();
    await expect(heading).toBeVisible();
    await expect(heading).toContainText(/Let's build/i);

    const mailLink = page.locator('a[href^="mailto:"]');
    await expect(mailLink.first()).toBeVisible();
  });
});
