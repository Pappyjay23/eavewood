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

/**
 * True when a trigger's `start: "top NN%"` line is already at or above the
 * viewport line. Deferred timelines use this before creating one-shot reveals
 * so a sudden jump past the trigger (End key, scrollbar drag, anchor) renders
 * the settled state instead of leaving content hidden.
 */
export function startPassed(
  trigger: Element | null,
  topViewportPercent: number,
): boolean {
  if (!trigger) return false;
  return (
    trigger.getBoundingClientRect().top <=
    window.innerHeight * (topViewportPercent / 100)
  );
}

export { gsap, ScrollTrigger };
