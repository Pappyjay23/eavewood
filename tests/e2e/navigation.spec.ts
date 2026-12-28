import { expect, test } from "@playwright/test";
import { trackConsole, waitForHydration } from "./helpers";

test("active-route header and footer links return to the top", async ({
  page,
}) => {
  const errors = trackConsole(page);
  await page.goto("/work", { waitUntil: "domcontentloaded" });
  await waitForHydration(page, '[data-hdr="brand"]');

  const scrollY = () => page.evaluate(() => Math.round(window.scrollY));

  await page.evaluate(() => window.scrollTo(0, 600));
  await expect.poll(scrollY).toBeGreaterThan(500);
  await page.locator("#site-header nav a", { hasText: "Work" }).click();
  await expect.poll(scrollY).toBe(0);

  await page.evaluate(() => window.scrollTo(0, 600));
  await expect.poll(scrollY).toBeGreaterThan(500);
  await page
    .locator('footer nav[aria-label="Footer"] a', { hasText: "Work" })
    .click();
  await expect.poll(scrollY).toBe(0);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 500));
  await expect.poll(scrollY).toBeGreaterThan(400);
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#site-menu")).toHaveAttribute(
    "aria-hidden",
    "false",
  );
  await page.locator("#site-menu [data-menu-item]", { hasText: "Work" }).click();
  await expect(page.locator("#site-menu")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expect.poll(scrollY).toBe(0);
  expect(errors).toEqual([]);
});
