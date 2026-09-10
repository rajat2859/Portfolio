import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";
import { PROJECTS } from "../src/data/portfolioData";

const widths = [320, 360, 390, 639, 640, 767, 768, 1023, 1024, 1279, 1280, 1440, 1920, 2560];

for (const width of widths) {
  test(`responsive layout at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".hero-copy")).toHaveCSS("opacity", "1");
    await expect(page.locator(width < 1024 ? ".mobile-header" : ".desktop-sidebar")).toBeVisible();
    await expect(page.locator(width < 1024 ? ".desktop-sidebar" : ".mobile-header")).toBeHidden();
    for (const image of await page.locator(".project-preview img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    await page.getByRole("button", { name: "View Technical Details" }).first().click();
    const overflow = await page.evaluate(() => [...document.querySelectorAll("body *")].filter((element) => {
      const bounds = element.getBoundingClientRect();
      return bounds.width > 0 && bounds.height > 0 && getComputedStyle(element).visibility !== "hidden" &&
        (bounds.left < -1 || bounds.right > innerWidth + 1);
    }).map((element) => element.tagName + "." + element.className));
    expect(overflow).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if ([320, 768, 1024, 1440].includes(width)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: testInfo.outputPath(`responsive-${width}.png`), fullPage: true });
    }
  });
}

for (const width of [320, 768, 1440]) {
  test(`automated accessibility at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".hero-copy")).toHaveCSS("opacity", "1");
    if (width < 1024) await page.getByRole("button", { name: "Toggle navigation menu" }).click();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test("every filter, anchor, and contact destination is usable", async ({ page }) => {
  await page.goto("/");
  const invalidLinks = await page.locator("a").evaluateAll((links) => links.flatMap((link) => {
    const href = link.getAttribute("href");
    if (!href || href === "#" || /^javascript:/i.test(href)) return [href];
    if (href.startsWith("#") && !document.getElementById(href.slice(1))) return [href];
    return [];
  }));
  expect(invalidLinks).toEqual([]);
  const filters = page.getByRole("group", { name: "Filter projects by technology" });
  for (const filter of await filters.getByRole("button").all()) {
    const name = await filter.innerText();
    await filter.click();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".project-card h3")).toHaveText(
      PROJECTS.filter((project) => name === "All" || project.tags.includes(name))
        .map((project) => project.title.split(" - ")[0]),
    );
  }
  await expect(page.getByRole("link", { name: "WhatsApp", exact: true })).toHaveAttribute("href", /^https:\/\/wa\.me\/\d+$/);
  await expect(page.getByRole("link", { name: "Call", exact: true })).toHaveAttribute("href", /^tel:\+\d+$/);
  await expect(page.getByRole("link", { name: /Open Gmail/ })).toHaveAttribute("href", /^https:\/\/mail\.google\.com\/mail\/\?view=cm/);
});

test("image and clipboard failures keep working alternatives", async ({ page }) => {
  await page.route("**/projects/*.png", (route) => route.abort());
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async () => { throw new Error("Clipboard permission denied"); } },
    });
  });
  await page.goto("/");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  for (const preview of await page.locator(".project-preview").all()) await preview.scrollIntoViewIfNeeded();
  await expect(page.locator(".preview-fallback")).toHaveCount(PROJECTS.length);
  await expect(page.getByRole("link", { name: /Preview Top Grade Movers/ })).toHaveAttribute("href", PROJECTS[0].liveUrl);
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toContainText("Please select and copy it manually");
  await expect(page.getByRole("link", { name: "Send an email" })).toHaveAttribute("href", /^mailto:/);
  await page.getByRole("button", { name: "Copy phone number" }).click();
  await expect(page.getByRole("status")).toContainText("Could not copy phone number");
});

test("content and direct contact links remain visible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3100/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".hero-copy")).toHaveCSS("opacity", "1");
  await expect(page.getByRole("link", { name: "Send an email" })).toHaveAttribute("href", /^mailto:/);
  await expect(page.locator(".project-card")).toHaveCount(PROJECTS.length);
  await context.close();
});

test("keyboard skip link and menu survive resizing and landscape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  const menu = page.getByRole("button", { name: "Toggle navigation menu" });
  await menu.click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
  await page.setViewportSize({ width: 844, height: 390 });
  await menu.click();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "05 Contact" }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(844);
});
