export const siteConfig = {
  name: "Eavewood",
  wordmark: "EAVEWOOD",
  descriptor: "Studio",
  title: "Eavewood Studio — Architecture",
  titleTemplate: "%s — Eavewood Studio",
  description:
    "Eavewood is an international architecture studio making monumental, iconic buildings with exacting craft and human warmth.",
  // Placeholder origin. Domain decision is deferred (OG card carries no URL).
  // Revisit before public deploy (see docs/PROJECT.md -> Open questions).
  url: "https://eavewood.com",
  ogImage: {
    path: "/og-card-1200x630.jpg",
    width: 1200,
    height: 630,
    alt: "Eavewood — contemporary lakeside house at night reflected in still dark water.",
  },
} as const;
