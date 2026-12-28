/**
 * Site-wide content — typed local source (no CMS).
 * Final canon is approved in Stage 3; studio@eavewood.com is the in-universe
 * studio address (domain registration/forwarding is tracked internally in
 * docs/ASSETS.md for pre-launch).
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

/**
 * Routes that exist today. Queued nav destinations (Contact) opt out of
 * prefetching until they ship so links never request a 404 in the background.
 */
export const liveRoutes: ReadonlySet<string> = new Set([
  "/",
  "/work",
  "/studio",
]);

export const siteFooter = {
  tagline: "Buildings held in light, water and time.",
  descriptor: "International architecture studio",
  email: {
    label: "studio@eavewood.com",
    href: "mailto:studio@eavewood.com",
  },
  copyright: "© 2026 Eavewood Studio",
} as const;
