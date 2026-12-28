import type { Metadata } from "next";
import { InvitationSection } from "@/components/home/invitation-section";
import { MethodSection } from "@/components/home/method-section";
import { OpeningSequence } from "@/components/home/opening-sequence";
import { PrologueSection } from "@/components/home/prologue-section";
import { StudioSection } from "@/components/home/studio-section";
import { WarmHourSection } from "@/components/home/warm-hour-section";
import { WorkPreview } from "@/components/home/work-preview";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.url },
};

/**
 * Home — “From night, into light, and back again.”
 * P0 After hours → 01 Belief → 02 Selected work (rising Daylight sheet)
 * → 03 Method → 04 The warm hour → 05 Studio → 06 Invitation → Night footer.
 * Choreography: docs/MOTION.md.
 */
export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-action focus:px-5 focus:py-2 focus:font-sans focus:text-[12px] focus:leading-4 focus:font-medium focus:tracking-[0.14em] focus:text-action-ink focus:uppercase"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <PrologueSection />
        <OpeningSequence />
        <MethodSection />
        <WarmHourSection />
        <StudioSection />
        <InvitationSection />
      </main>

      <SiteFooter />
      <WorkPreview />
    </>
  );
}
