import { expect, test } from "@playwright/test";

const TITLES = [
  "Technical Specialist",
  "DevOps / Web Support",
  "Technical Customer Service",
  "Computer Technician",
  "Computer Technician",
];

test("practical skills and learning topics are separate", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#skills h3")).toHaveText([
    "Computer Hardware & Setup",
    "CCTV & Networking",
    "Customer & Technical Support",
    "Teaching & Presentations",
    "Currently Learning",
  ]);
  const learning = page.locator("#skills h3", { hasText: "Currently Learning" }).locator("..");
  await expect(learning).toContainText("hands-on practice with Docker");
  const hardware = page.locator("#skills h3", { hasText: "Computer Hardware & Setup" }).locator("..");
  await expect(hardware).toContainText("computer labs");
  await expect(hardware).toContainText("Basic experience with IT asset management");
  const teaching = page.locator("#skills h3", { hasText: "Teaching & Presentations" }).locator("..");
  await expect(teaching).toContainText("Microsoft PowerPoint and Canva");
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
  await expect(items.first().getByText("Jun 2025 – Oct 2025", { exact: true })).toBeVisible();
  const vendorRole = items.first();
  await expect(vendorRole).toContainText("Employer Microbumi Systems & Services", { useInnerText: true });
  await expect(vendorRole).toContainText("Client site Texas Instruments Level 1 IT support in Melaka", { useInnerText: true });
  await expect(vendorRole.locator("img")).toHaveCount(2);
  await expect(items.filter({ hasText: "ALL IT Hypermarket" }).locator("img")).toHaveCount(1);
  await expect(items.filter({ hasText: "Eden Hafiz Group" }).locator("img")).toHaveCount(1);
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
