"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import ashgroveRetreat from "@/assets/work-ashgrove-retreat.jpg";
import coveHouse from "@/assets/work-cove-house.jpg";
import highwaterTower from "@/assets/work-highwater-tower.jpg";
import northlightHall from "@/assets/work-northlight-hall.jpg";
import solsticeHall from "@/assets/work-solstice-hall.jpg";
import tidecliffHouse from "@/assets/work-tidecliff-house.jpg";
import windwardTower from "@/assets/work-windward-tower.jpg";
import type { WorkProject } from "@/content/home";

type ProjectVisualProps = {
  project: WorkProject;
  /**
   * card = full-bleed Selected Work plate; preview = dialog media / morph
   * shell; plate = uncropped 4:5 Work register / project cover plate; cover =
   * eager full-height project overture plate.
   */
  variant?: "card" | "preview" | "plate" | "cover";
  /** True where a surrounding control or shell already names the image. */
  decorative?: boolean;
};

/**
 * The seven work plates — one source for the full-bleed Selected Work tiles,
 * the preview dialog and the Work register. Each visual carries focal points
 * for the tall narrow cards and landscape mobile preview; the 4:5 Work plate
 * stays uncropped.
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
  gardenHall: {
    src: ashgroveRetreat,
    cardPos: "object-[50%_50%]",
    previewPos: "object-[50%_50%]",
  },
  tower: {
    src: highwaterTower,
    cardPos: "object-[50%_50%]",
    previewPos: "object-[50%_8%]",
  },
  cove: {
    src: coveHouse,
    cardPos: "object-[50%_50%]",
    previewPos: "object-[50%_45%]",
  },
  windward: {
    src: windwardTower,
    cardPos: "object-[50%_50%]",
    previewPos: "object-[50%_35%]",
  },
  tidecliff: {
    src: tidecliffHouse,
    cardPos: "object-[50%_50%]",
    previewPos: "object-[50%_45%]",
  },
};

export function ProjectVisual({
  project,
  variant = "card",
  decorative = false,
}: ProjectVisualProps) {
  const visual = VISUALS[project.visual];
  const preview = variant === "preview";
  const plate = variant === "plate";
  const cover = variant === "cover";
  const a11y = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": project.alt } as const);

  return (
    <div {...a11y} className="absolute inset-0 overflow-hidden bg-black">
      <Image
        src={visual.src}
        alt=""
        fill
        loading={preview || cover ? "eager" : "lazy"}
        fetchPriority={cover ? "high" : undefined}
        sizes={
          preview
            ? "(max-width: 1023px) 100vw, 700px"
            : cover
              ? "(max-width: 1023px) 100vw, 60vw"
              : plate
                ? "(max-width: 1023px) 360px, 460px"
                : "(max-width: 1023px) 82vw, 520px"
        }
        className={`object-cover ${
          cover
            ? "object-[50%_45%]"
            : plate
              ? "object-center"
              : preview
                ? visual.previewPos
                : visual.cardPos
        }`}
      />
    </div>
  );
}
