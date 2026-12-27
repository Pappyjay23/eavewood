import type { ProjectFlagshipChapter } from "@/content/projects";
import { RAIL } from "@/lib/layout";
import { Reveal } from "./reveal";
import { SectionKicker } from "./section-kicker";

/** 01 — Note: a short foreword on the brief and the central idea. */
export function ProjectNote({
  number,
  note,
}: {
  number: string;
  note: ProjectFlagshipChapter["note"];
}) {
  return (
    <section
      data-project-note
      data-register="night"
      data-skin="night"
      aria-labelledby="project-note-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pb-20 pt-16 md:pt-20 lg:pb-28 lg:pt-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <SectionKicker number={number} label="Note" />

          <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
            <Reveal className="lg:col-span-7">
              <h2
                id="project-note-heading"
                className="m-0 max-w-190 font-sans text-[clamp(34px,4.2vw,60px)] leading-[1.04] font-normal tracking-[-0.035em] text-strong"
              >
                {note.heading.before}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {note.heading.accent}
                </em>
                {note.heading.after}
              </h2>
            </Reveal>

            <Reveal className="space-y-5 lg:col-span-5 lg:col-start-8 lg:pt-2" stagger={0.08}>
              {note.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="m-0 text-[15px] leading-[1.68] text-ui-80 lg:text-[16px]"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
