"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Route scroll manager. Next's App Router keeps the previous scroll position
 * when it considers the next page already visible in the viewport, so some
 * navigations (notably a streamed 404 shorter than the current offset) can
 * land mid-page or at the bottom. Every forward pathname change now lands at
 * the top before paint; Back/Forward keeps Next's scroll restoration, and
 * hash targets are left to the browser.
 */
export function RouteScrollManager() {
  const pathname = usePathname();
  const currentPathnameRef = useRef(pathname);
  const popTargetRef = useRef<string | null>(null);

  // A popstate for a different pathname is browser Back/Forward; a same-path
  // popstate is a hash/query change and does not affect route scrolling.
  useLayoutEffect(() => {
    const onPopState = () => {
      const nextPath = window.location.pathname;
      if (nextPath !== currentPathnameRef.current) {
        popTargetRef.current = nextPath;
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useLayoutEffect(() => {
    const previous = currentPathnameRef.current;
    currentPathnameRef.current = pathname;
    if (previous === pathname) return;

    const fromPop = popTargetRef.current === pathname;
    popTargetRef.current = null;
    if (fromPop) return;
    if (window.location.hash) return;

    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
