import { test, expect } from "@playwright/test";

test.describe("Projects Archive & Release Dossier", () => {
  test("filters projects, toggles grid/ledger views, and opens release dossier", async ({
    page,
  }) => {
    await page.goto("/projects");

    await expect(page.locator("h1").first()).toBeVisible();

    // Filter by Backend
    await page
      .locator('[aria-label="Filter projects by category"]')
      .getByRole("button", { name: /^Backend/i })
      .click();

    await expect(page.locator("#project-gallery")).toContainText("VADER-Sender");

    // Toggle Ledger view
    await page.getByRole("button", { name: "Ledger table view" }).click();
    await expect(page.locator("#project-gallery .work-ledger")).toBeVisible();

    // Navigate into VADER-Sender Release Dossier
    await page.locator('a[href="/projects/vader-sender"]').first().click();
    await expect(page).toHaveURL(/.*\/projects\/vader-sender/);
    await expect(page.locator("h1").first()).toContainText("VADER-Sender");
    await expect(page.locator("main")).toContainText("RELEASE v2.1.0");
  });
});
