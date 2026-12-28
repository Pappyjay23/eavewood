import {
  DRAWING_BRONZE as BRONZE,
  DRAWING_INK as INK,
  DiagramLabel,
  NorthPoint,
  ScaleBar,
  SheetTitle,
} from "./primitives";

type SheetSvgProps = { className?: string };

/**
 * Tidecliff House — long section A–A. Five board-formed concrete terraces and
 * bronze-framed glass pavilions step down a basalt cliff toward the sea, with a
 * glass-fronted plunge pool on the middle terrace spilling a thin waterfall to
 * the dark water below.
 */
export function TidecliffSection({ className }: SheetSvgProps) {
  const glazing = [
    { x1: 320, x2: 592, y1: 74, y2: 124, mid: 99, step: 17 },
    { x1: 336, x2: 640, y1: 136, y2: 186, mid: 161, step: 17 },
    { x1: 388, x2: 670, y1: 198, y2: 248, mid: 223, step: 17 },
    { x1: 352, x2: 690, y1: 260, y2: 310, mid: 285, step: 17 },
    { x1: 408, x2: 706, y1: 322, y2: 352, mid: 337, step: 16 },
  ];
  return (
    <svg
      viewBox="0 0 960 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="tc-sec-concrete" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.7" opacity="0.5" />
        </pattern>
        <pattern id="tc-sec-rock" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 9 L9 0 M0 4 L4 0 M5 9 L9 5" stroke={INK} strokeWidth="0.7" opacity="0.42" />
        </pattern>
        <pattern id="tc-sec-water" width="16" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q4 2 8 4 T16 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.4"
          />
        </pattern>
      </defs>

      <SheetTitle project="TIDECLIFF HOUSE" drawing="LONG SECTION A–A · 1:200" />

      {/* Dark sea */}
      <rect x="232" y="396" width="698" height="36" fill="url(#tc-sec-water)" />
      <line x1="232" y1="396" x2="930" y2="396" stroke={INK} strokeWidth="1.2" />
      <DiagramLabel x={520} y={416} anchor="middle" size={8} opacity={0.64}>
        DARK SEA
      </DiagramLabel>

      {/* Basalt cliff */}
      <path
        d="M 30 430 L 34 130 L 52 100 L 120 88 L 246 84 L 264 108 L 250 160 L 238 214 L 250 260 L 242 300 L 232 344 L 242 396 L 300 430 Z"
        fill="url(#tc-sec-rock)"
        stroke={INK}
        strokeWidth="1.8"
      />
      <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.42">
        <path d="M 60 170 L 104 150 L 150 166" />
        <path d="M 128 118 L 168 142 L 214 132" />
        <path d="M 72 262 L 126 244 L 166 264" />
        <path d="M 148 320 L 190 300" />
        <path d="M 84 368 L 132 352" />
      </g>

      {/* Glazing between the terraces */}
      <g fill="none" stroke={INK}>
        {glazing.map((g) => (
          <g key={g.y1}>
            <line x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y1} strokeWidth="1.1" />
            <line x1={g.x1} y1={g.mid} x2={g.x2} y2={g.mid} strokeWidth="0.7" opacity="0.55" />
            <g strokeWidth="0.85" opacity="0.7">
              {Array.from({ length: Math.floor((g.x2 - g.x1) / g.step) + 1 }, (_, i) => {
                const x = g.x1 + i * g.step;
                return <line key={i} x1={x} y1={g.y1} x2={x} y2={g.y2} />;
              })}
            </g>
          </g>
        ))}
      </g>

      {/* Interior hints */}
      <g fill="#ffffff" stroke={INK} strokeWidth="1">
        <rect x="520" y="174" width="58" height="12" />
        <rect x="600" y="178" width="24" height="8" />
        <rect x="500" y="236" width="60" height="12" />
        <rect x="460" y="298" width="48" height="12" />
        <rect x="520" y="340" width="70" height="12" />
        <rect x="612" y="342" width="34" height="10" />
      </g>

      {/* Slender columns */}
      <g stroke={INK} strokeWidth="2">
        <line x1="318" y1="74" x2="318" y2="124" />
        <line x1="336" y1="136" x2="336" y2="186" />
        <line x1="352" y1="198" x2="352" y2="248" />
        <line x1="370" y1="260" x2="370" y2="310" />
        <line x1="388" y1="322" x2="388" y2="352" />
      </g>

      {/* Five cantilevered terraces and roof plane */}
      <g fill="url(#tc-sec-concrete)" stroke={INK} strokeWidth="1.7">
        <rect x="300" y="62" width="304" height="12" />
        <rect x="284" y="124" width="366" height="12" />
        <rect x="300" y="186" width="400" height="12" />
        <rect x="236" y="248" width="494" height="12" />
        <rect x="316" y="310" width="430" height="12" />
        <rect x="372" y="352" width="396" height="12" />
      </g>

      {/* Base plinth */}
      <rect x="430" y="364" width="260" height="32" fill="url(#tc-sec-concrete)" stroke={INK} strokeWidth="1.5" />

      {/* Glass balustrades at terrace edges */}
      <g fill="none" stroke={INK} strokeWidth="1">
        {[
          [648, 100, 124],
          [698, 162, 186],
          [728, 224, 248],
          [744, 286, 310],
          [766, 328, 352],
        ].map(([x, y1, y2]) => (
          <g key={x}>
            <line x1={x} y1={y1} x2={x} y2={y2} />
            <line x1={x - 4} y1={y1} x2={x + 4} y2={y1} strokeWidth="0.9" />
          </g>
        ))}
      </g>

      {/* Plunge pool box on the middle terrace */}
      <rect x="244" y="238" width="140" height="22" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
      <rect x="249" y="242" width="130" height="14" fill="url(#tc-sec-water)" stroke={INK} strokeWidth="0.8" />
      <line x1="244" y1="238" x2="244" y2="260" stroke={INK} strokeWidth="1.6" />
      <DiagramLabel x={332} y={228} anchor="middle" size={7} opacity={0.75}>
        PLUNGE POOL
      </DiagramLabel>

      {/* Waterfall spilling down the cliff to the sea */}
      <g fill="none" stroke={INK}>
        <path d="M 244 244 C 240 290 248 340 240 396" strokeWidth="0.9" />
        <path d="M 252 244 C 248 290 256 340 248 396" strokeWidth="0.9" />
        <path d="M 248 244 C 245 290 252 340 245 396" strokeWidth="0.6" strokeDasharray="4 5" opacity="0.6" />
        <path d="M 226 396 Q 242 384 258 396" strokeWidth="0.9" />
        <path d="M 218 402 Q 242 388 266 402" strokeWidth="0.8" opacity="0.7" />
      </g>
      <rect x="56" y="350" width="100" height="20" fill="#ffffff" opacity="0.92" />
      <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.7">
        <path d="M 160 360 L 236 346" />
        <circle cx="236" cy="346" r="1.6" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={64} y={364} size={7} opacity={0.78}>
        WATERFALL
      </DiagramLabel>

      {/* Cliff tag */}
      <rect x="108" y="196" width="20" height="68" fill="#ffffff" opacity="0.9" />
      <DiagramLabel x={118} y={230} anchor="middle" rotate={-90} size={7.5} opacity={0.72}>
        BASALT CLIFF
      </DiagramLabel>

      {/* Leaders and labels */}
      <g stroke={INK} strokeWidth="0.7" fill="none">
        <path d="M 654 128 L 734 118" />
        <circle cx="654" cy="128" r="1.8" fill={INK} stroke="none" />
        <path d="M 644 162 L 734 170" />
        <circle cx="644" cy="162" r="1.8" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={742} y={116} size={7.5} opacity={0.82}>
        CANTILEVERED TERRACES
      </DiagramLabel>
      <DiagramLabel x={742} y={170} size={7.5} opacity={0.82}>
        BRONZE-FRAMED GLASS
      </DiagramLabel>

      {/* Level markers */}
      <g>
        <line x1="902" y1="352" x2="932" y2="352" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="902" y1="248" x2="932" y2="248" stroke={BRONZE} strokeWidth="0.9" opacity="0.9" />
        <line x1="902" y1="62" x2="932" y2="62" stroke={BRONZE} strokeWidth="0.9" opacity="0.9" />
      </g>
      <DiagramLabel x={896} y={355} anchor="end" size={7} opacity={0.68}>
        ±0.00
      </DiagramLabel>
      <DiagramLabel x={896} y={251} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        +10.80
      </DiagramLabel>
      <DiagramLabel x={896} y={65} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        +20.40
      </DiagramLabel>

      {/* Scale bar */}
      <rect x="700" y="400" width="204" height="48" fill="#ffffff" opacity="0.92" />
      <ScaleBar x={720} y={414} width={160} labels={["0", "5", "10 m"]} />
    </svg>
  );
}

