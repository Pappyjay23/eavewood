import type { ProjectChapter } from "@/content/projects";
import type { WorkProject } from "@/content/home";
import { workProjects } from "@/content/work";
import { ProjectCoverPlate } from "./cover-plate";

const TOTAL = String(workProjects.length).padStart(2, "0");

/**
 * Overture — the project cover. Night: uncropped 4:5 plate on the right
 * (full height on desktop; leading on mobile), title block left. The plate
 * shares its ViewTransition name with the /work preview so the index plate
 * becomes the cover.
 */
export function ProjectCover({
  project,
  chapter,
}: {
  project: WorkProject;
  chapter: ProjectChapter;
}) {
  return (
    <section
      id="project-cover"
      data-project-cover
      data-register="night"
      data-skin="night"
      aria-labelledby="project-title"
      className="relative bg-surface text-ui"
    >
      <div className="flex flex-col-reverse lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col px-5 pb-10 pt-9 md:px-8 lg:min-h-svh lg:pb-12 lg:pt-32 xl:pl-[calc((100vw-75rem)/2+2rem)] xl:pr-14">
          <div className="flex animate-cover-rise items-center justify-between gap-4 motion-reduce:animate-none">
            <p className="flex items-center gap-2.5 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
              <span className="tabular-nums">{project.index}</span>
              <span aria-hidden="true" className="h-px w-5 bg-current opacity-70" />
              <span>{chapter.cover.kicker}</span>
            </p>
            <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase tabular-nums">
              {project.index} / {TOTAL}
            </p>
          </div>

          <div className="mt-14 lg:mt-24">
            <h1
              id="project-title"
              className="mt-0 mb-0 max-w-[9ch] font-sans text-[clamp(48px,7vw,104px)] leading-[0.92] font-normal tracking-[-0.045em] text-strong"
            >
              <span
                className="block animate-cover-rise motion-reduce:animate-none"
                style={{ animationDelay: "80ms" }}
              >
                {project.title[0]}
              </span>{" "}
              <em
                className="block animate-cover-rise font-serif-italic font-normal text-accent-solid italic motion-reduce:animate-none"
                style={{ animationDelay: "160ms" }}
              >
                {project.title[1]}
              </em>
            </h1>
            <p
              className="mt-7 mb-0 max-w-112 animate-cover-rise text-[16px] leading-[1.62] text-ui-80 motion-reduce:animate-none lg:mt-8 lg:text-[17px] lg:leading-[1.6]"
              style={{ animationDelay: "240ms" }}
            >
              {chapter.cover.thesis}
            </p>
          </div>

          <div
            className="mt-12 animate-cover-rise lg:mt-auto lg:pt-16 motion-reduce:animate-none"
            style={{ animationDelay: "320ms" }}
          >
            <dl className="grid max-w-120 grid-cols-2 gap-x-6 gap-y-4 border-t border-hairline pt-5">
              {project.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-sans text-[9px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="m-0 mt-1 font-sans text-[13px] leading-snug font-medium text-strong">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ProjectCoverPlate project={project} />
      </div>
    </section>
  );
}
