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

function OliveTree({
  x,
  y,
  r = 26,
  opacity = 0.7,
}: {
  x: number;
  y: number;
  r?: number;
  opacity?: number;
}) {
  return (
    <g fill="none" stroke={INK} opacity={opacity}>
      <circle cx={x} cy={y} r={r} strokeWidth="1" />
      <circle cx={x - r * 0.45} cy={y - r * 0.25} r={r * 0.58} strokeWidth="0.7" opacity="0.6" />
      <circle cx={x + r * 0.5} cy={y + r * 0.15} r={r * 0.52} strokeWidth="0.7" opacity="0.6" />
      <circle cx={x - r * 0.05} cy={y + r * 0.5} r={r * 0.45} strokeWidth="0.7" opacity="0.5" />
      <path
        d={`M ${x} ${y} l -3 ${r * 0.9} M ${x} ${y} l 3 ${r * 0.95} M ${x} ${y} l 0 ${r * 1.05}`}
        strokeWidth="1.1"
      />
    </g>
  );
}

/** Site plan — walled olive garden, gravel court, hall, veranda, terrace and guest wing. */
export function AshgroveSitePlan({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 960 640"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="ag-site-gravel" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.6" fill={INK} opacity="0.32" />
          <circle cx="7" cy="6" r="0.5" fill={INK} opacity="0.26" />
          <circle cx="4" cy="8" r="0.45" fill={INK} opacity="0.22" />
        </pattern>
        <pattern id="ag-site-paving" width="18" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12 H18 M9 0 V12" stroke={INK} strokeWidth="0.5" opacity="0.28" />
        </pattern>
      </defs>

      <rect x="32" y="22" width="220" height="46" fill="#ffffff" />
      <SheetTitle project="ASHGROVE RETREAT" drawing="SITE PLAN · 1:1000" />

      {/* Garden contours and planting beds */}
      <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.16">
        <path d="M 20 120 C 200 96 360 126 520 108 S 780 122 940 98" />
        <path d="M 20 220 C 210 196 370 228 530 208 S 790 226 940 198" />
        <path d="M 20 320 C 200 298 360 328 520 308 S 780 324 940 298" />
        <path d="M 20 440 C 220 416 380 446 540 426 S 790 442 940 416" />
        <path d="M 20 560 C 220 536 380 566 540 546 S 790 562 940 536" />
      </g>

      {/* Gravel court */}
      <path
        d="M 380 640 C 392 584 404 530 418 484 L 648 484 C 668 530 690 584 706 640 Z"
        fill="url(#ag-site-gravel)"
      />
      <path
        d="M 380 640 C 392 584 404 530 418 484 M 706 640 C 690 584 668 530 648 484"
        fill="none"
        stroke={INK}
        strokeWidth="0.9"
        opacity="0.5"
      />

      {/* Approach and stepping stones */}
      <path d="M 500 640 V 486" fill="none" stroke={INK} strokeWidth="0.8" opacity="0.35" />
      {[590, 548, 506].map((y) => (
        <rect
          key={y}
          x={478}
          y={y}
          width="46"
          height="20"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1"
        />
      ))}
      <DiagramLabel x={536} y={596} opacity={0.68}>
        APPROACH
      </DiagramLabel>

      {/* Sweeping concrete garden wall */}
      <path
        d="M 900 520 C 806 520 736 502 678 462 C 636 434 614 396 606 352 L 604 176"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M 900 526 C 806 526 732 506 674 466 C 632 438 610 398 602 354 L 600 176"
        fill="none"
        stroke={INK}
        strokeWidth="0.8"
        opacity="0.4"
      />
      <DiagramLabel x={770} y={498} opacity={0.68}>
        GARDEN WALL
      </DiagramLabel>

      {/* Guest wing */}
      <rect x="190" y="300" width="170" height="110" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
      <rect x="196" y="306" width="158" height="98" fill="none" stroke={INK} strokeWidth="0.7" opacity="0.5" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.45">
        <line x1="190" y1="328" x2="360" y2="328" />
        <line x1="190" y1="354" x2="360" y2="354" />
        <line x1="190" y1="380" x2="360" y2="380" />
        <line x1="230" y1="300" x2="230" y2="410" />
        <line x1="270" y1="300" x2="270" y2="410" />
        <line x1="310" y1="300" x2="310" y2="410" />
      </g>
      <DiagramLabel x={275} y={358} anchor="middle" opacity={0.72}>
        GUEST WING
      </DiagramLabel>

      {/* Living hall */}
      <path
        d="M 420 176 H 570 C 602 176 614 214 614 260 C 614 306 602 350 570 350 H 420 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.6"
      />
      <path
        d="M 426 182 H 568 C 594 182 606 218 606 260 C 606 302 594 344 568 344 H 426 Z"
        fill="none"
        stroke={INK}
        strokeWidth="0.7"
        opacity="0.45"
      />
      {/* Projected skylight slot */}
      <g fill="none" stroke={INK} strokeWidth="0.8" strokeDasharray="7 5" opacity="0.55">
        <line x1="438" y1="250" x2="586" y2="250" />
        <line x1="438" y1="258" x2="586" y2="258" />
      </g>
      <DiagramLabel x={510} y={218} anchor="middle" opacity={0.72}>
        LIVING HALL
      </DiagramLabel>
      <DiagramLabel x={510} y={278} anchor="middle" size={7} opacity={0.62}>
        SKYLIGHT SLOT ABOVE
      </DiagramLabel>

      {/* Veranda */}
      <rect x="420" y="350" width="170" height="44" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.55">
        {Array.from({ length: 15 }, (_, i) => {
          const x = 434 + i * 11;
          return <line key={i} x1={x} y1="354" x2={x} y2="390" />;
        })}
      </g>
      <DiagramLabel x={505} y={378} anchor="middle" opacity={0.7} size={7}>
        VERANDA
      </DiagramLabel>

      {/* Terrace */}
      <rect x="392" y="394" width="238" height="90" fill="url(#ag-site-paving)" stroke={INK} strokeWidth="1.2" />
      <DiagramLabel x={468} y={444} anchor="middle" opacity={0.7}>
        TERRACE
      </DiagramLabel>
      {/* Outdoor table and chairs */}
      <rect x="538" y="420" width="44" height="24" fill="#ffffff" stroke={INK} strokeWidth="1" />
      <g fill="none" stroke={INK} strokeWidth="0.9">
        <rect x="520" y="424" width="10" height="14" />
        <rect x="590" y="424" width="10" height="14" />
        <rect x="554" y="408" width="12" height="8" />
        <rect x="554" y="448" width="12" height="8" />
      </g>

      {/* Olive garden */}
      <OliveTree x={330} y={470} r={30} />
      <OliveTree x={170} y={200} r={26} opacity={0.55} />
      <OliveTree x={750} y={210} r={28} opacity={0.55} />
      <OliveTree x={780} y={368} r={24} opacity={0.5} />
      <OliveTree x={240} y={548} r={24} opacity={0.5} />
      <DiagramLabel x={716} y={112} opacity={0.64}>
        OLIVE GARDEN
      </DiagramLabel>
      <DiagramLabel x={612} y={552} opacity={0.64}>
        GRAVEL COURT
      </DiagramLabel>

      {/* Low garden hedges */}
      <g fill="none" stroke={INK} strokeWidth="1" opacity="0.42" strokeDasharray="2 5">
        <path d="M 60 490 C 140 486 220 490 300 502" />
        <path d="M 730 570 C 800 564 860 566 920 578" />
        <path d="M 60 120 C 130 112 200 112 270 122" />
      </g>

      <NorthPoint x={902} y={78} />
      <ScaleBar x={44} y={556} width={200} labels={["0", "25", "50 m"]} />
    </svg>
  );
}

