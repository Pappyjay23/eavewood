"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProjectVisual } from "@/components/home/project-visuals";
import { ArrowRightIcon } from "@/components/ui/icons";
import { PlateTransition } from "@/components/work/plate-transition";
import { liveProjectSlugs } from "@/content/project-status";
import { workProjects } from "@/content/work";
import { gsap, ScrollTrigger } from "@/lib/motion";

const TOTAL_LABEL = String(workProjects.length).padStart(2, "0");
const PREVIEW_QUERY = "(min-width: 1024px)";

/**
 * /work — the Night architectural register. Seven hairline rows on the left;
 * a sticky uncropped 4:5 preview plate on the right follows the row crossing
 * the reading line (~60% viewport), overridden by pointer hover or keyboard
 * focus while active. Mobile/tablet hides the rail and gives each row its own
 * inline hairline-edged plate. Everything is present without JS.
 */
export function WorkIndex() {
  const registerRef = useRef<HTMLDivElement>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [focusIndex, setFocusIndex] = useState<number | null>(null);

  const activeIndex = focusIndex ?? hoverIndex ?? scrollIndex;
  const activeProject = workProjects[activeIndex];

  // Scroll-synced active row — desktop only, where the sticky preview lives.
  // One ScrollTrigger over the register computes which row last crossed the
  // 60% reading line, so jumps, reverse scroll and restored positions all sync
  // without pinning or scrubbing. On tall viewports (where the reading line
  // already sits past the second row at scroll 0) it falls back to evenly
  // distributed scroll-progress thresholds so 01 stays active at the top and
  // 07 at the bottom.
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(PREVIEW_QUERY, () => {
      const root = registerRef.current;
      if (!root) return;

      const rows = Array.from(
        root.querySelectorAll<HTMLElement>("[data-work-row]"),
      );
      if (!rows.length) return;

      const sync = () => {
        const scrollY = window.scrollY;
        const line = window.innerHeight * 0.6;
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const lastRow = rows.length - 1;

        // Scroll position at which each row's top crosses the 60% reading
        // line (absolute document threshold).
        const activation = rows.map(
          (row) => row.getBoundingClientRect().top + scrollY - line,
        );
        const compressed =
          maxScroll <= 0 ||
          (rows.length > 1 && activation[1] <= 0) ||
          activation[lastRow] > maxScroll;

        let next = 0;
        if (compressed) {
          const progress =
            maxScroll > 0
              ? Math.min(1, Math.max(0, scrollY / maxScroll))
              : 0;
          const rowIndex = Math.round(progress * lastRow);
          const index = workProjects.findIndex(
            (project) => project.slug === rows[rowIndex]?.dataset.workRow,
          );
          if (index >= 0) next = index;
        } else {
          for (let i = 0; i < rows.length; i++) {
            if (activation[i] > scrollY) break;
            const index = workProjects.findIndex(
              (project) => project.slug === rows[i].dataset.workRow,
            );
            if (index >= 0) next = index;
          }
        }

        setScrollIndex((prev) => (prev === next ? prev : next));
      };

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onUpdate: sync,
        onRefresh: sync,
        onLeave: sync,
        onLeaveBack: sync,
        onToggle: sync,
      });

      sync();

      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  // Scrolling clears a stationary hover so the preview keeps following the
  // reading line; pointer movement over a row arms hover again.
  useEffect(() => {
    if (hoverIndex === null) return;
    const clearHover = () => setHoverIndex(null);
    window.addEventListener("scroll", clearHover, { passive: true });
    return () => window.removeEventListener("scroll", clearHover);
  }, [hoverIndex]);

  return (
    <div
      ref={registerRef}
      className="mt-12 grid grid-cols-1 gap-y-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14"
    >
      <div
        className="lg:col-span-7"
        onMouseLeave={() => setHoverIndex(null)}
        onBlur={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setFocusIndex(null);
          }
        }}
      >
        <div className="border-b border-hairline">
          {workProjects.map((project, index) => {
            const active = index === activeIndex;

            return (
              <Link
                key={project.slug}
                href={project.href}
                prefetch={liveProjectSlugs.has(project.slug)}
                data-work-row={project.slug}
                data-active={active ? "" : undefined}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse") return;
                  setHoverIndex((prev) => (prev === index ? prev : index));
                }}
                onFocus={() => setFocusIndex(index)}
                style={{ animationDelay: `${240 + index * 50}ms` }}
                className="group relative block animate-cover-rise border-t border-hairline py-6 motion-reduce:animate-none lg:py-7"
              >
                {/* Touch / mobile inline plate — uncropped 4:5 */}
                <div className="mb-5 max-w-105 lg:hidden">
                  <div className="relative aspect-4/5 overflow-hidden rounded-xs border border-hairline bg-surface-raised">
                    <ProjectVisual
                      project={project}
                      variant="plate"
                      decorative
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="block font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                    {project.index}
                  </span>
                  <span className="block font-sans text-[9px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
                    {project.tag}
                  </span>
                </div>

                <h2 className="mt-2.5 mb-0 max-w-140 font-sans text-[clamp(27px,3vw,40px)] leading-[1.02] font-medium tracking-[-0.03em] text-strong">
                  {project.title[0]}{" "}
                  <em className="font-serif-italic font-normal italic text-accent-solid">
                    {project.title[1]}
                  </em>
                </h2>

                <p className="mt-3 mb-0 max-w-140 text-[14px] leading-[1.62] text-ui-80 lg:text-[15px] lg:leading-[1.6]">
                  {project.note}
                </p>

                <div className="mt-5 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="block font-sans text-[10px] leading-3.5 font-medium tracking-[0.14em] text-muted uppercase">
                    {project.meta}{" "}
                    <span aria-hidden="true">·</span>{" "}
                    <span className="tabular-nums">{project.year}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-strong uppercase">
                    View project
                    <ArrowRightIcon className="block h-3.5 w-3.5 text-accent-solid transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </div>

                {/* Active row hairline */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 block h-px origin-left bg-accent-solid transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Desktop sticky preview plate */}
      <aside className="hidden lg:col-span-5 lg:block" aria-hidden="true">
        <div
          className="animate-cover-rise motion-reduce:animate-none lg:sticky lg:top-28"
          style={{ animationDelay: "260ms" }}
        >
          <div className="relative aspect-4/5">
            {workProjects.map((project, index) => (
              <PlateTransition
                key={project.slug}
                name={`work-plate-${project.slug}`}
                share={index === activeIndex ? "morph" : "none"}
              >
                <div
                  data-work-preview={project.slug}
                  style={{ animationDelay: "300ms" }}
                  className={`absolute inset-0 animate-cover-plate overflow-hidden rounded-xs border border-hairline bg-surface-raised transition-[opacity,translate] duration-300 ease-out motion-reduce:animate-none motion-reduce:transition-none ${
                    index === activeIndex
                      ? "z-1 translate-y-0 opacity-100"
                      : "pointer-events-none z-0 translate-y-3 opacity-0"
                  }`}
                >
                  <ProjectVisual project={project} variant="plate" decorative />
                </div>
              </PlateTransition>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
            <span className="tabular-nums text-accent-solid">
              {activeProject.index} / {TOTAL_LABEL}
            </span>
            <span>{activeProject.tag}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
