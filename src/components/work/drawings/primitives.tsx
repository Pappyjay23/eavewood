import type { ReactNode } from "react";

/** Approved Stage 2F drafting inks — drawing illustration content, not UI tokens. */
export const DRAWING_INK = "#0d0d0d";
export const DRAWING_BRONZE = "#7a4d12";
export const DRAWING_FONT = "var(--font-dm-sans), sans-serif";

type DrawingFigureProps = {
  caption: string;
  alt: string;
  children: ReactNode;
  className?: string;
};

/**
 * A Daylight drawing sheet: white drafting plate, hairline border, figure
 * caption beneath and a text alternative naming what the drawing shows.
 */
export function DrawingFigure({ caption, alt, children, className }: DrawingFigureProps) {
  return (
    <figure className={`m-0 ${className ?? ""}`}>
      <div
        role="img"
        aria-label={alt}
        className="rounded-[5px] border border-hairline bg-white p-4 md:p-6"
      >
        {children}
      </div>
      <figcaption className="mt-3 font-sans text-[10px] leading-3.5 font-medium tracking-[0.16em] text-muted uppercase">
        {caption}
      </figcaption>
    </figure>
  );
}

/** North point in the shared drafting line system. */
export function NorthPoint({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={DRAWING_INK} fill="none">
      <circle r="12" strokeWidth="0.8" />
      <line x1="0" y1="8" x2="0" y2="-8" strokeWidth="1" />
      <path d="M-3.2 -2.6 L0 -9 L3.2 -2.6" strokeWidth="1" fill={DRAWING_INK} />
      <line x1="-4" y1="8" x2="4" y2="8" strokeWidth="0.8" />
      <text
        x="0"
        y="24"
        textAnchor="middle"
        fontSize="8"
        fontWeight="500"
        letterSpacing="0.14em"
        fill={DRAWING_INK}
        stroke="none"
        fontFamily={DRAWING_FONT}
      >
        N
      </text>
    </g>
  );
}

/** Alternating scale bar with quartile ticks and metre labels. */
export function ScaleBar({
  x,
  y,
  width = 160,
  labels = ["0", "25", "50 m"],
}: {
  x: number;
  y: number;
  width?: number;
  labels?: [string, string, string];
}) {
  const segment = width / 4;
  return (
    <g transform={`translate(${x} ${y})`} stroke={DRAWING_INK} fontFamily={DRAWING_FONT}>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={i * segment}
          y="0"
          width={segment}
          height="4"
          fill={i % 2 === 0 ? DRAWING_INK : "none"}
          strokeWidth="0.8"
        />
      ))}
      {[0, 0.5, 1].map((p) => (
        <line key={p} x1={width * p} y1="-3" x2={width * p} y2="8" strokeWidth="0.8" />
      ))}
      <text
        x="0"
        y="20"
        textAnchor="start"
        fontSize="8"
        fontWeight="500"
        letterSpacing="0.1em"
        fill={DRAWING_INK}
        stroke="none"
      >
        {labels[0]}
      </text>
      <text
        x={width * 0.5}
        y="20"
        textAnchor="middle"
        fontSize="8"
        fontWeight="500"
        letterSpacing="0.1em"
        fill={DRAWING_INK}
        stroke="none"
      >
        {labels[1]}
      </text>
      <text
        x={width}
        y="20"
        textAnchor="end"
        fontSize="8"
        fontWeight="500"
        letterSpacing="0.1em"
        fill={DRAWING_INK}
        stroke="none"
      >
        {labels[2]}
      </text>
    </g>
  );
}

type DiagramLabelProps = {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  rotate?: number;
  opacity?: number;
  size?: number;
  fill?: string;
};

/** Tracked micro-caps drawing label in the shared drafting line system. */
export function DiagramLabel({
  x,
  y,
  children,
  anchor = "start",
  rotate,
  opacity = 0.78,
  size = 8,
  fill = DRAWING_INK,
}: DiagramLabelProps) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
      fontFamily={DRAWING_FONT}
      fontSize={size}
      fontWeight={500}
      letterSpacing="0.16em"
      fill={fill}
      opacity={opacity}
    >
      {children}
    </text>
  );
}

/** Small drawing-sheet title block, top-left. */
export function SheetTitle({
  project,
  drawing,
  x = 44,
  y = 40,
}: {
  project: string;
  drawing: string;
  x?: number;
  y?: number;
}) {
  return (
    <g fontFamily={DRAWING_FONT} fill={DRAWING_INK}>
      <text x={x} y={y} fontSize="11" fontWeight="600" letterSpacing="0.12em">
        {project}
      </text>
      <text
        x={x}
        y={y + 18}
        fontSize="8"
        fontWeight="500"
        letterSpacing="0.16em"
        opacity="0.72"
      >
        {drawing}
      </text>
    </g>
  );
}
