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
 * Solstice Hall — long section A–A. One sweeping bronze crown lifted on four
 * sculpted ivory supports over the glazed foyers, raked concert hall, stage
 * and reflecting pool. Original code-built drawing for the compact chapter.
 */
export function SolsticeSection({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 960 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="sc-crown" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 8 L8 0" stroke={INK} strokeWidth="0.7" opacity="0.5" />
        </pattern>
        <pattern id="sc-ivory" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 0 L7 7" stroke={INK} strokeWidth="0.65" opacity="0.42" />
        </pattern>
        <pattern id="sc-pool" width="16" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q4 2 8 4 T16 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.4"
          />
        </pattern>
      </defs>

      <rect x="32" y="20" width="260" height="48" fill="#ffffff" />
      <SheetTitle
        project="SOLSTICE HALL"
        drawing="LONG SECTION A–A · 1:500"
      />

      {/* Ground line and earth */}
      <line x1="40" y1="360" x2="920" y2="360" stroke={INK} strokeWidth="2" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.24">
        {Array.from({ length: 54 }, (_, i) => {
          const x = 50 + i * 16;
          if (x > 60 && x < 228) return null;
          return <line key={i} x1={x} y1="364" x2={x - 11} y2="386" />;
        })}
      </g>

      {/* Reflecting pool */}
      <rect
        x="64"
        y="360"
        width="160"
        height="14"
        fill="url(#sc-pool)"
        stroke={INK}
        strokeWidth="1.1"
      />
      <line x1="64" y1="360" x2="224" y2="360" stroke={INK} strokeWidth="1.6" />
      <line x1="64" y1="374" x2="224" y2="374" stroke={INK} strokeWidth="1.2" />
      <DiagramLabel x={144} y={346} anchor="middle" opacity={0.72}>
        REFLECTING POOL
      </DiagramLabel>

      {/* Glazed foyer bays */}
      <g fill="none" stroke={INK}>
        <rect x="246" y="212" width="128" height="148" strokeWidth="1.2" />
        <rect x="586" y="212" width="128" height="148" strokeWidth="1.2" />
        <g strokeWidth="0.65" opacity="0.5">
          {Array.from({ length: 8 }, (_, i) => {
            const x = 260 + i * 16;
            return (
              <g key={`l${i}`}>
                <line x1={x} y1="212" x2={x} y2="360" />
                <line x1={x + 340} y1="212" x2={x + 340} y2="360" />
              </g>
            );
          })}
          <line x1="246" y1="286" x2="374" y2="286" />
          <line x1="586" y1="286" x2="714" y2="286" />
        </g>
        <g strokeWidth="0.5" opacity="0.22">
          <line x1="258" y1="244" x2="286" y2="212" />
          <line x1="300" y1="244" x2="328" y2="212" />
          <line x1="598" y1="244" x2="626" y2="212" />
          <line x1="640" y1="244" x2="668" y2="212" />
        </g>
      </g>

      {/* Concert hall — raked seating */}
      <g fill="none" stroke={INK}>
        <path
          d="M 396 360 H 410 V 354 H 424 V 348 H 438 V 342 H 452 V 336 H 466 V 330 H 480 V 324 H 494 V 318 H 508 V 312"
          strokeWidth="1.1"
        />
        <g strokeWidth="0.7" opacity="0.65">
          {Array.from({ length: 8 }, (_, i) => {
            const x = 404 + i * 14;
            const y = 354 - i * 6;
            return (
              <g key={i}>
                <line x1={x} y1={y} x2={x} y2={y - 7} />
                <line x1={x - 5} y1={y - 7} x2={x} y2={y - 7} />
              </g>
            );
          })}
        </g>
        <line x1="508" y1="312" x2="508" y2="360" strokeWidth="0.8" opacity="0.5" />
      </g>

      {/* Stage */}
      <rect x="524" y="342" width="52" height="18" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
      <line x1="524" y1="348" x2="576" y2="348" stroke={INK} strokeWidth="0.6" opacity="0.5" />
      <DiagramLabel x={550} y={334} anchor="middle" opacity={0.72} size={7}>
        STAGE
      </DiagramLabel>

      {/* Acoustic reflectors under the crown */}
      <g fill="none" stroke={INK} strokeWidth="0.9" opacity="0.55">
        <path d="M 408 190 Q 440 180 472 190" />
        <path d="M 468 202 Q 502 192 536 202" />
        <path d="M 404 214 Q 434 205 464 214" />
      </g>

      {/* Four sculpted ivory supports */}
      <g>
        {[
          { x: 240, top: 188 },
          { x: 380, top: 156 },
          { x: 580, top: 156 },
          { x: 720, top: 188 },
        ].map(({ x, top }) => (
          <g key={x}>
            <path
              d={`M ${x - 20} 360 C ${x - 13} 322 ${x - 9} 290 ${x - 10} 260 C ${x - 11} 232 ${x - 15} 208 ${x - 18} ${top} L ${x + 18} ${top} C ${x + 15} 208 ${x + 11} 232 ${x + 10} 260 C ${x + 9} 290 ${x + 13} 322 ${x + 20} 360 Z`}
              fill="url(#sc-ivory)"
              stroke={INK}
              strokeWidth="1.6"
            />
            <path
              d={`M ${x} ${top + 10} C ${x - 2} 250 ${x + 2} 320 ${x} 350`}
              fill="none"
              stroke={INK}
              strokeWidth="0.6"
              opacity="0.3"
            />
          </g>
        ))}
      </g>

      {/* Sweeping bronze crown */}
      <path
        d="M 140 200 C 236 140 358 104 480 104 C 602 104 724 140 820 200 L 806 214 C 712 158 600 120 480 120 C 360 120 248 158 154 214 Z"
        fill="url(#sc-crown)"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 164 202 C 254 150 362 120 480 120 C 598 120 706 150 796 202"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.35"
      />
      <g stroke={INK} strokeWidth="0.6" opacity="0.35">
        {[300, 390, 570, 660].map((x) => (
          <line key={x} x1={x} y1="126" x2={x - 8} y2="168" />
        ))}
      </g>

      {/* Scale figures */}
      <ScaleFigure x={300} y={360} />
      <ScaleFigure x={640} y={360} />
      <ScaleFigure x={338} y={360} />

      {/* Labels */}
      <DiagramLabel x={310} y={330} anchor="middle" opacity={0.72}>
        GLASS FOYER
      </DiagramLabel>
      <DiagramLabel x={650} y={330} anchor="middle" opacity={0.72}>
        FOYER
      </DiagramLabel>
      <DiagramLabel x={470} y={280} anchor="middle" opacity={0.72}>
        CONCERT HALL
      </DiagramLabel>

      {/* Leaders */}
      <g stroke={INK} strokeWidth="0.7" fill="none">
        <path d="M 640 92 L 622 134" />
        <circle cx="622" cy="134" r="1.8" fill={INK} stroke="none" />
        <path d="M 748 280 L 732 296" />
        <circle cx="732" cy="296" r="1.8" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={648} y={88} opacity={0.82}>
        BRONZE CROWN
      </DiagramLabel>
      <DiagramLabel x={756} y={284} opacity={0.82}>
        IVORY SUPPORT
      </DiagramLabel>

      {/* Level markers */}
      <g>
        <line x1="58" y1="360" x2="96" y2="360" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="58" y1="104" x2="96" y2="104" stroke={BRONZE} strokeWidth="0.9" opacity="0.9" />
      </g>
      <DiagramLabel x={52} y={363} anchor="end" size={7} opacity={0.68}>
        ±0.00
      </DiagramLabel>
      <DiagramLabel x={52} y={107} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        +26.00
      </DiagramLabel>

      {/* Overall crown span */}
      <g stroke={INK} strokeWidth="0.7" opacity="0.62">
        <line x1="140" y1="404" x2="820" y2="404" />
        <line x1="140" y1="398" x2="140" y2="410" />
        <line x1="820" y1="398" x2="820" y2="410" />
      </g>
      <DiagramLabel x={480} y={400} anchor="middle" size={7.5} opacity={0.78}>
        68 000
      </DiagramLabel>
      <ScaleBar x={48} y={428} width={160} labels={["0", "10", "20 m"]} />
    </svg>
  );
}

