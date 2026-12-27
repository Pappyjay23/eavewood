"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRightIcon } from "@/components/ui/icons";
import { homeContent } from "@/content/home";
import { liveProjectSlugs } from "@/content/project-status";
import { gsap } from "@/lib/motion";
import {
  WORK_PREVIEW_EVENT,
  type WorkPreviewDetail,
} from "@/lib/work-preview";
import { ProjectVisual } from "./project-visuals";

const { projects } = homeContent.work;
const TOTAL = projects.length;
const TOTAL_LABEL = String(TOTAL).padStart(2, "0");
const FOCUSABLE =
  'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

type ActivePreview = {
  slug: string;
  trigger: HTMLElement | null;
  rect: DOMRect | null;
};

type PreviewDialogProps = {
  initialSlug: string;
  trigger: HTMLElement | null;
  sourceRect: DOMRect | null;
  onClosed: () => void;
};

/**
 * Shared-element project preview. Triggered from any project panel or the
 * hero's featured card; renders one modal portal in the Daylight register.
 * GSAP core FLIP (no plugin): the glass shell morphs from the trigger rect to
 * the dialog, then the split media/detail layout fades in; close reverses to
 * the source card. Reduced motion: plain short opacity crossfade, no morph.
 */
export function WorkPreview() {
  const [active, setActive] = useState<ActivePreview | null>(null);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<WorkPreviewDetail>).detail;
      if (!detail?.slug) return;
      if (!projects.some((project) => project.slug === detail.slug)) return;
      const trigger = detail.trigger;
      const rect =
        detail.rect ?? (trigger?.isConnected ? trigger.getBoundingClientRect() : null);
      setActive({ slug: detail.slug, trigger, rect });
    };

    window.addEventListener(WORK_PREVIEW_EVENT, onOpen);
    return () => window.removeEventListener(WORK_PREVIEW_EVENT, onOpen);
  }, []);

  const handleClosed = useCallback(() => setActive(null), []);

  if (!active) return null;

  return createPortal(
    <PreviewDialog
      initialSlug={active.slug}
      trigger={active.trigger}
      sourceRect={active.rect}
      onClosed={handleClosed}
    />,
    document.body,
  );
}

