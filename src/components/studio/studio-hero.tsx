import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { getProjectMedia } from "@/components/work/project-media";
import { studioContent } from "@/content/studio";
import { RAIL } from "@/lib/layout";

const { hero } = studioContent;

/**
 * Studio Overture — Night editorial opening: kicker row, display heading,
 * lead and text link, one wide warm interior plate from the work, and the
 * four studio facts on the shared rail. CSS-only entrance (cover-rise /
 * cover-plate, reduced motion final); the warm wash consumes --warm-light-role.
 */
export function StudioHero() {
  const plate = getProjectMedia(hero.plate.imageKey);

  return (
    <section
      data-register="night"
      data-skin="night"
      aria-labelledby="studio-heading"
      className="relative overflow-hidden bg-surface text-ui"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:var(--warm-light-role)]"
      />

      <div
        className={`${RAIL} relative pt-24 pb-14 md:pt-26 md:pb-18 lg:pt-28 lg:pb-22`}
      >
        <div className="flex animate-cover-rise items-center justify-between gap-4 border-b border-hairline pb-5 motion-reduce:animate-none">
          <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
            {hero.label}
          </p>
          <p className="font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-muted uppercase">
            {hero.descriptor}
          </p>
        </div>

        <h1
          id="studio-heading"
          className="mt-8 mb-0 max-w-260 animate-cover-rise font-sans text-[clamp(42px,6.4vw,86px)] leading-[0.98] font-normal tracking-[-0.04em] text-strong motion-reduce:animate-none lg:mt-12"
          style={{ animationDelay: "80ms" }}
        >
          {hero.heading.before}
          <em className="font-serif-italic font-normal text-accent-solid italic">
            {hero.heading.accent}
          </em>
          {hero.heading.after}
        </h1>

        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
          <p
            className="m-0 max-w-140 animate-cover-rise text-[16px] leading-[1.62] text-ui-80 motion-reduce:animate-none lg:col-span-6 lg:text-[17px] lg:leading-[1.6]"
            style={{ animationDelay: "160ms" }}
          >
            {hero.lead}
          </p>
          <div
            className="animate-cover-rise motion-reduce:animate-none lg:col-span-5 lg:col-start-8"
            style={{ animationDelay: "240ms" }}
          >
            <p className="m-0 max-w-130 text-[15px] leading-[1.65] text-ui-80">
              {hero.body}
            </p>
            <Link
              href={hero.link.href}
              className="mt-4 inline-flex min-h-11 items-center gap-2.5 font-sans text-[11px] leading-4 font-medium tracking-[0.16em] text-ui uppercase underline decoration-accent-solid decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
            >
              {hero.link.label}
              <ArrowRightIcon className="block h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Warm interior plate from the work */}
        <figure className="mt-10 mb-0 lg:mt-12">
          <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl border border-hairline bg-surface-raised md:aspect-video">
            <div
              className="absolute inset-0 animate-cover-plate motion-reduce:animate-none"
              style={{ animationDelay: "300ms" }}
            >
              <Image
                src={plate}
                alt={hero.plate.alt}
                fill
                priority
                sizes="(max-width: 1279px) 100vw, 1136px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-black/40 to-transparent"
              />
            </div>
          </div>
          <figcaption
            className="mt-3 animate-cover-rise font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase motion-reduce:animate-none"
            style={{ animationDelay: "360ms" }}
          >
            {hero.plate.caption}
          </figcaption>
        </figure>

        {/* Studio facts */}
        <ul
          className="mt-10 mb-0 grid animate-cover-rise list-none grid-cols-2 gap-x-4 gap-y-6 p-0 motion-reduce:animate-none lg:mt-12 lg:grid-cols-4 lg:gap-x-6"
          style={{ animationDelay: "420ms" }}
        >
          {hero.facts.map((fact) => (
            <li key={fact.label} className="border-t border-hairline pt-4 lg:pt-5">
              <span className="block font-sans text-[36px] leading-none font-bold tracking-[-0.02em] text-accent-solid tabular-nums lg:text-[48px]">
                {fact.value}
              </span>
              <span className="mt-2.5 block font-sans text-[9px] leading-3.5 font-medium tracking-[0.11em] text-muted uppercase lg:mt-3 lg:text-[11px] lg:tracking-[0.12em]">
                {fact.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
