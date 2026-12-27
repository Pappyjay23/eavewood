"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { EASE_OUT, gsap } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
};

/**
 * Project chapter reveal — one quiet rise-fade on enter (native scroll, once).
 * Motion is transform + opacity only; reduced motion renders the final state
 * with no animation and no hidden content.
 */
export function Reveal({
  children,
  className,
  y = 24,
  duration = 0.65,
  stagger,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets: Element[] =
        stagger != null ? Array.from(el.children) : [el];
      if (targets.length === 0) return;
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          stagger: stagger ?? 0,
          ease: EASE_OUT,
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, [y, duration, stagger, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
