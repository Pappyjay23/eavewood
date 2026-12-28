/**
 * Header register override events (set/cleared by pinned chapter timelines).
 * Kept separate from `@/lib/motion` so the site header never pulls GSAP into
 * routes that do not animate with it.
 */
export const SKIN_EVENT = "ew-skin-override";

export function emitSkinOverride(value: "night" | "daylight" | null) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(SKIN_EVENT, { detail: value }));
}
