"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";
import { SCRUB, ScrollTrigger, gsap } from "@/lib/motion";
import {
  EMBER,
  LOOP_DELAY_S,
  buildArrivalTimeline,
  buildEntranceTimeline,
  buildLightLoop,
  type HeroTargets,
} from "./hero-motion-timelines";

/**
 * Home hero motion controller — see docs/MOTION.md §2.
 * One client controller for the single hero DOM:
 *   1. releases the SSR gate and applies identical initial states
 *   2. waits for fonts, active art decode, aperture decode + 2 frames (≤ 2.2 s)
 *   3. plays either the 5.38 s first-visit entrance or the 2.12 s reload arrival
 *   4. starts the house-light loop (after 1.4 s), pulse pause observer and exit
 *      pin (created only after arrival so tweens record settled values).
 * Reduced motion renders the static full-warm hero (no entrance, loops or pins).
 */

const READY_CAP_MS = 2200;

type EwWindow = Window & {
  __ewGateTimer?: number;
  __ewIntro?: gsap.core.Timeline;
};

function decodeImage(img: HTMLImageElement | null): Promise<void> {
  if (!img) return Promise.resolve();
  if (img.decode) return img.decode().catch(() => undefined);
  return new Promise((resolve) => {
    if (img.complete) {
      resolve();
      return;
    }
    img.addEventListener("load", () => resolve(), { once: true });
    img.addEventListener("error", () => resolve(), { once: true });
  });
}

function decodeSrc(src: string | undefined): Promise<void> {
  if (!src) return Promise.resolve();
  const img = new Image();
  img.src = src;
  if (img.decode) return img.decode().catch(() => undefined);
  return Promise.resolve();
}

const twoFrames = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  );

