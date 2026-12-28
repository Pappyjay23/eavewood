import { Reveal } from "@/components/work/project/reveal";
import { SectionKicker } from "@/components/work/project/section-kicker";
import { studioContent } from "@/content/studio";
import { RAIL } from "@/lib/layout";

const { team } = studioContent;

/**
 * 04 — People. Six of the twenty-four who lead the studio, set as hairline
 * columns with index, name, role and a one-line focus.
 */
export function StudioTeam() {
  return (
    <section
      data-register="night"
      data-skin="night"
      aria-labelledby="studio-team-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pt-12 pb-16 md:pt-14 md:pb-20 lg:pb-24`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-7">
              <SectionKicker number={team.index} label={team.label} />
              <h2
                id="studio-team-heading"
                className="mt-6 mb-0 max-w-190 font-sans text-[clamp(32px,4.4vw,60px)] leading-[1.05] font-normal tracking-[-0.032em] text-strong"
              >
                {team.heading.before}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {team.heading.accent}
                </em>
                {team.heading.after}
              </h2>
            </div>
            <p className="m-0 max-w-130 self-end text-[15px] leading-[1.65] text-ui-80 lg:col-span-5 lg:text-[16px]">
              {team.intro}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-x-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-7">
            {team.members.map((member) => (
              <Reveal key={member.index}>
                <div className="h-full border-t border-hairline py-5">
                  <p className="flex items-center gap-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums">
                    {member.index}
                    <span aria-hidden="true" className="h-px w-4 bg-current opacity-70" />
                    <span className="text-muted">{member.role}</span>
                  </p>
                  <h3 className="mt-3 mb-0 font-sans text-[19px] leading-snug font-medium tracking-[-0.015em] text-strong">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 mb-0 text-[14px] leading-[1.58] text-ui-80">
                    {member.note}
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
