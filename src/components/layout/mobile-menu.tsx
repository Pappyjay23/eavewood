"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ActionPill } from "@/components/ui/action-pill";
import { ArrowRightIcon } from "@/components/ui/icons";
import { liveRoutes, primaryCta, primaryNav, siteFooter } from "@/content/site";
import { RAIL } from "@/lib/layout";
import { EASE_OUT, gsap } from "@/lib/motion";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Full-screen Night editorial index for screens below lg. Sits under the fixed
 * header (z-30 under z-40) so the masthead and Close trigger stay available.
 * GSAP handles the stagger; transform/opacity only; reduced motion is instant.
 * Focus moves to the first link on open, returns to the trigger via SiteHeader,
 * background content is made inert, scroll is locked, Escape / route change /
 * resizing to desktop closes.
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);

  // Close on navigation.
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  // Escape closes.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // Resizing to desktop closes.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) onClose();
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [open, onClose]);

  // Lock scroll and make the page behind the dialog inert while open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const background = Array.from(
      document.querySelectorAll<HTMLElement>("main, footer, a[href='#main']"),
    );
    background.forEach((el) => {
      el.inert = true;
    });
    return () => {
      root.style.overflow = previousOverflow;
      background.forEach((el) => {
        el.inert = false;
      });
    };
  }, [open]);

  // Open / close choreography.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const items = Array.from(
      panel.querySelectorAll<HTMLElement>("[data-menu-item]"),
    );
    const foot = panel.querySelector<HTMLElement>("[data-menu-foot]");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    tlRef.current?.kill();

    if (open) {
      gsap.set(panel, { visibility: "visible", pointerEvents: "auto" });
      if (reduced) {
        gsap.set(panel, { opacity: 1 });
        gsap.set(items, { opacity: 1, y: 0 });
        if (foot) gsap.set(foot, { opacity: 1, y: 0 });
      } else {
        const tl = gsap.timeline();
        tl.fromTo(
          panel,
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: "power2.out" },
        )
          .fromTo(
            items,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: "expo.out",
            },
            0.08,
          )
          .fromTo(
            foot,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.5, ease: EASE_OUT },
            0.26,
          );
        tlRef.current = tl;
      }
      const raf = requestAnimationFrame(() => {
        items[0]?.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(raf);
    }

    const wasVisible = panel.style.visibility === "visible";
    if (reduced || !wasVisible) {
      gsap.set(panel, {
        opacity: 0,
        visibility: "hidden",
        pointerEvents: "none",
      });
      gsap.set(items, { opacity: 0, y: 24 });
      if (foot) gsap.set(foot, { opacity: 0, y: 16 });
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(panel, {
          visibility: "hidden",
          pointerEvents: "none",
        });
        gsap.set(items, { opacity: 0, y: 24 });
        if (foot) gsap.set(foot, { opacity: 0, y: 16 });
      },
    });
    tl.to(
      items,
      { opacity: 0, y: 12, duration: 0.16, stagger: 0.015, ease: "power2.in" },
      0,
    )
      .to(foot, { opacity: 0, duration: 0.14, ease: "power2.in" }, 0)
      .to(panel, { opacity: 0, duration: 0.2, ease: "power2.in" }, 0.04);
    tlRef.current = tl;
  }, [open]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    [],
  );

  return (
    <div
      ref={panelRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open ? true : undefined}
      className="pointer-events-none invisible fixed inset-0 z-30 overflow-y-auto overscroll-contain bg-black text-ui opacity-0 lg:hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_68%_18%,rgba(253,185,106,0.14)_0%,rgba(253,185,106,0)_62%)]"
      />
      <div
        className={`${RAIL} relative flex min-h-full flex-col pt-19 pb-[max(1.5rem,env(safe-area-inset-bottom))]`}
      >
        <nav aria-label="Mobile primary" className="flex-1">
          <ul className="m-0 list-none p-0">
            {primaryNav.map((item, index) => (
              <li key={item.href} className="border-b border-hairline">
                <Link
                  href={item.href}
                  prefetch={liveRoutes.has(item.href)}
                  onClick={onClose}
                  data-menu-item
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="group flex items-baseline justify-between gap-6 py-5 no-underline md:py-6"
                >
                  <span className="flex items-baseline gap-4 md:gap-6">
                    <span className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-sans text-[clamp(34px,9vw,56px)] leading-[1.02] font-normal tracking-[-0.035em] text-strong transition-colors duration-200 group-hover:text-accent-solid group-focus-visible:text-accent-solid motion-reduce:transition-none">
                      {item.label}
                    </span>
                  </span>
                  <ArrowRightIcon className="block h-5 w-5 shrink-0 text-muted transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent-solid group-focus-visible:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          data-menu-foot
          className="mt-10 flex flex-col items-start gap-7 md:mt-14 md:max-w-105"
        >
          <ActionPill
            href={primaryCta.href}
            variant="action"
            prefetch={liveRoutes.has(primaryCta.href)}
          >
            {primaryCta.label}
          </ActionPill>
          <div>
            <p className="m-0 font-serif-italic text-[22px] leading-tight font-normal text-brand md:text-[26px]">
              {siteFooter.tagline}
            </p>
            <p className="mt-3 mb-0 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-muted uppercase">
              {siteFooter.descriptor}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
