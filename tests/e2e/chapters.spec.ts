import { expect, test } from "@playwright/test";
import { trackConsole, waitForHydration } from "./helpers";

test("Reading annotations and the reduced-motion Warm hour", async ({
  page,
}) => {
  const errors = trackConsole(page);
  await page.goto("/work/northlight-hall", {
    waitUntil: "domcontentloaded",
  });

  const reading = page.locator("[data-project-reading]");
  await reading.scrollIntoViewIfNeeded();
  const controls = reading.locator("[data-annotation-control]");
  await expect(controls).toHaveCount(4);
  await expect(controls.nth(0)).toHaveAttribute("aria-pressed", "true");
  await waitForHydration(page, "[data-annotation-control]");

  await controls.nth(3).click();
  await expect(controls.nth(3)).toHaveAttribute("aria-pressed", "true");
  await expect(controls.nth(0)).toHaveAttribute("aria-pressed", "false");

  const warm = page.locator("[data-project-warm]");
  await warm.scrollIntoViewIfNeeded();
  const plates = warm.locator("[data-warm-plate]");
  await expect(plates).toHaveCount(2);
  for (let i = 0; i < 2; i++) {
    await expect(plates.nth(i)).toBeVisible();
    const box = await plates.nth(i).boundingBox();
    expect(box?.width ?? 0).toBeGreaterThan(0);
  }
  await expect(warm.locator("img")).toHaveCount(2);
  expect(errors).toEqual([]);
});
