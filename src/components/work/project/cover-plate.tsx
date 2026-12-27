"use client";

import { ViewTransition } from "react";
import { ProjectVisual } from "@/components/home/project-visuals";
import type { WorkProject } from "@/content/home";

/**
 * Overture plate — the project cover carries the shared ViewTransition name
 * so the active /work preview plate morphs into it on navigation.
 */
export function ProjectCoverPlate({ project }: { project: WorkProject }) {
  return (
    <ViewTransition
      name={`work-plate-${project.slug}`}
      share="morph"
      default="none"
    >
      <div className="relative aspect-4/5 max-h-[78svh] w-full overflow-hidden bg-black lg:aspect-auto lg:h-svh lg:max-h-none lg:w-[min(52vw,80svh)] lg:shrink-0">
        <div
          className="absolute inset-0 animate-cover-plate motion-reduce:animate-none"
          style={{ animationDelay: "40ms" }}
        >
          <ProjectVisual project={project} variant="cover" />
        </div>
      </div>
    </ViewTransition>
  );
}
