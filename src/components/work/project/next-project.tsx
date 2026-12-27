import Link from "next/link";
import { ProjectVisual } from "@/components/home/project-visuals";
import { ArrowRightIcon } from "@/components/ui/icons";
import { PlateTransition } from "@/components/work/plate-transition";
import type { WorkProject } from "@/content/home";
import { workProjects } from "@/content/work";
import { RAIL } from "@/lib/layout";

const TOTAL = String(workProjects.length).padStart(2, "0");

/**
 * Next project handoff (Night). Completes the loop through all seven chapters;
 * the next plate carries the shared ViewTransition name so the next cover
 * continues from the same plate.
 */
export function ProjectNext({
  nextProject,
  prefetch,
}: {
  nextProject: WorkProject;
  prefetch: boolean;
}) {
  return (
    <section
      data-project-next
      data-register="night"
      data-skin="night"
      aria-labelledby="next-project-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pb-20 pt-16 md:pt-20 lg:pb-28 lg:pt-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <div className="flex items-center justify-between gap-4">
            <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
              Next project
            </p>
            <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase tabular-nums">
              {nextProject.index} / {TOTAL}
            </p>
          </div>

          <Link
            href={nextProject.href}
            prefetch={prefetch}
            data-next-project={nextProject.slug}
            className="group mt-8 grid items-center gap-10 focus-visible:outline-offset-4 lg:mt-10 lg:grid-cols-12 lg:gap-x-10"
          >
            <div className="lg:col-span-7">
              <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
                {nextProject.meta}
              </p>
              <h2
                id="next-project-heading"
                className="mt-4 mb-0 max-w-220 font-sans text-[clamp(42px,5.8vw,88px)] leading-[0.96] font-normal tracking-[-0.04em] text-strong"
              >
                {nextProject.title[0]}{" "}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {nextProject.title[1]}
                </em>
              </h2>
              <p className="mt-5 mb-0 max-w-112 text-[15px] leading-[1.65] text-ui-80 lg:text-[16px]">
                {nextProject.note}
              </p>
              <span className="mt-8 inline-flex items-center gap-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-strong uppercase">
                Open project
                <ArrowRightIcon className="block h-3.5 w-3.5 text-accent-solid transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none" />
              </span>
            </div>

            <div className="lg:col-span-5">
              <PlateTransition name={`work-plate-${nextProject.slug}`}>
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-xs border border-hairline bg-surface-raised">
                  <span className="absolute inset-0 block transition-transform duration-700 ease-out group-hover:scale-[1.015] group-focus-visible:scale-[1.015] motion-reduce:transition-none motion-reduce:transform-none">
                    <ProjectVisual
                      project={nextProject}
                      variant="plate"
                      decorative
                    />
                  </span>
                </div>
              </PlateTransition>
            </div>
          </Link>

          <div className="mt-12 border-t border-hairline pt-6 md:mt-16">
            <Link
              href="/work"
              className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase underline decoration-hairline underline-offset-4 transition-colors duration-200 hover:text-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
            >
              All selected work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
