"use client";

import { useEffect, useState, type RefObject } from "react";

/** One viewport of lead time on either side of the viewport. */
const ROOT_MARGIN = "100% 0px 100% 0px";

/**
 * Flips to true once `ref` comes within one viewport of the visible area.
 * Below-the-fold sections use this to defer their GSAP/ScrollTrigger setup
 * until they approach view, keeping initial load off the main thread while
 * still initialising before any reveal or pin is seen.
 */
export function useNearViewport(ref: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setNear(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setNear(true);
      },
      { rootMargin: ROOT_MARGIN },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [near, ref]);

  return near;
}
