"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** Home choreography constants — see docs/MOTION.md */
export const SCRUB = 0.8;
export const EASE_OUT = "power3.out";
export const EASE_SETTLE = "power2.out";

export const DESKTOP_MOTION =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
export const MOBILE_MOTION =
  "(max-width: 1023px) and (prefers-reduced-motion: no-preference)";

/** Header register override events (set/cleared by pinned chapter timelines). */
export const SKIN_EVENT = "ew-skin-override";

export function emitSkinOverride(value: "night" | "daylight" | null) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(SKIN_EVENT, { detail: value }));
}

export { gsap, ScrollTrigger };
