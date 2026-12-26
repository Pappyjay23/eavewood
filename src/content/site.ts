/**
 * Site-wide content — typed local source (no CMS).
 * Final canon is approved in Stage 3; the footer email is an in-universe
 * placeholder until a real studio inbox exists (flagged on the page and in docs/ASSETS.md).
 */

export type NavLink = {
  label: string;
  href: string;
};

export const primaryNav: NavLink[] = [
  { label: "Work", href: "/work" },
  { label: "Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta = {
  label: "Start a conversation",
  href: "/contact",
} as const;

export const siteFooter = {
  tagline: "Buildings held in light, water and time.",
  descriptor: "International architecture studio",
  email: {
    label: "studio@eavewood.com",
    href: "mailto:studio@eavewood.com",
    note: "Placeholder address until the studio domain is confirmed.",
  },
  copyright: "© 2026 Eavewood Studio",
} as const;