function PreviewDialog({
  initialSlug,
  trigger,
  sourceRect,
  onClosed,
}: PreviewDialogProps) {
  const startIndex = Math.max(
    0,
    projects.findIndex((project) => project.slug === initialSlug),
  );
  const [index, setIndex] = useState(startIndex);
  const project = projects[index];
  const tag = "tag" in project ? project.tag : null;

  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const morphRef = useRef<HTMLDivElement>(null);
  const mediaStackRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const sourceRectRef = useRef<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(
    sourceRect
      ? {
          left: sourceRect.left,
          top: sourceRect.top,
          width: sourceRect.width,
          height: sourceRect.height,
        }
      : null,
  );
  const targetRectRef = useRef<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);
  const closingRef = useRef(false);
  const navigatingRef = useRef(false);
  const firstIndexRef = useRef(true);
  const previousIndexRef = useRef(startIndex);
  const directionRef = useRef<1 | -1>(1);
  const closeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const swapTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const step = useCallback((delta: number) => {
    directionRef.current = delta >= 0 ? 1 : -1;
    setIndex((current) => (current + delta + TOTAL) % TOTAL);
  }, []);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const root = rootRef.current;
    const dialog = dialogRef.current;
    const backdrop = backdropRef.current;
    const layout = layoutRef.current;
    const morph = morphRef.current;
    if (!root || !dialog || !backdrop || !layout || !morph) {
      onClosed();
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = targetRectRef.current;
    if (reduced || !target) {
      closeTimelineRef.current = gsap
        .timeline({ onComplete: onClosed })
        .to([dialog, backdrop], { opacity: 0, duration: 0.12, ease: "none" });
      return;
    }

    const liveSource = trigger?.isConnected
      ? trigger.getBoundingClientRect()
      : null;
    const src = liveSource ?? sourceRectRef.current ?? target;
    const dx = src.left - target.left;
    const dy = src.top - target.top;
    const sx = Math.max(0.02, src.width / target.width);
    const sy = Math.max(0.02, src.height / target.height);

    gsap.killTweensOf([dialog, backdrop, layout, morph]);
    swapTimelineRef.current?.kill();

    closeTimelineRef.current = gsap
      .timeline({ onComplete: onClosed })
      .to(layout, { opacity: 0, y: 6, duration: 0.16, ease: "power1.in" }, 0)
      .to(morph, { opacity: 1, duration: 0.18, ease: "power1.in" }, 0.02)
      .to(
        dialog,
        { x: dx, y: dy, scaleX: sx, scaleY: sy, duration: 0.34, ease: "power3.inOut" },
        0.06,
      )
      .to(backdrop, { opacity: 0, duration: 0.24, ease: "power1.in" }, 0.18);
  }, [onClosed, trigger]);

  // Lock the page, inert its content, focus the dialog and play the FLIP.
  useLayoutEffect(() => {
    const root = rootRef.current;
    const dialog = dialogRef.current;
    const backdrop = backdropRef.current;
    const layout = layoutRef.current;
    const morph = morphRef.current;
    if (!root || !dialog || !backdrop || !layout || !morph) return;

    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousBodyPaddingRight = body.style.paddingRight;
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    const inerted: Array<[HTMLElement, boolean]> = [];
    Array.from(body.children).forEach((child) => {
      if (child === root || !(child instanceof HTMLElement)) return;
      inerted.push([child, child.inert]);
      child.inert = true;
    });

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus({ preventScroll: true });

    // All four preview plates are stacked and loaded at mount; show only the
    // active layer so the first prev/next step is a true crossfade.
    const mediaLayers = mediaStackRef.current
      ? Array.from(
          mediaStackRef.current.querySelectorAll<HTMLElement>(
            "[data-preview-plate]",
          ),
        )
      : [];
    mediaLayers.forEach((layer, i) => {
      gsap.set(layer, {
        opacity: i === previousIndexRef.current ? 1 : 0,
        x: 0,
        scale: 1,
        zIndex: i === previousIndexRef.current ? 2 : 1,
      });
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let context: gsap.Context | null = null;
    let openTimeline: gsap.core.Timeline | null = null;

    if (reduced) {
      gsap.set(layout, { opacity: 1 });
      gsap.set(morph, { opacity: 0 });
      openTimeline = gsap
        .timeline()
        .fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, 0)
        .fromTo(dialog, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, 0);
    } else {
      const target = dialog.getBoundingClientRect();
      targetRectRef.current = {
        left: target.left,
        top: target.top,
        width: target.width,
        height: target.height,
      };
      const liveSource = trigger?.isConnected
        ? trigger.getBoundingClientRect()
        : null;
      const src = liveSource ?? sourceRectRef.current ?? target;
      const dx = src.left - target.left;
      const dy = src.top - target.top;
      const sx = Math.max(0.02, src.width / target.width);
      const sy = Math.max(0.02, src.height / target.height);

      context = gsap.context(() => {
        gsap.set(backdrop, { opacity: 0 });
        gsap.set(dialog, {
          x: dx,
          y: dy,
          scaleX: sx,
          scaleY: sy,
          transformOrigin: "0 0",
        });
        gsap.set(layout, { opacity: 0, y: 8 });
        gsap.set(morph, { opacity: 1 });

        openTimeline = gsap
          .timeline()
          .to(backdrop, { opacity: 1, duration: 0.32, ease: "power2.out" }, 0)
          .to(
            dialog,
            { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.5, ease: "power3.out" },
            0.02,
          )
          .to(morph, { opacity: 0, duration: 0.26, ease: "power2.out" }, 0.42)
          .to(layout, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0.44);
      }, root);
    }

    return () => {
      openTimeline?.kill();
      closeTimelineRef.current?.kill();
      swapTimelineRef.current?.kill();
      context?.revert();

      for (const [child, wasInert] of inerted) child.inert = wasInert;
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousBodyPaddingRight;

      if (!navigatingRef.current) {
        const fallbackFocus = trigger?.isConnected ? trigger : previousFocus;
        if (fallbackFocus?.isConnected) {
          fallbackFocus.focus({ preventScroll: true });
        }
      }
    };
  }, [onClosed, sourceRect, trigger]);

  // Keyboard: Escape closes, arrows cycle, Tab stays inside the dialog.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (closingRef.current) return;

      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
        return;
      }

      if (
        (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
        !event.altKey &&
        !event.ctrlKey &&
        !event.metaKey
      ) {
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (event.shiftKey) {
        if (current === first || !dialog.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !dialog.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [requestClose, step]);

  // When stepping projects, reset the pane scroll and crossfade the preloaded
  // layers with a direction-aware drift; the detail copy follows a beat later.
  useLayoutEffect(() => {
    const previous = previousIndexRef.current;
    previousIndexRef.current = index;
    const isFirst = firstIndexRef.current;
    firstIndexRef.current = false;
    if (isFirst || previous === index || closingRef.current) return;

    const body = bodyRef.current;
    const counter = counterRef.current;
    body?.scrollTo({ top: 0 });

    const layers = mediaStackRef.current
      ? Array.from(
          mediaStackRef.current.querySelectorAll<HTMLElement>(
            "[data-preview-plate]",
          ),
        )
      : [];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    swapTimelineRef.current?.kill();
    const targets: HTMLElement[] = [...layers];
    if (body) targets.push(body);
    if (counter) targets.push(counter);
    gsap.killTweensOf(targets);

    if (reduced) {
      layers.forEach((layer, i) => {
        gsap.set(layer, {
          opacity: i === index ? 1 : 0,
          x: 0,
          scale: 1,
          zIndex: i === index ? 2 : 1,
        });
      });
      if (body) gsap.set(body, { opacity: 1, y: 0 });
      if (counter) gsap.set(counter, { opacity: 1 });
      return;
    }

    const from = layers[previous];
    const to = layers[index];
    if (!from || !to) return;
    const dir = directionRef.current;

    layers.forEach((layer) => {
      if (layer === from || layer === to) return;
      gsap.set(layer, { opacity: 0, x: 0, scale: 1, zIndex: 1 });
    });
    gsap.set(from, { zIndex: 1 });
    gsap.set(to, { zIndex: 2, opacity: 0, x: dir * 22, scale: 1.03 });
    if (body) gsap.set(body, { opacity: 0, y: 10 });
    if (counter) gsap.set(counter, { opacity: 0.4 });

    const timeline = gsap.timeline({
      onComplete: () => {
        layers.forEach((layer, i) => {
          gsap.set(layer, {
            opacity: i === index ? 1 : 0,
            x: 0,
            scale: 1,
            zIndex: i === index ? 2 : 1,
          });
        });
      },
    });

    timeline
      .to(
        from,
        {
          opacity: 0,
          x: dir * -16,
          scale: 1.018,
          duration: 0.42,
          ease: "power2.inOut",
        },
        0,
      )
      .to(
        to,
        { opacity: 1, x: 0, scale: 1, duration: 0.56, ease: "power3.out" },
        0.05,
      );
    if (body) {
      timeline.to(
        body,
        { opacity: 1, y: 0, duration: 0.34, ease: "power2.out" },
        0.06,
      );
    }
    if (counter) {
      timeline.to(counter, { opacity: 1, duration: 0.3, ease: "power2.out" }, 0.06);
    }

    swapTimelineRef.current = timeline;
    return () => {
      timeline.kill();
    };
  }, [index]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 lg:p-8"
    >
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={requestClose}
        data-work-preview-backdrop
        className="absolute inset-0 block bg-black/62 backdrop-blur-md"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="work-preview-title"
        aria-describedby="work-preview-note"
        data-register="daylight"
        data-work-preview-dialog
        className="relative z-1 flex h-[calc(100svh-1.5rem)] max-h-160 w-[calc(100vw-1.5rem)] max-w-130 flex-col overflow-hidden rounded-[20px] border border-hairline bg-surface text-ui lg:h-170 lg:max-h-[calc(100svh-4rem)] lg:w-[min(1120px,calc(100vw-4rem))] lg:max-w-none lg:flex-row lg:rounded-3xl"
      >
        <p className="sr-only" aria-live="polite">
          {`${project.title[0]} ${project.title[1]} — project ${index + 1} of ${TOTAL}`}
        </p>

        <div
          ref={layoutRef}
          className="flex h-full min-h-0 w-full flex-col lg:flex-row"
        >
          {/* Wide project visual — all four plates stacked; step swaps crossfade */}
          <div className="relative h-[42%] min-h-36 w-full shrink-0 overflow-hidden bg-black lg:h-full lg:min-h-0 lg:w-[58%]">
            <div ref={mediaStackRef} className="absolute inset-0">
              {projects.map((item, i) => (
                <div
                  key={item.slug}
                  data-preview-plate
                  aria-hidden={i === index ? undefined : "true"}
                  className="pointer-events-none absolute inset-0"
                >
                  <ProjectVisual
                    project={item}
                    variant="preview"
                    decorative={i !== index}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Frosted Daylight glass detail pane */}
          <div className="relative z-1 -mt-4 flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-[18px] border-t border-hairline bg-surface/95 backdrop-blur-xl lg:mt-0 lg:w-[42%] lg:flex-none lg:rounded-none lg:border-t-0 lg:border-l">
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-hairline px-5 py-4 lg:px-7 lg:py-5">
              <p
                ref={counterRef}
                className="m-0 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase tabular-nums"
              >
                {project.index}
                <span className="px-1.5 text-muted">/</span>
                {TOTAL_LABEL}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => step(-1)}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-strong transition-colors duration-150 ease-out hover:border-accent-solid hover:text-accent-solid focus-visible:border-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
                >
                  <ArrowRightIcon className="block h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => step(1)}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-strong transition-colors duration-150 ease-out hover:border-accent-solid hover:text-accent-solid focus-visible:border-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
                >
                  <ArrowRightIcon className="block h-4 w-4" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close project preview"
                  onClick={requestClose}
                  className="ml-1 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-strong transition-colors duration-150 ease-out hover:border-accent-solid hover:text-accent-solid focus-visible:border-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    className="block h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </div>

            <div
              ref={bodyRef}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-6 lg:px-7 lg:pt-7 lg:pb-8"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
                <span>{project.meta}</span>
                {tag ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-accent-solid">{tag}</span>
                  </>
                ) : null}
              </div>

              <h2
                id="work-preview-title"
                className="mt-3 mb-0 font-sans text-[clamp(30px,3.2vw,46px)] leading-[1.02] font-medium tracking-[-0.03em] text-strong"
              >
                {project.title[0]}{" "}
                <em className="font-serif-italic font-normal text-accent-solid italic">
                  {project.title[1]}
                </em>
              </h2>

              <p
                id="work-preview-note"
                className="mt-4 mb-0 max-w-95 text-[14px] leading-[1.65] text-ui lg:mt-5 lg:text-[15px] lg:leading-[1.68]"
              >
                {project.note}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-hairline pt-5 lg:mt-7 lg:pt-6">
                {project.facts.map((fact) => (
                  <div key={fact.label} className="min-w-0">
                    <dt className="m-0 font-sans text-[9px] leading-3.5 font-medium tracking-[0.18em] text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 mb-0 font-sans text-[13px] leading-tight font-medium text-strong lg:text-[14px]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {liveProjectSlugs.has(project.slug) ? (
              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-hairline px-5 py-4 lg:px-7 lg:py-5">
                <Link
                  href={project.href}
                  prefetch
                  data-preview-project-link={project.slug}
                  aria-label={`View ${project.title[0]} ${project.title[1]} project`}
                  onClick={() => {
                    navigatingRef.current = true;
                  }}
                  className="group inline-flex items-center gap-2 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-strong uppercase transition-colors duration-200 ease-out hover:text-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
                >
                  View project
                  <ArrowRightIcon className="block h-3.5 w-3.5 text-accent-solid transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>

        {/* Shared-element glass shell: shown during FLIP, then fades to the layout */}
        <div
          ref={morphRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-2 overflow-hidden bg-surface"
        >
          <ProjectVisual project={project} variant="preview" decorative />
          <div className="absolute inset-0 bg-linear-to-b from-white/35 via-white/15 to-white/30" />
        </div>
      </div>
    </div>
  );
}
