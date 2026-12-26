"use client";

import { useRef } from "react";
import { HeroArt } from "./hero/hero-art";
import { HeroCopy } from "./hero/hero-copy";
import { HeroEntranceOverlay } from "./hero/hero-entrance-overlay";
import { HERO_GEOMETRY, DIM } from "./hero/hero-styles";
import { useHeroMotion } from "./hero/use-hero-motion";

/**
 * P0 · Prologue — After hours.
 * Flow-first hero: one art stage (environment → wordmark → alpha-cutout house
 * → light masks) behind a normal-flow copy band. Shape, not device width,
 * chooses the 16:9 or 4:5 cutout; all sizing is continuous. Motion stages
 * (SSR gate → 5.38 s first-visit entrance / 2.12 s reload arrival → house
 * lights, card border shimmer, dot heartbeat → exit pin) live in
 * use-hero-motion.ts. Styling is Tailwind utilities (`hero-styles.ts`).
 */
export function PrologueSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  useHeroMotion(heroRef);

  return (
    <section
      ref={heroRef}
      data-register="night"
      aria-label="Introduction"
      className={`group/hero relative isolate flex h-svh min-h-0 flex-col overflow-hidden bg-black text-ui @container-size ${HERO_GEOMETRY}`}
    >
      <HeroArt />
      <HeroCopy />
      <div
        aria-hidden="true"
        data-hero-scrim
        className="pointer-events-none absolute inset-x-0 bottom-0 z-7 h-[58%] bg-linear-to-t from-black via-black/65 to-transparent tall:hidden lg:h-[42%]"
      />
      <div className={DIM} data-hero-dim aria-hidden="true" />
      <HeroEntranceOverlay />
    </section>
  );
}
