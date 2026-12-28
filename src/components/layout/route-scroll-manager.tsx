"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function normalizePath(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
}

/**
 * Route scroll manager. Next's App Router keeps the previous scroll position
 * when it considers the next page already visible in the viewport, so some
 * navigations (notably a streamed 404 shorter than the current offset) can
 * land mid-page or at the bottom. Every forward pathname change now lands at
 * the top before paint; Back/Forward keeps Next's scroll restoration, and
 * hash targets are left to the browser.
 *
 * It also turns a plain click on a link that targets the current pathname
 * (header brand/nav/CTA, mobile menu, footer) into a return to the top: Next's
 * <Link> treats the same route as a no-op, so the capture listener prevents
 * the default and lets Link's own onClick (menu close etc.) still run.
 */
export function RouteScrollManager() {
  const pathname = usePathname();
  const currentPathnameRef = useRef(pathname);
  const popTargetRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    const onSameRouteClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.search || url.hash) return;
      if (normalizePath(url.pathname) !== normalizePath(window.location.pathname)) {
        return;
      }

      event.preventDefault();
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    };

    document.addEventListener("click", onSameRouteClick, true);
    return () => document.removeEventListener("click", onSameRouteClick, true);
  }, []);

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
