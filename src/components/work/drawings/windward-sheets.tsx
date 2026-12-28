import {
  DRAWING_BRONZE as BRONZE,
  DRAWING_INK as INK,
  DiagramLabel,
  NorthPoint,
  ScaleBar,
  SheetTitle,
} from "./primitives";

type SheetSvgProps = { className?: string };

function PlazaTree({
  x,
  y,
  r = 20,
  opacity = 0.55,
}: {
  x: number;
  y: number;
  r?: number;
  opacity?: number;
}) {
  return (
    <g fill="none" stroke={INK} opacity={opacity}>
      <circle cx={x} cy={y} r={r} strokeWidth="1" />
      <circle cx={x - r * 0.42} cy={y - r * 0.24} r={r * 0.56} strokeWidth="0.7" opacity="0.6" />
      <circle cx={x + r * 0.46} cy={y + r * 0.16} r={r * 0.5} strokeWidth="0.7" opacity="0.6" />
      <path
        d={`M ${x} ${y} l -2.2 ${r * 0.9} M ${x} ${y} l 2.2 ${r * 0.95} M ${x} ${y} l 0 ${r * 1.05}`}
        strokeWidth="1.1"
      />
    </g>
  );
}

const SHELL_PATH =
  "M 402 400 C 412 340 426 290 434 236 C 442 188 452 140 460 92 L 500 92 C 508 140 518 188 526 236 C 536 290 548 340 558 400 Z";

const RIBBON_A =
  "M 402 398 C 432 378 540 360 562 322 C 540 300 430 288 412 246 C 436 218 540 204 552 164 C 538 150 500 142 466 128";
const RIBBON_B =
  "M 558 398 C 528 374 424 350 408 310 C 432 286 534 268 548 228 C 524 204 436 188 426 150 C 440 134 478 124 502 118";

/**
 * Windward Tower — long section A–A. A 240 m twisting glass shaft with
 * rotating floor plates between two champagne-bronze ribbons spiralling to
 * the crown and spire, with bay wind arrows and low western sun.
 */
