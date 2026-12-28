"use client";

import { useEffect, useRef } from "react";
import { PlanSheet, SectionSheet, SitePlanSheet } from "@/components/home/folio-sheets";
import { homeContent } from "@/content/home";
import { RAIL } from "@/lib/layout";
import {
  DESKTOP_MOTION,
  EASE_OUT,
  MOBILE_MOTION,
  SCRUB,
  gsap,
  startPassed,
} from "@/lib/motion";
import { useNearViewport } from "@/lib/use-near-viewport";

const { method } = homeContent;

/**
 * 03 · The hand at work — the drafting chapter (Daylight, quiet monograph).
 * Sticky folio stack (signature moment 03) + principles 01–04 + ruled questions.
 * Choreography: docs/MOTION.md §3, Chapter 03.
 */
export function MethodSection() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const folioRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const siteRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const planRef = useRef<HTMLDivElement>(null);
  const near = useNearViewport(rootRef);

  useEffect(() => {
    if (!near) return;
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    const revealHeading = () => {
      gsap.fromTo(
        headingRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 88%",
            end: "top 50%",
            scrub: SCRUB,
          },
        },
      );
    };

    const revealRows = () => {
      if (startPassed(listRef.current, 82)) return;
      gsap.from(root.querySelectorAll("[data-reveal]"), {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.06,
        ease: EASE_OUT,
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 82%",
          once: true,
        },
      });
    };

    mm.add(DESKTOP_MOTION, () => {
      revealHeading();
      revealRows();

      const sheets = [siteRef.current, sectionRef.current, planRef.current];
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 78%",
          end: "bottom 92%",
          scrub: SCRUB,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        siteRef.current,
        { x: 60, y: -20, opacity: 0 },
        { x: 0, y: 0, opacity: 1, rotation: 2.4, duration: 0.45, ease: "power2.out" },
        0,
      )
        .fromTo(
          sectionRef.current,
          { x: -60, y: -30, opacity: 0 },
          { x: 0, y: 0, opacity: 1, rotation: -2.6, duration: 0.45, ease: "power2.out" },
          0.15,
        )
        .fromTo(
          planRef.current,
          { y: 80, rotation: -4, opacity: 0 },
          { y: 0, rotation: -1.1, opacity: 1, duration: 0.5, ease: "power2.out" },
          0.3,
        )
        .to(sheets, { y: -10, duration: 0.25, ease: "none" }, 0.75);
    });

    mm.add(MOBILE_MOTION, () => {
      revealHeading();
      revealRows();
      gsap.fromTo(
        [siteRef.current, sectionRef.current, planRef.current],
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.12,
          ease: EASE_OUT,
          scrollTrigger: {
            trigger: folioRef.current,
            start: "top 85%",
            once: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, [near]);

  return (
    <section
      ref={rootRef}
      data-register="daylight"
      data-skin="daylight"
      aria-labelledby="method-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pt-12 pb-20 md:pt-16 md:pb-28 xl:pb-34`}>
        <div className="border-t border-hairline pt-10 md:pt-14">
          <p className="flex items-center gap-2.5 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
            <span className="tabular-nums">{method.index}</span>
            <span aria-hidden="true" className="h-px w-5 bg-current opacity-70" />
            <span>{method.label}</span>
          </p>
          <h2
            ref={headingRef}
            id="method-heading"
            className="mt-5 mb-0 max-w-235 font-sans text-[31px] leading-[1.12] font-normal tracking-[-0.028em] text-strong lg:mt-5.5 lg:text-[54px] lg:leading-[1.06]"
          >
            {method.heading.before}
            <em className="font-serif-italic font-normal text-accent italic">
              {method.heading.accent}
            </em>
            {method.heading.after}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-y-10 lg:mt-10 lg:grid-cols-[690px_1fr] lg:gap-x-15">
            {/* Folio — sticky on desktop */}
            <div ref={folioRef} className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative aspect-35/31 w-full max-w-87.5 lg:aspect-auto lg:h-138 lg:max-w-none">
                <div
                  ref={siteRef}
                  className="absolute top-0 left-[36%] aspect-430/330 w-[62.86%] rounded-[5px] border border-hairline bg-white lg:left-62.5 lg:aspect-auto lg:h-75 lg:w-99"
                >
                  <SitePlanSheet className="block h-full w-full" />
                </div>
                <div
                  ref={sectionRef}
                  className="absolute top-[11.61%] left-0 aspect-470/360 w-[72%] rounded-[5px] border border-hairline bg-white lg:top-17.5 lg:left-5.5 lg:aspect-auto lg:h-85.5 lg:w-113"
                >
                  <SectionSheet className="block h-full w-full" />
                </div>
                <div
                  ref={planRef}
                  className="absolute top-[25.16%] left-[17.71%] aspect-520/410 w-[81.71%] rounded-[5px] border border-hairline bg-white lg:top-37 lg:left-34.5 lg:aspect-auto lg:h-101 lg:w-lg"
                >
                  <PlanSheet className="block h-full w-full" />
                </div>
              </div>
              <p className="mt-3 mb-0 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase lg:mt-1.5">
                {method.folioCaption}
              </p>
            </div>

            {/* Principles + questions */}
            <div ref={listRef}>
              <div>
                <h3 className="m-0 mb-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
                  What we hold to
                </h3>
                {method.principles.map((item) => (
                  <div
                    key={item.index}
                    data-reveal
                    className="grid grid-cols-[30px_1fr] gap-x-1.5 border-t border-hairline pt-2.5 pb-2.5 lg:pb-2.75"
                  >
                    <span className="font-sans text-[10px] leading-4.5 font-medium tracking-widest text-accent-solid tabular-nums">
                      {item.index}
                    </span>
                    <div>
                      <h4 className="m-0 font-sans text-[18px] leading-tight font-semibold tracking-[-0.01em] text-strong">
                        {item.title}
                      </h4>
                      <p className="mt-1 mb-0 text-[14px] leading-[1.55] text-muted">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 lg:mt-7.5">
                <h3 className="m-0 mb-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
                  What we ask before we draw
                </h3>
                {method.questions.map((item) => (
                  <div
                    key={item.q}
                    data-reveal
                    className="border-t border-hairline pt-2.5 pb-2.5 lg:pb-2.75"
                  >
                    <h4 className="m-0 font-sans text-[17px] leading-tight font-medium tracking-[-0.01em] text-strong">
                      {item.q}
                    </h4>
                    <p className="mt-1 mb-0 text-[14px] leading-[1.55] text-muted">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