export function useHeroMotion(heroRef: RefObject<HTMLElement | null>) {
  /** Survive the StrictMode setup → cleanup → setup cycle. */
  const entranceRef = useRef(false);
  const completedRef = useRef(false);

  /**
   * Client-side navigations mount the hero after the raw <head> gate has
   * already run on the initial document, so mirror that gate synchronously
   * before the new route paints. Hard loads already carry the head script's
   * pending gate (or its failsafe timer) and are left untouched. Reduced
   * motion never gates.
   */
  useLayoutEffect(() => {
    if (!heroRef.current) return;
    const root = document.documentElement;
    const ew = window as EwWindow;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (
      root.getAttribute("data-arrival") === "pending" ||
      ew.__ewGateTimer !== undefined
    ) {
      return;
    }

    const force = new URLSearchParams(location.search).get("intro") === "1";
    let entered = false;
    try {
      entered = sessionStorage.getItem("ew-entered") === "1";
    } catch {
      // Storage unavailable — treat as a first visit.
    }
    const entrance = force || !entered;
    root.setAttribute("data-arrival", "pending");
    if (entrance) {
      root.setAttribute("data-entrance", "pending");
      try {
        sessionStorage.setItem("ew-entered", "1");
      } catch {
        // Storage unavailable — the entrance still plays for this mount.
      }
    }
    ew.__ewGateTimer = window.setTimeout(
      () => {
        root.removeAttribute("data-arrival");
        root.removeAttribute("data-entrance");
      },
      force ? 120000 : 12000,
    );
  }, [heroRef]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const root = document.documentElement;
    const ew = window as EwWindow;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let disposeBoot: (() => void) | null = null;

    const boot = () => {
      disposeBoot?.();
      disposeBoot = null;

      if (ew.__ewGateTimer) {
        window.clearTimeout(ew.__ewGateTimer);
        ew.__ewGateTimer = undefined;
      }
      // Releasing the gate first prevents GSAP caching the gate transforms.
      root.removeAttribute("data-arrival");

      if (reducedQuery.matches) {
        root.removeAttribute("data-entrance");
        hero.removeAttribute("data-pulse");
        delete ew.__ewIntro;
        entranceRef.current = false;
        completedRef.current = true;
        return;
      }

      if (
        !completedRef.current &&
        root.getAttribute("data-entrance") === "pending"
      ) {
        entranceRef.current = true;
      }
      const entrance = !completedRef.current && entranceRef.current;
      if (entrance) root.setAttribute("data-entrance", "pending");
      else root.removeAttribute("data-entrance");

      // --- Elements -------------------------------------------------------
      const q = <T extends HTMLElement>(selector: string) =>
        hero.querySelector<T>(selector);
      const queryAll = <T extends HTMLElement>(selector: string) =>
        Array.from(hero.querySelectorAll<T>(selector));
      const doc = <T extends HTMLElement>(selector: string) =>
        document.querySelector<T>(selector);

      const card = q("[data-hero-card]");
      const overlay = q("[data-entrance-overlay]");
      const aperture = q("[data-aperture]");
      const glow = q("[data-entrance-glow]");
      const dim = q("[data-hero-dim]");

      const tg: HeroTargets = {
        scenes: queryAll("[data-hero-scene]"),
        wordmark: q("[data-hero-wordmark]")!,
        caption: q("[data-hero-caption]")!,
        captionLines: queryAll("[data-hero-caption-line]"),
        headline: q("[data-hero-headline]")!,
        lines: queryAll("[data-hero-line]"),
        note: q("[data-hero-note]")!,
        pill: q("[data-hero-pill]")!,
        card,
        cardShown: !!card && getComputedStyle(card).display !== "none",
        lighting: q('[data-hero-light="living"]')!,
        kitchen: q('[data-hero-light="kitchen"]')!,
        reflection: q('[data-hero-light="reflection"]')!,
        header: doc("[data-hero-header]"),
        brand: doc('[data-hdr="brand"]'),
        navItems: Array.from(
          document.querySelectorAll<HTMLElement>('[data-hdr="nav"]'),
        ),
        cta: doc('[data-hdr="cta"]'),
      };

      // --- Boot state -----------------------------------------------------
      let disposed = false;
      let finished = false;
      let skipRequested = false;
      let arrived = false;
      let visible = true;
      let timeline: gsap.core.Timeline | null = null;
      let loop: gsap.core.Timeline | null = null;
      let media: gsap.MatchMedia | null = null;
      let observer: IntersectionObserver | null = null;
      let readyTimer = 0;

      const ctx = gsap.context(() => {}, hero);

      // Identical to the SSR gate states — applied synchronously on mount.
      ctx.add(() => {
        gsap.set([...tg.captionLines, ...tg.lines], { yPercent: 108 });
        gsap.set(tg.wordmark, { opacity: 0, y: 24, scale: 1.05 });
        gsap.set(tg.scenes, {
          scale: entrance ? 1.035 : 1.025,
          transformOrigin: "50% 42%",
        });
        gsap.set(tg.lighting, { opacity: EMBER.living });
        gsap.set(tg.kitchen, { opacity: EMBER.kitchen });
        gsap.set(tg.reflection, { opacity: EMBER.reflection });
        gsap.set(tg.note, { opacity: 0, y: 14 });
        gsap.set(tg.pill, { opacity: 0, y: 18 });
        if (card && tg.cardShown) {
          gsap.set(card, { opacity: 0, y: 28, scale: 0.97 });
        }
        if (dim) gsap.set(dim, { opacity: 0 });
        if (tg.header) gsap.set(tg.header, { opacity: 0 });
        if (tg.brand) gsap.set(tg.brand, { opacity: 0, x: -14 });
        if (tg.navItems.length) gsap.set(tg.navItems, { opacity: 0, y: 8 });
        if (tg.cta) gsap.set(tg.cta, { opacity: 0, x: 16 });
        if (entrance && overlay && aperture && glow) {
          gsap.set(overlay, { display: "block", opacity: 1 });
          gsap.set(aperture, { opacity: 0, scale: 1.035, y: 6 });
          gsap.set(glow, { opacity: 0, scale: 0.94 });
        }
      });

      // Pulses (card border shimmer via CSS, lights via GSAP) wait for arrival.
      hero.dataset.pulse = "paused";

      // --- Pulse pause (offscreen / hidden tab / pre-arrival) ------------
      const applyPulse = () => {
        const paused = !arrived || !visible || document.hidden;
        hero.dataset.pulse = paused ? "paused" : "running";
        if (loop) {
          if (paused) loop.pause();
          else loop.resume();
        }
      };
      const onVisibility = () => applyPulse();
      document.addEventListener("visibilitychange", onVisibility);
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          visible = entry ? entry.isIntersecting : true;
          applyPulse();
        },
        { threshold: 0 },
      );
      observer.observe(hero);

      // --- Skip (entrance only) -------------------------------------------
      const skipEvents: (keyof WindowEventMap)[] = [
        "wheel",
        "touchstart",
        "pointerdown",
        "keydown",
      ];
      const removeSkip = () =>
        skipEvents.forEach((type) => window.removeEventListener(type, onSkip));
      const onSkip = () => {
        if (!entrance || finished) return;
        skipRequested = true;
        if (!timeline) return;
        timeline.progress(1);
        if (!finished) finish();
      };
      if (entrance) {
        skipEvents.forEach((type) =>
          window.addEventListener(type, onSkip, { passive: true }),
        );
      }

      // --- House-light loop (starts after arrival) -------------------------
      const startLoop = () => {
        if (disposed) return;
        ctx.add(() => {
          loop = buildLightLoop({
            living: tg.lighting,
            kitchen: tg.kitchen,
            reflection: tg.reflection,
          });
          applyPulse();
        });
      };

      // --- Exit pin (created only after arrival settles) -------------------
      const createPins = () => {
        media = gsap.matchMedia();
        media.add(
          {
            desktop:
              "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
            portrait:
              "(max-width: 1023px) and (aspect-ratio < 1) and (prefers-reduced-motion: no-preference)",
          },
          (self) => {
            const conditions = self.conditions as {
              desktop?: boolean;
              portrait?: boolean;
            };
            const isDesktop = !!conditions.desktop;
            const isPortrait = !!conditions.portrait;
            if (!isDesktop && !isPortrait) return;

            const pinTl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: isDesktop ? "+=40%" : "+=30%",
                pin: true,
                anticipatePin: 1,
                scrub: SCRUB,
                invalidateOnRefresh: true,
              },
            });

            if (isDesktop) {
              pinTl.to(tg.caption, { opacity: 0, y: -10, duration: 0.22 }, 0);
              pinTl.to(
                [tg.headline, tg.note],
                { opacity: 0, y: -12, duration: 0.28 },
                0.08,
              );
              if (card && tg.cardShown) {
                pinTl.to(card, { opacity: 0, y: -10, duration: 0.18 }, 0.18);
                pinTl.to(tg.pill, { opacity: 0, y: -10, duration: 0.18 }, 0.24);
              } else {
                pinTl.to(tg.pill, { opacity: 0, y: -10, duration: 0.18 }, 0.24);
              }
              pinTl.to(
                tg.scenes,
                { yPercent: 6, scale: 0.98, duration: 0.7 },
                0.3,
              );
              if (dim) pinTl.to(dim, { opacity: 0.6, duration: 0.4 }, 0.3);
              pinTl.to(tg.wordmark, { opacity: 0.25, duration: 0.4 }, 0.3);
              pinTl.to(tg.wordmark, { opacity: 0, duration: 0.18 }, 0.7);
              if (dim) pinTl.to(dim, { opacity: 1, duration: 0.2 }, 0.7);
            } else {
              pinTl.to(
                [tg.caption, tg.headline, tg.note, tg.pill],
                { opacity: 0, y: -10, duration: 0.28 },
                0,
              );
              pinTl.to(
                tg.scenes,
                { yPercent: 4, scale: 0.99, duration: 0.75 },
                0.25,
              );
              pinTl.to(tg.wordmark, { opacity: 0.25, duration: 0.18 }, 0.42);
              pinTl.to(tg.wordmark, { opacity: 0, duration: 0.18 }, 0.6);
              if (dim) pinTl.to(dim, { opacity: 1, duration: 0.24 }, 0.62);
            }
          },
        );
        // The hero pin is created after the chapter triggers below it; sorting
        // before refresh recalculates every later trigger's start/end with the
        // pin spacer included (otherwise they stay offset by the pin distance).
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };

      // --- Completion & timeline start ------------------------------------
      const finish = () => {
        if (finished || disposed) return;
        finished = true;
        completedRef.current = true;
        removeSkip();
        delete ew.__ewIntro;
        root.removeAttribute("data-entrance");
        root.removeAttribute("data-arrival");
        timeline = null;
        arrived = true;
        applyPulse();
        createPins();
        ctx.add(() => {
          gsap.delayedCall(LOOP_DELAY_S, startLoop);
        });
      };

      const startTimeline = () => {
        if (disposed || finished) return;
        ctx.add(() => {
          if (entrance && overlay && aperture && glow) {
            timeline = buildEntranceTimeline(
              tg,
              { overlay, aperture, glow },
              finish,
            );
          } else {
            timeline = buildArrivalTimeline(tg, finish);
          }
          ew.__ewIntro = timeline;
          if (skipRequested) {
            timeline.progress(1);
            if (!finished) finish();
          }
        });
      };

      // --- Readiness ------------------------------------------------------
      const activeImages = queryAll<HTMLImageElement>("img").filter((img) =>
        img.closest("[data-hero-art]"),
      );
      const apertureSrc = entrance ? overlay?.dataset.apertureSrc : undefined;
      const ready = Promise.all([
        Promise.resolve(document.fonts?.ready).catch(() => undefined),
        ...activeImages.map((img) => decodeImage(img)),
        decodeSrc(apertureSrc),
        twoFrames(),
      ]);
      const cap = new Promise<void>((resolve) => {
        readyTimer = window.setTimeout(resolve, READY_CAP_MS);
      });
      Promise.race([ready, cap]).then(() => {
        if (disposed) return;
        window.clearTimeout(readyTimer);
        startTimeline();
      });

      // --- Teardown -------------------------------------------------------
      disposeBoot = () => {
        if (disposed) return;
        disposed = true;
        window.clearTimeout(readyTimer);
        removeSkip();
        document.removeEventListener("visibilitychange", onVisibility);
        observer?.disconnect();
        observer = null;
        media?.revert();
        media = null;
        if (ew.__ewIntro === timeline) delete ew.__ewIntro;
        timeline = null;
        loop = null;
        ctx.revert();
        root.removeAttribute("data-entrance");
        root.removeAttribute("data-arrival");
        if (ew.__ewGateTimer) {
          window.clearTimeout(ew.__ewGateTimer);
          ew.__ewGateTimer = undefined;
        }
      };
    };

    const onReducedChange = () => {
      if (reducedQuery.matches) {
        disposeBoot?.();
        disposeBoot = null;
        if (ew.__ewGateTimer) {
          window.clearTimeout(ew.__ewGateTimer);
          ew.__ewGateTimer = undefined;
        }
        root.removeAttribute("data-arrival");
        root.removeAttribute("data-entrance");
        hero.removeAttribute("data-pulse");
        delete ew.__ewIntro;
        entranceRef.current = false;
        completedRef.current = true;
      } else {
        boot();
      }
    };

    reducedQuery.addEventListener("change", onReducedChange);
    boot();

    return () => {
      reducedQuery.removeEventListener("change", onReducedChange);
      disposeBoot?.();
      disposeBoot = null;
      root.removeAttribute("data-arrival");
      root.removeAttribute("data-entrance");
      hero.removeAttribute("data-pulse");
      if (ew.__ewGateTimer) {
        window.clearTimeout(ew.__ewGateTimer);
        ew.__ewGateTimer = undefined;
      }
      delete ew.__ewIntro;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
