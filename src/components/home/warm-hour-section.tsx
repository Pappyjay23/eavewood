"use client";

import { useEffect, useRef } from "react";
import { homeContent } from "@/content/home";
import { DESKTOP_MOTION, EASE_OUT, MOBILE_MOTION, SCRUB, gsap } from "@/lib/motion";
import { RAIL } from "@/lib/layout";

const { warmHour } = homeContent;

const HEADING_WORDS = [
  "We",
  "build",
  "for",
  "the",
  { text: "life", accent: true },
  "that",
  "happens",
  "after",
  "the",
  "drawings",
  "are",
  "put",
  "away.",
] as const;

const GLASS_DESKTOP = {
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(8,7,7,0.94) 0 6px, transparent 6px 90px), repeating-linear-gradient(90deg, rgba(8,7,7,0.6) 0 2px, transparent 2px 30px), linear-gradient(180deg, transparent 0 27%, rgba(8,7,7,0.9) 27% calc(27% + 5px), transparent calc(27% + 5px))",
  boxShadow: "inset 0 0 0 6px #080707",
};

const GLASS_MOBILE = {
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(8,7,7,0.94) 0 5px, transparent 5px 62px), repeating-linear-gradient(90deg, rgba(8,7,7,0.6) 0 2px, transparent 2px 21px), linear-gradient(180deg, transparent 0 34%, rgba(8,7,7,0.9) 34% calc(34% + 5px), transparent calc(34% + 5px))",
  boxShadow: "inset 0 0 0 5px #080707",
};

/**
 * 04 · The warm hour — Daylight falls to dusk inside one full-bleed interior.
 * Interim code-built light plate until the Google Flow image arrives.
 * Choreography: docs/MOTION.md §3, Chapter 04.
 */
