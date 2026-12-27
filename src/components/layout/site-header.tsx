"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ActionPill } from "@/components/ui/action-pill";
import { Masthead } from "@/components/ui/masthead";
import { liveRoutes, primaryCta, primaryNav } from "@/content/site";
import { RAIL } from "@/lib/layout";
import { SKIN_EVENT } from "@/lib/motion";
import { MobileMenu } from "./mobile-menu";

type Skin = "night" | "daylight";

/**
 * Fixed header. Night glass over the night chapters, daylight wash over the
 * work and method chapters — the skin swaps instantly at the section seams
 * (docs/MOTION.md). A pinned timeline can override the skin mid-pin via the
 * `ew-skin-override` event. Below lg the desktop nav and CTA give way to a
 * Menu trigger that opens the full-screen Night editorial menu; the header is
 * forced to Night while the menu is open. Content sits on the shared 1200px
 * rail (src/lib/layout.ts).
 */
export function SiteHeader() {
  const [skin, setSkin] = useState<Skin>("night");
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const prevMenuOpenRef = useRef(false);

  // Hero-less routes (e.g. 404) have no motion controller to release the SSR
  // arrival gate; clear it here so no pending state lingers.
  useEffect(() => {
    if (document.querySelector("[data-hero-scene]")) return;
    const root = document.documentElement;
    const win = window as Window & { __ewGateTimer?: number };
    if (win.__ewGateTimer) {
      window.clearTimeout(win.__ewGateTimer);
      win.__ewGateTimer = undefined;
    }
    root.removeAttribute("data-arrival");
    root.removeAttribute("data-entrance");
  }, []);

  useEffect(() => {
    let override: Skin | null = null;
    let frame = 0;

    const computeBase = (): Skin => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-skin]"),
      );
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 36 && rect.bottom > 36) {
          return el.dataset.skin === "daylight" ? "daylight" : "night";
        }
      }
      return "night";
    };

    const update = () => {
      const next = override ?? computeBase();
      setSkin((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    const onOverride = (event: Event) => {
      override = (event as CustomEvent<Skin | null>).detail ?? null;
      update();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener(SKIN_EVENT, onOverride);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener(SKIN_EVENT, onOverride);
    };
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Return focus to the trigger when the menu closes.
  useEffect(() => {
    if (!menuOpen && prevMenuOpenRef.current) {
      triggerRef.current?.focus({ preventScroll: true });
    }
    prevMenuOpenRef.current = menuOpen;
  }, [menuOpen]);

  const daylight = skin === "daylight" && !menuOpen;

  return (
    <>
      <header
        id="site-header"
        data-register={menuOpen ? "night" : skin}
        data-hero-header
        style={{ viewTransitionName: "site-header" }}
        className={`fixed inset-x-0 top-0 z-40 h-14 border-b border-hairline backdrop-blur-md lg:h-16 ${
          daylight ? "bg-daylight-wash" : "bg-(--color-black-72)"
        }`}
      >
        <div className={`${RAIL} flex h-full items-center justify-between gap-4`}>
          <Link
            href="/"
            aria-label="Eavewood — home"
            data-hdr="brand"
            onClick={menuOpen ? closeMenu : undefined}
            className="inline-flex items-center gap-2.5 text-strong"
          >
            <Masthead className="block h-4 w-auto lg:h-4.5" />
            <span
              aria-hidden="true"
              className="block h-1.25 w-1.25 rounded-full bg-accent-solid animate-dot-heartbeat motion-reduce:animate-none"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={liveRoutes.has(item.href)}
                data-hdr="nav"
                className="font-sans text-[12px] leading-4 font-medium tracking-[0.14em] uppercase text-ui hover:text-accent-solid focus-visible:text-accent-solid"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span data-hdr="cta" className="hidden lg:inline-flex">
              <ActionPill
                href={primaryCta.href}
                variant="header"
                withArrow={false}
                prefetch={liveRoutes.has(primaryCta.href)}
              >
                {primaryCta.label}
              </ActionPill>
            </span>
            <button
              ref={triggerRef}
              type="button"
              data-hdr="menu"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="-mr-1 inline-flex h-11 items-center gap-2.5 rounded-full px-1 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-strong uppercase lg:hidden"
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-4.5">
                <span
                  className={`absolute top-0.75 left-0 block h-px w-full bg-current transition-transform duration-200 ease-out motion-reduce:transition-none ${
                    menuOpen ? "translate-y-[2.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0.75 left-0 block h-px w-full bg-current transition-transform duration-200 ease-out motion-reduce:transition-none ${
                    menuOpen ? "translate-y-[-2.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
