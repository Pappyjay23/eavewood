import type { StaticImageData } from "next/image";
import northlightReading from "@/assets/project-northlight-reading.jpg";
import northlightSketch01 from "@/assets/project-northlight-sketch-01.jpg";
import northlightSketch02 from "@/assets/project-northlight-sketch-02.jpg";
import northlightWarmA from "@/assets/project-northlight-warm-a.jpg";
import northlightWarmB from "@/assets/project-northlight-warm-b.jpg";
import solsticeSketch01 from "@/assets/project-solstice-sketch-01.jpg";
import solsticeWarmA from "@/assets/project-solstice-warm-a.jpg";
import solsticeWarmB from "@/assets/project-solstice-warm-b.jpg";

/**
 * Secondary project imagery keyed by content string. Covers continue to use
 * the shared work plates in ProjectVisual.
 */
export const PROJECT_MEDIA = {
  "northlight-reading": northlightReading,
  "northlight-sketch-01": northlightSketch01,
  "northlight-sketch-02": northlightSketch02,
  "northlight-warm-a": northlightWarmA,
  "northlight-warm-b": northlightWarmB,
  "solstice-sketch-01": solsticeSketch01,
  "solstice-warm-a": solsticeWarmA,
  "solstice-warm-b": solsticeWarmB,
} satisfies Record<string, StaticImageData>;

export type ProjectMediaKey = keyof typeof PROJECT_MEDIA;

export function getProjectMedia(key: string): StaticImageData {
  const media = PROJECT_MEDIA[key as ProjectMediaKey];
  if (!media) throw new Error(`Unknown project media: ${key}`);
  return media;
}