export function WarmHourSection() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const capRef = useRef<HTMLParagraphElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);

  // Initialised immediately: this chapter is a pinned scroll stage, so its
  // spacer must exist before a jump to the bottom (End key, scrollbar drag)
  // so the document height is stable before deferred sections measure in.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const words = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    const mm = gsap.matchMedia();

    mm.add(DESKTOP_MOTION, () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: "+=130%",
          pin: true,
          anticipatePin: 1,
          scrub: SCRUB,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        plateRef.current,
        { scale: 1.1, yPercent: 0 },
        { scale: 1, yPercent: -2, duration: 1, ease: "none" },
        0,
      )
        .fromTo(kickerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0)
        .fromTo(
          words,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.2, stagger: 0.012, ease: "power2.out" },
          0.14,
        )
        .fromTo(capRef.current, { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.45)
        .to(dimRef.current, { opacity: 1, duration: 0.2 }, 0.8);
    });

    mm.add(MOBILE_MOTION, () => {
      gsap.fromTo(
        plateRef.current,
        { yPercent: -4, scale: 1.07 },
        {
          yPercent: 4,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: SCRUB,
          },
        },
      );
      gsap.from([kickerRef.current, ...words, capRef.current], {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.03,
        ease: EASE_OUT,
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top 60%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      data-register="night"
      data-skin="night"
      aria-labelledby="warm-heading"
      className="relative bg-surface text-white"
    >
      <div
        ref={stageRef}
        className="relative h-svh min-h-160 overflow-hidden bg-[#070606]"
      >
        {/* Interim light study — replace with Flow interior when supplied */}
        <div
          ref={plateRef}
          role="img"
          aria-label="Interior at dusk — the living pavilion of Stillwater House: floor-to-ceiling glazing over an amber horizon, dark floor and seating reflecting the light. Interim illustrated plate."
          className="absolute inset-0 origin-center"
        >
          <div className="absolute top-[10%] right-[6%] left-[6%] h-[58%] overflow-hidden bg-[#0c0d10]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, #10161f 0%, #1a212b 30%, #2f2925 54%, #7b4e2e 72%, #d58a46 85%, #8a5a36 92%, #1a1512 100%)",
              }}
            />
            <div
              className="absolute right-0 bottom-[8%] left-0 h-[26%]"
              style={{
                background:
                  "radial-gradient(64% 130% at 16% 100%, #0d0c0b 0 60%, transparent 61%), radial-gradient(74% 140% at 74% 100%, #0b0a0a 0 62%, transparent 63%), radial-gradient(40% 100% at 96% 100%, #0c0b0a 0 60%, transparent 61%)",
              }}
            />
            <div aria-hidden="true" className="absolute inset-0 hidden lg:block" style={GLASS_DESKTOP} />
            <div aria-hidden="true" className="absolute inset-0 lg:hidden" style={GLASS_MOBILE} />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[10%]"
            style={{ background: "linear-gradient(to bottom, #060505, #0e0b09)" }}
          />
          <div
            aria-hidden="true"
            className="absolute top-[10%] right-[6%] left-[6%] h-0.5"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(253,185,106,0.55), transparent)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[68%] bottom-0"
            style={{
              background:
                "linear-gradient(to bottom, #1b130e 0%, #0e0a08 42%, #060505 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute top-[68%] right-[6%] left-[6%] h-[26%] opacity-70 blur-[6px]"
            style={{
              background:
                "repeating-linear-gradient(90deg, rgba(253,185,106,0.26) 0 5px, rgba(253,185,106,0) 5px 90px)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85), transparent)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.85), transparent)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute top-[68%] right-[30%] left-[14%] h-[26%]"
            style={{
              background:
                "radial-gradient(60% 100% at 50% 0%, rgba(253,185,106,0.20), transparent 72%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute bottom-[9%] left-[5%] h-[10%] w-[46%] rounded-t-xl rounded-b-sm lg:w-[33%]"
            style={{
              background: "linear-gradient(to bottom, #1d1611, #0c0907)",
              boxShadow: "0 -1px 0 rgba(253,185,106,0.22)",
            }}
          >
            <span
              className="absolute top-[-34%] right-[30%] left-[6%] h-[60%] rounded-t-[10px]"
              style={{
                background: "linear-gradient(to bottom, #1b1410, #120d0a)",
                boxShadow: "0 -1px 0 rgba(253,185,106,0.16)",
              }}
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute bottom-[11%] left-[41%] h-[3.6%] w-[15%] rounded-[50%] bg-[#15100c]"
            style={{ boxShadow: "0 -1px 0 rgba(253,185,106,0.2)" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(6,5,5,0.95) 0%, rgba(6,5,5,0.4) 24%, transparent 46%), linear-gradient(to bottom, rgba(6,5,5,0.6) 0%, transparent 16%), radial-gradient(120% 90% at 50% 40%, transparent 42%, rgba(5,4,4,0.5) 100%)",
            }}
          />
        </div>

        {/* Copy */}
        <div className="absolute inset-0 z-20 flex flex-col pt-19.5 pb-6 lg:pt-27 lg:pb-9.5">
          <div className={`${RAIL} flex flex-1 flex-col justify-between`}>
            <p
              ref={kickerRef}
              className="flex items-center gap-2.5 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase"
            >
              <span className="tabular-nums">{warmHour.index}</span>
              <span aria-hidden="true" className="h-px w-5 bg-current opacity-70" />
              <span>{warmHour.label}</span>
            </p>

            <div>
              <h2
                id="warm-heading"
                className="m-0 max-w-225 font-sans text-[33px] leading-[1.12] font-normal tracking-[-0.028em] text-white lg:text-[61px] lg:leading-[1.05]"
              >
                {HEADING_WORDS.map((word, i) => {
                  const accent = typeof word === "object";
                  const text = accent ? word.text : word;
                  return (
                    <span key={`${text}-${i}`}>
                      <span data-word className="inline-block">
                        {accent ? (
                          <em className="font-serif-italic font-normal text-accent italic">
                            {text}
                          </em>
                        ) : (
                          text
                        )}
                      </span>{" "}
                    </span>
                  );
                })}
              </h2>
              <p
                ref={capRef}
                className="mt-3.5 mb-0 font-sans text-[9px] leading-3.5 font-medium tracking-[0.13em] text-ui-80 uppercase lg:mt-5 lg:text-[10px] lg:tracking-[0.16em]"
              >
                {warmHour.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Exit dim to Night */}
        <div
          ref={dimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-black opacity-0"
        />
      </div>
    </section>
  );
}