/** Ground floor plan — living hall, veranda, terrace, guest wing and olive garden. */
export function AshgroveFloorPlan({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 620"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="ag-plan-terrace" width="20" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 14 H20 M10 0 V14" stroke={INK} strokeWidth="0.5" opacity="0.3" />
        </pattern>
        <pattern id="ag-plan-gravel" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.6" fill={INK} opacity="0.3" />
          <circle cx="7" cy="6" r="0.5" fill={INK} opacity="0.24" />
        </pattern>
      </defs>

      <rect x="32" y="20" width="250" height="48" fill="#ffffff" />
      <SheetTitle project="ASHGROVE RETREAT" drawing="GROUND FLOOR PLAN · 1:200" />

      {/* Sweeping garden wall */}
      <path
        d="M 786 478 C 712 478 660 452 630 414 C 606 384 592 356 586 326 L 586 176"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <DiagramLabel x={680} y={450} opacity={0.66}>
        GARDEN WALL
      </DiagramLabel>

      {/* Gravel court and approach */}
      <rect x="300" y="480" width="360" height="140" fill="url(#ag-plan-gravel)" />
      <path d="M 440 620 V 482" fill="none" stroke={INK} strokeWidth="0.8" opacity="0.35" />
      {[574, 532, 494].map((y) => (
        <rect key={y} x={420} y={y} width="40" height="18" fill="#ffffff" stroke={INK} strokeWidth="0.9" />
      ))}
      <DiagramLabel x={624} y={548} opacity={0.64}>
        GRAVEL COURT
      </DiagramLabel>
      <DiagramLabel x={476} y={598} opacity={0.64}>
        APPROACH
      </DiagramLabel>

      {/* Terrace */}
      <rect x="270" y="400" width="340" height="80" fill="url(#ag-plan-terrace)" stroke={INK} strokeWidth="1.2" />
      <DiagramLabel x={330} y={442} opacity={0.68}>
        TERRACE
      </DiagramLabel>
      <rect x="520" y="420" width="42" height="24" fill="#ffffff" stroke={INK} strokeWidth="1" />
      <g fill="none" stroke={INK} strokeWidth="0.9">
        <rect x="502" y="424" width="10" height="14" />
        <rect x="570" y="424" width="10" height="14" />
        <rect x="535" y="408" width="12" height="8" />
        <rect x="535" y="448" width="12" height="8" />
      </g>

      {/* Veranda */}
      <rect x="300" y="340" width="280" height="60" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.55">
        {Array.from({ length: 13 }, (_, i) => {
          const x = 316 + i * 20;
          return <line key={i} x1={x} y1="344" x2={x} y2="396" />;
        })}
        <line x1="300" y1="372" x2="580" y2="372" opacity="0.4" />
      </g>
      <DiagramLabel x={470} y={366} anchor="middle" opacity={0.7} size={7.5}>
        VERANDA
      </DiagramLabel>

      {/* Living hall */}
      <rect x="300" y="180" width="280" height="160" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <rect x="308" y="188" width="264" height="144" fill="none" stroke={INK} strokeWidth="0.7" opacity="0.5" />
      {/* Skylight slot above */}
      <g fill="none" stroke={INK} strokeWidth="0.8" strokeDasharray="7 5" opacity="0.55">
        <line x1="326" y1="250" x2="554" y2="250" />
        <line x1="326" y1="258" x2="554" y2="258" />
      </g>
      <DiagramLabel x={440} y={236} anchor="middle" size={7} opacity={0.62}>
        SKYLIGHT SLOT ABOVE
      </DiagramLabel>
      <DiagramLabel x={440} y={218} anchor="middle" opacity={0.72}>
        LIVING HALL
      </DiagramLabel>
      {/* Oak slat screen on west wall */}
      <g stroke={INK} strokeWidth="0.8" opacity="0.7">
        {Array.from({ length: 12 }, (_, i) => {
          const y = 202 + i * 11;
          return <line key={i} x1="310" y1={y} x2="322" y2={y} />;
        })}
      </g>
      <DiagramLabel x={284} y={270} anchor="middle" rotate={-90} size={7} opacity={0.62}>
        OAK SLAT SCREEN
      </DiagramLabel>
      {/* Furniture */}
      <path
        d="M 360 286 C 388 274 430 276 452 290 C 464 298 464 314 452 320 C 430 332 388 334 360 322 C 348 314 348 294 360 286 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect x="482" y="286" width="46" height="36" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      {/* Glazed wall and pivot door to veranda */}
      <g stroke={INK} strokeWidth="0.8" opacity="0.6">
        {Array.from({ length: 15 }, (_, i) => {
          const x = 312 + i * 18;
          if (x > 420 && x < 466) return null;
          return <line key={i} x1={x} y1="334" x2={x} y2="346" />;
        })}
      </g>
      <line x1="432" y1="340" x2="432" y2="400" stroke={INK} strokeWidth="1.6" />
      <path d="M 432 400 A 40 40 0 0 1 472 360" fill="none" stroke={INK} strokeWidth="0.8" opacity="0.5" />

      {/* Guest wing */}
      <rect x="100" y="300" width="160" height="100" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
      <rect x="108" y="308" width="144" height="84" fill="none" stroke={INK} strokeWidth="0.7" opacity="0.45" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.4">
        <line x1="100" y1="330" x2="260" y2="330" />
        <line x1="100" y1="356" x2="260" y2="356" />
        <line x1="100" y1="382" x2="260" y2="382" />
        <line x1="140" y1="300" x2="140" y2="400" />
        <line x1="180" y1="300" x2="180" y2="400" />
        <line x1="220" y1="300" x2="220" y2="400" />
      </g>
      <DiagramLabel x={180} y={356} anchor="middle" opacity={0.72}>
        GUEST WING
      </DiagramLabel>

      {/* Olive trees */}
      <OliveTree x={250} y={456} r={28} />
      <OliveTree x={690} y={330} r={26} opacity={0.55} />
      <OliveTree x={160} y={520} r={24} opacity={0.5} />

      <NorthPoint x={760} y={70} />
      <ScaleBar x={44} y={568} width={160} labels={["0", "5", "10 m"]} />
    </svg>
  );
}

