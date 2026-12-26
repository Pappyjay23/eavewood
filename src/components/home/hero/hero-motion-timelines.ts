"use client";

import { gsap } from "@/lib/motion";

/** House-light ember levels (docs/MOTION.md §2.4). */
export const EMBER = { living: 0.58, kitchen: 0.58, reflection: 0.7 } as const;

export const LOOP_DELAY_S = 1.4;
export const LOOP_START_DIM = 0.8;
export const LOOP_REPEAT_DELAY_S = 2.6;

export interface HeroTargets {
  scenes: HTMLElement[];
  wordmark: HTMLElement;
  caption: HTMLElement;
  captionLines: HTMLElement[];
  headline: HTMLElement;
  lines: HTMLElement[];
  note: HTMLElement;
  pill: HTMLElement;
  card: HTMLElement | null;
  cardShown: boolean;
  lighting: HTMLElement;
  kitchen: HTMLElement;
  reflection: HTMLElement;
  header: HTMLElement | null;
  brand: HTMLElement | null;
  navItems: HTMLElement[];
  cta: HTMLElement | null;
}

export interface EntranceShell {
  overlay: HTMLElement;
  aperture: HTMLElement;
  glow: HTMLElement;
}

/** First-visit entrance — "the wordmark is the window" (5.38 s, §2.2). */
export function buildEntranceTimeline(
  tg: HeroTargets,
  shell: EntranceShell,
  onComplete: () => void,
): gsap.core.Timeline {
  const { overlay, aperture, glow } = shell;
  const t = gsap.timeline({ onComplete });

  // 0.65–1.60 aperture fades up
  t.fromTo(
    aperture,
    { opacity: 0, scale: 1.035, y: 6 },
    { opacity: 1, scale: 1, y: 0, duration: 0.95, ease: "power3.out" },
    0.65,
  );
  // 0.75–2.05 warm halo behind the letters
  t.fromTo(
    glow,
    { opacity: 0, scale: 0.94 },
    { opacity: 0.9, scale: 1, duration: 1.3, ease: "power2.out" },
    0.75,
  );
  // 1.60–2.55 held — the window breathes
  t.to(aperture, { scale: 1.018, duration: 0.95, ease: "sine.inOut" }, 1.6);
  t.to(
    glow,
    { scale: 1.045, opacity: 0.72, duration: 0.95, ease: "sine.inOut" },
    1.6,
  );
  // 2.55–3.40 aperture + halo dissolve
  t.to(
    aperture,
    { scale: 1.04, opacity: 0, duration: 0.85, ease: "power2.inOut" },
    2.55,
  );
  t.to(
    glow,
    { scale: 1.09, opacity: 0, duration: 0.95, ease: "power2.inOut" },
    2.55,
  );
  // 2.55–4.00 black lifts off the painted hero
  t.to(overlay, { opacity: 0, duration: 1.45, ease: "power2.inOut" }, 2.55);
  t.set(overlay, { display: "none" }, 4.0);
  // 2.60–4.80 scene settles under the lift
  t.to(tg.scenes, { scale: 1, duration: 2.2, ease: "power3.out" }, 2.6);
  // 2.75–5.30 house lights rise from embers
  t.to(tg.lighting, { opacity: 0, duration: 2.2, ease: "power2.inOut" }, 2.75);
  t.to(tg.kitchen, { opacity: 0, duration: 2.25, ease: "power2.inOut" }, 2.95);
  t.to(tg.reflection, { opacity: 0, duration: 2.25, ease: "power2.inOut" }, 3.05);
  // 3.20–4.45 wordmark rises from behind the roof
  t.to(
    tg.wordmark,
    { opacity: 1, y: 0, scale: 1, duration: 1.25, ease: "expo.out" },
    3.2,
  );
  // 3.40–4.45 header: bar → masthead → nav (60 ms) → pill
  if (tg.header) {
    t.to(tg.header, { opacity: 1, duration: 0.6, ease: "expo.out" }, 3.4);
  }
  if (tg.brand) {
    t.to(tg.brand, { opacity: 1, duration: 0.5, ease: "expo.out" }, 3.46);
    t.to(tg.brand, { x: 0, duration: 0.65, ease: "expo.out" }, 3.46);
  }
  tg.navItems.forEach((item, i) => {
    const at = 3.52 + i * 0.06;
    t.to(item, { opacity: 1, duration: 0.45, ease: "expo.out" }, at);
    t.to(item, { y: 0, duration: 0.65, ease: "expo.out" }, at);
  });
  if (tg.cta) {
    t.to(tg.cta, { opacity: 1, duration: 0.5, ease: "expo.out" }, 3.6);
    t.to(tg.cta, { x: 0, duration: 0.8, ease: "expo.out" }, 3.6);
  }
  // 3.72–4.70 caption — two lines out of overflow masks
  t.to(
    tg.captionLines,
    { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 },
    3.72,
  );
  // 3.86–5.13 headline — three fixed masked lines
  t.to(
    tg.lines,
    { yPercent: 0, duration: 1.05, ease: "expo.out", stagger: 0.11 },
    3.86,
  );
  // 4.25–4.95 note
  t.to(
    tg.note,
    { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
    4.25,
  );
  // 4.46–5.38 featured card (16:9 / square scenes only)
  if (tg.card && tg.cardShown) {
    t.to(
      tg.card,
      { opacity: 1, y: 0, scale: 1, duration: 0.92, ease: "expo.out" },
      4.46,
    );
  }
  // 4.68–5.38 CTA pill
  t.to(tg.pill, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" }, 4.68);

  return t;
}

/** Reload arrival — no dark overlay, 2.12 s (every repeat load, §2.3). */
export function buildArrivalTimeline(
  tg: HeroTargets,
  onComplete: () => void,
): gsap.core.Timeline {
  const t = gsap.timeline({ onComplete });

  // 0.00–1.75 scene settles
  t.to(tg.scenes, { scale: 1, duration: 1.75, ease: "power3.out" }, 0);
  // 0.05–2.12 house lights rise from embers
  t.to(tg.lighting, { opacity: 0, duration: 1.55, ease: "power2.inOut" }, 0.05);
  t.to(tg.kitchen, { opacity: 0, duration: 1.65, ease: "power2.inOut" }, 0.15);
  t.to(tg.reflection, { opacity: 0, duration: 1.8, ease: "power2.inOut" }, 0.32);
  // 0.12–1.17 wordmark rises
  t.to(
    tg.wordmark,
    { opacity: 1, y: 0, scale: 1, duration: 1.05, ease: "expo.out" },
    0.12,
  );
  // 0.15–0.96 header bar + masthead + nav + pill
  if (tg.header) {
    t.to(tg.header, { opacity: 1, duration: 0.5, ease: "expo.out" }, 0.15);
  }
  if (tg.brand) {
    t.to(tg.brand, { opacity: 1, duration: 0.5, ease: "expo.out" }, 0.15);
    t.to(tg.brand, { x: 0, duration: 0.6, ease: "expo.out" }, 0.15);
  }
  tg.navItems.forEach((item, i) => {
    const at = 0.22 + i * 0.06;
    t.to(item, { opacity: 1, duration: 0.45, ease: "expo.out" }, at);
    t.to(item, { y: 0, duration: 0.62, ease: "expo.out" }, at);
  });
  if (tg.cta) {
    t.to(tg.cta, { opacity: 1, duration: 0.5, ease: "expo.out" }, 0.32);
    t.to(tg.cta, { x: 0, duration: 0.65, ease: "expo.out" }, 0.32);
  }
  // 0.34–0.99 caption lines
  t.to(
    tg.captionLines,
    { yPercent: 0, duration: 0.59, ease: "expo.out", stagger: 0.06 },
    0.34,
  );
  // 0.44–1.39 headline — three masked lines
  t.to(
    tg.lines,
    { yPercent: 0, duration: 0.78, ease: "expo.out", stagger: 0.085 },
    0.44,
  );
  // 0.78–1.33 note
  t.to(tg.note, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 0.78);
  // 0.92–1.60 card (16:9 / square scenes only)
  if (tg.card && tg.cardShown) {
    t.to(
      tg.card,
      { opacity: 1, y: 0, scale: 1, duration: 0.68, ease: "expo.out" },
      0.92,
    );
  }
  // 1.06–1.64 pill
  t.to(tg.pill, { opacity: 1, y: 0, duration: 0.58, ease: "expo.out" }, 1.06);

  return t;
}

/**
 * Room-by-room house-light loop (~19.2 s incl. repeat delay, §2.4):
 * living dims → kitchen follows → reflection trails; hold at embers; warm
 * return living → reflection → kitchen. Opacity only; created paused.
 */
export function buildLightLoop(lights: {
  living: HTMLElement;
  kitchen: HTMLElement;
  reflection: HTMLElement;
}): gsap.core.Timeline {
  const t = gsap.timeline({
    repeat: -1,
    repeatDelay: LOOP_REPEAT_DELAY_S,
    paused: true,
  });
  t.to(
    lights.living,
    { opacity: EMBER.living, duration: 5.6, ease: "power1.inOut" },
    LOOP_START_DIM,
  );
  t.to(
    lights.kitchen,
    { opacity: EMBER.kitchen, duration: 5.8, ease: "power1.inOut" },
    1.6,
  );
  t.to(
    lights.reflection,
    { opacity: EMBER.reflection, duration: 6.2, ease: "sine.inOut" },
    2.4,
  );
  t.to(
    lights.living,
    { opacity: 0, duration: 5.8, ease: "power1.inOut" },
    9.8,
  );
  t.to(
    lights.reflection,
    { opacity: 0, duration: 6.2, ease: "sine.inOut" },
    10.2,
  );
  t.to(
    lights.kitchen,
    { opacity: 0, duration: 6.0, ease: "power1.inOut" },
    10.6,
  );
  return t;
}
