import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("teaching lists both lecturer roles", async ({ page }) => {
  const teaching = page.locator("#teaching");
  const contract = teaching.locator("[data-teaching-role]", { hasText: "Contract Lecturer" });
  const contractDates = contract.getByText("Jul 2026 – Jun 2027", { exact: true });
  await expect(contractDates).toBeVisible();
  await expect(contractDates).toHaveAttribute("title", "Contract ends 30 Jun 2027");
  await expect(contract).toContainText("Teach Level 3 IT");
  await expect(contract).toContainText("practical assessments for Level 3 IT and Level 4 Cybersecurity");
  await expect(contract).toContainText("Track lab equipment and faults");
  await expect(contract).toContainText("Grade student work.");
  await expect(contract).toContainText("Windows and Linux practice environments for a proposed cybersecurity lab");
  const partTime = teaching.locator("[data-teaching-role]", { hasText: "Part-Time Lecturer" });
  await expect(partTime).toContainText("Jan 2024 – Dec 2025");
  await expect(teaching.locator("[data-teaching-role] img")).toHaveCount(2);
  const contractBullets = await contract.locator("ul li").allTextContents();
  const partTimeBullets = await partTime.locator("ul li").allTextContents();
  expect(contractBullets.length).toBeGreaterThan(0);
  expect(partTimeBullets.length).toBeGreaterThan(0);
  expect(contractBullets.some((bullet) => partTimeBullets.includes(bullet))).toBe(false);
});

test("relevant credentials are listed newest first", async ({ page }) => {
  const cards = page.locator("#credentials [data-credential]");
  await expect(cards).toHaveCount(6);
  await expect(page.locator("[data-credential]")).toHaveCount(6);
  await expect(cards.locator("svg")).toHaveCount(6);
  await expect(cards.locator("img")).toHaveCount(0);
  await expect(cards.first().locator("h3")).toHaveText("Cultivating Integrity in the Workplace");
  await expect(cards.first()).toContainText("HRD Corp e-LATiH");
  await expect(cards.first().locator("time")).toHaveText("20 Aug 2026");
  await expect(cards.last().locator("h3")).toHaveText("Kursus Induksi Personel Pentauliahan PP-PPD-PPB");
});

test("date range format", async ({ page }) => {
  const jpk = page.locator("#credentials [data-credential]", { hasText: "PP-PPD-PPB" });
  await expect(jpk).toContainText("11–12 Jul 2026");
  await expect(jpk.getByText("PP-PPD-PPB", { exact: true })).toHaveCSS("white-space", "nowrap");
  const tm002 = page.locator("#credentials [data-credential]", { hasText: "TM002" });
  await expect(tm002).toContainText("13–17 Jul 2026");
});

test("education lists four items, MSU current", async ({ page }) => {
  const items = page.locator("#credentials [data-education] li");
  await expect(items).toHaveCount(4);
  await expect(items.first()).toContainText("Management & Science University (MSU)");
  await expect(items.last()).toContainText("2020 examination");
});

test("no certificate files are linked", async ({ page }) => {
  const pdfLinks = await page.locator('a[href$=".pdf"]').evaluateAll((els) =>
    els.map((el) => el.getAttribute("href")),
  );
  expect(pdfLinks.every((href) => href === "/resume.pdf")).toBe(true);
});
