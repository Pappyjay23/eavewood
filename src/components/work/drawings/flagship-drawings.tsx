import type { WorkProject } from "@/content/home";
import { AshgroveExploded, AshgroveMoveDiagram } from "./ashgrove-diagrams";
import {
  AshgroveDetail,
  AshgroveElevation,
  AshgroveFloorPlan,
  AshgroveSection,
  AshgroveSitePlan,
} from "./ashgrove-sheets";
import { HighwaterExploded, HighwaterMoveDiagram } from "./highwater-diagrams";
import {
  HighwaterDetail,
  HighwaterElevation,
  HighwaterFloorPlan,
  HighwaterSection,
  HighwaterSitePlan,
} from "./highwater-sheets";
import { NorthlightExploded, NorthlightMoveDiagram } from "./northlight-diagrams";
import {
  NorthlightDetail,
  NorthlightElevation,
  NorthlightFloorPlan,
  NorthlightSection,
  NorthlightSitePlan,
} from "./northlight-sheets";

export type FlagshipBookDrawingId =
  | "site"
  | "plan"
  | "section"
  | "elevation"
  | "exploded";

/** Concept-move diagram renderer for flagship project books. */
export function FlagshipMoveDiagram({
  slug,
  index,
  className,
}: {
  slug: WorkProject["slug"];
  index: number;
  className?: string;
}) {
  switch (slug) {
    case "northlight-hall":
      return <NorthlightMoveDiagram index={index} className={className} />;
    case "ashgrove-retreat":
      return <AshgroveMoveDiagram index={index} className={className} />;
    case "highwater-tower":
      return <HighwaterMoveDiagram index={index} className={className} />;
    default:
      return null;
  }
}

/** Book-sheet drawing renderer for flagship project books. */
export function FlagshipBookDrawing({
  slug,
  drawingId,
  className,
}: {
  slug: WorkProject["slug"];
  drawingId: FlagshipBookDrawingId;
  className?: string;
}) {
  switch (slug) {
    case "northlight-hall":
      switch (drawingId) {
        case "site":
          return <NorthlightSitePlan className={className} />;
        case "plan":
          return <NorthlightFloorPlan className={className} />;
        case "section":
          return <NorthlightSection className={className} />;
        case "elevation":
          return <NorthlightElevation className={className} />;
        case "exploded":
          return <NorthlightExploded className={className} />;
      }
      return null;
    case "ashgrove-retreat":
      switch (drawingId) {
        case "site":
          return <AshgroveSitePlan className={className} />;
        case "plan":
          return <AshgroveFloorPlan className={className} />;
        case "section":
          return <AshgroveSection className={className} />;
        case "elevation":
          return <AshgroveElevation className={className} />;
        case "exploded":
          return <AshgroveExploded className={className} />;
      }
      return null;
    case "highwater-tower":
      switch (drawingId) {
        case "site":
          return <HighwaterSitePlan className={className} />;
        case "plan":
          return <HighwaterFloorPlan className={className} />;
        case "section":
          return <HighwaterSection className={className} />;
        case "elevation":
          return <HighwaterElevation className={className} />;
        case "exploded":
          return <HighwaterExploded className={className} />;
      }
      return null;
    default:
      return null;
  }
}

/** Materials/detail drawing renderer for flagship project books. */
export function FlagshipDetailDrawing({
  slug,
  className,
}: {
  slug: WorkProject["slug"];
  className?: string;
}) {
  switch (slug) {
    case "northlight-hall":
      return <NorthlightDetail className={className} />;
    case "ashgrove-retreat":
      return <AshgroveDetail className={className} />;
    case "highwater-tower":
      return <HighwaterDetail className={className} />;
    default:
      return null;
  }
}
