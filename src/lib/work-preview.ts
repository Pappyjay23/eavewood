/**
 * Shared preview trigger bus — lets decorative/remote triggers (hero featured
 * card) open the Selected Work preview dialog rendered once by <WorkPreview />.
 */
export const WORK_PREVIEW_EVENT = "ew-work-preview";

export type WorkPreviewDetail = {
  slug: string;
  trigger: HTMLElement | null;
  rect: DOMRect | null;
};

export function emitWorkPreview(slug: string, trigger?: HTMLElement | null) {
  if (typeof window === "undefined") return;
  const rect = trigger?.getBoundingClientRect() ?? null;
  window.dispatchEvent(
    new CustomEvent<WorkPreviewDetail>(WORK_PREVIEW_EVENT, {
      detail: { slug, trigger: trigger ?? null, rect },
    }),
  );
}
