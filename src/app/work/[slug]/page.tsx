import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProjectBook } from "@/components/work/project/book";
import { ProjectCompactSpread } from "@/components/work/project/compact-spread";
import { ProjectCover } from "@/components/work/project/cover";
import { ProjectDetailRecord } from "@/components/work/project/detail-record";
import { ProjectNext } from "@/components/work/project/next-project";
import { ProjectNote } from "@/components/work/project/note";
import { ProjectReading } from "@/components/work/project/reading";
import { ProjectSketches } from "@/components/work/project/sketches";
import { ProjectWarmHour } from "@/components/work/project/warm-hour";
import { getProjectMedia } from "@/components/work/project-media";
import { projectChapters, type ProjectCompactChapter, type ProjectFlagshipChapter } from "@/content/projects";
import { liveProjectSlugs } from "@/content/project-status";
import { workProjects, type WorkProject } from "@/content/work";

/**
 * Every chapter is wholly slug-specific (cover, sketches, note, reading, book,
 * warm hour, materials, record, next handoff), so the route reads `params`
 * high in the tree and cannot share a prefetched shell across slugs. Live
 * chapters are still statically prerendered and prefetched; opting out of
 * instant-navigation validation lets unbuilt slugs stream the custom 404
 * directly without a fallback flash.
 */
export const instant = false;

/**
 * Project chapters — only chapters with wired content are generated; other
 * /work/[slug] addresses resolve to the custom 404 until they ship.
 * Live: Northlight Hall 01 (flagship), Solstice Hall 02 (compact),
 * Ashgrove Retreat 03 (flagship) and Highwater Tower 04 (flagship).
 */
export function generateStaticParams() {
  return Object.keys(projectChapters).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = workProjects.find((item) => item.slug === slug);
  const chapter = projectChapters[slug as WorkProject["slug"]];
  if (!project || !chapter) return {};
  return {
    title: `${project.title[0]} ${project.title[1]}`,
    description: chapter.cover.thesis,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = workProjects.find((item) => item.slug === slug);
  const chapter = projectChapters[slug as WorkProject["slug"]];
  if (!project || !chapter) notFound();

  const projectIndex = workProjects.findIndex(
    (item) => item.slug === project.slug,
  );
  const nextProject = workProjects[(projectIndex + 1) % workProjects.length];
  const nextLive = liveProjectSlugs.has(nextProject.slug);

  const warmHour = chapter.warmHour;
  const warmPlates: { src: StaticImageData; alt: string }[] =
    warmHour && warmHour.plates.length > 0
      ? warmHour.plates.map((plate) => ({
          src: getProjectMedia(plate.mediaKey),
          alt: plate.alt,
        }))
      : [];
  const hasWarm = warmPlates.length > 0;

  // Flagship numbering is computed from the sections actually present so
  // First marks and Warm hour slot in cleanly as their Flow assets arrive.
  let flagship: {
    sketches: ProjectFlagshipChapter["sketches"] | null;
    sketchesNumber: string | null;
    noteNumber: string;
    readingNumber: string;
    bookNumber: string;
    warmNumber: string | null;
    materialsNumber: string;
    recordNumber: string;
  } | null = null;
  if (chapter.tier === "flagship") {
    const sketches =
      chapter.sketches && chapter.sketches.items.length > 0
        ? chapter.sketches
        : null;
    let nextNumber = 1;
    const takeNumber = () => String(nextNumber++).padStart(2, "0");
    const sketchesNumber = sketches ? takeNumber() : null;
    const noteNumber = takeNumber();
    const readingNumber = takeNumber();
    const bookNumber = takeNumber();
    const warmNumber = hasWarm ? takeNumber() : null;
    const materialsNumber = takeNumber();
    const recordNumber = takeNumber();
    flagship = {
      sketches,
      sketchesNumber,
      noteNumber,
      readingNumber,
      bookNumber,
      warmNumber,
      materialsNumber,
      recordNumber,
    };
  }

  // Compact numbering: optional First marks study, the Daylight spread, then
  // optional Warm hour. Absent sections drop out of the sequence.
  let compact: {
    sketches: ProjectCompactChapter["sketches"] | null;
    sketchesNumber: string | null;
    spreadNumber: string;
    warmNumber: string | null;
  } | null = null;
  if (chapter.tier === "compact") {
    const sketches =
      chapter.sketches && chapter.sketches.items.length > 0
        ? chapter.sketches
        : null;
    let nextNumber = 1;
    const takeNumber = () => String(nextNumber++).padStart(2, "0");
    const sketchesNumber = sketches ? takeNumber() : null;
    const spreadNumber = takeNumber();
    const warmNumber = hasWarm ? takeNumber() : null;
    compact = { sketches, sketchesNumber, spreadNumber, warmNumber };
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-action focus:px-5 focus:py-2 focus:font-sans focus:text-[12px] focus:leading-4 focus:font-medium focus:tracking-[0.14em] focus:text-action-ink focus:uppercase"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <ProjectCover project={project} chapter={chapter} />

        {chapter.tier === "flagship" && flagship ? (
          <>
            {flagship.sketches && flagship.sketchesNumber ? (
              <ProjectSketches
                number={flagship.sketchesNumber}
                sketches={flagship.sketches}
              />
            ) : null}
            <ProjectNote number={flagship.noteNumber} note={chapter.note} />
            <ProjectReading
              number={flagship.readingNumber}
              reading={chapter.reading}
            />
            <ProjectBook
              number={flagship.bookNumber}
              project={project}
              book={chapter.book}
            />
            {hasWarm && warmHour && flagship.warmNumber ? (
              <ProjectWarmHour
                number={flagship.warmNumber}
                caption={warmHour.caption}
                plates={warmPlates}
              />
            ) : null}
            <ProjectDetailRecord
              slug={project.slug}
              materialsNumber={flagship.materialsNumber}
              recordNumber={flagship.recordNumber}
              materials={chapter.materials}
              record={chapter.record}
            />
          </>
        ) : null}

        {chapter.tier === "compact" && compact ? (
          <>
            {compact.sketches && compact.sketchesNumber ? (
              <ProjectSketches
                number={compact.sketchesNumber}
                sketches={compact.sketches}
              />
            ) : null}
            <ProjectCompactSpread
              number={compact.spreadNumber}
              slug={project.slug}
              spread={chapter.spread}
            />
            {hasWarm && warmHour && compact.warmNumber ? (
              <ProjectWarmHour
                number={compact.warmNumber}
                caption={warmHour.caption}
                plates={warmPlates}
              />
            ) : null}
          </>
        ) : null}

        <ProjectNext nextProject={nextProject} prefetch={nextLive} />
      </main>

      <SiteFooter />
    </>
  );
}
