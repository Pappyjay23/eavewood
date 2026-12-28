"use client";

import { Fragment, useEffect, useRef } from "react";
import { homeContent } from "@/content/home";
import { RAIL } from "@/lib/layout";
import { gsap } from "@/lib/motion";
import { emitSkinOverride } from "@/lib/skin";
import { SELECTED_WORK_HEADING_ID, SelectedWorkIndex } from "./selected-work";

const { belief } = homeContent;

type ReaderWord = { text: string; accent?: boolean };

const DASH_ONLY = /^[—–-]$/;

/**
 * Split the approved statement into static word tokens (SSR, no runtime
 * splitter): standalone dashes stay with the preceding word so the highlight
 * never stalls on punctuation, and trailing punctuation on the accent word
 * glues to it. Rendered text is unchanged.
 */
function splitStatement(before: string, accent: string, after: string): ReaderWord[] {
  const words: ReaderWord[] = [];

  const pushPlain = (chunk: string) => {
    for (const token of chunk.split(/\s+/).filter(Boolean)) {
      if (DASH_ONLY.test(token) && words.length) {
        const previous = words[words.length - 1];
        words[words.length - 1] = { ...previous, text: `${previous.text} ${token}` };
      } else {
        words.push({ text: token });
      }
    }
  };

  const pushAccent = (chunk: string) => {
    for (const token of chunk.split(/\s+/).filter(Boolean)) {
      words.push({ text: token, accent: true });
    }
  };

  pushPlain(before);

  let accentChunk = accent;
  let afterChunk = after;
  if (afterChunk && !/^\s/.test(afterChunk)) {
    accentChunk += afterChunk;
    afterChunk = "";
  }
  pushAccent(accentChunk);
  pushPlain(afterChunk);

  return words;
}

const STATEMENT_WORDS = splitStatement(
  belief.heading.before,
  belief.heading.accent,
  belief.heading.after,
);
const LEAD_WORDS: ReaderWord[] = belief.lead
  .split(/\s+/)
  .filter(Boolean)
  .map((text) => ({ text }));

/**
 * Ink floors: unread words stay readable on #0b0b0b (white at 0.5 ≈ 5.3:1;
 * amber `time.` at 0.5 ≈ 3.5:1 for the display italic; lead tuned to
 * `text-ui-80` at 0.68 ≈ 5.2:1). Read words return to full ink via opacity
 * only — no transforms, blur or colour tweens on the words.
 */
const DIM_HEADING = 0.5;
const DIM_LEAD = 0.68;

/**
 * Pinned stage timeline (duration 2.35 units; pin length = 2.35 × stage height
 * so 1 unit = 1 stage height of scroll): belief read 0.00–0.90, fully-lit hold
 * 0.90–1.00, white Selected Work sheet rises over the Night layer 1.00–2.00
 * carrying the four full-bleed image plates; their labels cascade in 1.56–2.00
 * and settle with the landing, then the index holds 2.00–2.35 before release.
 * Scrub 0.6 bridges the chapter 0.8 and the tight 0.4 reading edge.
 */
const STAGE_SCRUB = 0.6;
const TOTAL_UNITS = 2.35;

const HEADING_STAGGER = 0.022;
const HEADING_DURATION = 0.07;
const LEAD_START = 0.45;
const LEAD_STAGGER = 0.02;
const LEAD_DURATION = 0.07;

const RISE_START = 1.0;
const RISE_DURATION = 1.0;
const LABEL_REVEAL_AT = 1.56;
const LABEL_DURATION = 0.24;
const LABEL_STAGGER = 0.018;
const DWELL_START = 2.0;
const DWELL_DURATION = 0.35;

/**
 * Timeline progress when the sheet reaches the fixed header (rise ≈ 0.93,
 * t = 1 + 0.93 = 1.93 of 2.35).
 */
const DAYLIGHT_AT = 1.93 / TOTAL_UNITS;

/** Compact in-flow fallback (landscape/square phones, short viewports). */
const INFLOW_HEADING_STAGGER = 0.036;
const INFLOW_HEADING_DURATION = 0.11;
const INFLOW_LEAD_BREATH = 0.08;
const INFLOW_LEAD_STAGGER = 0.032;
const INFLOW_LEAD_DURATION = 0.1;
const INFLOW_SCRUB = 0.4;

/**
 * Mutually exclusive motion branches. Reduced motion matches none, leaving
 * the server-rendered stacked sections at full ink with no pin.
 *
 * Portrait mobile/tablet is one branch whose callback picks pinned vs compact
 * from a stable height: mobile browser chrome collapses/expands while
 * scrolling, changing `innerHeight` and CSS `height` media queries, so touch
 * devices read the physical screen height instead — the branch never flips
 * mid-scroll.
 */
const PIN_DESKTOP =
  "(min-width: 1024px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";
const PORTRAIT_MOTION =
  "(max-width: 1023px) and (aspect-ratio < 1) and (prefers-reduced-motion: no-preference)";
