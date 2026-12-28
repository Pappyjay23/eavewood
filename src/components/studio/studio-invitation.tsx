import { ActionPill } from "@/components/ui/action-pill";
import { Reveal } from "@/components/work/project/reveal";
import { SectionKicker } from "@/components/work/project/section-kicker";
import { liveRoutes, primaryCta } from "@/content/site";
import { studioContent } from "@/content/studio";
import { RAIL } from "@/lib/layout";

const { invitation } = studioContent;

/**
 * 06 — Invitation. The single filled action on the page: the conversation
 * pill beside the studio address, closing the Night chapter.
 */
export function StudioInvitation() {
  return (
    <section
      data-register="night"
      data-skin="night"
      aria-labelledby="studio-invitation-heading"
      className="relative overflow-hidden bg-surface text-ui"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:var(--warm-light-role)]"
      />

      <div className={`${RAIL} relative pt-12 pb-20 md:pt-14 md:pb-24 lg:pb-28`}>
        <div className="border-t border-hairline pt-8 md:pt-10">
          <Reveal className="max-w-190">
            <SectionKicker number={invitation.index} label={invitation.label} />
            <h2
              id="studio-invitation-heading"
              className="mt-6 mb-0 font-sans text-[clamp(34px,4.8vw,66px)] leading-[1.02] font-normal tracking-[-0.035em] text-strong"
            >
              {invitation.heading.before}
              <em className="font-serif-italic font-normal text-accent-solid italic">
                {invitation.heading.accent}
              </em>
              {invitation.heading.after}
            </h2>
            <p className="mt-5 mb-0 max-w-130 text-[15px] leading-[1.65] text-ui-80 lg:text-[17px]">
              {invitation.body}
            </p>
            <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
              <ActionPill
                href={primaryCta.href}
                variant="action"
                prefetch={liveRoutes.has(primaryCta.href)}
                className="min-h-11"
              >
                {primaryCta.label}
              </ActionPill>
              <a
                href={`mailto:${invitation.mail}`}
                className="inline-flex min-h-11 items-center text-[15px] leading-6 text-ui-80 underline decoration-accent-solid decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
              >
                {invitation.mail}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
