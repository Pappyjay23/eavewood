"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { homeContent } from "@/content/home";
import {
  WORK_PREVIEW_EVENT,
  type WorkPreviewDetail,
} from "@/lib/work-preview";
import type { WorkPreviewDialogProps } from "./work-preview-dialog";

const { projects } = homeContent.work;

type ActivePreview = {
  slug: string;
  trigger: HTMLElement | null;
  rect: DOMRect | null;
};

type DialogComponent = ComponentType<WorkPreviewDialogProps>;

/**
 * Shared-element project preview trigger. Any project panel or the hero's
 * featured card dispatches `ew-work-preview`; the dialog module is imported on
 * first interaction (or idle after load) so its code never blocks the Home
 * entrance, then mounted once active.
 */
export function WorkPreview() {
  const [active, setActive] = useState<ActivePreview | null>(null);
  const [Dialog, setDialog] = useState<DialogComponent | null>(null);
  const loaderRef = useRef<Promise<DialogComponent | null> | null>(null);
  const aliveRef = useRef(false);

  const preloadDialog = useCallback(() => {
    if (!loaderRef.current) {
      loaderRef.current = import("./work-preview-dialog")
        .then((mod) => {
          if (aliveRef.current) setDialog(() => mod.WorkPreviewDialog);
          return mod.WorkPreviewDialog;
        })
        .catch(() => {
          loaderRef.current = null;
          return null;
        });
    }
    return loaderRef.current;
  }, []);

  useEffect(() => {
    aliveRef.current = true;

    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<WorkPreviewDetail>).detail;
      if (!detail?.slug) return;
      if (!projects.some((project) => project.slug === detail.slug)) return;
      const trigger = detail.trigger;
      const rect =
        detail.rect ??
        (trigger?.isConnected ? trigger.getBoundingClientRect() : null);
      void preloadDialog();
      setActive({ slug: detail.slug, trigger, rect });
    };

    window.addEventListener(WORK_PREVIEW_EVENT, onOpen);

    // Warm the dialog chunk on the first sign of intent, or once the page is
    // idle, so the first open is instant without costing initial load time.
    const warm = () => {
      void preloadDialog();
    };
    const passiveOnce = { once: true, passive: true } as const;
    window.addEventListener("pointermove", warm, passiveOnce);
    window.addEventListener("pointerdown", warm, passiveOnce);
    window.addEventListener("touchstart", warm, passiveOnce);
    window.addEventListener("keydown", warm, { once: true });

    const hasIdle = typeof window.requestIdleCallback === "function";
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;
    const scheduleWarm = () => {
      if (hasIdle) {
        idleHandle = window.requestIdleCallback(warm, { timeout: 4000 });
      } else {
        timeoutHandle = window.setTimeout(warm, 3000);
      }
    };
    scheduleWarm();

    return () => {
      aliveRef.current = false;
      window.removeEventListener(WORK_PREVIEW_EVENT, onOpen);
      window.removeEventListener("pointermove", warm);
      window.removeEventListener("pointerdown", warm);
      window.removeEventListener("touchstart", warm);
      window.removeEventListener("keydown", warm);
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      if (timeoutHandle !== undefined) window.clearTimeout(timeoutHandle);
    };
  }, [preloadDialog]);

  const handleClosed = useCallback(() => setActive(null), []);

  if (!active || !Dialog) return null;

  return (
    <Dialog
      initialSlug={active.slug}
      trigger={active.trigger}
      sourceRect={active.rect}
      onClosed={handleClosed}
    />
  );
}