/**
 * Solstice Hall — ground floor plan. Estuary edge and reflecting pool to the
 * west, glazed foyer wrapping the raked concert hall and stage, four sculpted
 * ivory supports under the projected crown, and the A–A section cut in bronze.
 */
export function SolsticePlan({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 620"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="sc-plan-water" width="14" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q3.5 2 7 4 T14 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.38"
          />
        </pattern>
        <pattern id="sc-plan-pool" width="16" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q4 2 8 4 T16 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.34"
          />
        </pattern>
        <pattern id="sc-plan-support" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6 L6 0" stroke={INK} strokeWidth="0.7" opacity="0.45" />
        </pattern>
      </defs>

      <rect x="32" y="20" width="250" height="48" fill="#ffffff" />
      <SheetTitle project="SOLSTICE HALL" drawing="GROUND FLOOR PLAN · 1:500" />

      {/* Estuary edge */}
      <path
        d="M0 0 H88 C98 96 78 168 88 246 S 98 424 82 522 S 84 580 90 620 H0 Z"
        fill="url(#sc-plan-water)"
      />
      <path
        d="M88 0 C98 96 78 168 88 246 S 98 424 82 522 S 84 580 90 620"
        fill="none"
        stroke={INK}
        strokeWidth="1.3"
      />
      <DiagramLabel x={42} y={330} anchor="middle" rotate={-90} opacity={0.72} size={8.5}>
        ESTUARY
      </DiagramLabel>

      {/* Reflecting pool */}
      <rect
        x="118"
        y="160"
        width="104"
        height="300"
        fill="url(#sc-plan-pool)"
        stroke={INK}
        strokeWidth="1.3"
      />
      <line x1="118" y1="160" x2="222" y2="160" stroke={INK} strokeWidth="1.8" />
      <DiagramLabel x={170} y={330} anchor="middle" rotate={-90} opacity={0.74}>
        REFLECTING POOL
      </DiagramLabel>

      {/* Projected crown */}
      <ellipse
        cx="460"
        cy="310"
        rx="250"
        ry="200"
        fill="none"
        stroke={INK}
        strokeWidth="0.8"
        strokeDasharray="7 6"
        opacity="0.34"
      />
      <DiagramLabel x={550} y={98} anchor="middle" opacity={0.64}>
        CROWN ABOVE
      </DiagramLabel>
      <path d="M 516 106 L 490 126" stroke={INK} strokeWidth="0.7" fill="none" opacity="0.55" />
      <circle cx="490" cy="126" r="1.8" fill={INK} />

      {/* Glazed foyer perimeter */}
      <rect
        x="238"
        y="132"
        width="444"
        height="356"
        rx="44"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.4"
      />
      <rect
        x="247"
        y="141"
        width="426"
        height="338"
        rx="37"
        fill="none"
        stroke={INK}
        strokeWidth="0.8"
        opacity="0.7"
      />
      <g stroke={INK} strokeWidth="0.65" opacity="0.5">
        {Array.from({ length: 14 }, (_, i) => {
          const x = 274 + i * 28;
          return (
            <g key={`s${i}`}>
              <line x1={x} y1="132" x2={x} y2="141" />
              <line x1={x} y1="479" x2={x} y2="488" />
            </g>
          );
        })}
        {Array.from({ length: 10 }, (_, i) => {
          const y = 170 + i * 28;
          return (
            <g key={`w${i}`}>
              <line x1="238" y1={y} x2="247" y2={y} />
              <line x1="673" y1={y} x2="682" y2={y} />
            </g>
          );
        })}
      </g>

      {/* Foyer */}
      <DiagramLabel x={300} y={314} anchor="middle" opacity={0.72}>
        FOYER
      </DiagramLabel>
      <DiagramLabel x={628} y={314} anchor="middle" rotate={-90} opacity={0.72}>
        FOYER
      </DiagramLabel>

      {/* Concert hall */}
      <rect
        x="352"
        y="206"
        width="216"
        height="208"
        rx="18"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <DiagramLabel x={430} y={224} anchor="middle" opacity={0.72} size={7.5}>
        CONCERT HALL
      </DiagramLabel>
      <g fill="none" stroke={INK} strokeWidth="0.8" opacity="0.62">
        {Array.from({ length: 8 }, (_, i) => {
          const x = 372 + i * 18;
          return <path key={i} d={`M ${x} 238 Q ${x - 12} 310 ${x} 382`} />;
        })}
      </g>
      <g fill={INK} opacity="0.5">
        {Array.from({ length: 8 }, (_, i) => {
          const x = 372 + i * 18;
          return (
            <g key={i}>
              <circle cx={x - 5} cy="264" r="1.2" />
              <circle cx={x - 5} cy="310" r="1.2" />
              <circle cx={x - 5} cy="356" r="1.2" />
            </g>
          );
        })}
      </g>
      <rect
        x="522"
        y="248"
        width="46"
        height="124"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.2"
      />
      <line x1="522" y1="258" x2="568" y2="258" stroke={INK} strokeWidth="0.6" opacity="0.5" />
      <DiagramLabel x={545} y={310} anchor="middle" rotate={-90} opacity={0.72} size={7}>
        STAGE
      </DiagramLabel>

      {/* Four sculpted ivory supports */}
      {[
        [306, 198],
        [306, 422],
        [614, 198],
        [614, 422],
      ].map(([cx, cy]) => (
        <ellipse
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          rx="15"
          ry="20"
          fill="url(#sc-plan-support)"
          stroke={INK}
          strokeWidth="1.4"
        />
      ))}
      <g stroke={INK} strokeWidth="0.7" fill="none">
        <path d="M 704 438 L 634 424" />
        <circle cx="634" cy="424" r="1.8" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={710} y={442} opacity={0.76}>
        SUPPORT
      </DiagramLabel>

      {/* Approach */}
      <path
        d="M 380 620 L 380 498 M 420 620 L 420 498"
        fill="none"
        stroke={INK}
        strokeWidth="1.2"
      />
      <path d="M 380 620 L 420 620 L 420 498 L 380 498 Z" fill="#ffffff" stroke="none" opacity="0.85" />
      <path
        d="M 380 620 L 380 498 M 420 620 L 420 498"
        fill="none"
        stroke={INK}
        strokeWidth="1.2"
      />
      <path d="M 400 512 L 400 480" fill="none" stroke={INK} strokeWidth="1.2" />
      <path d="M 395 488 L 400 478 L 405 488" fill="none" stroke={INK} strokeWidth="1.2" />
      <DiagramLabel x={432} y={580} opacity={0.68}>
        APPROACH
      </DiagramLabel>

      {/* Section cut A–A */}
      <g stroke={BRONZE} fill="none" opacity="0.95">
        <line x1="104" y1="310" x2="748" y2="310" strokeWidth="0.9" strokeDasharray="8 5" />
        <line x1="104" y1="300" x2="104" y2="320" strokeWidth="1" />
        <line x1="748" y1="300" x2="748" y2="320" strokeWidth="1" />
        <path d="M 104 300 L 100 308 M 104 300 L 108 308" strokeWidth="0.9" />
        <path d="M 748 300 L 744 308 M 748 300 L 752 308" strokeWidth="0.9" />
      </g>
      <DiagramLabel x={104} y={292} anchor="middle" fill={BRONZE} opacity={0.95} size={8}>
        A
      </DiagramLabel>
      <DiagramLabel x={748} y={292} anchor="middle" fill={BRONZE} opacity={0.95} size={8}>
        A
      </DiagramLabel>

      <NorthPoint x={760} y={70} />
      <ScaleBar x={44} y={568} width={160} labels={["0", "10", "20 m"]} />
    </svg>
  );
}
