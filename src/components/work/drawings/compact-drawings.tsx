import type { WorkProject } from "@/content/home";
import { CovePlan, CoveSection } from "./cove-sheets";
import { DrawingFigure } from "./primitives";
import { SolsticePlan, SolsticeSection } from "./solstice-sheets";
import { TidecliffPlan, TidecliffSection } from "./tidecliff-sheets";
import { WindwardPlan, WindwardSection } from "./windward-sheets";

/**
 * Code-built drawing renderer for compact project chapters. Add each compact
 * project's drawing ids here as its chapter ships.
 */
export function CompactProjectDrawing({
  slug,
  drawingId,
  caption,
  alt,
}: {
  slug: WorkProject["slug"];
  drawingId: string;
  caption: string;
  alt: string;
}) {
  switch (slug) {
    case "solstice-hall": {
      const drawing =
        drawingId === "section" ? (
          <SolsticeSection className="block h-auto w-full" />
        ) : drawingId === "plan" ? (
          <SolsticePlan className="block h-auto w-full" />
        ) : null;
      if (!drawing) return null;
      return (
        <DrawingFigure caption={caption} alt={alt}>
          {drawing}
        </DrawingFigure>
      );
    }
    case "cove-house": {
      const drawing =
        drawingId === "section" ? (
          <CoveSection className="block h-auto w-full" />
        ) : drawingId === "plan" ? (
          <CovePlan className="block h-auto w-full" />
        ) : null;
      if (!drawing) return null;
      return (
        <DrawingFigure caption={caption} alt={alt}>
          {drawing}
        </DrawingFigure>
      );
    }
    case "windward-tower": {
      const drawing =
        drawingId === "section" ? (
          <WindwardSection className="block h-auto w-full" />
        ) : drawingId === "plan" ? (
          <WindwardPlan className="block h-auto w-full" />
        ) : null;
      if (!drawing) return null;
      return (
        <DrawingFigure caption={caption} alt={alt}>
          {drawing}
        </DrawingFigure>
      );
    }
    case "tidecliff-house": {
      const drawing =
        drawingId === "section" ? (
          <TidecliffSection className="block h-auto w-full" />
        ) : drawingId === "plan" ? (
          <TidecliffPlan className="block h-auto w-full" />
        ) : null;
      if (!drawing) return null;
      return (
        <DrawingFigure caption={caption} alt={alt}>
          {drawing}
        </DrawingFigure>
      );
    }
    default:
      return null;
  }
}