const IN_FLOW_MOTION = [
  "(prefers-reduced-motion: no-preference) and (max-width: 1023px) and (min-aspect-ratio: 1/1)",
  "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (max-height: 719.98px)",
].join(", ");

const PORTRAIT_PIN_MIN_HEIGHT = 760;

function portraitPinEligible() {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const stableHeight = coarse
    ? window.screen.height || window.innerHeight
    : window.innerHeight;
  return stableHeight >= PORTRAIT_PIN_MIN_HEIGHT;
}

function ReaderWords({
  words,
  kind,
}: {
  words: ReaderWord[];
  kind: "heading" | "lead";
}) {
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${kind}-${index}-${word.text}`}>
          <span data-belief-word={kind} className="inline-block">
            {word.accent ? (
              <em className="font-serif-italic font-normal text-accent-solid italic">
                {word.text}
              </em>
            ) : (
              word.text
            )}
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/**
 * 01–02 · The belief → Selected work.
 *
 * Default (SSR / no-JS / reduced motion): two stacked full sections — the
 * Belief reader at full ink, then the Daylight Selected Work sheet (four
 * full-bleed image plates, no visible title).
 *
 * Motion: one pinned stage. The reader arrives dim, pins at the top, and
 * scroll lights the words; after a short fully-lit hold the white folio sheet
 * rises over the Night layer carrying the four clear image plates; their
 * labels cascade in as the sheet lands, a short dwell lets the index register,
 * and the pin releases into Method.
 *
 * Compact fallback (landscape/square phones, short viewports): no pin — the
 * reader highlight runs in flow and the Selected Work sheet follows directly.
 * Choreography: docs/MOTION.md §3, Opening sequence.
 */
export function OpeningSequence() {
  const stageRef = useRef<HTMLDivElement>(null);
  const nightRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const night = nightRef.current;
    const sheet = sheetRef.current;
    if (!stage || !night || !sheet) return;

    const headingWords = Array.from(
      night.querySelectorAll<HTMLElement>('[data-belief-word="heading"]'),
    );
    const leadWords = Array.from(
      night.querySelectorAll<HTMLElement>('[data-belief-word="lead"]'),
    );
    const labels = Array.from(
      sheet.querySelectorAll<HTMLElement>("[data-work-label]"),
    );

    const mm = gsap.matchMedia();
    let pinTimeline: gsap.core.Timeline | null = null;

    const setupPin = () => {
      // Collapse the stacked fallback into one held stage; mm.revert() restores
      // the GSAP-owned properties and the cleanup below restores the stage
      // height. The stage uses the large viewport height so the pinned sheet
      // fills the visible screen when mobile browser chrome is collapsed.
      const previousHeight = stage.style.height;
      const previousOverflow = stage.style.overflow;
      const largeViewport = CSS.supports("height", "100lvh");
      stage.style.height = largeViewport ? "100lvh" : "100vh";
      stage.style.overflow = "hidden";
      gsap.set(sheet, {
        position: "absolute",
        inset: 0,
        height: "auto",
        zIndex: 10,
        yPercent: 100,
      });
      gsap.set(headingWords, { opacity: DIM_HEADING });
      gsap.set(leadWords, { opacity: DIM_LEAD });
      gsap.set(labels, { opacity: 0 });

      let timeline: gsap.core.Timeline | null = null;
      let active = false;
      const syncSkin = () => {
        // Scrub completion can fire after onLeave while the timeline catches up;
        // only drive the override while the stage is actually active.
        if (!active || !timeline) {
          emitSkinOverride(null);
          return;
        }
        emitSkinOverride(timeline.progress() < DAYLIGHT_AT ? "night" : "daylight");
      };
      const enterSkin = () => {
        active = true;
        syncSkin();
      };
      const releaseSkin = () => {
        active = false;
        emitSkinOverride(null);
      };

      timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          // Pin length from the actual stage height (1 unit = 1 stage height)
          // so the timeline matches 100lvh on mobile regardless of browser chrome.
          end: () => `+=${Math.round(stage.clientHeight * TOTAL_UNITS)}`,
          pin: true,
          anticipatePin: 1,
          scrub: STAGE_SCRUB,
          invalidateOnRefresh: true,
          onUpdate: syncSkin,
          onScrubComplete: syncSkin,
          onEnter: enterSkin,
          onEnterBack: enterSkin,
          onLeave: releaseSkin,
          onLeaveBack: releaseSkin,
        },
      });

      // Dummy tween holds the final dwell (2.00 → 2.35) so the pin maps 1 unit = 1 stage height.
      const dwell = { value: 0 };

      timeline
        .to(
          headingWords,
          {
            opacity: 1,
            duration: HEADING_DURATION,
            stagger: HEADING_STAGGER,
          },
          0,
        )
        .to(
          leadWords,
          { opacity: 1, duration: LEAD_DURATION, stagger: LEAD_STAGGER },
          LEAD_START,
        )
        .to(sheet, { yPercent: 0, duration: RISE_DURATION }, RISE_START)
        .to(night, { yPercent: -4, duration: RISE_DURATION }, RISE_START)
        .to(
          labels,
          {
            opacity: 1,
            duration: LABEL_DURATION,
            stagger: LABEL_STAGGER,
            ease: "power2.out",
          },
          LABEL_REVEAL_AT,
        )
        .to(dwell, { value: 1, duration: DWELL_DURATION }, DWELL_START);

      pinTimeline = timeline;

      // Reloads / restored scroll positions can mount already inside the pin.
      if (timeline.scrollTrigger?.isActive) enterSkin();

      return () => {
        if (pinTimeline === timeline) pinTimeline = null;
        releaseSkin();
        stage.style.height = previousHeight;
        stage.style.overflow = previousOverflow;
      };
    };

    const setupInFlow = () => {
      gsap.set(headingWords, { opacity: DIM_HEADING });
      gsap.set(leadWords, { opacity: DIM_LEAD });

      const headingSpan =
        (headingWords.length - 1) * INFLOW_HEADING_STAGGER +
        INFLOW_HEADING_DURATION;
      const leadStart = headingSpan + INFLOW_LEAD_BREATH;

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: night,
            start: "top 78%",
            end: "bottom 55%",
            scrub: INFLOW_SCRUB,
            invalidateOnRefresh: true,
          },
        })
        .to(
          headingWords,
          {
            opacity: 1,
            duration: INFLOW_HEADING_DURATION,
            stagger: INFLOW_HEADING_STAGGER,
          },
          0,
        )
        .to(
          leadWords,
          {
            opacity: 1,
            duration: INFLOW_LEAD_DURATION,
            stagger: INFLOW_LEAD_STAGGER,
          },
          leadStart,
        );
    };

    mm.add(PIN_DESKTOP, setupPin);
    mm.add(PORTRAIT_MOTION, () =>
      portraitPinEligible() ? setupPin() : setupInFlow(),
    );
    mm.add(IN_FLOW_MOTION, setupInFlow);

    // Hero CTA “View selected work”: jump to the sheet landing (pin end when
    // pinned, section top in flow/reduced motion) instead of a dead route.
    const onSelectedWorkClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.(
        'a[href="#selected-work"]',
      );
      if (!link) return;
      // Capture phase + stopPropagation so Next <Link> does not run its own
      // hash navigation after this handler and overwrite the landing target.
      event.preventDefault();
      event.stopPropagation();
      const pinEnd = pinTimeline?.scrollTrigger?.end;
      const sheetTop =
        (sheetRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
      window.scrollTo({
        top: pinEnd ?? sheetTop,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    };
    document.addEventListener("click", onSelectedWorkClick, true);

    return () => {
      document.removeEventListener("click", onSelectedWorkClick, true);
      mm.revert();
      emitSkinOverride(null);
    };
  }, []);

  return (
    <div ref={stageRef} className="relative">
      {/* 01 · The belief — Night reader layer */}
      <section
        ref={nightRef}
        data-register="night"
        aria-labelledby="belief-heading"
        className="relative flex h-full min-h-svh flex-col bg-surface text-ui"
      >
        <div
          className={`${RAIL} flex flex-1 flex-col justify-center pt-24 pb-16 md:pb-20 xl:pb-24`}
        >
          <div className="flex flex-col">
            <p className="flex items-center justify-center gap-2.5 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
              <span className="tabular-nums">{belief.index}</span>
              <span aria-hidden="true" className="h-px w-5 bg-current opacity-70" />
              <span>{belief.label}</span>
            </p>
            <h2
              id="belief-heading"
              className="mx-auto mt-7 mb-0 max-w-280 text-center font-sans text-[32px] leading-[1.14] font-normal tracking-[-0.028em] text-strong lg:mt-9 lg:text-[64px] lg:leading-[1.07]"
            >
              <ReaderWords words={STATEMENT_WORDS} kind="heading" />
            </h2>
            <p className="mx-auto mt-6 mb-0 max-w-150 text-center text-[15px] leading-[1.62] text-ui-80 lg:mt-7 lg:text-[18px] lg:leading-[1.6]">
              <ReaderWords words={LEAD_WORDS} kind="lead" />
            </p>
            <span
              aria-hidden="true"
              className="mx-auto mt-10 block h-px w-9 bg-accent-solid opacity-60 lg:mt-12"
            />
          </div>
        </div>
      </section>

      {/* 02 · Selected work — clear full-bleed plates on the rising Daylight sheet */}
      <section
        ref={sheetRef}
        id="selected-work"
        data-register="daylight"
        data-skin="daylight"
        aria-labelledby={SELECTED_WORK_HEADING_ID}
        className="relative h-svh overflow-hidden rounded-t-[22px] bg-surface text-ui lg:rounded-t-[28px]"
      >
        <SelectedWorkIndex />
      </section>
    </div>
  );
}
