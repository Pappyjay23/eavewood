import {
  DRAWING_BRONZE as BRONZE,
  DRAWING_INK as INK,
  DiagramLabel,
  NorthPoint,
  ScaleBar,
  SheetTitle,
} from "./primitives";

type SheetSvgProps = { className?: string };

/** Reusable scale figure — 1.8 m at drawing scale. */
function ScaleFigure({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeWidth="1.1" fill="none" strokeLinecap="round">
      <circle cx={x} cy={y - 11.5} r="2.2" fill={INK} stroke="none" />
      <path
        d={`M${x} ${y - 9} L${x} ${y - 4.5} M${x} ${y - 4.5} L${x - 3} ${y} M${x} ${y - 4.5} L${x + 3} ${y} M${x} ${y - 8} L${x - 3.2} ${y - 5.5} M${x} ${y - 8} L${x + 3.2} ${y - 5.5}`}
      />
    </g>
  );
}

/**
 * Cove House — long section A–A. The basalt cliff on the left, the deep
 * board-formed concrete roof plane cantilevering across the two-storey glass
 * living hall, the faceted glass prow at the cove end, and the stone terrace
 * and infinity pool slab projecting above the dark cove.
 */
export function CoveSection({ className }: SheetSvgProps) {
  const roofBottom = (x: number) => 146 + (14 * (x - 86)) / 734;
  const mullions = Array.from({ length: 18 }, (_, i) => 300 + i * 20);
  return (
    <svg
      viewBox="0 0 960 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="cv-sec-concrete" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.7" opacity="0.5" />
        </pattern>
        <pattern id="cv-sec-rock" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 9 L9 0 M0 4 L4 0 M5 9 L9 5" stroke={INK} strokeWidth="0.7" opacity="0.42" />
        </pattern>
        <pattern id="cv-sec-water" width="16" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q4 2 8 4 T16 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.4"
          />
        </pattern>
      </defs>

      <rect x="32" y="20" width="280" height="48" fill="#ffffff" />
      <SheetTitle project="COVE HOUSE" drawing="LONG SECTION A–A · 1:200" />

      {/* Dark cove */}
      <rect x="244" y="380" width="676" height="50" fill="url(#cv-sec-water)" />
      <line x1="244" y1="380" x2="920" y2="380" stroke={INK} strokeWidth="1.2" />
      <DiagramLabel x={470} y={408} anchor="middle" size={8} opacity={0.64}>
        DARK COVE
      </DiagramLabel>

      {/* Basalt cliff */}
      <path
        d="M 30 430 L 38 300 L 62 236 L 104 184 L 140 176 L 176 208 L 212 276 L 244 332 L 262 346 L 246 382 L 220 430 Z"
        fill="url(#cv-sec-rock)"
        stroke={INK}
        strokeWidth="1.8"
      />
      <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.45">
        <path d="M 62 300 L 96 272 L 128 288" />
        <path d="M 120 216 L 148 238 L 182 232" />
        <path d="M 88 356 L 130 338 L 164 356" />
        <path d="M 150 400 L 190 372" />
      </g>
      <DiagramLabel x={96} y={306} anchor="middle" rotate={-90} size={7.5} opacity={0.68}>
        BASALT CLIFF
      </DiagramLabel>

      {/* Glazed living hall — elevation beyond the cut */}
      <g fill="none" stroke={INK}>
        {/* Upper floor slab */}
        <rect x="300" y="244" width="340" height="8" fill="#ffffff" strokeWidth="1.4" />
        {/* Mullions */}
        <g strokeWidth="1.05">
          {mullions.map((x) => (
            <line key={x} x1={x} y1={roofBottom(x)} x2={x} y2="330" />
          ))}
        </g>
        {/* Floor line and head */}
        <line x1="300" y1="330" x2="640" y2="330" strokeWidth="1.6" />
        <line x1="300" y1="252" x2="640" y2="252" strokeWidth="0.7" opacity="0.55" />
        {/* Slender columns */}
        <line x1="390" y1={roofBottom(390)} x2="390" y2="330" strokeWidth="2" />
        <line x1="520" y1={roofBottom(520)} x2="520" y2="330" strokeWidth="2" />
        <line x1="640" y1={roofBottom(640)} x2="640" y2="330" strokeWidth="2" />
        {/* Upper gallery balustrade */}
        <g strokeWidth="0.65" opacity="0.55">
          <line x1="306" y1="232" x2="634" y2="232" strokeWidth="0.9" />
          {Array.from({ length: 22 }, (_, i) => {
            const x = 312 + i * 15;
            return <line key={i} x1={x} y1="232" x2={x} y2="244" />;
          })}
        </g>
        {/* Stair to the upper gallery */}
        <path
          d="M 306 330 V 322 H 316 V 312 H 326 V 302 H 336 V 292 H 346 V 282 H 356 V 272 H 366 V 262 H 376 V 254"
          strokeWidth="1.1"
        />
      </g>

      {/* Interior furniture */}
      <g fill="#ffffff" stroke={INK} strokeWidth="1.05">
        <rect x="430" y="312" width="70" height="18" />
        <rect x="514" y="320" width="34" height="10" />
        <rect x="336" y="314" width="48" height="16" />
        <line x1="346" y1="330" x2="346" y2="322" strokeWidth="0.8" />
        <line x1="374" y1="330" x2="374" y2="322" strokeWidth="0.8" />
      </g>
      <line x1="430" y1="320" x2="500" y2="320" stroke={INK} strokeWidth="0.6" opacity="0.5" />

      {/* Faceted glass prow */}
      <g fill="none" stroke={INK}>
        <path
          d="M 640 160 L 716 178 L 702 254 L 640 256 Z"
          fill="#ffffff"
          strokeWidth="1.6"
        />
        <g strokeWidth="0.9">
          <line x1="660" y1="165" x2="652" y2="255" />
          <line x1="680" y1="170" x2="668" y2="254" />
          <line x1="700" y1="175" x2="686" y2="254" />
        </g>
        <g strokeWidth="0.55" opacity="0.45">
          <line x1="646" y1="190" x2="706" y2="216" />
          <line x1="644" y1="220" x2="700" y2="240" />
        </g>
      </g>

      {/* Deep cantilevered concrete roof plane */}
      <path
        d="M 86 128 L 820 142 L 820 160 L 86 146 Z"
        fill="url(#cv-sec-concrete)"
        stroke={INK}
        strokeWidth="1.9"
      />
      <path
        d="M 100 138 L 806 151"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.3"
      />

      {/* Stone terrace slab and infinity pool */}
      <rect
        x="262"
        y="330"
        width="534"
        height="14"
        fill="url(#cv-sec-concrete)"
        stroke={INK}
        strokeWidth="1.7"
      />
      <rect
        x="600"
        y="330"
        width="172"
        height="14"
        fill="url(#cv-sec-water)"
        stroke={INK}
        strokeWidth="1.2"
      />
      <line x1="600" y1="346" x2="796" y2="346" stroke={BRONZE} strokeWidth="1.2" opacity="0.9" />
      {/* Glass balustrade at the infinity edge */}
      <g fill="none" stroke={INK} strokeWidth="1">
        <line x1="772" y1="330" x2="772" y2="304" />
        <line x1="768" y1="304" x2="776" y2="304" />
      </g>

      {/* Scale figures */}
      <ScaleFigure x={584} y={330} />
      <ScaleFigure x={468} y={330} />
      <ScaleFigure x={500} y={244} />

      {/* Roof dimension */}
      <g stroke={INK} strokeWidth="0.7" opacity="0.62">
        <line x1="86" y1="100" x2="820" y2="100" />
        <line x1="86" y1="94" x2="86" y2="106" />
        <line x1="820" y1="94" x2="820" y2="106" />
      </g>
      <DiagramLabel x={453} y={94} anchor="middle" size={7.5} opacity={0.78}>
        32 000
      </DiagramLabel>

      {/* Leaders and labels */}
      <g stroke={INK} strokeWidth="0.7" fill="none">
        <path d="M 600 88 L 566 134" />
        <circle cx="566" cy="134" r="1.8" fill={INK} stroke="none" />
        <path d="M 720 196 L 756 196" />
        <circle cx="720" cy="196" r="1.8" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={604} y={82} size={7.5} opacity={0.82}>
        BOARD-FORMED CONCRETE ROOF PLANE
      </DiagramLabel>
      <DiagramLabel x={762} y={199} size={7.5} opacity={0.82}>
        GLASS PROW
      </DiagramLabel>
      <DiagramLabel x={466} y={300} anchor="middle" size={8} opacity={0.72}>
        DOUBLE-HEIGHT LIVING HALL
      </DiagramLabel>
      <DiagramLabel x={420} y={224} anchor="middle" size={7} opacity={0.66}>
        UPPER GALLERY
      </DiagramLabel>
      <DiagramLabel x={686} y={318} anchor="middle" size={7} opacity={0.7}>
        INFINITY POOL
      </DiagramLabel>

      {/* Level markers */}
      <g>
        <line x1="856" y1="330" x2="886" y2="330" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="856" y1="246" x2="886" y2="246" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="856" y1="130" x2="886" y2="130" stroke={BRONZE} strokeWidth="0.9" opacity="0.9" />
      </g>
      <DiagramLabel x={892} y={333} size={7} opacity={0.68}>
        ±0.00
      </DiagramLabel>
      <DiagramLabel x={892} y={249} size={7} opacity={0.68}>
        +3.60
      </DiagramLabel>
      <DiagramLabel x={892} y={133} size={7} fill={BRONZE} opacity={0.95}>
        +7.40
      </DiagramLabel>

      <ScaleBar x={720} y={404} width={160} labels={["0", "5", "10 m"]} />
    </svg>
  );
}

