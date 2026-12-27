import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ActionPill } from "@/components/ui/action-pill";
import { notFoundContent } from "@/content/not-found";
import { liveRoutes, primaryNav } from "@/content/site";
import { RAIL } from "@/lib/layout";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "This address isn’t on the drawing. Return to the Eavewood entrance, or browse the studio index.",
};

/**
 * Hairline “missing sheet” plate — a dashed folio outline with corner
 * registration brackets, an empty centre mark and the amber datum line, set
 * between a register header and a not-issued caption. Code-drawn, Night tones.
 */
function MissingSheet() {
  const { plate } = notFoundContent;

  return (
    <div
      className="w-full max-w-120 animate-cover-rise motion-reduce:animate-none"
      style={{ animationDelay: "260ms" }}
    >
      <div
        className="animate-cover-plate rounded-2xl border border-hairline bg-surface-raised p-5 motion-reduce:animate-none md:p-7"
        style={{ animationDelay: "300ms" }}
      >
        <div className="flex items-center justify-between gap-4 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-muted uppercase">
          <span>{plate.register}</span>
          <span className="text-accent-solid tabular-nums">{plate.sheet}</span>
        </div>

        <div className="relative mt-5 aspect-3/2 w-full">
          <svg
            viewBox="0 0 480 320"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className="absolute inset-0 block h-full w-full"
          >
            {/* Dashed folio outline — the sheet that was never issued */}
            <rect
              x="48"
              y="20"
              width="384"
              height="280"
              rx="4"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="8 6"
              className="text-ui opacity-35"
            />

            {/* Corner registration brackets */}
            <g
              stroke="currentColor"
              strokeWidth="1"
              className="text-strong opacity-70"
            >
              <path d="M38 30V16h10" />
              <path d="M432 16h10v14" />
              <path d="M38 290v14h10" />
              <path d="M432 304h10v-14" />
            </g>

            {/* Empty centre mark, linked to the datum */}
            <g
              stroke="currentColor"
              strokeWidth="1"
              className="text-ui opacity-40"
            >
              <circle cx="240" cy="142" r="13" />
              <path d="M240 114v15M240 155v15" />
              <path d="M214 142h13M253 142h13" />
              <path d="M240 170v52" strokeDasharray="2 6" opacity="0.6" />
            </g>
            <circle cx="240" cy="142" r="1.5" className="fill-ui opacity-55" />

            {/* Amber datum line + measuring ticks */}
            <line
              x1="34"
              y1="238"
              x2="446"
              y2="238"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="10 5 2 5"
              className="stroke-accent-solid opacity-90"
            />
            <g
              stroke="currentColor"
              strokeWidth="1"
              className="stroke-accent-solid opacity-50"
            >
              <path d="M120 238v6M180 238v6M240 238v6M300 238v6M360 238v6M420 238v6" />
            </g>
            <circle cx="34" cy="238" r="3.2" className="fill-accent-solid" />
          </svg>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-hairline pt-4 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] uppercase">
          <span className="text-accent-solid">{plate.caption}</span>
          <span className="text-muted">{plate.mark}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 404 — Night register, composed “missing drawing” moment (docs/PROJECT.md §6
 * exposure schedule). Static Server Component in the root layout: skip link,
 * Night header, rail content and missing-sheet plate, Night footer.
 */
export default function NotFound() {
  const { index, label, heading, body, cta } = notFoundContent;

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
          aria-labelledby="not-found-heading"
          className="relative overflow-hidden bg-surface text-ui"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_70%_at_76%_38%,rgba(253,185,106,0.12)_0%,rgba(253,185,106,0)_62%)]"
          />

          <div
            className={`${RAIL} relative flex min-h-svh flex-col justify-center pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24`}
          >
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.14fr)_minmax(0,0.86fr)] lg:gap-14 xl:gap-16">
              <div>
                <p className="flex animate-cover-rise items-center gap-2.5 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase motion-reduce:animate-none">
                  <span className="tabular-nums">{index}</span>
                  <span aria-hidden="true" className="h-px w-5 bg-current opacity-70" />
                  <span>{label}</span>
                </p>

                <h1
                  id="not-found-heading"
                  className="mt-5 mb-0 max-w-170 animate-cover-rise font-sans text-[clamp(38px,5.2vw,72px)] leading-[1.04] font-normal tracking-[-0.03em] text-strong motion-reduce:animate-none lg:mt-7"
                  style={{ animationDelay: "80ms" }}
                >
                  {heading.before}
                  <em className="font-serif-italic font-normal text-accent italic">
                    {heading.accent}
                  </em>
                  {heading.after}
                </h1>

                <p
                  className="mt-5 mb-0 max-w-117.5 animate-cover-rise text-[15px] leading-[1.62] text-ui-80 motion-reduce:animate-none lg:mt-6 lg:text-[17px]"
                  style={{ animationDelay: "160ms" }}
                >
                  {body}
                </p>

                <div
                  className="mt-8 flex animate-cover-rise flex-col items-start gap-4 motion-reduce:animate-none lg:mt-9"
                  style={{ animationDelay: "240ms" }}
                >
                  <ActionPill href={cta.href} variant="action">
                    {cta.label}
                  </ActionPill>

                  <nav aria-label="Site index">
                    <ul className="m-0 flex list-none flex-wrap items-center gap-x-6 p-0">
                      {primaryNav.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            prefetch={liveRoutes.has(item.href)}
                            className="inline-flex min-h-11 items-center font-sans text-[11px] leading-4 font-medium tracking-[0.16em] text-ui uppercase underline decoration-accent-solid decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>

              <MissingSheet />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
