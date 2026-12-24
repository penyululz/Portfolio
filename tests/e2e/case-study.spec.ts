import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { SITE } from "../../src/site.config";

const PATH = "/projects/assetflow/";

test("the project card opens the AssetFlow case study", async ({ page }) => {
  await page.goto("/#projects");
  await page.locator("#projects").getByRole("link", { name: "Read the case study" }).click();
  await expect(page).toHaveURL(/\/projects\/assetflow\/$/);
  await expect(page.locator("h1")).toHaveText("AssetFlow");
  await expect(page).toHaveTitle("AssetFlow case study | Mohamad Faris Danial");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${SITE.url}${PATH}`);
});

test("links go to the website and the Community source only", async ({ page }) => {
  await page.goto(PATH);
  const hrefs = await page.locator('main a[href^="http"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  );
  expect([...new Set(hrefs)].sort()).toEqual([
    "https://github.com/penyululz/AssetFlow",
    "https://penyululz.github.io",
  ]);
});

test("Professional is shown as coming soon, not available", async ({ page }) => {
  await page.goto(PATH);
  const professional = page.locator('[data-edition="Professional"]');
  await expect(professional).toContainText("Coming soon");
  await expect(professional.locator("a")).toHaveCount(0);
  await expect(page.locator('[data-edition="Community"]')).toContainText("Released");
});

test("no unfilled placeholder is published", async ({ page }) => {
  await page.goto(PATH);
  expect(await page.locator("main").innerText()).not.toMatch(/[[\]]/);
});

test("navbar on the case study returns to home sections", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "desktop nav only");
  await page.goto(PATH);
  await page.locator('header nav[aria-label="Primary"]').getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator("#projects")).toBeInViewport();
});

for (const textScale of [1, 1.3]) {
  test(`case study fits a 360px screen at ${textScale * 100}% text`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "phone viewport only");
    await page.addInitScript(
      (scale) =>
        localStorage.setItem(
          "portfolio-accessibility-settings",
          JSON.stringify({ textScale: scale, readableFont: scale > 1 }),
        ),
      textScale,
    );
    await page.goto(PATH);
    const wide = await page.locator("main *").evaluateAll((nodes) =>
      nodes
        .filter((node) => node.getBoundingClientRect().right > window.innerWidth + 1)
        .map((node) => `${node.tagName}: ${node.textContent?.trim().slice(0, 40)}`),
    );
    expect(wide).toEqual([]);
  });
}

for (const colorScheme of ["light", "dark"] as const) {
  test(`no serious axe violations on the case study (${colorScheme})`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "desktop only");
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto(PATH);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    const serious = results.violations
      .filter((v) => v.impact === "serious" || v.impact === "critical")
      .map((v) => ({ id: v.id, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
    expect(serious).toEqual([]);
  });
}
