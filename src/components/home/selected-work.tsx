"use client";

import { useEffect, useRef } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import { homeContent, type WorkProject } from "@/content/home";
import { emitWorkPreview } from "@/lib/work-preview";
import { ProjectVisual } from "./project-visuals";

const { work } = homeContent;

/** Shared with the sheet section's aria-labelledby. */
export const SELECTED_WORK_HEADING_ID = "selected-work-heading";

/**
 * Every plate uses Night roles (white + amber type) over one simple overlay
 * language: three slight DARK local gradients only — no white scrims, no
 * washes, no blur, nothing touching the centre of the image. Light source
 * plates take a slightly stronger dark edge so white type stays legible.
 */
const SCRIM = {
  light: {
    top: "bg-linear-to-b from-black/74 via-black/58 to-transparent",
    bottom: "bg-linear-to-t from-black/76 via-black/46 to-transparent",
    left: "bg-linear-to-r from-black/72 via-black/52 to-transparent",
  },
  dark: {
    top: "bg-linear-to-b from-black/62 via-black/36 to-transparent",
    bottom: "bg-linear-to-t from-black/70 via-black/34 to-transparent",
    left: "bg-linear-to-r from-black/62 via-black/28 to-transparent",
  },
} as const;

/**
 * 02 · Selected work — four full-bleed clear image plates filling the full
 * viewport height from the very top edge, behind the fixed Daylight header.
 * No visible section title; the heading is sr-only. Plate copy sits below
 * the header. Mobile/tablet: full-height horizontal snap strip. Clicking any
 * plate opens the shared preview dialog (work-preview.tsx).
 */
export function SelectedWorkIndex() {
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    /**
     * Trackpad / wheel scrolling over the full-viewport horizontal strip often
     * carries a small horizontal delta. Browsers latch that gesture to the
     * strip and swallow the vertical delta, so the page hangs midway through
     * the sheet rise (reproduced in Chrome DevTools mobile emulation and with
     * a trackpad; see Chromium issue 326091169). Route vertical-dominant
     * gestures to the page ourselves and leave horizontal gestures to the
     * native strip scroll + snap.
     */
    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey) return;
      // Only the mobile/tablet strip scrolls sideways; the lg grid is not a
      // horizontal scroller and must keep native wheel behaviour.
      if (strip.scrollWidth <= strip.clientWidth + 1) return;

      const unit =
        event.deltaMode === 1
          ? 40
          : event.deltaMode === 2
            ? window.innerHeight
            : 1;
      const dx = event.deltaX * unit;
      const dy = event.deltaY * unit;
      if (dx === 0 && dy === 0) return;

      if (Math.abs(dy) >= Math.abs(dx)) {
        event.preventDefault();
        window.scrollBy(0, dy);
      }
    };

    strip.addEventListener("wheel", onWheel, { passive: false });
    return () => strip.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="h-full w-full">
      <h2 id={SELECTED_WORK_HEADING_ID} className="sr-only">
        {work.label} — four projects
      </h2>
      <div
        ref={stripRef}
        className="flex h-full w-full snap-x snap-mandatory gap-0 overflow-x-auto overscroll-x-contain scrollbar-none [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:grid-rows-1 lg:overflow-visible"
      >
        {work.projects.map((project) => (
          <SelectedWorkCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}

function SelectedWorkCard({ project }: { project: WorkProject }) {
  const title = `${project.title[0]} ${project.title[1]}`;
  const scrim = SCRIM[project.tone];

  return (
    <button
      type="button"
      data-work-card={project.slug}
      data-register="night"
      aria-haspopup="dialog"
      aria-label={`Open ${title} preview — ${project.meta}, ${project.year}`}
      onClick={(event) => emitWorkPreview(project.slug, event.currentTarget)}
      className="group relative block h-full min-h-0 w-[82vw] shrink-0 cursor-pointer snap-start overflow-hidden text-left focus-visible:outline-offset-[-4px] sm:w-[56vw] md:w-[44vw] lg:w-auto"
    >
      {/* Full-bleed plate — eases forward on hover/focus */}
      <span
        aria-hidden="true"
        className="absolute inset-0 block transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none"
      >
        <ProjectVisual project={project} variant="card" decorative />
      </span>

      {/* Slight dark local scrims only — no white overlay; image centre untouched */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 z-1 block h-[28%] ${scrim.top}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-1 block h-[20%] ${scrim.bottom}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-1 block w-full h-full bg-linear-to-b from-black/74 via-black/38 to-transparent`}
      />

      {/* Index + title — inset below the fixed header (56px mobile / 64px lg) */}
      <span
        data-work-label
        className="absolute inset-x-0 top-0 z-3 block px-5 pt-19 pb-5 lg:pt-21 xl:px-7 xl:pt-23 xl:pb-7"
      >
        <span className="block font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] uppercase tabular-nums text-strong">
          {project.index}
        </span>
        <span className="mt-2.5 block font-sans text-[clamp(26px,2.35vw,36px)] leading-[1.02] font-medium tracking-[-0.03em] text-strong">
          {project.title[0]}{" "}
          <em className="font-serif-italic font-normal italic text-accent-solid">
            {project.title[1]}
          </em>
        </span>
      </span>

      {/* Vertical program label */}
      <span
        data-work-label
        aria-hidden="true"
        className="absolute top-1/2 left-5 z-3 -translate-y-1/2 rotate-180 font-sans text-[9px] leading-none font-medium tracking-[0.32em] text-strong uppercase [writing-mode:vertical-rl] xl:left-7"
      >
        {project.sideLabel}
      </span>

      {/* Meta + year + open affordance */}
      <span data-work-label className="absolute inset-x-0 bottom-0 z-3 flex items-end justify-between gap-3 p-5 xl:p-7">
        <span className="block min-w-0 font-sans text-[9px] leading-3.5 font-medium tracking-[0.12em] text-strong uppercase xl:text-[10px]">
          {project.meta}
        </span>
        <span className="flex shrink-0 items-center gap-2 font-sans text-[9px] leading-3.5 font-medium tracking-[0.12em] text-strong uppercase tabular-nums xl:text-[10px]">
          {project.year}
          <ArrowRightIcon className="block h-3.5 w-3.5 text-accent-solid transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transition-none" />
        </span>
      </span>
    </button>
  );
}
