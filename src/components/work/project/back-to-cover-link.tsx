"use client";

import type { MouseEvent } from "react";

/**
 * Quiet in-page anchor back to the Overture. Keeps the native href for no-JS
 * and modified clicks, but scrolls smoothly in motion-allowed sessions and
 * jumps instantly under reduced motion.
 */
export function BackToCoverLink() {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const target = document.getElementById("project-cover");
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const top = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <a
      href="#project-cover"
      onClick={onClick}
      className="group inline-flex items-center gap-1.5 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase underline decoration-hairline underline-offset-4 transition-colors duration-200 hover:text-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
    >
      See the final view
      <span
        aria-hidden="true"
        className="block text-accent-solid transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none"
      >
        ↑
      </span>
    </a>
  );
}