export function WindwardSection({ className }: SheetSvgProps) {
  const halfWidth = (y: number) => {
    const t = Math.max(0, Math.min(1, (400 - y) / 308));
    return 78 - 58 * Math.pow(t, 1.15);
  };
  const floors = Array.from({ length: 27 }, (_, i) => 392 - i * 11.4);
  const mullions = [0.16, 0.34, 0.5, 0.66, 0.84];
  return (
    <svg
      viewBox="0 0 960 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <clipPath id="wn-sec-shell">
          <path d={SHELL_PATH} />
        </clipPath>
      </defs>

      <SheetTitle project="WINDWARD TOWER" drawing="LONG SECTION A–A · 1:500" />

      {/* Ground and earth */}
      <line x1="40" y1="400" x2="920" y2="400" stroke={INK} strokeWidth="2" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.24">
        {Array.from({ length: 40 }, (_, i) => {
          const x = 54 + i * 22;
          return <line key={i} x1={x} y1="404" x2={x - 12} y2="424" />;
        })}
      </g>

      {/* Twisting glass shaft */}
      <path d={SHELL_PATH} fill="#ffffff" stroke={INK} strokeWidth="1.7" />
      <g clipPath="url(#wn-sec-shell)">
        {/* Rotating floor plates */}
        <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.52">
          {floors.map((y) => {
            const hw = halfWidth(y);
            return <path key={y} d={`M ${480 - hw} ${y} Q 480 ${y + 5} ${480 + hw} ${y}`} />;
          })}
        </g>
        {/* Curving mullions */}
        <g fill="none" stroke={INK} strokeWidth="0.6" opacity="0.3">
          {mullions.map((f) => {
            const bx = 402 + 156 * f;
            const tx = 460 + 40 * f;
            const mx = (bx + tx) / 2 + (f < 0.5 ? 10 : -10);
            return <path key={f} d={`M ${bx} 400 C ${mx} 320 ${tx} 190 ${tx} 92`} />;
          })}
        </g>
      </g>
      <path d={SHELL_PATH} fill="none" stroke={INK} strokeWidth="1.7" />

      {/* Crown and spire */}
      <path
        d="M 460 92 C 464 78 472 72 480 72 C 488 72 496 78 500 92 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <path d="M 476 74 L 480 34 L 484 74 Z" fill="#ffffff" stroke={INK} strokeWidth="1.3" />

      {/* Podium entrance and canopy */}
      <path d="M 452 392 H 508 V 398 H 452 Z" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
      <g stroke={INK} strokeWidth="0.9">
        <line x1="466" y1="398" x2="466" y2="400" />
        <line x1="480" y1="398" x2="480" y2="400" />
        <line x1="494" y1="398" x2="494" y2="400" />
      </g>

      {/* Two champagne-bronze ribbons spiralling up the façade */}
      <g fill="none" strokeLinecap="round">
        {[RIBBON_A, RIBBON_B].map((d) => (
          <g key={d}>
            <path d={d} stroke={INK} strokeWidth="12" />
            <path d={d} stroke="#ffffff" strokeWidth="8.6" />
            <path d={d} stroke={INK} strokeWidth="0.8" opacity="0.65" />
          </g>
        ))}
      </g>

      {/* Low western sun and rays */}
      <g fill="none" stroke={BRONZE} opacity="0.9">
        <circle cx="188" cy="168" r="11" strokeWidth="1.2" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <line
              key={i}
              x1={188 + Math.cos(a) * 15}
              y1={168 + Math.sin(a) * 15}
              x2={188 + Math.cos(a) * 21}
              y2={168 + Math.sin(a) * 21}
              strokeWidth="1"
            />
          );
        })}
        <path d="M 204 176 L 398 256" strokeWidth="0.8" strokeDasharray="4 5" opacity="0.6" />
        <path d="M 202 190 L 400 298" strokeWidth="0.8" strokeDasharray="4 5" opacity="0.5" />
      </g>
      <DiagramLabel x={146} y={144} size={7} fill={BRONZE} opacity={0.95}>
        LOW WEST SUN
      </DiagramLabel>

      {/* Bay wind arrows */}
      <g fill="none" stroke={BRONZE} strokeWidth="1" opacity="0.9">
        <path d="M 244 330 C 298 320 344 298 378 266" />
        <path d="M 367 272 L 380 264 L 375 279" />
        <path d="M 712 152 C 668 148 632 136 604 116" />
        <path d="M 612 111 L 602 115 L 609 124" />
      </g>
      <DiagramLabel x={242} y={346} size={7.5} fill={BRONZE} opacity={0.95}>
        BAY WIND
      </DiagramLabel>

      {/* Leaders and labels */}
      <g stroke={INK} strokeWidth="0.7" fill="none">
        <path d="M 502 78 L 522 64" />
        <circle cx="502" cy="78" r="1.8" fill={INK} stroke="none" />
        <path d="M 556 314 L 618 298" />
        <circle cx="556" cy="314" r="1.8" fill={INK} stroke="none" />
        <path d="M 540 248 L 618 240" />
        <circle cx="540" cy="248" r="1.8" fill={INK} stroke="none" />
        <path d="M 508 392 L 598 394" />
        <circle cx="508" cy="392" r="1.8" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={528} y={62} size={7.5} opacity={0.82}>
        CROWN &amp; SPIRE
      </DiagramLabel>
      <DiagramLabel x={626} y={296} size={7.5} opacity={0.82}>
        BRONZE RIBBON
      </DiagramLabel>
      <DiagramLabel x={626} y={238} size={7.5} opacity={0.82}>
        TWISTING GLASS SHAFT
      </DiagramLabel>
      <DiagramLabel x={604} y={396} size={7.5} opacity={0.82}>
        PODIUM ENTRANCE
      </DiagramLabel>

      {/* Level markers */}
      <g>
        <line x1="62" y1="400" x2="92" y2="400" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="62" y1="246" x2="92" y2="246" stroke={BRONZE} strokeWidth="0.9" opacity="0.9" />
        <line x1="62" y1="92" x2="92" y2="92" stroke={BRONZE} strokeWidth="0.9" opacity="0.9" />
      </g>
      <DiagramLabel x={56} y={403} anchor="end" size={7} opacity={0.68}>
        ±0.00
      </DiagramLabel>
      <DiagramLabel x={56} y={249} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        +120.00
      </DiagramLabel>
      <DiagramLabel x={56} y={95} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        +240.00
      </DiagramLabel>

      {/* Overall height */}
      <g stroke={INK} strokeWidth="0.7" opacity="0.62">
        <line x1="856" y1="34" x2="856" y2="400" />
        <line x1="850" y1="34" x2="862" y2="34" />
        <line x1="850" y1="400" x2="862" y2="400" />
      </g>
      <DiagramLabel x={872} y={218} anchor="middle" rotate={-90} size={7.5} opacity={0.78}>
        240 000
      </DiagramLabel>

      <ScaleBar x={60} y={430} width={180} labels={["0", "50", "100 m"]} />
    </svg>
  );
}

