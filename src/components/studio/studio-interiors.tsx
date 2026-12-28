import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { getProjectMedia } from "@/components/work/project-media";
import { Reveal } from "@/components/work/project/reveal";
import { SectionKicker } from "@/components/work/project/section-kicker";
import { studioContent } from "@/content/studio";
import { RAIL } from "@/lib/layout";

const { interiors } = studioContent;

/**
 * 03 — Interiors. Three rooms from the work at the warm hour — each plate
 * links to its project chapter.
 */
export function StudioInteriors() {
  return (
    <section
      data-register="night"
      data-skin="night"
      aria-labelledby="studio-interiors-heading"
      className="relative overflow-hidden bg-surface text-ui"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(95%_70%_at_50%_38%,rgba(253,185,106,0.1)_0%,rgba(253,185,106,0)_64%)]"
      />

      <div className={`${RAIL} relative pt-12 pb-16 md:pt-14 md:pb-20 lg:pb-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-7">
              <SectionKicker number={interiors.index} label={interiors.label} />
              <h2
                id="studio-interiors-heading"
                className="mt-6 mb-0 max-w-190 font-sans text-[clamp(32px,4.4vw,60px)] leading-[1.05] font-normal tracking-[-0.032em] text-strong"
              >
                {interiors.heading.before}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {interiors.heading.accent}
                </em>
                {interiors.heading.after}
              </h2>
            </div>
            <p className="m-0 max-w-130 self-end text-[15px] leading-[1.65] text-ui-80 lg:col-span-5 lg:text-[16px]">
              {interiors.intro}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6 lg:mt-12 lg:gap-7">
            {interiors.items.map((item) => {
              const media = getProjectMedia(item.imageKey);
              return (
                <Reveal key={item.href}>
                  <Link href={item.href} className="group block no-underline">
                    <figure className="m-0">
                      <div className="relative aspect-3/2 w-full overflow-hidden rounded-xl border border-hairline bg-surface-raised">
                        <Image
                          src={media}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 33vw, 384px"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10 motion-reduce:transition-none"
                        />
                      </div>
                      <figcaption className="mt-4">
                        <p className="flex items-center gap-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                          {item.index}
                          <span aria-hidden="true" className="h-px w-4 bg-current opacity-70" />
                          {item.name}
                        </p>
                        <p className="mt-2 mb-0 flex items-baseline justify-between gap-4 text-[15px] leading-snug font-medium text-strong">
                          <span>{item.room}</span>
                          <ArrowRightIcon className="block h-4 w-4 shrink-0 text-muted transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent-solid motion-reduce:transition-none" />
                        </p>
                      </figcaption>
                    </figure>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
