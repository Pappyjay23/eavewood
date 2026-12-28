import type { Metadata } from "next";
import { siteConfig } from "./site";

/** Absolute URL for a root-relative path. */
export function absoluteUrl(path: string) {
  const base = siteConfig.url.replace(/\/+$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

/**
 * Per-route metadata: title + description, canonical URL, and matching
 * Open Graph / Twitter fields so shared links reflect the page rather than
 * repeating the site-wide card copy.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = siteConfig.titleTemplate.replace("%s", title);
  const image = {
    url: siteConfig.ogImage.path,
    width: siteConfig.ogImage.width,
    height: siteConfig.ogImage.height,
    alt: siteConfig.ogImage.alt,
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en",
      url,
      siteName: `${siteConfig.name} ${siteConfig.descriptor}`,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
