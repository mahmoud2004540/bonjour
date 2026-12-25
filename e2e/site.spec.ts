import { expect, test, type Page } from "@playwright/test";
import { signedIn } from "./helpers";
import { ALL_SECTIONS } from "../src/components/layout/sections";

const LOCALES = [
  { code: "en", dir: "ltr" },
  { code: "fr", dir: "ltr" },
  { code: "ar", dir: "rtl" },
] as const;

/** Message namespaces; a rendered "namespace.key" means a missing translation. */
const RAW_KEY = /\b(nav|common|dashboard|path|exam|teacher|academic|profile|settings|speech|listening|vocabulary|placement|onboarding)\.[a-zA-Z_]+/;

async function expectHealthyPage(page: Page, dir: string) {
  await expect(page.locator("html")).toHaveAttribute("dir", dir);
  await expect(page.locator("main")).toHaveCount(1);
  expect(await page.locator("body").innerText()).not.toMatch(RAW_KEY);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  expect(overflow, "no horizontal scroll").toBe(false);
}

for (const { code, dir } of LOCALES) {
  test(`${code}: landing renders in the right language and direction`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`${code}/`);
    await expect(page.locator("html")).toHaveAttribute("lang", code);
    await expectHealthyPage(page, dir);
    expect(errors).toEqual([]);
  });
}

test("keyboard: first Tab reaches a visible skip link", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard flow is checked on desktop");
  await page.goto("en/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  const outline = await skip.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe("none");
});

test("new learner: onboarding → placement → honest profile → dashboard", async ({ page }) => {
  await signedIn(page);
  await page.goto("en/onboarding/");
  await page.getByLabel("Name").fill("Sara");
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Placement" }).click();
  await expect(page).toHaveURL(/\/placement\/$/);

  // Answer every item: first option for choices, a sentence for open items.
  for (;;) {
    const box = page.getByRole("textbox");
    if (await box.count()) await box.fill("Je m'appelle Sara.");
    else await page.locator("main button[aria-pressed]").first().click();
    const finish = page.getByRole("button", { name: "Profile" });
    if (await finish.count()) {
      await finish.click();
      break;
    }
    await page.getByRole("button", { name: "Next" }).click();
  }

  await expect(page).toHaveURL(/\/profile\/$/);
  // Written answers are held for review and speaking is never claimed.
  await expect(page.getByText("needs review")).toBeVisible();
  await expect(page.getByText("Speaking is not assessed yet")).toBeVisible();
  await expect(page.getByText("not a certified CEFR level")).toBeVisible();

  await page.getByRole("link", { name: "Go to dashboard" }).click();
  await expect(page).toHaveURL(/\/dashboard\/$/);
  await expect(page.getByText("Goals demonstrated")).toBeVisible();
  await expectHealthyPage(page, "ltr");
});

test("a learner who finished placement cannot retake it", async ({ page }) => {
  await signedIn(page);
  await page.goto("en/onboarding/");
  await page.getByLabel("Name").fill("Sam");
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Placement" }).click();
  await page.getByRole("button", { name: "Skip — A1" }).click();
  await expect(page).toHaveURL(/\/dashboard\/$/);
  await page.goto("en/placement/");
  await expect(page).toHaveURL(/\/dashboard\/$/);
});

test("theme: choosing dark in Settings persists across pages", async ({ page }) => {
  await signedIn(page);
  await page.goto("fr/settings/");
  await page.getByRole("radio", { name: "Sombre" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("fr/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(10, 14, 24)");
  await page.goto("fr/settings/");
  await page.getByRole("radio", { name: "Comme l’appareil" }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", /.+/);
});

test("ar: dashboard is fully Arabic and right-to-left", async ({ page }) => {
  await signedIn(page);
  await page.goto("ar/onboarding/");
  await page.locator("#onb-name").fill("سارة");
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "متابعة" }).click();
  await page.getByRole("button", { name: "مبتدئ" }).click();
  await expect(page).toHaveURL(/\/ar\/dashboard\/$/);
  await expect(page.getByText("أهداف مُثبتة")).toBeVisible();
  await expectHealthyPage(page, "rtl");
});

test("every learner section is reachable from the dashboard", async ({ page }) => {
  await signedIn(page);
  await page.goto("en/onboarding/");
  await page.getByLabel("Name").fill("Lina");
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Beginner — start" }).click();
  await expect(page).toHaveURL(/\/dashboard\/$/);
  for (const { href } of ALL_SECTIONS) {
    await expect(page.locator(`main a[href="/bonjour/en${href}/"]`).first()).toBeVisible();
  }

  // An existing learner is never sent back through onboarding.
  await page.goto("en/achievements/");
  await expect(page.locator('header a[href*="onboarding"]')).toHaveCount(0);
  await page.goto("en/onboarding/");
  await expect(page).toHaveURL(/\/dashboard\/$/);
  await expect(page.getByText("Hello, Lina")).toBeVisible();
});

test("phone: the tab bar moves between the main sections", async ({ page, isMobile }) => {
  test.skip(!isMobile, "tab bar is for phones");
  await signedIn(page);
  await page.goto("ar/onboarding/");
  await page.locator("#onb-name").fill("سارة");
  for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "متابعة" }).click();
  await page.getByRole("button", { name: "مبتدئ" }).click();
  const tabs = page.getByRole("navigation", { name: "الأقسام الرئيسية" });
  await tabs.getByRole("link", { name: "مسار الدروس" }).click();
  await expect(page).toHaveURL(/\/ar\/path\/$/);
  await expect(tabs.getByRole("link", { name: "مسار الدروس" })).toHaveAttribute("aria-current", "page");
});

test("an unknown address shows a translated 404 page", async ({ page }) => {
  await page.goto("ar/not-a-page/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("الصفحة مش موجودة");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test.describe("start page language", () => {
  test.use({ locale: "ar-EG" });
  test("follows the browser language, then the visitor's choice", async ({ page }) => {
    await page.goto("");
    await expect(page).toHaveURL(/\/bonjour\/ar\//);
    await page.evaluate(() => localStorage.setItem("bonjour_locale", "fr"));
    await page.goto("");
    await expect(page).toHaveURL(/\/bonjour\/fr\//);
  });
});