/** Long section A–A — hall, slot skylight, veranda, terrace and guest wing. */
export function AshgroveSection({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="ag-sec-concrete" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.7" opacity="0.5" />
        </pattern>
        <pattern id="ag-sec-oak" width="8" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 3 H8" stroke={INK} strokeWidth="0.6" opacity="0.4" />
        </pattern>
      </defs>

      <SheetTitle project="ASHGROVE RETREAT" drawing="LONG SECTION A–A · 1:200" />

      {/* Ground and earth */}
      <line x1="44" y1="360" x2="780" y2="360" stroke={INK} strokeWidth="2" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.24">
        {Array.from({ length: 46 }, (_, i) => {
          const x = 52 + i * 16;
          return <line key={i} x1={x} y1="364" x2={x - 11} y2="384" />;
        })}
      </g>

      {/* Guest wing */}
      <g>
        <rect x="50" y="284" width="120" height="76" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
        <rect x="44" y="270" width="132" height="14" fill="url(#ag-sec-oak)" stroke={INK} strokeWidth="1.4" />
        <rect x="84" y="300" width="40" height="36" fill="#ffffff" stroke={INK} strokeWidth="1" />
        <line x1="84" y1="318" x2="124" y2="318" stroke={INK} strokeWidth="0.6" opacity="0.5" />
        <line x1="104" y1="300" x2="104" y2="336" stroke={INK} strokeWidth="0.6" opacity="0.5" />
        <DiagramLabel x={110} y={258} anchor="middle" size={7} opacity={0.68}>
          GUEST WING
        </DiagramLabel>
      </g>

      {/* Hall concrete wall and roof */}
      <g>
        <rect x="210" y="180" width="14" height="180" fill="url(#ag-sec-concrete)" stroke={INK} strokeWidth="1.7" />
        <rect x="190" y="180" width="150" height="12" fill="url(#ag-sec-concrete)" stroke={INK} strokeWidth="1.6" />
        <rect x="356" y="180" width="154" height="12" fill="url(#ag-sec-concrete)" stroke={INK} strokeWidth="1.6" />
        {/* Slot skylight */}
        <g fill="none" stroke={INK} strokeWidth="1.1">
          <line x1="340" y1="180" x2="340" y2="164" />
          <line x1="356" y1="180" x2="356" y2="164" />
          <line x1="340" y1="164" x2="356" y2="164" />
          <line x1="344" y1="168" x2="344" y2="178" strokeWidth="0.7" opacity="0.6" />
          <line x1="352" y1="168" x2="352" y2="178" strokeWidth="0.7" opacity="0.6" />
        </g>
        <DiagramLabel x={348} y={156} anchor="middle" size={7} fill={BRONZE} opacity={0.95}>
          SLOT SKYLIGHT
        </DiagramLabel>
        {/* Glazed wall to veranda */}
        <g fill="none" stroke={INK}>
          <line x1="490" y1="192" x2="490" y2="360" strokeWidth="1.4" />
          <line x1="478" y1="192" x2="478" y2="360" strokeWidth="0.8" />
          {Array.from({ length: 6 }, (_, i) => {
            const y = 214 + i * 26;
            return <line key={i} x1="478" y1={y} x2="490" y2={y} strokeWidth="0.6" opacity="0.55" />;
          })}
        </g>
        {/* Oak slat screen inside west wall */}
        <g stroke={INK} strokeWidth="0.8" opacity="0.7">
          {Array.from({ length: 16 }, (_, i) => {
            const y = 212 + i * 9;
            return <line key={i} x1="224" y1={y} x2="236" y2={y} />;
          })}
        </g>
        <line x1="224" y1="200" x2="224" y2="360" stroke={INK} strokeWidth="1" />
        <line x1="236" y1="200" x2="236" y2="360" stroke={INK} strokeWidth="1" />
        <DiagramLabel x={262} y={250} size={7} opacity={0.62}>
          OAK SLAT SCREEN
        </DiagramLabel>
      </g>

      {/* Hall interior furniture */}
      <g fill="none" stroke={INK} strokeWidth="1.1">
        <path d="M 300 336 C 312 326 344 326 356 338 L 356 360 H 300 Z" fill="#ffffff" />
        <path d="M 300 344 C 312 336 344 336 356 346" strokeWidth="0.6" opacity="0.5" />
        <rect x="384" y="338" width="46" height="22" fill="#ffffff" />
        <line x1="430" y1="360" x2="430" y2="338" />
      </g>

      {/* Veranda */}
      <g>
        <rect x="490" y="198" width="72" height="10" fill="url(#ag-sec-oak)" stroke={INK} strokeWidth="1.4" />
        <g stroke={INK} strokeWidth="1" opacity="0.75">
          {Array.from({ length: 8 }, (_, i) => {
            const x = 548 + i * 3;
            return <line key={i} x1={x} y1="208" x2={x} y2="360" />;
          })}
        </g>
        <line x1="548" y1="208" x2="548" y2="360" stroke={INK} strokeWidth="1.2" />
        <line x1="570" y1="208" x2="570" y2="360" stroke={INK} strokeWidth="1.2" />
        <DiagramLabel x={530} y={330} anchor="middle" size={7} opacity={0.68}>
          VERANDA
        </DiagramLabel>
      </g>

      {/* Terrace */}
      <g>
        <rect x="570" y="360" width="110" height="10" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
        <g stroke={INK} strokeWidth="0.6" opacity="0.4">
          <line x1="600" y1="362" x2="600" y2="370" />
          <line x1="630" y1="362" x2="630" y2="370" />
          <line x1="660" y1="362" x2="660" y2="370" />
        </g>
        <rect x="600" y="344" width="40" height="16" fill="#ffffff" stroke={INK} strokeWidth="1" />
        <line x1="610" y1="344" x2="610" y2="336" stroke={INK} strokeWidth="0.8" />
        <line x1="630" y1="344" x2="630" y2="336" stroke={INK} strokeWidth="0.8" />
        <DiagramLabel x={625} y={328} anchor="middle" size={7} opacity={0.68}>
          TERRACE
        </DiagramLabel>
      </g>

      {/* Olive tree */}
      <OliveTree x={738} y={330} r={26} opacity={0.7} />
      <DiagramLabel x={350} y={306} anchor="middle" size={7.5} opacity={0.66}>
        LIVING HALL
      </DiagramLabel>

      {/* Light blade */}
      <g fill="none" stroke={BRONZE} strokeWidth="0.9" opacity="0.85">
        <path d="M 348 166 L 300 356" strokeDasharray="4 5" />
        <path d="M 295 346 L 300 358 L 307 348" />
        <line x1="286" y1="360" x2="326" y2="360" strokeWidth="2" />
      </g>

      {/* Scale figures */}
      <ScaleFigure x={270} y={360} />
      <ScaleFigure x={650} y={360} />

      {/* Level markers */}
      <g>
        <line x1="80" y1="360" x2="110" y2="360" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="80" y1="180" x2="110" y2="180" stroke={BRONZE} strokeWidth="0.9" opacity="0.9" />
      </g>
      <DiagramLabel x={74} y={363} anchor="end" size={7} opacity={0.68}>
        ±0.00
      </DiagramLabel>
      <DiagramLabel x={74} y={183} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        +8.50
      </DiagramLabel>

      {/* Dimensions */}
      <g stroke={INK} strokeWidth="0.7" opacity="0.62">
        <line x1="210" y1="404" x2="490" y2="404" />
        <line x1="210" y1="398" x2="210" y2="410" />
        <line x1="490" y1="398" x2="490" y2="410" />
        <line x1="490" y1="404" x2="562" y2="404" />
        <line x1="562" y1="398" x2="562" y2="410" />
      </g>
      <DiagramLabel x={350} y={400} anchor="middle" size={7.5} opacity={0.78}>
        14 000
      </DiagramLabel>
      <DiagramLabel x={526} y={400} anchor="middle" size={7} opacity={0.72}>
        3 000
      </DiagramLabel>
      <ScaleBar x={48} y={428} width={160} labels={["0", "5", "10 m"]} />
    </svg>
  );
}

