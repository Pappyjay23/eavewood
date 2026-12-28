"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import heroNight from "@/assets/hero-night-image.jpg";
import { ActionPill } from "@/components/ui/action-pill";
import { homeContent } from "@/content/home";
import { liveRoutes, primaryCta } from "@/content/site";
import { EASE_OUT, SCRUB, gsap, startPassed } from "@/lib/motion";
import { RAIL } from "@/lib/layout";
import { useNearViewport } from "@/lib/use-near-viewport";

const { invitation } = homeContent;

/**
 * 06 · The invitation — the night house reprises inside a rounded plate under
 * the closing line and the cream pill. Choreography: docs/MOTION.md §3, Chapter 06.
 */
export function InvitationSection() {
  const rootRef = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const near = useNearViewport(rootRef);

  useEffect(() => {
    if (!near) return;
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.06 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: plateRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: SCRUB,
          },
        },
      );
      if (!startPassed(plateRef.current, 78)) {
        gsap.from(root.querySelectorAll("[data-inv]"), {
          opacity: 0,
          y: 16,
          duration: 0.55,
          stagger: 0.08,
          ease: EASE_OUT,
          scrollTrigger: {
            trigger: plateRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, [near]);

  return (
    <section
      ref={rootRef}
      data-register="night"
      data-skin="night"
      aria-labelledby="invitation-heading"
      className="bg-surface text-ui"
    >
      <div className={`${RAIL} pb-20 md:pb-28 xl:pb-34`}>
        <div
          ref={plateRef}
          className="relative h-107.5 overflow-hidden rounded-2xl border border-hairline bg-surface-raised lg:h-117.5 lg:rounded-[20px]"
        >
          <div ref={imgRef} aria-hidden="true" className="absolute inset-0">
            <Image
              src={heroNight}
              alt=""
              fill
              loading="lazy"
              sizes="(max-width: 1248px) 100vw, 1136px"
              className="object-cover object-[50%_42%] brightness-[0.72] saturate-[0.95]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(11,11,11,0.92) 0%, rgba(11,11,11,0.55) 38%, rgba(11,11,11,0.25) 100%), linear-gradient(to right, rgba(11,11,11,0.6) 0%, rgba(11,11,11,0.05) 60%)",
            }}
          />

          <div className="absolute inset-0 flex flex-col justify-between p-6 lg:p-9 xl:p-10">
            <p
              data-inv
              className="flex items-center gap-2.5 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase"
            >
              <span className="tabular-nums">{invitation.index}</span>
              <span aria-hidden="true" className="h-px w-5 bg-current opacity-70" />
              <span>{invitation.label}</span>
            </p>

            <div>
              <h2
                data-inv
                id="invitation-heading"
                className="m-0 font-sans text-[34px] leading-[1.05] font-normal tracking-[-0.028em] text-white lg:text-[58px] lg:leading-[1.02]"
              >
                {invitation.heading.before}
                <em className="font-serif-italic font-normal text-accent italic">
                  {invitation.heading.accent}
                </em>
                {invitation.heading.after}
              </h2>
              <p
                data-inv
                className="mt-3 mb-0 max-w-75 text-[14px] leading-[1.6] text-ui-80 lg:mt-3.5 lg:max-w-107.5 lg:text-[16px]"
              >
                {invitation.body}
              </p>
              <div data-inv className="mt-4 lg:mt-5.5">
                <ActionPill
                  href={primaryCta.href}
                  variant="action"
                  prefetch={liveRoutes.has(primaryCta.href)}
                >
                  {primaryCta.label}
                </ActionPill>
                <p className="mt-4 mb-0 max-w-75 font-sans text-[10px] leading-4 font-medium tracking-[0.04em] text-ui-80 lg:absolute lg:right-1 lg:bottom-1 lg:mt-0 lg:max-w-none lg:text-[11px] lg:tracking-[0.06em]">
                  {invitation.mail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
