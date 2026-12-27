"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { RAIL } from "@/lib/layout";
import { gsap } from "@/lib/motion";
import { SectionKicker } from "./section-kicker";

export type WarmPlate = {
  src: StaticImageData;
  alt: string;
};

/**
 * 04 — Warm hour (Night). One full-bleed interlude: a sticky stage crossfades
 * between lit plates as the reader scrolls through (scrubbed, reversible).
 * Reduced motion / no JS: plates render as a static stack with the caption
 * beneath — nothing is hidden and no pin is created.
 */
export function ProjectWarmHour({
  number,
  caption,
  plates,
}: {
  number: string;
  caption: string;
  plates: WarmPlate[];
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const plateRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hasCrossfade = plates.length > 1;

  useEffect(() => {
    if (!hasCrossfade) return;
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const first = plateRefs.current[0];
      const overlays = plateRefs.current
        .slice(1)
        .filter((el): el is HTMLDivElement => el !== null);
      if (!first || !overlays.length) return;

      // Dip to black between plates rather than ghosting two rooms over each
      // other: hold A → fade A out → fade B in → hold B, scrubbed and reversible.
      gsap.set(overlays, { opacity: 0 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.to(first, { opacity: 0, duration: 0.25 }, 0.2);
      overlays.forEach((overlay, index) => {
        tl.to(overlay, { opacity: 1, duration: 0.25 }, 0.5 + index * 0.25);
      });
      // Hold the final plate through the tail of the scroll.
      tl.to(stage, { opacity: 1, duration: 0.25 }, 0.75 + (overlays.length - 1) * 0.25);
    });

    return () => mm.revert();
  }, [hasCrossfade, plates.length]);

  return (
    <section
      data-project-warm
      data-register="night"
      data-skin="night"
      aria-label="Warm hour"
      className="bg-surface text-ui"
    >
      <div
        ref={stageRef}
        className={`relative motion-reduce:h-auto ${hasCrossfade ? "h-[200svh]" : "h-svh"}`}
      >
        <div className="sticky top-0 h-svh overflow-hidden motion-reduce:static motion-reduce:h-auto">
          <div className="relative h-full motion-reduce:flex motion-reduce:h-auto motion-reduce:flex-col">
            {plates.map((plate, index) => (
              <div
                key={plate.alt}
                ref={(el) => {
                  plateRefs.current[index] = el;
                }}
                data-warm-plate={index}
                className={
                  index === 0
                    ? "absolute inset-0 motion-reduce:relative motion-reduce:aspect-video"
                    : "absolute inset-0 opacity-0 motion-reduce:relative motion-reduce:aspect-video motion-reduce:opacity-100"
                }
              >
                <Image
                  src={plate.src}
                  alt={plate.alt}
                  fill
                  // Full-viewport stage with object-cover: on viewports narrower
                  // than the 16:9 plate the bitmap scales to the viewport height,
                  // so size it from 180vh there (not 100vw). Reduced motion shows
                  // the plates as a static full-width 16:9 stack.
                  sizes="(prefers-reduced-motion: reduce) 100vw, (max-aspect-ratio: 1792/1000) 180vh, 100vw"
                  className="object-cover object-center"
                />
              </div>
            ))}

            {/* Dark local scrims only — image centre untouched */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-linear-to-t from-black/70 via-black/28 to-transparent motion-reduce:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[58%] bg-linear-to-r from-black/45 via-black/12 to-transparent motion-reduce:hidden"
            />

            <div className="absolute inset-x-0 bottom-0 z-1 motion-reduce:hidden">
              <div className={`${RAIL} pb-12 lg:pb-16`}>
                <SectionKicker number={number} label="Warm hour" />
                <p className="mt-4 mb-0 max-w-165 font-sans text-[clamp(20px,2.4vw,30px)] leading-[1.22] font-medium tracking-tight text-strong">
                  {caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reduced motion / no-JS caption beneath the static plate stack */}
      <div className="hidden motion-reduce:block">
        <div className={`${RAIL} py-10 md:py-12`}>
          <SectionKicker number={number} label="Warm hour" />
          <p className="mt-4 mb-0 max-w-165 font-sans text-[22px] leading-[1.28] font-medium tracking-[-0.02em] text-strong">
            {caption}
          </p>
        </div>
      </div>
    </section>
  );
}