/**
 * Tidecliff House — main level plan. A cantilevered concrete slab holds the
 * glazed living pavilion on the cliff side and a broad terrace toward the sea,
 * with the glass-fronted plunge pool projecting from the seaward edge, the
 * basalt cliff to the west and the sea wrapping the east and south.
 */
export function TidecliffPlan({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 620"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="tc-plan-water" width="14" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q3.5 2 7 4 T14 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.38"
          />
        </pattern>
        <pattern id="tc-plan-pool" width="16" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q4 2 8 4 T16 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.34"
          />
        </pattern>
        <pattern id="tc-plan-rock" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 9 L9 0 M0 4 L4 0 M5 9 L9 5" stroke={INK} strokeWidth="0.7" opacity="0.4" />
        </pattern>
        <pattern id="tc-plan-deck" width="18" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12 H18 M9 0 V12" stroke={INK} strokeWidth="0.5" opacity="0.28" />
        </pattern>
      </defs>

      {/* Sea along the east and south-east */}
      <path
        d="M 650 0 C 640 100 660 200 640 300 C 624 400 650 480 600 540 C 560 588 470 590 400 600 C 330 610 280 616 230 620 L 820 620 L 820 0 Z"
        fill="url(#tc-plan-water)"
      />
      <path
        d="M 650 0 C 640 100 660 200 640 300 C 624 400 650 480 600 540 C 560 588 470 590 400 600 C 330 610 280 616 230 620"
        fill="none"
        stroke={INK}
        strokeWidth="1.3"
      />
      <DiagramLabel x={760} y={300} anchor="middle" rotate={-90} opacity={0.72} size={8.5}>
        SEA
      </DiagramLabel>

      {/* Basalt cliff to the west */}
      <path
        d="M 0 0 H 132 C 122 100 142 200 132 310 C 124 410 140 500 110 570 C 100 594 88 608 76 620 H 0 Z"
        fill="url(#tc-plan-rock)"
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect x="52" y="274" width="20" height="92" fill="#ffffff" opacity="0.9" />
      <DiagramLabel x={62} y={320} anchor="middle" rotate={-90} opacity={0.7} size={7.5}>
        BASALT CLIFF
      </DiagramLabel>

      {/* Projected upper terrace */}
      <rect
        x="150"
        y="140"
        width="480"
        height="340"
        fill="none"
        stroke={INK}
        strokeWidth="1"
        strokeDasharray="8 6"
        opacity="0.42"
      />
      <DiagramLabel x={390} y={126} anchor="middle" size={7.5} opacity={0.64}>
        TERRACES ABOVE
      </DiagramLabel>

      {/* Title plate over the cliff hatch */}
      <rect x="32" y="20" width="264" height="50" fill="#ffffff" />
      <SheetTitle project="TIDECLIFF HOUSE" drawing="GROUND FLOOR PLAN · 1:200" />

      {/* Cantilevered slab and terrace */}
      <rect x="170" y="160" width="480" height="340" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect
        x="470"
        y="160"
        width="180"
        height="340"
        fill="url(#tc-plan-deck)"
        stroke={INK}
        strokeWidth="0.8"
      />
      <DiagramLabel x={560} y={300} anchor="middle" rotate={-90} opacity={0.7} size={8}>
        TERRACE
      </DiagramLabel>

      {/* Glass balustrade along the seaward edges */}
      <g fill="none" stroke={INK} strokeWidth="0.9" opacity="0.6">
        <polyline points="654,164 654,496 174,504" />
        <polyline points="650,164 650,492 174,500" />
        {Array.from({ length: 14 }, (_, i) => {
          const y = 176 + i * 24;
          return <line key={`e${i}`} x1="650" y1={y} x2="654" y2={y} />;
        })}
        {Array.from({ length: 20 }, (_, i) => {
          const x = 182 + i * 24;
          return <line key={`s${i}`} x1={x} y1="500" x2={x} y2="504" />;
        })}
      </g>

      {/* Living pavilion */}
      <rect x="190" y="190" width="280" height="280" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect
        x="195"
        y="195"
        width="270"
        height="270"
        fill="none"
        stroke={INK}
        strokeWidth="0.7"
        opacity="0.5"
      />
      <g stroke={INK} strokeWidth="0.8" opacity="0.55">
        {Array.from({ length: 19 }, (_, i) => {
          const y = 200 + i * 14.5;
          return (
            <g key={`m${i}`}>
              <line x1="470" y1={y} x2="477" y2={y} />
              <line x1="183" y1={y} x2="190" y2={y} />
            </g>
          );
        })}
        {Array.from({ length: 19 }, (_, i) => {
          const x = 200 + i * 14.5;
          return (
            <g key={`n${i}`}>
              <line x1={x} y1="183" x2={x} y2="190" />
              <line x1={x} y1="470" x2={x} y2="477" />
            </g>
          );
        })}
      </g>

      {/* Stair */}
      <rect x="196" y="250" width="28" height="100" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.55">
        {Array.from({ length: 10 }, (_, i) => {
          const y = 260 + i * 9.4;
          return <line key={i} x1="196" y1={y} x2="224" y2={y} />;
        })}
      </g>
      <DiagramLabel x={210} y={300} anchor="middle" rotate={-90} size={6.5} opacity={0.7}>
        STAIR
      </DiagramLabel>

      {/* Kitchen */}
      <rect x="232" y="200" width="108" height="22" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <rect x="244" y="236" width="66" height="22" fill="#ffffff" stroke={INK} strokeWidth="1.1" />

      {/* Lounge */}
      <rect x="330" y="210" width="118" height="92" fill="none" stroke={INK} strokeWidth="0.7" opacity="0.4" />
      <rect x="350" y="284" width="92" height="16" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <rect x="354" y="218" width="16" height="22" fill="#ffffff" stroke={INK} strokeWidth="1" />
      <rect x="392" y="218" width="16" height="22" fill="#ffffff" stroke={INK} strokeWidth="1" />
      <rect x="372" y="250" width="38" height="18" fill="#ffffff" stroke={INK} strokeWidth="1" />

      {/* Dining */}
      <rect x="236" y="380" width="80" height="32" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <g fill="#ffffff" stroke={INK} strokeWidth="1">
        {[250, 276, 302].map((x) => (
          <g key={x}>
            <circle cx={x} cy="372" r="4" />
            <circle cx={x} cy="420" r="4" />
          </g>
        ))}
      </g>
      <DiagramLabel x={330} y={360} anchor="middle" size={7.5} opacity={0.72}>
        LIVING PAVILION
      </DiagramLabel>

      {/* Entry from cliff path */}
      <g fill="none" stroke={INK} strokeWidth="1.3">
        <path d="M 136 300 L 182 300" />
        <path d="M 172 294 L 184 300 L 172 306" />
      </g>
      <rect x="132" y="270" width="40" height="15" fill="#ffffff" />
      <DiagramLabel x={152} y={282} anchor="middle" size={7} opacity={0.68}>
        ENTRY
      </DiagramLabel>

      {/* Plunge pool projecting from the seaward edge */}
      <rect x="600" y="330" width="104" height="122" fill="url(#tc-plan-pool)" stroke={INK} strokeWidth="1.4" />
      <rect
        x="604"
        y="334"
        width="96"
        height="114"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.4"
      />
      <line x1="704" y1="326" x2="704" y2="456" stroke={INK} strokeWidth="2" />
      <DiagramLabel x={652} y={392} anchor="middle" rotate={-90} size={7.5} opacity={0.72}>
        PLUNGE POOL
      </DiagramLabel>
      <g fill="none" stroke={BRONZE} strokeWidth="0.9" opacity="0.85">
        <path d="M 708 372 Q 716 368 724 372 T 740 372" />
        <path d="M 708 392 Q 716 388 724 392 T 740 392" />
        <path d="M 708 412 Q 716 408 724 412 T 740 412" />
      </g>
      <DiagramLabel x={712} y={360} size={6.5} fill={BRONZE} opacity={0.9}>
        SPILLWAY
      </DiagramLabel>

      {/* Section cut A–A */}
      <g stroke={BRONZE} fill="none" opacity="0.95">
        <line x1="84" y1="344" x2="764" y2="344" strokeWidth="0.9" strokeDasharray="8 5" />
        <line x1="84" y1="334" x2="84" y2="354" strokeWidth="1" />
        <line x1="764" y1="334" x2="764" y2="354" strokeWidth="1" />
      </g>
      <DiagramLabel x={70} y={348} anchor="end" fill={BRONZE} opacity={0.95} size={8}>
        A
      </DiagramLabel>
      <DiagramLabel x={772} y={348} fill={BRONZE} opacity={0.95} size={8}>
        A
      </DiagramLabel>

      <NorthPoint x={560} y={72} />
      <rect x="36" y="560" width="222" height="48" fill="#ffffff" opacity="0.92" />
      <ScaleBar x={48} y={572} width={160} labels={["0", "5", "10 m"]} />
    </svg>
  );
}
