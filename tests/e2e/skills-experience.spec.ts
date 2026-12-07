import { expect, test } from "@playwright/test";

const TITLES = [
  "Full-Time Lecturer",
  "Technical Specialist",
  "DevOps / Web Support",
  "Part-Time Lecturer",
  "Technical Customer Service",
  "Computer Technician",
  "Computer Technician",
];

test("practical skills and learning topics are separate", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#skills h3")).toHaveText([
    "PC, Lab & Equipment Support",
    "CCTV & Networking",
    "Customer & Technical Support",
    "Currently Learning",
  ]);
  const learning = page.locator("#skills h3", { hasText: "Currently Learning" }).locator("..");
  for (const topic of ["Docker", "Linux", "basic C++", "basic Java"]) {
    await expect(learning).toContainText(topic);
  }
  await expect(learning).not.toContainText(/HTML|CSS/);
  await expect(page.locator("#skills")).toContainText("Basic experience with IT asset management");
});

test("no horizontal overflow at 360", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "phone viewport only");
  await page.goto("/");
  await page.locator("#skills").scrollIntoViewIfNeeded();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("timeline order and periods", async ({ page }) => {
  await page.goto("/");
  const items = page.locator("#experience ol > li");
  await expect(items.locator("h3")).toHaveText(TITLES);
  await expect(items.first()).toContainText("Jul 2026 – Present");
  await expect(items.first()).toContainText("Contract ends 30 June 2027");
});

test("timeline fill reaches full at the end", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "desktop only");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const scaleY = () =>
    page.locator("[data-timeline-fill]").evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).d);
  // At the top of the page the script has scaled the fill down; without it the fill would stay at 1.
  await expect.poll(scaleY).toBeLessThan(0.05);
  await page.locator("#experience ol > li").last().scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 1200);
  await expect.poll(scaleY).toBeGreaterThanOrEqual(0.99);
});
