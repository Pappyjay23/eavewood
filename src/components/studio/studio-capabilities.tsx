import { Reveal } from "@/components/work/project/reveal";
import { SectionKicker } from "@/components/work/project/section-kicker";
import { studioContent } from "@/content/studio";
import { RAIL } from "@/lib/layout";

const { capabilities } = studioContent;

/**
 * 05 — Capabilities. Five fields of practice as an editorial numbered list
 * beside the section heading.
 */
export function StudioCapabilities() {
  return (
    <section
      data-register="night"
      data-skin="night"
      aria-labelledby="studio-capabilities-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pt-12 pb-16 md:pt-14 md:pb-20 lg:pb-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
            <Reveal className="lg:col-span-5">
              <SectionKicker number={capabilities.index} label={capabilities.label} />
              <h2
                id="studio-capabilities-heading"
                className="mt-6 mb-0 max-w-140 font-sans text-[clamp(32px,4.4vw,60px)] leading-[1.05] font-normal tracking-[-0.032em] text-strong"
              >
                {capabilities.heading.before}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {capabilities.heading.accent}
                </em>
                {capabilities.heading.after}
              </h2>
              <p className="mt-5 mb-0 max-w-110 text-[15px] leading-[1.65] text-ui-80 lg:text-[16px]">
                {capabilities.intro}
              </p>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7">
              {capabilities.items.map((item) => (
                <Reveal key={item.index}>
                  <div className="grid grid-cols-[32px_1fr] gap-x-2 border-t border-hairline py-5 lg:grid-cols-[44px_1fr]">
                    <span className="pt-0.5 font-sans text-[10px] leading-4 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="m-0 font-sans text-[19px] leading-snug font-medium tracking-[-0.015em] text-strong">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 mb-0 max-w-130 text-[14px] leading-[1.6] text-ui-80 lg:text-[15px]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <div aria-hidden="true" className="border-t border-hairline" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
