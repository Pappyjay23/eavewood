import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { StudioBelief } from "@/components/studio/studio-belief";
import { StudioCapabilities } from "@/components/studio/studio-capabilities";
import { StudioHero } from "@/components/studio/studio-hero";
import { StudioInteriors } from "@/components/studio/studio-interiors";
import { StudioInvitation } from "@/components/studio/studio-invitation";
import { StudioMethod } from "@/components/studio/studio-method";
import { StudioTeam } from "@/components/studio/studio-team";
import { studioContent } from "@/content/studio";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: studioContent.meta.title,
  description: studioContent.meta.description,
  path: "/studio",
});

/**
 * /studio — Night editorial chapter. Overture (warm interior plate + studio
 * facts) → 01 Belief → 02 Method → 03 Interiors → 04 People → 05 Capabilities
 * → 06 Invitation → Night footer. One continuous near-black room with warm
 * light washes; all copy and names are Stage 3 drafts pending approval.
 */
export default function StudioPage() {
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
        <StudioHero />
        <StudioBelief />
        <StudioMethod />
        <StudioInteriors />
        <StudioTeam />
        <StudioCapabilities />
        <StudioInvitation />
      </main>

      <SiteFooter />
    </>
  );
}
