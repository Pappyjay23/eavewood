import type { ReactNode } from "react";
import type { WorkProject } from "@/content/home";
import type { ProjectFlagshipChapter } from "@/content/projects";
import { RAIL } from "@/lib/layout";
import {
  FlagshipBookDrawing,
  FlagshipMoveDiagram,
} from "../drawings/flagship-drawings";
import { DrawingFigure } from "../drawings/primitives";
import { Reveal } from "./reveal";
import { SectionKicker } from "./section-kicker";

function BookSheet({
  projectName,
  index,
  label,
  children,
}: {
  projectName: string;
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-16 border-t border-hairline pt-5 md:mt-20 lg:mt-24">
      <div className="flex items-center justify-between gap-4 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] uppercase">
        <span className="text-muted">{projectName}</span>
        <span className="text-accent-solid">
          <span className="tabular-nums">{index}</span> — {label}
        </span>
      </div>
      <div className="mt-10 md:mt-12">{children}</div>
    </div>
  );
}

/**
 * 03 — The project book (Daylight). Running folio headers + four paper sheets:
 * idea, site, measured drawings and exploded assembly. Original drawings are
 * code-built SVGs from the shared drafting kit.
 */
export function ProjectBook({
  number,
  project,
  book,
}: {
  number: string;
  project: WorkProject;
  book: ProjectFlagshipChapter["book"];
}) {
  const projectName = `${project.title[0]} ${project.title[1]}`;

  return (
    <section
      data-project-book
      data-register="daylight"
      data-skin="daylight"
      aria-labelledby="project-book-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pb-20 pt-16 md:pt-20 lg:pb-28 lg:pt-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <SectionKicker number={number} label="The project book" />

          <Reveal
            className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-x-10"
            stagger={0.08}
          >
            <h2
              id="project-book-heading"
              className="m-0 max-w-190 font-sans text-[clamp(34px,4.2vw,60px)] leading-[1.04] font-normal tracking-[-0.035em] text-strong lg:col-span-7"
            >
              {book.heading.before}
              <em className="font-serif-italic font-normal text-accent-solid italic">
                {book.heading.accent}
              </em>
              {book.heading.after}
            </h2>
            <p className="m-0 text-[15px] leading-[1.65] text-ui-80 lg:col-span-5 lg:self-end lg:text-[16px]">
              {book.intro}
            </p>
          </Reveal>

          {/* Sheet 01 — Idea */}
          <BookSheet projectName={projectName} index="01" label="Idea">
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
              <Reveal className="lg:col-span-7">
                <h3 className="m-0 font-sans text-[clamp(26px,3vw,40px)] leading-[1.06] font-medium tracking-[-0.03em] text-strong">
                  {book.moves.title}
                </h3>
              </Reveal>
              <Reveal className="lg:col-span-5">
                <p className="m-0 text-[15px] leading-[1.65] text-ui-80 lg:text-[16px]">
                  {book.moves.intro}
                </p>
              </Reveal>
            </div>

            <Reveal
              className="mt-8 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-x-7"
              stagger={0.07}
            >
              {book.moves.items.map((move, index) => (
                <div key={move.index}>
                  <div className="rounded-[5px] border border-hairline bg-white p-3">
                    <div className="aspect-4/3 overflow-hidden rounded-xs bg-white">
                      <FlagshipMoveDiagram
                        slug={project.slug}
                        index={index}
                        className="block h-full w-full"
                      />
                    </div>
                  </div>
                  <p className="mt-4 flex items-center gap-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                    {move.index}
                    <span aria-hidden="true" className="h-px w-4 bg-current opacity-70" />
                  </p>
                  <h4 className="mt-2 mb-0 font-sans text-[19px] leading-snug font-medium tracking-[-0.015em] text-strong">
                    {move.title}
                  </h4>
                  <p className="mt-2 mb-0 text-[14px] leading-[1.62] text-ui-80">
                    {move.body}
                  </p>
                </div>
              ))}
            </Reveal>
          </BookSheet>

          {/* Sheet 02 — Site */}
          <BookSheet projectName={projectName} index="02" label="Site">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
              <Reveal className="lg:col-span-8">
                <DrawingFigure caption={book.site.caption} alt={book.site.alt}>
                  <FlagshipBookDrawing
                    slug={project.slug}
                    drawingId="site"
                    className="block h-auto w-full"
                  />
                </DrawingFigure>
              </Reveal>
              <Reveal className="lg:col-span-4 lg:pt-1">
                <h3 className="m-0 font-sans text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-medium tracking-tight text-strong">
                  {book.site.title}
                </h3>
                <div className="mt-4 space-y-4">
                  {book.site.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="m-0 text-[15px] leading-[1.66] text-ui-80"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            </div>
          </BookSheet>

          {/* Sheet 03 — Drawings */}
          <BookSheet projectName={projectName} index="03" label="Drawings">
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
              <Reveal className="lg:col-span-6">
                <h3 className="m-0 font-sans text-[clamp(26px,3vw,40px)] leading-[1.06] font-medium tracking-[-0.03em] text-strong">
                  {book.drawings.title}
                </h3>
              </Reveal>
              <Reveal className="lg:col-span-5 lg:col-start-8">
                <p className="m-0 text-[15px] leading-[1.65] text-ui-80 lg:text-[16px]">
                  {book.drawings.intro}
                </p>
              </Reveal>
            </div>

            <Reveal
              className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-x-8"
              stagger={0.08}
            >
              <div className="lg:col-span-7">
                <DrawingFigure
                  caption={book.drawings.plan.caption}
                  alt={book.drawings.plan.alt}
                >
                  <FlagshipBookDrawing
                    slug={project.slug}
                    drawingId="plan"
                    className="block h-auto w-full"
                  />
                </DrawingFigure>
              </div>
              <div className="flex flex-col gap-8 lg:col-span-5">
                <DrawingFigure
                  caption={book.drawings.section.caption}
                  alt={book.drawings.section.alt}
                >
                  <FlagshipBookDrawing
                    slug={project.slug}
                    drawingId="section"
                    className="block h-auto w-full"
                  />
                </DrawingFigure>
                <DrawingFigure
                  caption={book.drawings.elevation.caption}
                  alt={book.drawings.elevation.alt}
                >
                  <FlagshipBookDrawing
                    slug={project.slug}
                    drawingId="elevation"
                    className="block h-auto w-full"
                  />
                </DrawingFigure>
              </div>
            </Reveal>
          </BookSheet>

          {/* Sheet 04 — Assembly */}
          <BookSheet projectName={projectName} index="04" label="Assembly">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
              <Reveal className="lg:col-span-7">
                <DrawingFigure
                  caption={book.assembly.caption}
                  alt={book.assembly.alt}
                >
                  <FlagshipBookDrawing
                    slug={project.slug}
                    drawingId="exploded"
                    className="block h-auto w-full"
                  />
                </DrawingFigure>
              </Reveal>
              <Reveal className="lg:col-span-5" stagger={0.06}>
                <h3 className="m-0 font-sans text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-medium tracking-tight text-strong">
                  {book.assembly.title}
                </h3>
                <p className="mt-4 mb-0 text-[15px] leading-[1.66] text-ui-80">
                  {book.assembly.body}
                </p>
                <ol className="mt-7 list-none border-b border-hairline p-0">
                  {book.assembly.layers.map((layer) => (
                    <li
                      key={layer.index}
                      className="grid grid-cols-[28px_1fr] gap-x-2 border-t border-hairline py-3.5"
                    >
                      <span className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                        {layer.index}
                      </span>
                      <span>
                        <span className="block font-sans text-[14px] leading-snug font-medium tracking-[-0.005em] text-strong">
                          {layer.name}
                        </span>
                        <span className="mt-1 block text-[13px] leading-[1.55] text-muted">
                          {layer.note}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </BookSheet>
        </div>
      </div>
    </section>
  );
}