/**
 * Cove House — ground floor plan. Basalt cliff edge to the west, the two-storey
 * living hall beneath the projected roof plane, the faceted glass prow toward
 * the cove, and the stone terrace and infinity pool along the seaward edge.
 */
export function CovePlan({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 620"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="cv-plan-water" width="14" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q3.5 2 7 4 T14 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.38"
          />
        </pattern>
        <pattern id="cv-plan-pool" width="16" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q4 2 8 4 T16 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.34"
          />
        </pattern>
        <pattern id="cv-plan-rock" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 9 L9 0 M0 4 L4 0 M5 9 L9 5" stroke={INK} strokeWidth="0.7" opacity="0.4" />
        </pattern>
        <pattern id="cv-plan-deck" width="18" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12 H18 M9 0 V12" stroke={INK} strokeWidth="0.5" opacity="0.28" />
        </pattern>
      </defs>

      <SheetTitle project="COVE HOUSE" drawing="GROUND FLOOR PLAN · 1:200" />

      {/* Cove water to the east and south-east */}
      <path
        d="M 668 0 C 656 110 672 210 656 310 C 642 400 664 470 616 520 C 574 564 482 566 404 586 C 334 602 282 610 232 620 L 820 620 L 820 0 Z"
        fill="url(#cv-plan-water)"
      />
      <path
        d="M 668 0 C 656 110 672 210 656 310 C 642 400 664 470 616 520 C 574 564 482 566 404 586 C 334 602 282 610 232 620"
        fill="none"
        stroke={INK}
        strokeWidth="1.3"
      />
      <DiagramLabel x={756} y={310} anchor="middle" rotate={-90} opacity={0.72} size={8.5}>
        COVE
      </DiagramLabel>

      {/* Basalt cliff to the west */}
      <path
        d="M 0 0 H 138 C 128 100 150 190 140 290 C 130 380 152 470 122 560 C 110 590 96 606 84 620 H 0 Z"
        fill="url(#cv-plan-rock)"
        stroke={INK}
        strokeWidth="1.2"
      />
      <DiagramLabel x={64} y={310} anchor="middle" rotate={-90} opacity={0.68} size={8}>
        BASALT CLIFF
      </DiagramLabel>

      {/* Title plate over the cliff hatch */}
      <rect x="32" y="20" width="272" height="50" fill="#ffffff" />
      <SheetTitle project="COVE HOUSE" drawing="GROUND FLOOR PLAN · 1:200" />

      {/* Projected roof plane */}
      <rect
        x="168"
        y="152"
        width="470"
        height="296"
        fill="none"
        stroke={INK}
        strokeWidth="1"
        strokeDasharray="8 6"
        opacity="0.42"
      />
      <DiagramLabel x={404} y={138} anchor="middle" size={7.5} opacity={0.64}>
        ROOF PLANE ABOVE
      </DiagramLabel>

      {/* Glazed living hall */}
      <rect x="220" y="190" width="320" height="230" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect
        x="225"
        y="195"
        width="310"
        height="220"
        fill="none"
        stroke={INK}
        strokeWidth="0.7"
        opacity="0.5"
      />
      <g stroke={INK} strokeWidth="0.8" opacity="0.55">
        {Array.from({ length: 15 }, (_, i) => {
          const y = 204 + i * 15;
          return <line key={`e${i}`} x1="540" y1={y} x2="547" y2={y} />;
        })}
        {Array.from({ length: 21 }, (_, i) => {
          const x = 230 + i * 15;
          return <line key={`s${i}`} x1={x} y1="420" x2={x} y2="427" />;
        })}
      </g>

      {/* Upper gallery projection */}
      <path
        d="M 266 190 V 230 H 520"
        fill="none"
        stroke={INK}
        strokeWidth="0.8"
        strokeDasharray="5 4"
        opacity="0.45"
      />
      <DiagramLabel x={452} y={216} anchor="middle" size={7} opacity={0.6}>
        UPPER GALLERY ABOVE
      </DiagramLabel>

      {/* Stair, kitchen, dining and lounge */}
      <g fill="#ffffff" stroke={INK} strokeWidth="1.1">
        <rect x="232" y="252" width="30" height="100" />
        <rect x="274" y="200" width="92" height="24" />
        <rect x="300" y="252" width="72" height="24" />
        <rect x="336" y="312" width="78" height="34" />
        <rect x="444" y="364" width="62" height="16" />
        <rect x="438" y="316" width="16" height="22" />
        <rect x="464" y="316" width="16" height="22" />
        <rect x="458" y="338" width="30" height="18" />
      </g>
      <g stroke={INK} strokeWidth="0.7" opacity="0.55">
        {Array.from({ length: 10 }, (_, i) => {
          const y = 260 + i * 9.4;
          return <line key={i} x1="232" y1={y} x2="262" y2={y} />;
        })}
      </g>
      <DiagramLabel x={247} y={302} anchor="middle" rotate={-90} size={6.5} opacity={0.7}>
        STAIR
      </DiagramLabel>
      <g fill="#ffffff" stroke={INK} strokeWidth="1">
        {[350, 375, 400].map((x) => (
          <g key={x}>
            <circle cx={x} cy="304" r="4" />
            <circle cx={x} cy="354" r="4" />
          </g>
        ))}
      </g>
      <rect
        x="432"
        y="306"
        width="86"
        height="76"
        fill="none"
        stroke={INK}
        strokeWidth="0.7"
        opacity="0.4"
      />
      <DiagramLabel x={476} y={298} anchor="middle" size={7.5} opacity={0.7}>
        LIVING HALL
      </DiagramLabel>

      {/* Faceted glass prow */}
      <g fill="none" stroke={INK}>
        <path d="M 540 240 L 620 292 L 540 344 Z" fill="#ffffff" strokeWidth="1.6" />
        <path d="M 540 248 L 608 292 L 540 336 Z" strokeWidth="0.7" opacity="0.5" />
        <g strokeWidth="0.7" opacity="0.5">
          <line x1="540" y1="262" x2="600" y2="292" />
          <line x1="540" y1="280" x2="612" y2="292" />
          <line x1="540" y1="304" x2="612" y2="292" />
          <line x1="540" y1="324" x2="600" y2="292" />
        </g>
      </g>
      <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.6">
        <path d="M 610 316 L 638 352" />
        <circle cx="610" cy="316" r="1.6" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={642} y={356} size={7} opacity={0.66}>
        GLASS PROW
      </DiagramLabel>

      {/* Entry steps from the cliff path */}
      <g fill="none" stroke={INK}>
        <rect x="204" y="156" width="40" height="34" fill="#ffffff" strokeWidth="1.1" />
        <g strokeWidth="0.7" opacity="0.55">
          <line x1="204" y1="164" x2="244" y2="164" />
          <line x1="204" y1="172" x2="244" y2="172" />
          <line x1="204" y1="180" x2="244" y2="180" />
        </g>
        <path d="M 224 124 L 224 150" strokeWidth="1.2" />
        <path d="M 219 142 L 224 152 L 229 142" strokeWidth="1.2" />
      </g>
      <DiagramLabel x={240} y={138} size={7} opacity={0.68}>
        ENTRY
      </DiagramLabel>

      {/* Stone terrace and infinity pool */}
      <rect
        x="190"
        y="420"
        width="420"
        height="110"
        fill="url(#cv-plan-deck)"
        stroke={INK}
        strokeWidth="1.1"
      />
      <rect
        x="300"
        y="470"
        width="300"
        height="60"
        fill="url(#cv-plan-pool)"
        stroke={INK}
        strokeWidth="1.3"
      />
      <rect
        x="304"
        y="474"
        width="292"
        height="52"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.4"
      />
      <line x1="300" y1="530" x2="600" y2="530" stroke={INK} strokeWidth="1.8" />
      <line x1="300" y1="534" x2="600" y2="534" stroke={BRONZE} strokeWidth="1.2" opacity="0.85" />
      <DiagramLabel x={450} y={496} anchor="middle" size={7.5} opacity={0.72}>
        INFINITY POOL
      </DiagramLabel>
      <DiagramLabel x={244} y={462} anchor="middle" size={7} opacity={0.68}>
        TERRACE
      </DiagramLabel>

      {/* Section cut A–A through the pool edge */}
      <g stroke={BRONZE} fill="none" opacity="0.95">
        <line x1="100" y1="514" x2="724" y2="514" strokeWidth="0.9" strokeDasharray="8 5" />
        <line x1="100" y1="506" x2="100" y2="522" strokeWidth="1" />
        <line x1="724" y1="506" x2="724" y2="522" strokeWidth="1" />
      </g>
      <DiagramLabel x={86} y={518} anchor="end" fill={BRONZE} opacity={0.95} size={8}>
        A
      </DiagramLabel>
      <DiagramLabel x={738} y={518} fill={BRONZE} opacity={0.95} size={8}>
        A
      </DiagramLabel>

      <NorthPoint x={590} y={76} />
      <rect x="610" y="556" width="190" height="48" fill="#ffffff" opacity="0.9" />
      <ScaleBar x={620} y={570} width={160} labels={["0", "5", "10 m"]} />
    </svg>
  );
}
