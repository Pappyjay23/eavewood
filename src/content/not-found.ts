/**
 * 404 — Sheet not found. Typed local copy (draft 26 Dec 2026, awaiting user
 * sign-off). Night register, in-universe; no jokes, no exclamation marks.
 */

export const notFoundContent = {
  index: "404",
  label: "Sheet not found",
  heading: {
    before: "This page isn’t on the ",
    accent: "drawing",
    after: ".",
  },
  body: "The address may have moved, or the sheet was never issued. Return to the entrance, or browse the index.",
  cta: { label: "Return to the entrance", href: "/" },
  plate: {
    register: "Drawing register",
    sheet: "Sheet 404",
    caption: "Sheet — not issued",
    mark: "Eavewood",
  },
} as const;
