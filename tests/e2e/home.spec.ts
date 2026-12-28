import { expect, test } from "@playwright/test";
import { trackConsole, waitForHydration } from "./helpers";

test("Selected Work preview opens, steps and restores focus", async ({
  page,
}) => {
  const errors = trackConsole(page);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForHydration(page, '[data-work-card="northlight-hall"]');

  const trigger = page.locator('[data-work-card="northlight-hall"]').first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page.locator("#work-preview-title")).toContainText(
    "Northlight Hall",
  );
  await expect(
    page.locator('[data-preview-project-link="northlight-hall"]'),
  ).toHaveAttribute("href", "/work/northlight-hall");

  await page.getByRole("button", { name: "Next project" }).click();
  await expect(page.locator("#work-preview-title")).toContainText(
    "Solstice Hall",
  );

  await page.getByRole("button", { name: "Previous project" }).click();
  await expect(page.locator("#work-preview-title")).toContainText(
    "Northlight Hall",
  );

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  expect(errors).toEqual([]);
});
