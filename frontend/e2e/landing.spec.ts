import { test, expect } from "@playwright/test";

test.describe("Landing Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has correct title", async ({ page }) => {
    await expect(page).toHaveTitle(/Chrono/);
  });

  test("displays hero section with headline", async ({ page }) => {
    await expect(
      page.getByText("Prove your age once.")
    ).toBeVisible();
    await expect(
      page.getByText("Share only what's needed.")
    ).toBeVisible();
  });

  test("has Get Started CTA button", async ({ page }) => {
    const cta = page.getByRole("link", { name: /Get Started/i }).first();
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "/dashboard");
  });

  test("has navigation bar with logo", async ({ page }) => {
    await expect(page.getByText("Chrono").first()).toBeVisible();
  });

  test("displays How It Works section", async ({ page }) => {
    await expect(page.getByText("Three simple steps")).toBeVisible();
    await expect(page.getByText("Verify Once")).toBeVisible();
    await expect(page.getByText("Connect Apps")).toBeVisible();
    await expect(page.getByText("Control Access")).toBeVisible();
  });

  test("displays Privacy section", async ({ page }) => {
    await expect(page.getByText("Your data stays yours")).toBeVisible();
  });

  test("displays Developer section with code snippet", async ({ page }) => {
    await expect(page.getByText("Add Chrono in minutes")).toBeVisible();
    await expect(page.getByText("ChronoConnect").first()).toBeVisible();
  });

  test("displays footer with navigation links", async ({ page }) => {
    const footer = page.locator("footer");
    await expect(footer.getByText("Product")).toBeVisible();
    await expect(footer.getByText("Docs")).toBeVisible();
    await expect(footer.getByText("Privacy")).toBeVisible();
    await expect(footer.getByText("Terms")).toBeVisible();
  });
});
