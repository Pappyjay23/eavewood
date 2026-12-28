import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactClose } from "@/components/contact/contact-close";
import { contactContent } from "@/content/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: contactContent.meta.title,
  description: contactContent.meta.description,
  path: "/contact",
});

/**
 * /contact — Night quiet close. Typographic invitation, direct mailto address,
 * copy-address interaction, response note and the night-house bookend. Night
 * header and footer frame one continuous room; all copy is a Stage 3 draft.
 */
export default function ContactPage() {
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
        <ContactClose />
      </main>

      <SiteFooter />
    </>
  );
}
