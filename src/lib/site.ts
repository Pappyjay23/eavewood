/**
 * Site-wide identity and metadata defaults. The canonical origin resolves from
 * explicit configuration first, then Vercel's production URL, then the
 * in-universe studio domain — so previews and deployments get absolute URLs
 * without hard-coding a host.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const raw =
    explicit ||
    (vercel
      ? vercel.startsWith("http")
        ? vercel
        : `https://${vercel}`
      : "https://eavewood.com");
  return raw.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "Eavewood",
  wordmark: "EAVEWOOD",
  descriptor: "Studio",
  title: "Eavewood Studio — Architecture",
  titleTemplate: "%s — Eavewood Studio",
  description:
    "Eavewood is an international architecture studio making monumental, iconic buildings with exacting craft and human warmth.",
  url: resolveSiteUrl(),
  ogImage: {
    path: "/og-card-1200x630.jpg",
    width: 1200,
    height: 630,
    alt: "Eavewood — contemporary lakeside house at night reflected in still dark water.",
  },
} as const;
