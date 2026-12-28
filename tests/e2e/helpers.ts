import { expect, type Page } from "@playwright/test";

/** Collect uncaught errors and console errors for a page. */
export function trackConsole(page: Page) {
  const issues: string[] = [];
  page.on("pageerror", (error) => issues.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") issues.push(`console: ${message.text()}`);
  });
  return issues;
}

export async function waitForHydration(page: Page, selector: string) {
  await page.waitForFunction(
    (target) => {
      const el = document.querySelector(target);
      return (
        !!el &&
        Object.keys(el).some((key) => key.startsWith("__reactFiber$"))
      );
    },
    selector,
  );
}

export async function expectNoOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow, "page has horizontal overflow").toBeLessThanOrEqual(1);
}
