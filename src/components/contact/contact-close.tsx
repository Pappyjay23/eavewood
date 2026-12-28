import Image from "next/image";
import heroNight from "@/assets/hero-night-image.jpg";
import { contactContent } from "@/content/contact";
import { RAIL } from "@/lib/layout";
import { ContactActions } from "./contact-actions";

const { hero, address, response, bookend } = contactContent;

/**
 * /contact — Night quiet close. Typographic invitation, direct mailto address
 * with a quiet copy-address control, response note and the night-house
 * bookend. CSS-only entrance (cover-rise / cover-plate, reduced motion
 * final); no GSAP, no form, no tracking.
 */
export function ContactClose() {
  return (
    <section
      data-register="night"
      data-skin="night"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-surface text-ui"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:var(--warm-light-role)]"
      />

      <div
        className={`${RAIL} relative pt-24 pb-16 md:pt-26 md:pb-20 lg:pt-28 lg:pb-24`}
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
          id="contact-heading"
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
          <p
            className="m-0 max-w-130 animate-cover-rise text-[15px] leading-[1.65] text-ui-80 motion-reduce:animate-none lg:col-span-5 lg:col-start-8"
            style={{ animationDelay: "240ms" }}
          >
            {hero.body}
          </p>
        </div>

        <div
          className="mt-12 animate-cover-rise border-t border-hairline pt-8 motion-reduce:animate-none md:mt-14 md:pt-10 lg:mt-16"
          style={{ animationDelay: "300ms" }}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
            <div className="min-w-0 lg:col-span-7">
              <p className="m-0 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
                {address.label}
              </p>
              <a
                href={`mailto:${address.email}`}
                className="mt-4 inline-block font-sans text-[clamp(24px,6.4vw,54px)] leading-[1.06] font-normal tracking-[-0.03em] text-strong underline decoration-hairline decoration-1 underline-offset-[8px] transition-colors duration-200 hover:text-accent-solid hover:decoration-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none lg:mt-5 lg:underline-offset-[12px]"
              >
                {address.email}
              </a>
            </div>

            <div className="lg:col-span-5">
              <ContactActions address={address.email} />
              <p className="mt-4 mb-0 max-w-95 text-[14px] leading-[1.6] text-ui-80">
                {response}
              </p>
            </div>
          </div>
        </div>

        <figure
          className="mt-12 mb-0 animate-cover-rise motion-reduce:animate-none lg:mt-16"
          style={{ animationDelay: "360ms" }}
        >
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-hairline bg-surface-raised">
            <div
              className="absolute inset-0 animate-cover-plate motion-reduce:animate-none"
              style={{ animationDelay: "300ms" }}
            >
              <Image
                src={heroNight}
                alt={bookend.alt}
                fill
                loading="eager"
                sizes="(max-width: 1279px) 100vw, 1136px"
                className="object-cover object-center"
              />
            </div>
          </div>
          <figcaption className="mt-3 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
            {bookend.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
