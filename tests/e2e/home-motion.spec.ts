import { expect, test } from "@playwright/test";
import { trackConsole } from "./helpers";

test.use({ reducedMotion: "no-preference" });

test("Home entrance settles into the hero without errors", async ({
  page,
}) => {
  test.setTimeout(60_000);
  const errors = trackConsole(page);
  await page.goto("/", { waitUntil: "domcontentloaded" });

  // The entrance gate clears when the first-visit timeline completes.
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-arrival",
    "pending",
    { timeout: 30_000 },
  );
  await expect(page.locator("[data-hero-wordmark]")).toBeVisible();
  await expect(page.locator("#belief-heading")).toBeVisible();
  await expect(page.locator('a[href="#selected-work"]')).toBeVisible();
  expect(errors).toEqual([]);
});
