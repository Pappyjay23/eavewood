import type { WorkProject } from "@/content/home";
import type { ProjectFlagshipChapter } from "@/content/projects";
import { RAIL } from "@/lib/layout";
import { FlagshipDetailDrawing } from "../drawings/flagship-drawings";
import { DrawingFigure } from "../drawings/primitives";
import { Reveal } from "./reveal";
import { SectionKicker } from "./section-kicker";

/**
 * 05/06 — Materials, detail and record (Daylight). A flat material palette,
 * one enlarged wing-edge detail sheet, the title-block facts and credits.
 * Section numbers are supplied by the page so the daylight plates renumber
 * cleanly while the warm-hour interlude awaits its Flow plates.
 */
export function ProjectDetailRecord({
  slug,
  materialsNumber,
  recordNumber,
  materials,
  record,
}: {
  slug: WorkProject["slug"];
  materialsNumber: string;
  recordNumber: string;
  materials: ProjectFlagshipChapter["materials"];
  record: ProjectFlagshipChapter["record"];
}) {
  return (
    <section
      data-project-detail
      data-register="daylight"
      data-skin="daylight"
      aria-labelledby="project-materials-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pb-20 pt-16 md:pt-20 lg:pb-28 lg:pt-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <SectionKicker number={materialsNumber} label="Materials & detail" />

          <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
            <Reveal className="lg:col-span-7">
              <h2
                id="project-materials-heading"
                className="m-0 max-w-190 font-sans text-[clamp(34px,4.2vw,60px)] leading-[1.04] font-normal tracking-[-0.035em] text-strong"
              >
                {materials.heading.before}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {materials.heading.accent}
                </em>
                {materials.heading.after}
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:self-end">
              <p className="m-0 text-[15px] leading-[1.65] text-ui-80 lg:text-[16px]">
                {materials.intro}
              </p>
            </Reveal>
          </div>

          <Reveal
            className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6"
            stagger={0.06}
          >
            {materials.items.map((item) => (
              <div key={item.index}>
                <div
                  aria-hidden="true"
                  className="aspect-4/3 w-full rounded-[3px] border border-hairline"
                  style={{ background: item.swatch }}
                />
                <p className="mt-3.5 flex items-center gap-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                  {item.index}
                  <span aria-hidden="true" className="h-px w-4 bg-current opacity-60" />
                </p>
                <h3 className="mt-1.5 mb-0 font-sans text-[14px] leading-snug font-medium tracking-[-0.005em] text-strong">
                  {item.name}
                </h3>
                <p className="mt-1 mb-0 text-[13px] leading-normal text-muted">
                  {item.use}
                </p>
              </div>
            ))}
          </Reveal>

          <div className="mt-16 grid gap-10 border-t border-hairline pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:pt-12">
            <Reveal className="lg:col-span-7">
              <DrawingFigure
                caption={materials.detail.caption}
                alt={materials.detail.alt}
              >
                <FlagshipDetailDrawing
                  slug={slug}
                  className="block h-auto w-full"
                />
              </DrawingFigure>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:pt-1" stagger={0.06}>
              <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
                Detail
              </p>
              <h3 className="mt-3 mb-0 font-sans text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-medium tracking-tight text-strong">
                {materials.detail.title}
              </h3>
              <p className="mt-4 mb-0 text-[15px] leading-[1.66] text-ui-80">
                {materials.detail.body}
              </p>
            </Reveal>
          </div>
        </div>

        <div
          id="record"
          data-project-record
          aria-labelledby="project-record-heading"
          className="mt-20 border-t border-hairline pt-8 md:mt-24 md:pt-10"
        >
          <SectionKicker number={recordNumber} label="Record" />

          <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
            <Reveal className="lg:col-span-7">
              <h2
                id="project-record-heading"
                className="m-0 max-w-190 font-sans text-[clamp(34px,4.2vw,60px)] leading-[1.04] font-normal tracking-[-0.035em] text-strong"
              >
                {record.heading.before}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {record.heading.accent}
                </em>
                {record.heading.after}
              </h2>
              <dl className="mt-8 border-b border-hairline lg:mt-10">
                {record.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[110px_1fr] gap-x-4 border-t border-hairline py-3.5 sm:grid-cols-[160px_1fr]"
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

            <Reveal className="lg:col-span-5 lg:col-start-8" stagger={0.07}>
              <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
                Credits
              </p>
              <ul className="mt-4 list-none p-0">
                {record.credits.map((credit) => (
                  <li key={credit.role} className="border-t border-hairline py-3.5">
                    <span className="block font-sans text-[10px] leading-3.5 font-medium tracking-[0.14em] text-muted uppercase">
                      {credit.role}
                    </span>
                    <span className="mt-1 block font-sans text-[15px] leading-snug font-medium text-strong">
                      {credit.name}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 mb-0 max-w-110 font-sans text-[20px] leading-[1.35] font-normal tracking-[-0.02em] text-strong lg:text-[24px]">
                {record.closing}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
