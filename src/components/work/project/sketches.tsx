import Image from "next/image";
import type { ProjectSketchesContent } from "@/content/projects";
import { RAIL } from "@/lib/layout";
import { getProjectMedia } from "../project-media";
import { BackToCoverLink } from "./back-to-cover-link";
import { Reveal } from "./reveal";
import { SectionKicker } from "./section-kicker";

/**
 * 01 — First marks. One or two loose graphite/charcoal studies of the project
 * on warm paper, immediately after the Overture. The studies point back to
 * the final view; a quiet anchor returns to the cover plate.
 */
export function ProjectSketches({
  number,
  sketches,
}: {
  number: string;
  sketches: ProjectSketchesContent;
}) {
  return (
    <section
      data-project-sketches
      data-register="night"
      data-skin="night"
      aria-labelledby="project-sketches-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pb-20 pt-16 md:pt-20 lg:pb-28 lg:pt-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <SectionKicker number={number} label="First marks" />
            <BackToCoverLink />
          </div>

          <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
            <Reveal className="lg:col-span-7">
              <h2
                id="project-sketches-heading"
                className="m-0 max-w-190 font-sans text-[clamp(34px,4.2vw,60px)] leading-[1.04] font-normal tracking-[-0.035em] text-strong"
              >
                {sketches.heading.before}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {sketches.heading.accent}
                </em>
                {sketches.heading.after}
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:self-end">
              <p className="m-0 text-[15px] leading-[1.65] text-ui-80 lg:text-[16px]">
                {sketches.intro}
              </p>
            </Reveal>
          </div>

          <Reveal
            className={`mt-10 grid gap-8 lg:mt-12 ${
              sketches.items.length > 1
                ? "md:grid-cols-2 lg:gap-x-10"
                : "max-w-190"
            }`}
            stagger={0.08}
          >
            {sketches.items.map((item) => (
              <figure key={item.index} className="m-0">
                <div className="relative aspect-4/3 overflow-hidden rounded-xs border border-hairline bg-surface-raised">
                  <Image
                    src={getProjectMedia(item.imageKey)}
                    alt={item.alt}
                    fill
                    sizes={
                      sketches.items.length > 1
                        ? "(max-width: 767px) 100vw, 560px"
                        : "(max-width: 767px) 100vw, 760px"
                    }
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="mt-4 border-t border-hairline pt-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-sans text-[15px] leading-snug font-medium tracking-[-0.01em] text-strong">
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-1.5 mb-0 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
                    {item.medium}
                  </p>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
