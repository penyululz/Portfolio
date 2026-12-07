import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const SECTION_IDS = ["home", "about", "skills", "teaching", "experience", "credentials", "contact"];

for (const colorScheme of ["light", "dark"] as const) {
  test(`no serious axe violations on the home page (${colorScheme})`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "desktop only");
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    const serious = results.violations
      .filter((v) => v.impact === "serious" || v.impact === "critical")
      .map((v) => ({ id: v.id, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
    expect(serious).toEqual([]);
  });
}

test("no horizontal scroll at 360", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "phone viewport only");
  await page.goto("/");
  for (const id of SECTION_IDS) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `#${id}`).toBeLessThanOrEqual(0);
  }
});

test("no horizontal scroll at 360 with text at 130% and readable font", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "phone viewport only");
  await page.addInitScript(() =>
    localStorage.setItem(
      "portfolio-accessibility-settings",
      JSON.stringify({ textScale: 1.3, linksUnderline: false, readableFont: true }),
    ),
  );
  await page.goto("/");
  for (const id of SECTION_IDS) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `#${id}`).toBeLessThanOrEqual(0);
  }
});

test("375px controls are tappable and contact text fits at 130%", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "phone viewport only");
  await page.setViewportSize({ width: 375, height: 740 });
  await page.addInitScript(() =>
    localStorage.setItem(
      "portfolio-accessibility-settings",
      JSON.stringify({ textScale: 1.3, readableFont: true }),
    ),
  );

  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/");
    const menu = page.getByRole("button", { name: "Open navigation menu" });
    await menu.click();
    const controls = page.locator("header a:visible, header button:visible, #home a:visible, #contact a:visible");
    for (const control of await controls.all()) {
      const box = await control.boundingBox();
      expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
    await page.keyboard.press("Escape");

    const contact = page.locator("#contact");
    await contact.scrollIntoViewIfNeeded();
    const clipped = await contact.locator("p, a, h2, h3").evaluateAll((nodes) =>
      nodes.filter((node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        const bounds = node.getBoundingClientRect();
        return [...range.getClientRects()].some((rect) =>
          rect.right > bounds.right + 1 || rect.right > window.innerWidth,
        );
      }).map((node) => node.textContent),
    );
    expect(clipped).toEqual([]);
  }
});

test("teaching heading fits its column on wide screens", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "wide layout only");
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("/");
  const overflow = await page.locator("#teaching h2").evaluate((heading) => {
    const range = document.createRange();
    range.selectNodeContents(heading);
    const limit = heading.parentElement!.getBoundingClientRect().right;
    return Math.max(...[...range.getClientRects()].map((rect) => rect.right)) - limit;
  });
  expect(overflow).toBeLessThanOrEqual(1);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("every section is readable", async ({ page }) => {
    await page.goto("/");
    for (const id of SECTION_IDS) {
      const heading = page.locator(`#${id}`).locator(id === "home" ? "h1" : "h2").first();
      await expect(heading, `#${id}`).toBeVisible();
      expect(await heading.evaluate((el) => getComputedStyle(el).opacity), `#${id}`).toBe("1");
    }
  });
});

test("structured data", async ({ page }) => {
  await page.goto("/");
  const json = await page.locator('script[type="application/ld+json"]').textContent();
  const data = JSON.parse(json ?? "{}");
  expect(data["@type"]).toBe("Person");
  expect(data.jobTitle).toBe("Lecturer");
  expect(data.sameAs).toEqual([expect.stringContaining("linkedin.com")]);
});

test("social meta is absolute", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https:\/\/farisdanial\.space\//);
  await expect(page).toHaveTitle("Mohamad Faris Danial | Computer Hardware, IT Support & Teaching");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://farisdanial.space/");
});

test("sitemap and robots served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("sitemap-index.xml");
  const sitemap = await request.get("/sitemap-index.xml");
  expect(sitemap.status()).toBe(200);
});

test("project case studies are no longer published", async ({ request }) => {
  for (const path of ["/projects/assetflow", "/projects/melodia"]) {
    expect((await request.get(path)).status()).toBe(404);
  }
});
