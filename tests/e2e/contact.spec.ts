import { expect, test } from "@playwright/test";
import { trackConsole, waitForHydration } from "./helpers";

test("mailto, copy-address feedback, clipboard and reset", async ({
  page,
}) => {
  const errors = trackConsole(page);
  await page.addInitScript(() => {
    const clipboard = {
      writeText: async (text: string) => {
        (window as Window & { __copied?: string }).__copied = text;
      },
    };
    try {
      Object.defineProperty(Navigator.prototype, "clipboard", {
        configurable: true,
        get: () => clipboard,
      });
    } catch {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: clipboard,
      });
    }
  });

  await page.goto("/contact", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#contact-heading")).toContainText(
    "Tell us about the place.",
  );
  await expect(
    page.locator('main a[href="mailto:studio@eavewood.com"]').first(),
  ).toBeVisible();
  await expect(page.locator("form")).toHaveCount(0);

  const button = page.locator("main button");
  await expect(button).toHaveText(/Copy address/i);
  await waitForHydration(page, "main button");
  await button.click();
  await expect(button).toHaveText(/Copied/i);
  await expect(page.locator("#copy-address-note")).toHaveText(
    "Address copied to your clipboard.",
  );
  expect(
    await page.evaluate(
      () => (window as Window & { __copied?: string }).__copied,
    ),
  ).toBe("studio@eavewood.com");

  await expect(button).toHaveText(/Copy address/i, { timeout: 5_000 });
  await expect(page.locator("#copy-address-note")).toHaveText(
    "Copies the studio address.",
  );
  expect(errors).toEqual([]);
});

test("copy failure announces the fallback and keeps the mailto link", async ({
  page,
}) => {
  await page.addInitScript(() => {
    try {
      Object.defineProperty(Navigator.prototype, "clipboard", {
        configurable: true,
        get: () => ({
          writeText: async () => {
            throw new Error("blocked");
          },
        }),
      });
    } catch {
      // Leave the native clipboard in place; the command override below still fails.
    }
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: () => false,
    });
  });

  await page.goto("/contact", { waitUntil: "domcontentloaded" });
  await waitForHydration(page, "main button");
  await page.locator("main button").click();
  await expect(page.locator("main button")).toHaveText(/Copy address/i);
  await expect(page.locator("#copy-address-note")).toHaveText(
    "Copy failed — select the address above.",
  );
  await expect(
    page.locator('main a[href="mailto:studio@eavewood.com"]').first(),
  ).toBeVisible();
});
