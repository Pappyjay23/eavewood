import type { WorkProject } from "@/content/home";
import type { ProjectCompactSpread as ProjectCompactSpreadContent } from "@/content/projects";
import { RAIL } from "@/lib/layout";
import { CompactProjectDrawing } from "../drawings/compact-drawings";
import { Reveal } from "./reveal";
import { SectionKicker } from "./section-kicker";

/**
 * Compact chapter — Daylight single spread. A code-built drawing pair (plan +
 * section), a short statement, the project facts and credits. Register changes
 * only at the section seam; the optional Warm hour follows in Night.
 */
export function ProjectCompactSpread({
  number,
  slug,
  spread,
}: {
  number: string;
  slug: WorkProject["slug"];
  spread: ProjectCompactSpreadContent;
}) {
  return (
    <section
      data-project-spread
      data-register="daylight"
      data-skin="daylight"
      aria-labelledby="project-spread-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pb-20 pt-16 md:pt-20 lg:pb-28 lg:pt-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <SectionKicker number={number} label="The project" />

          <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-14">
            <Reveal
              className="lg:col-span-5 lg:col-start-1 lg:row-start-1"
              stagger={0.08}
            >
              <h2
                id="project-spread-heading"
                className="m-0 max-w-190 font-sans text-[clamp(34px,4.2vw,60px)] leading-[1.04] font-normal tracking-[-0.035em] text-strong"
              >
                {spread.heading.before}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {spread.heading.accent}
                </em>
                {spread.heading.after}
              </h2>
              <div className="mt-5 space-y-4">
                {spread.intro.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="m-0 text-[15px] leading-[1.66] text-ui-80 lg:text-[16px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {spread.drawings.map((drawing, index) => (
              <Reveal
                key={drawing.id}
                className={
                  index === 0
                    ? "order-2 lg:order-0 lg:col-span-7 lg:col-start-6 lg:row-start-1"
                    : "order-3 lg:order-0 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-2"
                }
                y={28}
              >
                <CompactProjectDrawing
                  slug={slug}
                  drawingId={drawing.id}
                  caption={drawing.caption}
                  alt={drawing.alt}
                />
              </Reveal>
            ))}

            <Reveal className="order-4 lg:order-0 lg:col-span-5 lg:col-start-1 lg:row-start-2">
              <dl className="border-b border-hairline">
                {spread.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[110px_1fr] gap-x-4 border-t border-hairline py-3.5 sm:grid-cols-[140px_1fr]"
                  >
                    <dt className="font-sans text-[10px] leading-4 font-medium tracking-[0.16em] text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="m-0 font-sans text-[15px] leading-snug font-medium text-strong tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal
              className="order-5 lg:order-0 lg:col-span-5 lg:col-start-1 lg:row-start-3"
              stagger={0.06}
            >
              <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
                Credits
              </p>
              <ul className="mt-4 list-none p-0">
                {spread.credits.map((credit) => (
                  <li
                    key={credit.role}
                    className="border-t border-hairline py-3.5"
                  >
                    <span className="block font-sans text-[10px] leading-3.5 font-medium tracking-[0.14em] text-muted uppercase">
                      {credit.role}
                    </span>
                    <span className="mt-1 block font-sans text-[15px] leading-snug font-medium text-strong">
                      {credit.name}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 mb-0 max-w-110 font-sans text-[20px] leading-[1.35] font-normal tracking-[-0.02em] text-strong lg:text-[22px]">
                {spread.closing}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