/** Garden elevation — folded concrete wall, slot skylight, oak veranda and guest wing. */
export function AshgroveElevation({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 340"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="ag-elev-gravel" width="10" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.6" fill={INK} opacity="0.3" />
          <circle cx="7" cy="5" r="0.5" fill={INK} opacity="0.24" />
        </pattern>
        <pattern id="ag-elev-concrete" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 8 L8 0" stroke={INK} strokeWidth="0.55" opacity="0.35" />
        </pattern>
      </defs>

      <SheetTitle project="ASHGROVE RETREAT" drawing="GARDEN ELEVATION · 1:200" />

      {/* Ground, terrace and gravel */}
      <rect x="30" y="300" width="760" height="20" fill="url(#ag-elev-gravel)" />
      <line x1="30" y1="282" x2="790" y2="282" stroke={INK} strokeWidth="2" />
      <line x1="30" y1="300" x2="790" y2="300" stroke={INK} strokeWidth="0.8" opacity="0.5" />
      <line x1="30" y1="320" x2="790" y2="320" stroke={INK} strokeWidth="1" opacity="0.55" />

      {/* Guest wing */}
      <rect x="60" y="214" width="160" height="68" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
      <rect x="54" y="204" width="172" height="10" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
      <g stroke={INK} strokeWidth="0.6" opacity="0.45">
        {Array.from({ length: 10 }, (_, i) => {
          const x = 70 + i * 16;
          return <line key={i} x1={x} y1="204" x2={x} y2="214" />;
        })}
        <line x1="60" y1="244" x2="220" y2="244" />
        <line x1="130" y1="214" x2="130" y2="282" />
      </g>

      {/* Hall concrete wall */}
      <path
        d="M 230 282 L 230 136 C 310 130 380 112 450 88 C 520 66 580 68 640 92 L 640 282 Z"
        fill="url(#ag-elev-concrete)"
        stroke={INK}
        strokeWidth="2"
      />
      <g stroke={INK} strokeWidth="0.6" opacity="0.35">
        {Array.from({ length: 11 }, (_, i) => {
          const y = 150 + i * 12;
          return <line key={i} x1="236" y1={y} x2="634" y2={y} />;
        })}
      </g>
      {/* Clerestory slot */}
      <g fill="none" stroke={INK}>
        <path d="M 252 130 C 324 124 390 106 456 84 C 520 64 576 66 630 86" strokeWidth="1.2" />
        <path d="M 252 122 C 324 116 390 98 456 76 C 520 56 576 58 630 78" strokeWidth="1.4" />
        <g strokeWidth="0.6" opacity="0.55">
          {Array.from({ length: 18 }, (_, i) => {
            const t = i / 17;
            const x = 270 + t * 344;
            const y = 118 - t * 38;
            return <line key={i} x1={x} y1={y} x2={x} y2={y + 8} />;
          })}
        </g>
      </g>

      {/* Glazing and oak veranda */}
      <g fill="none" stroke={INK}>
        <rect x="250" y="150" width="170" height="132" strokeWidth="1.2" />
        <g strokeWidth="0.65" opacity="0.5">
          {Array.from({ length: 10 }, (_, i) => {
            const x = 266 + i * 17;
            return <line key={i} x1={x} y1="150" x2={x} y2="282" />;
          })}
          <line x1="250" y1="216" x2="420" y2="216" />
        </g>
        {/* Oak slat veranda */}
        <rect x="420" y="150" width="180" height="132" fill="#ffffff" strokeWidth="1.3" />
        <g strokeWidth="1.2" opacity="0.8">
          {Array.from({ length: 21 }, (_, i) => {
            const x = 430 + i * 8.3;
            return <line key={i} x1={x} y1="158" x2={x} y2="282" />;
          })}
        </g>
        <rect x="470" y="188" width="34" height="94" fill="#ffffff" strokeWidth="1.6" />
        <line x1="496" y1="236" x2="496" y2="250" strokeWidth="1.4" />
        <rect x="408" y="140" width="204" height="10" fill="#ffffff" strokeWidth="1.5" />
      </g>

      {/* Olive tree */}
      <OliveTree x={704} y={256} r={30} opacity={0.7} />

      {/* Scale figures */}
      <ScaleFigure x={340} y={282} />
      <ScaleFigure x={590} y={282} />
    </svg>
  );
}

