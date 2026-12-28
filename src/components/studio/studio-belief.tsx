import { Reveal } from "@/components/work/project/reveal";
import { SectionKicker } from "@/components/work/project/section-kicker";
import { studioContent } from "@/content/studio";
import { RAIL } from "@/lib/layout";

const { belief } = studioContent;

/**
 * 01 — Belief. Manifesto on the night ground with a soft warm-light wash;
 * two paragraphs beside a serif-italic studio motto.
 */
export function StudioBelief() {
  return (
    <section
      data-register="night"
      data-skin="night"
      aria-labelledby="studio-belief-heading"
      className="relative overflow-hidden bg-surface text-ui"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:var(--warm-light-role)]"
      />

      <div
        className={`${RAIL} relative pt-12 pb-16 md:pt-14 md:pb-20 lg:pb-24`}
      >
        <div className="border-t border-hairline pt-8 md:pt-10">
          <Reveal>
            <SectionKicker number={belief.index} label={belief.label} />
            <h2
              id="studio-belief-heading"
              className="mt-6 mb-0 max-w-220 font-sans text-[clamp(32px,4.4vw,60px)] leading-[1.05] font-normal tracking-[-0.032em] text-strong"
            >
              {belief.heading.before}
              <em className="font-serif-italic font-normal text-accent-solid italic">
                {belief.heading.accent}
              </em>
              {belief.heading.after}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-x-10">
            <div className="space-y-5 lg:col-span-7">
              {belief.paragraphs.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)}>
                  <p className="m-0 max-w-155 text-[15px] leading-[1.7] text-ui-80 lg:text-[17px] lg:leading-[1.68]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="lg:col-span-5 lg:col-start-8 lg:self-center" delay={0.08}>
              <figure className="m-0 border-l border-hairline pl-6 lg:pl-8">
                <blockquote className="m-0 font-serif-italic text-[clamp(26px,2.8vw,38px)] leading-[1.18] font-normal tracking-[-0.015em] text-brand italic">
                  “{belief.quote}”
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-2.5 font-sans text-[9px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
                  <span
                    aria-hidden="true"
                    className="block h-1.25 w-1.25 rounded-full bg-accent-solid"
                  />
                  The studio
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
