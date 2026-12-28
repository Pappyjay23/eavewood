import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WorkIndex } from "@/components/work/work-index";
import { workIndex } from "@/content/work";
import { RAIL } from "@/lib/layout";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Selected Work",
  description: workIndex.lead,
  path: "/work",
});

/**
 * /work — Night architectural register. Seven projects across civic,
 * commercial, residential and hospitality work, each linking to its project
 * chapter. The sticky preview plate follows the reading line, overridden by
 * hover or keyboard focus; Night header and footer frame one continuous room.
 */
export default function WorkPage() {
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
        <section
          data-register="night"
          data-skin="night"
          aria-labelledby="work-heading"
          className="bg-surface text-ui"
        >
          <div
            className={`${RAIL} pt-24 pb-20 md:pt-26 md:pb-24 lg:pt-28 lg:pb-28 xl:pb-32`}
          >
            <div className="flex animate-cover-rise items-center justify-between gap-4 border-b border-hairline pb-5 motion-reduce:animate-none">
              <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
                {workIndex.label}
              </p>
              <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-muted uppercase">
                {workIndex.count}
              </p>
            </div>

            <h1
              id="work-heading"
              className="mt-8 mb-0 max-w-260 animate-cover-rise font-sans text-[clamp(42px,6.4vw,86px)] leading-[0.98] font-normal tracking-[-0.04em] text-strong motion-reduce:animate-none lg:mt-12"
              style={{ animationDelay: "80ms" }}
            >
              {workIndex.heading.before}
              <em className="font-serif-italic font-normal text-accent-solid italic">
                {workIndex.heading.accent}
              </em>
              {workIndex.heading.after}
            </h1>

            <p
              className="mt-7 mb-0 max-w-140 animate-cover-rise text-[15px] leading-[1.62] text-ui-80 motion-reduce:animate-none lg:mt-8 lg:text-[17px] lg:leading-[1.6]"
              style={{ animationDelay: "160ms" }}
            >
              {workIndex.lead}
            </p>

            <WorkIndex />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
