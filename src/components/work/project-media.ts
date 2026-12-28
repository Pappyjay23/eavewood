import type { StaticImageData } from "next/image";
import ashgroveReading from "@/assets/project-ashgrove-reading.jpg";
import ashgroveSketch01 from "@/assets/project-ashgrove-sketch-01.jpg";
import ashgroveSketch02 from "@/assets/project-ashgrove-sketch-02.jpg";
import ashgroveWarmA from "@/assets/project-ashgrove-warm-a.jpg";
import ashgroveWarmB from "@/assets/project-ashgrove-warm-b.jpg";
import coveSketch01 from "@/assets/project-cove-sketch-01.jpg";
import coveWarmA from "@/assets/project-cove-warm-a.jpg";
import coveWarmB from "@/assets/project-cove-warm-b.jpg";
import highwaterReading from "@/assets/project-highwater-reading.jpg";
import highwaterSketch01 from "@/assets/project-highwater-sketch-01.jpg";
import highwaterSketch02 from "@/assets/project-highwater-sketch-02.jpg";
import highwaterWarmA from "@/assets/project-highwater-warm-a.jpg";
import highwaterWarmB from "@/assets/project-highwater-warm-b.jpg";
import northlightReading from "@/assets/project-northlight-reading.jpg";
import northlightSketch01 from "@/assets/project-northlight-sketch-01.jpg";
import northlightSketch02 from "@/assets/project-northlight-sketch-02.jpg";
import northlightWarmA from "@/assets/project-northlight-warm-a.jpg";
import northlightWarmB from "@/assets/project-northlight-warm-b.jpg";
import solsticeSketch01 from "@/assets/project-solstice-sketch-01.jpg";
import solsticeWarmA from "@/assets/project-solstice-warm-a.jpg";
import solsticeWarmB from "@/assets/project-solstice-warm-b.jpg";
import tidecliffSketch01 from "@/assets/project-tidecliff-sketch-01.jpg";
import tidecliffWarmA from "@/assets/project-tidecliff-warm-a.jpg";
import tidecliffWarmB from "@/assets/project-tidecliff-warm-b.jpg";
import windwardSketch01 from "@/assets/project-windward-sketch-01.jpg";
import windwardWarmA from "@/assets/project-windward-warm-a.jpg";
import windwardWarmB from "@/assets/project-windward-warm-b.jpg";

/**
 * Secondary project imagery keyed by content string. Covers continue to use
 * the shared work plates in ProjectVisual.
 */
export const PROJECT_MEDIA = {
  "ashgrove-reading": ashgroveReading,
  "ashgrove-sketch-01": ashgroveSketch01,
  "ashgrove-sketch-02": ashgroveSketch02,
  "ashgrove-warm-a": ashgroveWarmA,
  "ashgrove-warm-b": ashgroveWarmB,
  "cove-sketch-01": coveSketch01,
  "cove-warm-a": coveWarmA,
  "cove-warm-b": coveWarmB,
  "highwater-reading": highwaterReading,
  "highwater-sketch-01": highwaterSketch01,
  "highwater-sketch-02": highwaterSketch02,
  "highwater-warm-a": highwaterWarmA,
  "highwater-warm-b": highwaterWarmB,
  "northlight-reading": northlightReading,
  "northlight-sketch-01": northlightSketch01,
  "northlight-sketch-02": northlightSketch02,
  "northlight-warm-a": northlightWarmA,
  "northlight-warm-b": northlightWarmB,
  "solstice-sketch-01": solsticeSketch01,
  "solstice-warm-a": solsticeWarmA,
  "solstice-warm-b": solsticeWarmB,
  "tidecliff-sketch-01": tidecliffSketch01,
  "tidecliff-warm-a": tidecliffWarmA,
  "tidecliff-warm-b": tidecliffWarmB,
  "windward-sketch-01": windwardSketch01,
  "windward-warm-a": windwardWarmA,
  "windward-warm-b": windwardWarmB,
} satisfies Record<string, StaticImageData>;

export type ProjectMediaKey = keyof typeof PROJECT_MEDIA;

export function getProjectMedia(key: string): StaticImageData {
  const media = PROJECT_MEDIA[key as ProjectMediaKey];
  if (!media) throw new Error(`Unknown project media: ${key}`);
  return media;
}
