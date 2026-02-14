import { test, expect } from "@playwright/test";

test.describe("Dashboard - Overview", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/dashboard");
  });

  test("displays greeting with user name", async ({ page }) => {
    await expect(page.getByText("Good morning, William")).toBeVisible();
  });

  test("shows verification status card", async ({ page }) => {
    await expect(page.getByText("Verification Status")).toBeVisible();
    await expect(page.getByText(/Verified: 18/)).toBeVisible();
  });

  test("shows age band bar", async ({ page }) => {
    await expect(page.getByText("Age Band Range")).toBeVisible();
  });

  test("shows quick stats cards", async ({ page }) => {
    await expect(page.getByRole("paragraph").filter({ hasText: /^Connected Apps$/ })).toBeVisible();
    await expect(page.getByText("Revoked This Month")).toBeVisible();
    await expect(page.getByText("Last Connection")).toBeVisible();
  });

  test("displays sidebar navigation", async ({ page }) => {
    await expect(page.getByText("Overview")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Connected Apps/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Activity/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Settings/i })
    ).toBeVisible();
  });

  test("shows user info in top bar", async ({ page }) => {
    await expect(page.getByText("William Chen")).toBeVisible();
    await expect(page.getByText("CHR-8f3a9b")).toBeVisible();
  });
});

test.describe("Dashboard - Connected Apps", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/dashboard/apps");
  });

  test("displays connected apps page", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Connected Apps" })
    ).toBeVisible();
  });

  test("shows filter tabs", async ({ page }) => {
    await expect(page.getByRole("tab", { name: /All/i })).toBeVisible();
    await expect(page.getByRole("tab", { name: /Active/i })).toBeVisible();
    await expect(page.getByRole("tab", { name: /Revoked/i })).toBeVisible();
  });

  test("shows search input", async ({ page }) => {
    await expect(
      page.getByPlaceholder("Search apps...")
    ).toBeVisible();
  });

  test("displays app cards", async ({ page }) => {
    await expect(page.getByText("Twitch")).toBeVisible();
    await expect(page.getByText("ArcadeX")).toBeVisible();
  });

  test("can toggle app access and shows toast", async ({ page }) => {
    const twitchSwitch = page
      .locator("[role='switch']")
      .first();
    await twitchSwitch.click();
    await expect(page.getByText(/Access revoked/i)).toBeVisible({
      timeout: 5000,
    });
  });
});

test.describe("Dashboard - Activity", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/dashboard/activity");
  });

  test("displays activity page", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Activity" })
    ).toBeVisible();
  });

  test("shows activity entries", async ({ page }) => {
    await expect(page.getByText(/ArcadeX/).first()).toBeVisible();
    await expect(page.getByText(/GameHub/).first()).toBeVisible();
  });
});

test.describe("Dashboard - Settings", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/dashboard/settings");
  });

  test("displays settings page", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Settings" })
    ).toBeVisible();
  });

  test("shows data sharing preferences", async ({ page }) => {
    await expect(
      page.getByText("Data Sharing Preferences", { exact: true })
    ).toBeVisible();
    await expect(
      page.getByText("Share last verified date")
    ).toBeVisible();
  });

  test("shows delete profile button with confirmation dialog", async ({
    page,
  }) => {
    const deleteBtn = page.getByRole("button", { name: /Delete/i });
    await deleteBtn.click();
    await expect(
      page.getByText("Delete your Chrono profile?")
    ).toBeVisible();
    await page.getByRole("button", { name: /Cancel/i }).click();
  });

  test("download button shows toast", async ({ page }) => {
    await page.getByRole("button", { name: /Download/i }).click();
    await expect(page.getByText("Download started")).toBeVisible({
      timeout: 5000,
    });
  });
});

test.describe("Dashboard - Navigation", () => {
  test("navigates between dashboard pages", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByText("Good morning, William")).toBeVisible();

    await page.getByRole("link", { name: /Connected Apps/i }).click();
    await expect(
      page.getByRole("heading", { name: "Connected Apps" })
    ).toBeVisible();

    await page.getByRole("link", { name: /Activity/i }).click();
    await expect(
      page.getByRole("heading", { name: "Activity" })
    ).toBeVisible();

    await page.getByRole("link", { name: /Settings/i }).click();
    await expect(
      page.getByRole("heading", { name: "Settings" })
    ).toBeVisible();

    await page.getByRole("link", { name: /Overview/i }).click();
    await expect(page.getByText("Good morning, William")).toBeVisible();
  });
});
