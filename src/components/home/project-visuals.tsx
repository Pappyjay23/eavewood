"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import ashgroveRetreat from "@/assets/work-ashgrove-retreat.jpg";
import highwaterTower from "@/assets/work-highwater-tower.jpg";
import northlightHall from "@/assets/work-northlight-hall.jpg";
import solsticeHall from "@/assets/work-solstice-hall.jpg";
import type { WorkProject } from "@/content/home";

type ProjectVisualProps = {
  project: WorkProject;
  /** card = full-bleed Selected Work plate; preview = dialog media / morph shell */
  variant?: "card" | "preview";
  /** True where a surrounding control or shell already names the image. */
  decorative?: boolean;
};

/**
 * The four Selected Work plates — one source for the full-bleed index tiles
 * and the preview dialog. Each visual carries its own focal point so the tall
 * narrow cards and the landscape mobile preview keep the architecture centred.
 */
const VISUALS: Record<
  WorkProject["visual"],
  { src: StaticImageData; cardPos: string; previewPos: string }
> = {
  northlight: {
    src: northlightHall,
    cardPos: "object-[50%_50%]",
    previewPos: "object-[50%_45%]",
  },
  bronzeHall: {
    src: solsticeHall,
    cardPos: "object-[38%_50%]",
    previewPos: "object-[50%_30%]",
  },
  interior: {
    src: ashgroveRetreat,
    cardPos: "object-[50%_50%]",
    previewPos: "object-[50%_50%]",
  },
  tower: {
    src: highwaterTower,
    cardPos: "object-[50%_50%]",
    previewPos: "object-[50%_8%]",
  },
};

export function ProjectVisual({
  project,
  variant = "card",
  decorative = false,
}: ProjectVisualProps) {
  const visual = VISUALS[project.visual];
  const preview = variant === "preview";
  const a11y = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": project.alt } as const);

  return (
    <div {...a11y} className="absolute inset-0 overflow-hidden bg-black">
      <Image
        src={visual.src}
        alt=""
        fill
        loading={preview ? "eager" : "lazy"}
        sizes={
          preview
            ? "(max-width: 1023px) 100vw, 700px"
            : "(max-width: 1023px) 82vw, 520px"
        }
        className={`object-cover ${preview ? visual.previewPos : visual.cardPos}`}
      />
    </div>
  );
}
