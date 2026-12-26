import Link from "next/link";
import { Masthead } from "@/components/ui/masthead";
import { primaryNav, siteFooter } from "@/content/site";
import { RAIL } from "@/lib/layout";

/**
 * Global Night footer — the return to black at the end of every route.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-surface text-ui">
      <div className={`${RAIL} py-14 xl:py-16`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="Eavewood — home"
              className="inline-flex items-center gap-2.5 text-strong"
            >
              <Masthead className="block h-4.5 w-auto" />
              <span
                aria-hidden="true"
                className="block h-1.25 w-1.25 rounded-full bg-accent-solid"
              />
            </Link>
            <p className="mt-5 max-w-75 text-[14px] leading-relaxed tracking-[0.01em] text-muted">
              {siteFooter.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] uppercase text-accent-solid">
              Index
            </p>
            <ul className="mt-4 flex list-none flex-col gap-2.5 p-0">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-[12px] leading-4 font-medium tracking-[0.14em] uppercase text-ui hover:text-accent-solid focus-visible:text-accent-solid"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] uppercase text-accent-solid">
              Enquiries
            </p>
            <a
              href={siteFooter.email.href}
              className="mt-4 inline-block text-[18px] leading-[1.6] text-strong underline decoration-accent-solid decoration-1 underline-offset-[6px] hover:text-accent-solid focus-visible:text-accent-solid"
            >
              {siteFooter.email.label}
            </a>
            <p className="mt-2 text-[11px] leading-[1.6] text-muted">
              {siteFooter.email.note}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-[11px] leading-4 tracking-[0.02em] text-muted md:flex-row md:items-center md:justify-between">
          <p>{siteFooter.copyright}</p>
          <p>{siteFooter.descriptor}</p>
        </div>
      </div>
    </footer>
  );
}
