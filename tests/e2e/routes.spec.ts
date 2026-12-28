import { expect, test } from "@playwright/test";
import { expectNoOverflow, trackConsole } from "./helpers";

const ROUTES = [
  {
    path: "/",
    title: "Eavewood Studio — Architecture",
    heading: /Monumental buildings/,
  },
  {
    path: "/work",
    title: "Selected Work — Eavewood Studio",
    heading: /Work, in full light/,
  },
  {
    path: "/work/northlight-hall",
    title: "Northlight Hall — Eavewood Studio",
    heading: /Northlight/,
  },
  {
    path: "/work/solstice-hall",
    title: "Solstice Hall — Eavewood Studio",
    heading: /Solstice/,
  },
  {
    path: "/work/ashgrove-retreat",
    title: "Ashgrove Retreat — Eavewood Studio",
    heading: /Ashgrove/,
  },
  {
    path: "/work/highwater-tower",
    title: "Highwater Tower — Eavewood Studio",
    heading: /Highwater/,
  },
  {
    path: "/work/cove-house",
    title: "Cove House — Eavewood Studio",
    heading: /Cove/,
  },
  {
    path: "/work/windward-tower",
    title: "Windward Tower — Eavewood Studio",
    heading: /Windward/,
  },
  {
    path: "/work/tidecliff-house",
    title: "Tidecliff House — Eavewood Studio",
    heading: /Tidecliff/,
  },
  {
    path: "/studio",
    title: "Studio — Eavewood Studio",
    heading: /A small studio with a/,
  },
  {
    path: "/contact",
    title: "Contact — Eavewood Studio",
    heading: /Tell us about the/,
  },
];

test("all public routes render with expected headings and no console errors", async ({
  page,
}) => {
  test.setTimeout(150_000);
  const errors = trackConsole(page);

  for (const route of ROUTES) {
    const response = await page.goto(route.path, {
      waitUntil: "domcontentloaded",
    });
    expect(response?.status(), route.path).toBe(200);
    await expect(page).toHaveTitle(route.title);
    await expect(page.locator("h1")).toContainText(route.heading);
    await expect(page.locator("main")).toBeVisible();
    await expectNoOverflow(page);
  }

  expect(errors).toEqual([]);
});

test("unknown address renders the custom 404", async ({ page }) => {
  const response = await page.goto("/missing-sheet", {
    waitUntil: "domcontentloaded",
  });
  expect(response?.status()).toBe(404);
  await expect(page.locator("#not-found-heading")).toContainText(
    "This page isn’t on the",
  );
  await expect(page.locator('main a[href="/work"]')).toBeVisible();
  await expectNoOverflow(page);
});

test("canonical, Open Graph, sitemap and robots metadata", async ({
  page,
  request,
}) => {
  await page.goto("/work/northlight-hall", { waitUntil: "domcontentloaded" });

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/work\/northlight-hall$/,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    /Northlight Hall/,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    /\/work\/northlight-hall$/,
  );
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
    "content",
    /Northlight Hall/,
  );

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const path of [
    "/work/northlight-hall",
    "/work/tidecliff-house",
    "/studio",
    "/contact",
  ]) {
    expect(xml).toContain(path);
  }

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap:");
});
