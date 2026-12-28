"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ActionPill } from "@/components/ui/action-pill";
import { ArrowRightIcon } from "@/components/ui/icons";
import { liveRoutes, primaryCta, primaryNav, siteFooter } from "@/content/site";
import { RAIL } from "@/lib/layout";

/** CSS cubic-béziers matching the GSAP eases used by the rest of the site. */
const EASE_POWER2_OUT = "cubic-bezier(0.33, 1, 0.68, 1)";
const EASE_POWER3_OUT = "cubic-bezier(0.25, 1, 0.5, 1)";
const EASE_EXPO_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_POWER2_IN = "cubic-bezier(0.32, 0, 0.67, 0)";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Full-screen Night editorial index for screens below lg. Sits under the fixed
 * header (z-30 under z-40) so the masthead and Close trigger stay available.
 * Native Web Animations handle the stagger (no GSAP in the global header);
 * transform/opacity only; reduced motion is instant. Focus moves to the first
 * link on open, returns to the trigger via SiteHeader, background content is
 * made inert, scroll is locked, Escape / route change / resizing to desktop
 * closes.
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const animsRef = useRef<Animation[]>([]);
  const runRef = useRef(0);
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

    runRef.current += 1;
    const run = runRef.current;

    const cancelAnims = () => {
      for (const anim of animsRef.current) anim.cancel();
      animsRef.current = [];
    };
    const setClosed = () => {
      panel.style.visibility = "hidden";
      panel.style.pointerEvents = "none";
      panel.style.opacity = "0";
      items.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(24px)";
      });
      if (foot) {
        foot.style.opacity = "0";
        foot.style.transform = "translateY(16px)";
      }
    };

    cancelAnims();

    if (open) {
      panel.style.visibility = "visible";
      panel.style.pointerEvents = "auto";

      if (reduced) {
        panel.style.opacity = "1";
        items.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        });
        if (foot) {
          foot.style.opacity = "1";
          foot.style.transform = "translateY(0)";
        }
      } else {
        // Let the animations own the values while open; inline styles reset on close.
        panel.style.opacity = "";
        const anims: Animation[] = [
          panel.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 280,
            easing: EASE_POWER2_OUT,
            fill: "both",
          }),
        ];
        items.forEach((el, index) => {
          el.style.opacity = "";
          el.style.transform = "";
          anims.push(
            el.animate(
              [
                { opacity: 0, transform: "translateY(24px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 550,
                delay: 80 + index * 60,
                easing: EASE_EXPO_OUT,
                fill: "both",
              },
            ),
          );
        });
        if (foot) {
          foot.style.opacity = "";
          foot.style.transform = "";
          anims.push(
            foot.animate(
              [
                { opacity: 0, transform: "translateY(16px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 500,
                delay: 260,
                easing: EASE_POWER3_OUT,
                fill: "both",
              },
            ),
          );
        }
        animsRef.current = anims;
      }

      const raf = requestAnimationFrame(() => {
        items[0]?.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(raf);
    }

    const wasVisible = panel.style.visibility === "visible";
    if (reduced || !wasVisible) {
      setClosed();
      return;
    }

    // Capture current values (possibly mid-open) before replacing the animations.
    const read = (el: HTMLElement) => {
      const cs = getComputedStyle(el);
      return {
        opacity: cs.opacity,
        transform: cs.transform === "none" ? "translateY(0px)" : cs.transform,
      };
    };
    const panelFrom = read(panel);
    const itemFrom = items.map(read);
    const footFrom = foot ? read(foot) : null;
    cancelAnims();

    const anims: Animation[] = [
      panel.animate(
        [{ opacity: panelFrom.opacity }, { opacity: 0 }],
        {
          duration: 200,
          delay: 40,
          easing: EASE_POWER2_IN,
          fill: "both",
        },
      ),
    ];
    items.forEach((el, index) => {
      anims.push(
        el.animate([itemFrom[index], { opacity: 0, transform: "translateY(12px)" }], {
          duration: 160,
          delay: index * 15,
          easing: EASE_POWER2_IN,
          fill: "both",
        }),
      );
    });
    if (foot && footFrom) {
      anims.push(
        foot.animate([footFrom, { opacity: 0, transform: "translateY(12px)" }], {
          duration: 140,
          easing: EASE_POWER2_IN,
          fill: "both",
        }),
      );
    }
    animsRef.current = anims;
    const panelClose = anims[0];
    panelClose.finished
      .then(() => {
        if (runRef.current !== run) return;
        cancelAnims();
        setClosed();
      })
      .catch(() => {});
  }, [open]);

  useEffect(
    () => () => {
      runRef.current += 1;
      for (const anim of animsRef.current) anim.cancel();
      animsRef.current = [];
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
            onClick={onClose}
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