/**
 * Windward Tower — ground floor plan. Rounded twisting tower footprint on a
 * paved bay plaza, glass lobby wrapped by two bronze ribbon bands, central
 * lift core, entry canopy south and bay entry east to the promenade.
 */
export function WindwardPlan({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 620"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="wn-plan-water" width="14" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q3.5 2 7 4 T14 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.38"
          />
        </pattern>
        <pattern id="wn-plan-deck" width="18" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12 H18 M9 0 V12" stroke={INK} strokeWidth="0.5" opacity="0.26" />
        </pattern>
        <pattern id="wn-plan-plaza" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 24 L24 0 M-6 6 L6 -6 M18 30 L30 18" stroke={INK} strokeWidth="0.5" opacity="0.22" />
        </pattern>
      </defs>

      <SheetTitle project="WINDWARD TOWER" drawing="GROUND FLOOR PLAN · 1:500" />

      {/* Bay water along the east edge */}
      <path
        d="M 700 0 C 688 110 704 220 690 330 C 678 440 700 530 664 620 L 820 620 L 820 0 Z"
        fill="url(#wn-plan-water)"
      />
      <path
        d="M 700 0 C 688 110 704 220 690 330 C 678 440 700 530 664 620"
        fill="none"
        stroke={INK}
        strokeWidth="1.3"
      />
      <DiagramLabel x={770} y={310} anchor="middle" rotate={-90} opacity={0.72} size={9}>
        BAY
      </DiagramLabel>

      {/* Bay promenade */}
      <path
        d="M 604 0 C 592 110 608 220 594 330 C 582 440 604 530 568 620 L 664 620 C 700 530 678 440 690 330 C 704 220 688 110 700 0 Z"
        fill="url(#wn-plan-deck)"
        stroke={INK}
        strokeWidth="0.9"
      />
      <DiagramLabel x={644} y={320} anchor="middle" rotate={-90} opacity={0.64} size={7.5}>
        BAY PROMENADE
      </DiagramLabel>

      {/* Plaza */}
      <ellipse
        cx="346"
        cy="316"
        rx="240"
        ry="248"
        fill="url(#wn-plan-plaza)"
        stroke={INK}
        strokeWidth="0.8"
        opacity="0.9"
      />
      <DiagramLabel x={132} y={110} opacity={0.6} size={8}>
        PLAZA
      </DiagramLabel>

      {/* Title plate over the plaza hatch */}
      <rect x="32" y="20" width="268" height="50" fill="#ffffff" />
      <SheetTitle project="WINDWARD TOWER" drawing="GROUND FLOOR PLAN · 1:500" />

      {/* Twisting footprint and ribbon wraps */}
      <g transform="rotate(-10 346 316)">
        <rect
          x="250"
          y="212"
          width="192"
          height="208"
          rx="74"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2"
        />
        <rect
          x="258"
          y="220"
          width="176"
          height="192"
          rx="66"
          fill="none"
          stroke={INK}
          strokeWidth="0.7"
          opacity="0.5"
        />
        <g stroke={INK} strokeWidth="0.8" opacity="0.5">
          {Array.from({ length: 12 }, (_, i) => {
            const y = 234 + i * 15;
            return <line key={`e${i}`} x1="442" y1={y} x2="450" y2={y} />;
          })}
          {Array.from({ length: 11 }, (_, i) => {
            const x = 268 + i * 15;
            return <line key={`s${i}`} x1={x} y1="420" x2={x} y2="428" />;
          })}
        </g>
      </g>

      {/* Bronze ribbon bands wrapping the base */}
      <g fill="none" strokeLinecap="round">
        {[
          "M 276 426 C 240 390 228 332 246 282 C 262 240 300 214 346 212",
          "M 432 222 C 474 236 502 274 506 322 C 510 372 486 412 446 430",
        ].map((d) => (
          <g key={d}>
            <path d={d} stroke={INK} strokeWidth="11" />
            <path d={d} stroke="#ffffff" strokeWidth="7.6" />
            <path d={d} stroke={INK} strokeWidth="0.8" opacity="0.65" />
          </g>
        ))}
      </g>

      {/* Lift core */}
      <g transform="rotate(-10 346 316)">
        <rect x="314" y="284" width="64" height="64" rx="8" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
        <g stroke={INK} strokeWidth="0.6" opacity="0.5">
          <line x1="346" y1="284" x2="346" y2="348" />
          <line x1="314" y1="316" x2="378" y2="316" />
        </g>
      </g>
      <DiagramLabel x={346} y={342} anchor="middle" size={6.5} opacity={0.74}>
        CORE
      </DiagramLabel>
      <DiagramLabel x={346} y={260} anchor="middle" opacity={0.72}>
        LOBBY
      </DiagramLabel>

      {/* Columns around the lobby */}
      <g fill={INK}>
        {[
          [276, 286],
          [298, 246],
          [350, 228],
          [400, 244],
          [426, 288],
          [424, 350],
          [392, 392],
          [318, 396],
          [282, 354],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" />
        ))}
      </g>

      {/* Entry canopy (south) */}
      <g fill="none" stroke={INK}>
        <rect x="318" y="442" width="56" height="10" fill="#ffffff" strokeWidth="1.3" />
        <path d="M 346 500 L 346 470" strokeWidth="1.3" />
        <path d="M 340 478 L 346 468 L 352 478" strokeWidth="1.3" />
      </g>
      <DiagramLabel x={362} y={492} size={7} opacity={0.68}>
        ENTRY
      </DiagramLabel>

      {/* Bay entry (east) */}
      <g fill="none" stroke={INK}>
        <path d="M 548 316 L 482 316" strokeWidth="1.3" />
        <path d="M 492 310 L 480 316 L 492 322" strokeWidth="1.3" />
      </g>
      <DiagramLabel x={526} y={296} anchor="middle" size={7} opacity={0.68}>
        BAY ENTRY
      </DiagramLabel>

      {/* Bay wind arrow */}
      <g fill="none" stroke={BRONZE} strokeWidth="1" opacity="0.9">
        <path d="M 588 226 C 556 220 520 218 484 224" />
        <path d="M 494 216 L 482 224 L 495 230" />
      </g>
      <DiagramLabel x={576} y={212} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        BAY WIND
      </DiagramLabel>

      {/* Ribbon leader */}
      <g stroke={INK} strokeWidth="0.7" fill="none" opacity="0.7">
        <path d="M 242 276 L 158 242" />
        <circle cx="242" cy="276" r="1.8" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={70} y={244} size={7} opacity={0.7}>
        BRONZE RIBBON
      </DiagramLabel>

      {/* Plaza trees */}
      <PlazaTree x={140} y={170} r={20} opacity={0.55} />
      <PlazaTree x={138} y={462} r={20} opacity={0.52} />
      <PlazaTree x={520} y={152} r={18} opacity={0.52} />
      <PlazaTree x={520} y={486} r={18} opacity={0.5} />

      {/* Section cut A–A */}
      <g stroke={BRONZE} fill="none" opacity="0.95">
        <line x1="96" y1="316" x2="566" y2="316" strokeWidth="0.9" strokeDasharray="8 5" />
        <line x1="96" y1="306" x2="96" y2="326" strokeWidth="1" />
        <line x1="566" y1="306" x2="566" y2="326" strokeWidth="1" />
      </g>
      <DiagramLabel x={82} y={320} anchor="end" fill={BRONZE} opacity={0.95} size={8}>
        A
      </DiagramLabel>
      <DiagramLabel x={574} y={320} fill={BRONZE} opacity={0.95} size={8}>
        A
      </DiagramLabel>

      <NorthPoint x={556} y={68} />
      <ScaleBar x={48} y={572} width={160} labels={["0", "10", "20 m"]} />
    </svg>
  );
}
