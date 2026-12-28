"use client";

import { useEffect, useRef } from "react";
import { homeContent } from "@/content/home";
import { EASE_OUT, gsap, startPassed } from "@/lib/motion";
import { RAIL } from "@/lib/layout";
import { useNearViewport } from "@/lib/use-near-viewport";

const { studio } = homeContent;

/**
 * 05 · The studio — back in black. Statement, lead and the facts as large
 * amber numerals whose hairlines draw in (transform/opacity only).
 * Choreography: docs/MOTION.md §3, Chapter 05.
 */
export function StudioSection() {
  const rootRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const factsRef = useRef<HTMLUListElement>(null);
  const near = useNearViewport(rootRef);

  useEffect(() => {
    if (!near) return;
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!startPassed(root, 72)) {
        gsap.from(headRef.current, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          ease: EASE_OUT,
          scrollTrigger: { trigger: root, start: "top 72%", once: true },
        });
      }
      if (!startPassed(factsRef.current, 84)) {
        gsap.from(root.querySelectorAll("[data-rule]"), {
          scaleX: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: EASE_OUT,
          scrollTrigger: { trigger: factsRef.current, start: "top 84%", once: true },
        });
        gsap.from(root.querySelectorAll("[data-fact]"), {
          opacity: 0,
          y: 20,
          duration: 0.55,
          stagger: 0.07,
          ease: EASE_OUT,
          scrollTrigger: { trigger: factsRef.current, start: "top 84%", once: true },
        });
      }
    });

    return () => mm.revert();
  }, [near]);

  return (
    <section
      ref={rootRef}
      data-register="night"
      data-skin="night"
      aria-labelledby="studio-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pt-20 pb-16 md:pt-28 md:pb-20 xl:pt-34 xl:pb-27`}>
        <div ref={headRef}>
          <p className="flex items-center gap-2.5 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
            <span className="tabular-nums">{studio.index}</span>
            <span aria-hidden="true" className="h-px w-5 bg-current opacity-70" />
            <span>{studio.label}</span>
          </p>
          <h2
            id="studio-heading"
            className="mt-5 mb-0 max-w-205 font-sans text-[31px] leading-[1.12] font-normal tracking-[-0.028em] text-strong lg:mt-5.5 lg:text-[54px] lg:leading-[1.06]"
          >
            {studio.heading.before}
            <em className="font-serif-italic font-normal text-accent italic">
              {studio.heading.accent}
            </em>
            {studio.heading.after}
          </h2>
          <p className="mt-4 mb-0 max-w-140 text-[15px] leading-[1.6] text-muted lg:mt-4 lg:text-[17px]">
            {studio.lead}
          </p>
        </div>

        <ul
          ref={factsRef}
          className="mt-8 mb-0 grid list-none grid-cols-2 gap-x-4 gap-y-4.5 p-0 md:gap-x-6 lg:mt-9 lg:grid-cols-4"
        >
          {studio.facts.map((fact) => (
            <li key={fact.label} className="relative pt-4 lg:pt-5">
              <span
                data-rule
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 block h-px origin-left bg-hairline"
              />
              <span
                data-fact
                className="block font-sans text-[34px] leading-none font-bold tracking-[-0.02em] text-accent-solid tabular-nums lg:text-[46px]"
              >
                {fact.value}
              </span>
              <span
                data-fact
                className="mt-2 block font-sans text-[9px] leading-3.5 font-medium tracking-[0.11em] text-muted uppercase lg:mt-2.5 lg:text-[11px] lg:tracking-[0.12em]"
              >
                {fact.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
