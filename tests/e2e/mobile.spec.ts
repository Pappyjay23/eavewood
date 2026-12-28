import { expect, test } from "@playwright/test";
import { expectNoOverflow, trackConsole, waitForHydration } from "./helpers";

test.describe("mobile", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("menu opens, navigates and closes", async ({ page }) => {
    const errors = trackConsole(page);
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const trigger = page.locator('[data-hdr="menu"]');
    const menu = page.locator("#site-menu");
    await waitForHydration(page, '[data-hdr="menu"]');
    await trigger.click();
    await expect(menu).toHaveAttribute("aria-hidden", "false");
    await expect(menu.locator('nav a[href="/studio"]')).toBeVisible();

    await menu.locator('nav a[href="/contact"]').click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator("#contact-heading")).toContainText(
      "Tell us about the place.",
    );
    await expect(page.locator('#site-menu[aria-hidden="false"]')).toHaveCount(
      0,
    );
    await expectNoOverflow(page);
    expect(errors).toEqual([]);
  });

  test("Escape closes the menu and restores focus to the trigger", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const trigger = page.locator('[data-hdr="menu"]');
    const menu = page.locator("#site-menu");
    await waitForHydration(page, '[data-hdr="menu"]');

    await trigger.click();
    await expect(menu).toHaveAttribute("aria-hidden", "false");
    await page.keyboard.press("Escape");
    await expect(menu).toHaveAttribute("aria-hidden", "true");
    await expect(trigger).toBeFocused();
  });
});
