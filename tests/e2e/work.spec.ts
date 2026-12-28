import { expect, test } from "@playwright/test";
import { expectNoOverflow, trackConsole, waitForHydration } from "./helpers";

test("register scroll and keyboard focus sync the preview plate", async ({
  page,
}) => {
  const errors = trackConsole(page);
  await page.goto("/work", { waitUntil: "domcontentloaded" });

  const rows = page.locator("[data-work-row]");
  await expect(rows).toHaveCount(7);
  await expect(page.locator("[data-work-row][data-active]")).toHaveAttribute(
    "data-work-row",
    "northlight-hall",
  );
  await waitForHydration(page, "[data-work-row]");

  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await expect(page.locator("[data-work-row][data-active]")).toHaveAttribute(
    "data-work-row",
    "tidecliff-house",
  );
  await expect(
    page.locator('[data-work-preview="tidecliff-house"]'),
  ).toHaveCSS("opacity", "1");

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('[data-work-row="cove-house"]').focus();
  await expect(page.locator("[data-work-row][data-active]")).toHaveAttribute(
    "data-work-row",
    "cove-house",
  );
  await expect(
    page.locator('[data-work-preview="cove-house"]'),
  ).toHaveCSS("opacity", "1");
  expect(errors).toEqual([]);
});

test.describe("compact layout", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("register shows inline plates without the preview rail", async ({
    page,
  }) => {
    const errors = trackConsole(page);
    await page.goto("/work", { waitUntil: "domcontentloaded" });

    await expect(page.locator('aside[aria-hidden="true"]')).toBeHidden();
    await expect(
      page.locator('[data-work-row="northlight-hall"] img').first(),
    ).toBeVisible();
    await expectNoOverflow(page);
    expect(errors).toEqual([]);
  });
});
