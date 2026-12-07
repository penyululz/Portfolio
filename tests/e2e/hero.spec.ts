import { expect, test } from "@playwright/test";

test("exactly one h1 reading FARIS DANIAL", async ({ page }) => {
  await page.goto("/");
  const h1 = page.locator("h1");
  await expect(h1).toHaveCount(1);
  expect((await h1.innerText()).replace(/\s+/g, " ").trim()).toBe("FARIS DANIAL");
});

test("eyebrow and tagline match profile", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#home");
  await expect(hero).toContainText("Computer Hardware, IT Support & Teaching");
  await expect(hero).toContainText("I teach at Tech Terrain College.");
  await expect(hero).not.toContainText(/\blab\b/i);
});

test("CTAs", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#home");
  await expect(hero.getByRole("link", { name: "View skills", exact: true })).toHaveAttribute("href", "#skills");
  await expect(hero.getByRole("link", { name: "Download resume", exact: true })).toHaveAttribute(
    "download",
    "Mohamad-Faris-Danial-Resume-2026.pdf",
  );
});

test("portrait has alt text", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#home").getByAltText("Portrait of Mohamad Faris Danial")).toBeVisible();
});

test("hero wallpaper uses the theme video on desktop", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "desktop wallpaper only");
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "no-preference" });
  await page.goto("/");
  const video = page.locator("[data-hero-video]");
  await expect(video).toHaveAttribute("src", "/video/hero-dark.mp4");
  const isPlaying = () =>
    video.evaluate((el) => el instanceof HTMLVideoElement && !el.paused && el.currentTime > 0);
  await expect.poll(isPlaying).toBe(true);
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(video).toHaveAttribute("src", "/video/hero-light.mp4");
  await expect.poll(isPlaying).toBe(true);
});

test("hero wallpaper stays static on phones or with reduced motion", async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: testInfo.project.name === "mobile" ? "no-preference" : "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-hero-video]")).not.toHaveAttribute("src", /.+/);
});

test("the ongoing degree is listed once, under education", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  await expect(about).not.toContainText("Bachelor in Computer Science");
  const degree = page.locator("#credentials [data-education] li").filter({ hasText: "Bachelor in Computer Science" });
  await expect(degree).toHaveCount(1);
  await expect(degree).toContainText("2025 – Present");
});
