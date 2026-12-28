import { Reveal } from "@/components/work/project/reveal";
import { SectionKicker } from "@/components/work/project/section-kicker";
import { studioContent } from "@/content/studio";
import { RAIL } from "@/lib/layout";

const { method } = studioContent;

/**
 * 02 — Method. Four movements from first walk to return visit, set as
 * hairline-ruled columns with amber numerals.
 */
export function StudioMethod() {
  return (
    <section
      data-register="night"
      data-skin="night"
      aria-labelledby="studio-method-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pt-12 pb-16 md:pt-14 md:pb-20 lg:pb-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-7">
              <SectionKicker number={method.index} label={method.label} />
              <h2
                id="studio-method-heading"
                className="mt-6 mb-0 max-w-190 font-sans text-[clamp(32px,4.4vw,60px)] leading-[1.05] font-normal tracking-[-0.032em] text-strong"
              >
                {method.heading.before}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {method.heading.accent}
                </em>
                {method.heading.after}
              </h2>
            </div>
            <p className="m-0 max-w-130 self-end text-[15px] leading-[1.65] text-ui-80 lg:col-span-5 lg:text-[16px]">
              {method.intro}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-7">
            {method.steps.map((step) => (
              <Reveal key={step.index}>
                <div className="border-t border-hairline pt-5">
                  <p className="flex items-center gap-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                    {step.index}
                    <span aria-hidden="true" className="h-px w-4 bg-current opacity-70" />
                  </p>
                  <h3 className="mt-3 mb-0 font-sans text-[21px] leading-tight font-medium tracking-[-0.015em] text-strong">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 mb-0 text-[14px] leading-[1.62] text-ui-80 lg:text-[15px]">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
