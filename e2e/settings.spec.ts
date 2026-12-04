import { expect, test, type Page } from "@playwright/test";

async function login(page: Page) {
  await page.goto("/login");
  await page.getByLabel("Email").fill("e2e-admin@example.com");
  await page.getByLabel(/Lozinka/).fill("e2e-password-12345");
  await page.getByRole("button", { name: /Prijava/ }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

test("anonymous cannot open settings", async ({ page }) => {
  await page.goto("/admin/settings");
  await expect(page).toHaveURL(/\/login$/);
});

test("admin edits the anchor date; empty restores the auto date", async ({ page }) => {
  await login(page);
  await page.goto("/admin/settings");
  const input = page.getByLabel(/Datum sidrene cijene/);
  await input.fill("30.11.2026.");
  await page.getByRole("button", { name: /Spremi/ }).click();
  await expect(page.getByRole("status")).toContainText("Spremljeno");

  await page.goto("/hr");
  await expect(page.getByRole("columnheader", { name: "Cijena 30.11.2026." }).first()).toBeVisible();
  await page.goto("/en");
  await expect(page.getByRole("columnheader", { name: "Price 30.11.2026." }).first()).toBeVisible();

  await page.goto("/admin/settings");
  await input.fill("");
  await page.getByRole("button", { name: /Spremi/ }).click();
  await expect(page.getByRole("status")).toContainText("Spremljeno");
  await page.goto("/hr");
  await expect(page.getByRole("columnheader", { name: /^Cijena \d{1,2}\.\d{1,2}\.\d{4}\.$/ }).first()).toBeVisible();
});
