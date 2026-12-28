import type { MetadataRoute } from "next";
import { workProjects } from "@/content/work";
import { absoluteUrl } from "@/lib/seo";

const LAST_MODIFIED = new Date("2026-12-28T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/work",
    ...workProjects.map((project) => `/work/${project.slug}`),
    "/studio",
    "/contact",
  ];

  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: LAST_MODIFIED,
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : path === "/work" ? 0.8 : 0.7,
  }));
}
