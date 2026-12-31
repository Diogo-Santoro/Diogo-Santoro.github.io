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

    await expect(page.locator("#project-gallery")).toContainText("EmailTriage");

    // Toggle Ledger view
    await page.getByRole("button", { name: "Ledger table view" }).click();
    await expect(page.locator("#project-gallery .work-ledger")).toBeVisible();

    // Switch to DevOps and open the Project Sovereign release dossier from the ledger
    await page
      .locator('[aria-label="Filter projects by category"]')
      .getByRole("button", { name: /^DevOps/i })
      .click();
    await expect(page.locator("#project-gallery .work-ledger")).toContainText("Project Sovereign");

    await page.locator('#project-gallery .work-ledger a[href="/projects/homelab"]').first().click();
    await expect(page).toHaveURL(/.*\/projects\/homelab/);
    await expect(page.locator("h1").first()).toContainText("Project Sovereign");
    await expect(page.locator("main")).toContainText("RELEASE v3.0.0");
  });
});
