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
  await expect(hero).toContainText("repair laptops and desktops");
});

test("CTAs", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#home");
  await expect(hero.getByRole("link", { name: "View Skills" })).toHaveAttribute("href", "#skills");
  await expect(hero.getByRole("link", { name: "Download Resume" })).toHaveAttribute(
    "download",
    "Mohamad-Faris-Danial-Resume-2026.pdf",
  );
});

test("portrait has alt text", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#home").getByAltText("Portrait of Mohamad Faris Danial")).toBeVisible();
});

test("about shows MSU as ongoing", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  await expect(about).toContainText("Bachelor in Computer Science");
  await expect(about).toContainText("2025 – Present");
});
