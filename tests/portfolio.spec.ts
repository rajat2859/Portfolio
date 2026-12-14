import { test, expect } from "@playwright/test";
import { PROJECTS } from "../src/data/portfolioData";

test("serves portfolio content, metadata, and assets before hydration", async ({ request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain("<title>Rajat Verma — Full Stack Developer</title>");
  expect(html).toContain('property="og:title"');
  expect(html).toContain('name="description"');
  expect(html).toContain('name="theme-color" content="#fcfcfa"');
  expect(html).toContain("Design-minded.");
  expect(html).toContain('id="experience"');
  expect(html).toContain('id="contact"');
  for (const asset of ["/favicon.svg", "/projects/top-grade-movers.png", "/projects/motion-gt-rx.png", "/projects/new-look-beauty-point.png", "/projects/shubham-threads.png", "/projects/shubham-threads-concept.png"]) {
    expect((await request.get(asset)).status()).toBe(200);
  }
  expect((await request.get("/missing-page")).status()).toBe(404);
});

test("hydrates filters, details, and contact controls without browser errors", async ({ page, context }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".project-card")).toHaveCount(PROJECTS.length);
  const filters = page.getByRole("group", { name: "Filter projects by technology" });
  await filters.getByRole("button", { name: "WordPress", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(1);
  await filters.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(PROJECTS.length);
  await page.getByRole("button", { name: "View Technical Details" }).first().click();
  await expect(page.locator(".project-details").first()).toBeVisible();
  await page.getByRole("button", { name: "Hide Technical Details" }).click();
  await expect(page.locator(".project-details").first()).toBeHidden();
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toHaveText("Email address copied to clipboard.");
  const email = await page.locator(".contact-email .contact-value").innerText();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(email);
  await expect(page.getByRole("link", { name: "Send an email" })).toHaveAttribute("href", /^mailto:/);
  expect(errors).toEqual([]);
});

test("keeps mobile navigation and direct section links working", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#skills");
  await expect.poll(() => page.locator("#skills").evaluate((element) => Math.abs(element.getBoundingClientRect().top - 80))).toBeLessThan(5);
  const menu = page.getByRole("button", { name: "Toggle navigation menu" });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "01 Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