/** Clerestory slot detail — concrete upstand, bronze bead, glazing and shadow gap. */
export function AshgroveDetail({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 760 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="ag-det-concrete" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.7" opacity="0.5" />
        </pattern>
        <pattern id="ag-det-oak" width="10" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 2.5 H10" stroke={INK} strokeWidth="0.6" opacity="0.45" />
        </pattern>
      </defs>

      <SheetTitle project="ASHGROVE RETREAT" drawing="CLERESTORY SLOT — TYPICAL SECTION · 1:20" />

      {/* Left concrete roof slab with upstand */}
      <path
        d="M 44 182 C 150 170 250 168 344 174 L 344 144 L 372 144 L 372 224 C 260 216 150 218 44 232 Z"
        fill="url(#ag-det-concrete)"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 58 192 C 160 180 252 178 336 184"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.35"
      />

      {/* Right concrete roof slab */}
      <path
        d="M 384 174 C 476 168 580 170 716 182 L 716 232 C 590 218 470 216 384 224 Z"
        fill="url(#ag-det-concrete)"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 392 184 C 478 178 574 180 700 192"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.35"
      />

      {/* Glazed slot */}
      <g fill="none" stroke={INK}>
        <line x1="378" y1="144" x2="378" y2="176" strokeWidth="1.3" />
        <line x1="372" y1="144" x2="384" y2="144" strokeWidth="1.3" />
        <line x1="378" y1="176" x2="384" y2="176" strokeWidth="1.1" />
        <line x1="378" y1="152" x2="392" y2="158" strokeWidth="1.1" />
        <line x1="372" y1="150" x2="364" y2="158" strokeWidth="0.9" opacity="0.7" />
      </g>
      {/* Shadow gap */}
      <rect x="372" y="144" width="6" height="32" fill="#ffffff" stroke={INK} strokeWidth="1" />

      {/* Oak soffit */}
      <path
        d="M 44 232 C 150 218 260 216 372 224 L 372 240 C 260 232 150 234 44 248 Z"
        fill="url(#ag-det-oak)"
        stroke={INK}
        strokeWidth="1.6"
      />

      {/* Daylight blade */}
      <g fill="none" stroke={BRONZE} strokeWidth="0.9" opacity="0.85">
        <path d="M 378 130 L 352 398" strokeDasharray="4 5" />
        <path d="M 347 388 L 352 400 L 359 390" />
      </g>

      {/* 300 mm upstand dimension */}
      <g stroke={BRONZE} fill="none" opacity="0.95">
        <line x1="24" y1="144" x2="24" y2="174" strokeWidth="0.9" />
        <line x1="18" y1="148" x2="30" y2="140" strokeWidth="0.9" />
        <line x1="18" y1="178" x2="30" y2="170" strokeWidth="0.9" />
        <line x1="26" y1="144" x2="44" y2="144" strokeWidth="0.6" opacity="0.7" />
        <line x1="26" y1="174" x2="44" y2="174" strokeWidth="0.6" opacity="0.7" />
      </g>
      <DiagramLabel x={13} y={159} anchor="middle" rotate={-90} fill={BRONZE} opacity={1}>
        300
      </DiagramLabel>

      {/* Leaders and labels */}
      <g stroke={INK} strokeWidth="0.7" fill="none">
        <path d="M 300 150 L 552 112" />
        <circle cx="300" cy="150" r="1.8" fill={INK} stroke="none" />
        <path d="M 380 148 L 552 166" />
        <circle cx="380" cy="148" r="1.8" fill={INK} stroke="none" />
        <path d="M 388 158 L 552 214" />
        <circle cx="388" cy="158" r="1.8" fill={INK} stroke="none" />
        <path d="M 372 160 L 552 262" />
        <circle cx="372" cy="160" r="1.8" fill={INK} stroke="none" />
        <path d="M 300 230 L 552 310" />
        <circle cx="300" cy="230" r="1.8" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={560} y={116}>
        01 BOARD-FORMED CONCRETE
      </DiagramLabel>
      <DiagramLabel x={560} y={170}>
        02 SHADOW GAP · 30 mm
      </DiagramLabel>
      <DiagramLabel x={560} y={218}>
        03 BRONZE GLAZING BEAD
      </DiagramLabel>
      <DiagramLabel x={560} y={266}>
        04 LOW-IRON GLASS SLOT
      </DiagramLabel>
      <DiagramLabel x={560} y={314}>
        05 OAK SOFFIT
      </DiagramLabel>
    </svg>
  );
}
