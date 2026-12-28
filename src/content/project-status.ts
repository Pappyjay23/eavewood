/**
 * Slugs whose project chapter is live. Lightweight (no chapter copy) so client
 * components can gate prefetching; update as each chapter ships.
 */
export const liveProjectSlugs: ReadonlySet<string> = new Set([
  "northlight-hall",
  "solstice-hall",
  "ashgrove-retreat",
  "highwater-tower",
  "cove-house",
  "windward-tower",
  "tidecliff-house",
]);
