"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectFlagshipChapter } from "@/content/projects";
import { RAIL } from "@/lib/layout";
import { getProjectMedia } from "../project-media";
import { Reveal } from "./reveal";
import { SectionKicker } from "./section-kicker";

/**
 * 02 — Reading the building. An annotated perspective: numbered pins sit on
 * the image, the full legend is always visible below/beside it, and pointer,
 * focus or tap highlights the matching callout. No hover-only information.
 */
export function ProjectReading({
  number,
  reading,
}: {
  number: string;
  reading: ProjectFlagshipChapter["reading"];
}) {
  const media = getProjectMedia(reading.imageKey);
  const [activeId, setActiveId] = useState(reading.annotations[0]?.id ?? "");

  return (
    <section
      data-project-reading
      data-register="night"
      data-skin="night"
      aria-labelledby="project-reading-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pb-20 pt-16 md:pt-20 lg:pb-28 lg:pt-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <SectionKicker number={number} label="Reading" />

          <Reveal className="mt-8 max-w-200 lg:mt-10">
            <h2
              id="project-reading-heading"
              className="m-0 max-w-190 font-sans text-[clamp(34px,4.2vw,60px)] leading-[1.04] font-normal tracking-[-0.035em] text-strong"
            >
              {reading.heading.before}
              <em className="font-serif-italic font-normal text-accent-solid italic">
                {reading.heading.accent}
              </em>
              {reading.heading.after}
            </h2>
            <p className="mt-5 mb-0 max-w-140 text-[15px] leading-[1.65] text-ui-80 lg:text-[16px]">
              {reading.intro}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-x-10">
            <Reveal className="lg:col-span-6" y={28}>
              <figure className="m-0">
                <div className="relative aspect-4/5 overflow-hidden rounded-xs border border-hairline bg-surface-raised">
                  <Image
                    src={media}
                    alt={reading.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 560px"
                    className="object-cover object-center"
                  />
                  {reading.annotations.map((annotation) => {
                    const active = activeId === annotation.id;
                    return (
                      <div
                        key={annotation.id}
                        data-annotation-pin={annotation.id}
                        aria-hidden="true"
                        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                        style={{
                          left: `${annotation.x}%`,
                          top: `${annotation.y}%`,
                        }}
                      >
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full border font-sans text-[9px] leading-none font-medium tracking-[0.04em] tabular-nums backdrop-blur-sm transition-colors duration-200 motion-reduce:transition-none ${
                            active
                              ? "border-accent-solid bg-accent-solid text-black"
                              : "border-white/70 bg-black/55 text-white"
                          }`}
                        >
                          {annotation.number}
                        </span>
                        <span
                          className={`absolute top-1/2 hidden -translate-y-1/2 items-center sm:flex ${
                            annotation.side === "right"
                              ? "left-full ml-1 flex-row"
                              : "right-full mr-1 flex-row-reverse"
                          }`}
                        >
                          <span
                            className={`h-px w-5 transition-colors duration-200 motion-reduce:transition-none ${
                              active ? "bg-accent-solid" : "bg-white/70"
                            }`}
                          />
                          <span
                            className={`whitespace-nowrap rounded-full border px-2.5 py-1 font-sans text-[9px] leading-3 font-medium tracking-[0.14em] uppercase backdrop-blur-sm transition-colors duration-200 motion-reduce:transition-none ${
                              active
                                ? "border-accent-solid/70 bg-black/70 text-strong"
                                : "border-transparent bg-black/55 text-white/90"
                            }`}
                          >
                            {annotation.label}
                          </span>
                        </span>
                      </div>
                    );
                  })}
                </div>
                <figcaption className="mt-3 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
                  {reading.caption}
                </figcaption>
              </figure>
            </Reveal>

            <div className="lg:col-span-5 lg:col-start-8">
              <div
                role="group"
                aria-label="Reading the building — annotations"
                className="border-b border-hairline"
              >
                {reading.annotations.map((annotation) => {
                  const active = activeId === annotation.id;
                  return (
                    <button
                      key={annotation.id}
                      type="button"
                      data-annotation-control={annotation.id}
                      aria-pressed={active}
                      onPointerEnter={() => setActiveId(annotation.id)}
                      onFocus={() => setActiveId(annotation.id)}
                      onClick={() => setActiveId(annotation.id)}
                      className="relative block w-full cursor-pointer border-t border-hairline py-4 pr-2 pl-5 text-left transition-colors duration-200 hover:bg-white/[0.03] focus-visible:bg-white/[0.05] motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-px bg-accent-solid transition-opacity duration-300 motion-reduce:transition-none ${
                          active ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <span className="flex items-baseline gap-3">
                        <span className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                          {annotation.number}
                        </span>
                        <span className="font-sans text-[15px] leading-snug font-medium tracking-[-0.01em] text-strong">
                          {annotation.title}
                        </span>
                      </span>
                      <span className="mt-1.5 block text-[14px] leading-[1.62] text-ui-80">
                        {annotation.body}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
