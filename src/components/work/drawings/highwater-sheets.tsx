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

function PlazaTree({
  x,
  y,
  r = 24,
  opacity = 0.6,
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
        d={`M ${x} ${y} l -2.4 ${r * 0.9} M ${x} ${y} l 2.4 ${r * 0.95} M ${x} ${y} l 0 ${r * 1.05}`}
        strokeWidth="1.1"
      />
    </g>
  );
}

/** Site plan — harbour basin, quay promenade, tower footprint and reflecting pool. */
export function HighwaterSitePlan({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 960 640"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="hw-site-water" width="14" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q3.5 2 7 4 T14 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.38"
          />
        </pattern>
        <pattern id="hw-site-paving" width="18" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12 H18 M9 0 V12" stroke={INK} strokeWidth="0.5" opacity="0.28" />
        </pattern>
      </defs>

      <rect x="32" y="22" width="220" height="46" fill="#ffffff" />
      <SheetTitle project="HIGHWATER TOWER" drawing="SITE PLAN · 1:1000" />

      {/* Harbour basin */}
      <path
        d="M0 0 H960 V128 C 800 142 640 132 480 136 C 320 140 160 130 0 142 Z"
        fill="url(#hw-site-water)"
      />
      <path
        d="M0 142 C 160 130 320 140 480 136 C 640 132 800 142 960 128"
        fill="none"
        stroke={INK}
        strokeWidth="1.4"
      />
      <DiagramLabel x={746} y={100} opacity={0.72} size={9}>
        HARBOUR BASIN
      </DiagramLabel>

      {/* Ferry pier, landing and route */}
      <rect x="596" y="60" width="26" height="76" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
      <g stroke={INK} strokeWidth="0.6" opacity="0.5">
        {Array.from({ length: 9 }, (_, i) => {
          const y = 68 + i * 8;
          return <line key={i} x1="598" y1={y} x2="620" y2={y} />;
        })}
      </g>
      <rect x="566" y="128" width="86" height="20" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      <DiagramLabel x={608} y={182} anchor="middle" opacity={0.66} size={7.5}>
        FERRY LANDING
      </DiagramLabel>
      <g fill="none" stroke={BRONZE} strokeWidth="0.9" opacity="0.85">
        <path d="M 609 56 C 650 34 710 26 776 30" strokeDasharray="4 4" />
        <path d="M 768 24 L 778 30 L 769 37" />
      </g>
      <DiagramLabel x={704} y={22} anchor="middle" size={7} fill={BRONZE} opacity={0.9}>
        FERRY
      </DiagramLabel>

      {/* Quay promenade */}
      <rect x="0" y="136" width="960" height="54" fill="url(#hw-site-paving)" />
      <line x1="0" y1="190" x2="960" y2="190" stroke={INK} strokeWidth="0.9" opacity="0.5" />
      <path
        d="M0 142 C 160 130 320 140 480 136 C 640 132 800 142 960 128"
        fill="none"
        stroke={INK}
        strokeWidth="1.4"
      />
      <DiagramLabel x={120} y={168} opacity={0.64}>
        QUAY PROMENADE
      </DiagramLabel>

      {/* Plaza */}
      <rect
        x="300"
        y="196"
        width="360"
        height="300"
        fill="url(#hw-site-paving)"
        opacity="0.75"
      />
      <DiagramLabel x={700} y={342} opacity={0.58}>
        PLAZA
      </DiagramLabel>

      {/* Tower footprint */}
      <path
        d="M 420 456 C 438 420 446 384 446 350 C 446 300 458 258 470 230 L 490 230 C 502 258 514 300 514 350 C 514 384 522 420 540 456 C 508 470 452 470 420 456 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.8"
      />
      <path
        d="M 428 450 C 444 418 452 384 452 350 C 452 304 462 264 473 238 L 487 238 C 498 264 508 304 508 350 C 508 384 516 418 532 450"
        fill="none"
        stroke={INK}
        strokeWidth="0.7"
        opacity="0.45"
      />
      <ellipse
        cx="480"
        cy="344"
        rx="26"
        ry="36"
        fill="none"
        stroke={INK}
        strokeWidth="1"
        strokeDasharray="6 5"
        opacity="0.55"
      />
      <ellipse
        cx="480"
        cy="244"
        rx="20"
        ry="12"
        fill="none"
        stroke={INK}
        strokeWidth="0.8"
        strokeDasharray="4 4"
        opacity="0.45"
      />
      <DiagramLabel x={480} y={302} anchor="middle" opacity={0.72}>
        TOWER
      </DiagramLabel>
      <DiagramLabel x={480} y={392} anchor="middle" size={7} opacity={0.62}>
        SKY GARDEN ABOVE
      </DiagramLabel>

      {/* Reflecting pool */}
      <rect
        x="356"
        y="486"
        width="248"
        height="56"
        fill="url(#hw-site-water)"
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect
        x="362"
        y="492"
        width="236"
        height="44"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.4"
      />
      <DiagramLabel x={480} y={518} anchor="middle" opacity={0.72}>
        REFLECTING POOL
      </DiagramLabel>

      {/* Promenade approach */}
      <g fill="none" stroke={INK} strokeWidth="1" opacity="0.5">
        <line x1="462" y1="640" x2="462" y2="546" />
        <line x1="498" y1="640" x2="498" y2="546" />
      </g>
      <path d="M 474 554 L 480 542 L 486 554" fill="none" stroke={INK} strokeWidth="1.3" />
      <DiagramLabel x={516} y={598} opacity={0.64}>
        PROMENADE
      </DiagramLabel>

      {/* Plaza trees */}
      <PlazaTree x={322} y={252} r={24} opacity={0.58} />
      <PlazaTree x={656} y={248} r={26} opacity={0.58} />
      <PlazaTree x={286} y={420} r={24} opacity={0.52} />
      <PlazaTree x={676} y={420} r={24} opacity={0.52} />
      <PlazaTree x={306} y={566} r={24} opacity={0.48} />
      <PlazaTree x={836} y={452} r={26} opacity={0.48} />

      {/* Service lane and plant */}
      <path
        d="M 960 600 C 862 594 782 568 732 524 L 704 502"
        fill="none"
        stroke={INK}
        strokeWidth="7"
        opacity="0.8"
      />
      <path
        d="M 960 600 C 862 594 782 568 732 524 L 704 502"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.4"
      />
      <rect x="650" y="472" width="48" height="28" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <line x1="650" y1="486" x2="698" y2="486" stroke={INK} strokeWidth="0.6" opacity="0.5" />
      <DiagramLabel x={674} y={490} anchor="middle" size={6.5} opacity={0.66}>
        PLANT
      </DiagramLabel>
      <DiagramLabel x={798} y={582} opacity={0.6}>
        SERVICE LANE
      </DiagramLabel>

      <NorthPoint x={902} y={222} />
      <ScaleBar x={44} y={556} width={200} labels={["0", "25", "50 m"]} />
    </svg>
  );
}

/** Ground floor plan — arrival hall, lift core, wing walls, pools and quay. */
export function HighwaterFloorPlan({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 620"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="hw-plan-water" width="12" height="7" patternUnits="userSpaceOnUse">
          <path
            d="M0 3.5 Q3 1.5 6 3.5 T12 3.5"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.4"
          />
        </pattern>
        <pattern id="hw-plan-paving" width="18" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12 H18 M9 0 V12" stroke={INK} strokeWidth="0.5" opacity="0.26" />
        </pattern>
      </defs>

      <rect x="32" y="20" width="250" height="48" fill="#ffffff" />
      <SheetTitle project="HIGHWATER TOWER" drawing="GROUND FLOOR PLAN · 1:500" />

      {/* Harbour and quay */}
      <rect x="0" y="0" width="820" height="78" fill="url(#hw-plan-water)" />
      <line x1="0" y1="78" x2="820" y2="78" stroke={INK} strokeWidth="1.4" />
      <DiagramLabel x={712} y={46} opacity={0.66}>
        HARBOUR
      </DiagramLabel>
      <rect x="560" y="34" width="28" height="44" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      <g stroke={INK} strokeWidth="0.6" opacity="0.5">
        {[42, 49, 56, 63, 70].map((y) => (
          <line key={y} x1="562" y1={y} x2="586" y2={y} />
        ))}
      </g>
      <DiagramLabel x={600} y={60} size={7} opacity={0.66}>
        FERRY LANDING
      </DiagramLabel>

      <rect x="0" y="78" width="820" height="46" fill="url(#hw-plan-paving)" />
      <line x1="0" y1="124" x2="820" y2="124" stroke={INK} strokeWidth="0.9" opacity="0.55" />
      <DiagramLabel x={110} y={106} opacity={0.64}>
        QUAY PROMENADE
      </DiagramLabel>

      {/* Tower footprint */}
      <path
        d="M 318 436 C 340 394 348 352 348 316 C 348 264 364 218 380 190 L 440 190 C 456 218 472 264 472 316 C 472 352 480 394 502 436 C 460 452 360 452 318 436 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 326 430 C 346 392 354 352 354 316 C 354 268 368 224 384 198 L 436 198 C 452 224 466 268 466 316 C 466 352 474 392 494 430"
        fill="none"
        stroke={INK}
        strokeWidth="0.7"
        opacity="0.45"
      />

      {/* Fluted wing walls */}
      <g fill="none" strokeLinecap="round">
        <path
          d="M 384 424 C 386 380 372 342 372 314 C 372 278 384 240 394 212"
          stroke={INK}
          strokeWidth="5"
        />
        <path
          d="M 392 420 C 394 378 380 342 380 314 C 380 280 392 242 401 214"
          stroke={INK}
          strokeWidth="0.8"
          opacity="0.55"
        />
        <g transform="translate(820 0) scale(-1 1)">
          <path
            d="M 384 424 C 386 380 372 342 372 314 C 372 278 384 240 394 212"
            stroke={INK}
            strokeWidth="5"
          />
          <path
            d="M 392 420 C 394 378 380 342 380 314 C 380 280 392 242 401 214"
            stroke={INK}
            strokeWidth="0.8"
            opacity="0.55"
          />
        </g>
      </g>

      {/* Lift core */}
      <rect x="392" y="238" width="36" height="84" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
      <g stroke={INK} strokeWidth="0.6" opacity="0.5">
        <line x1="410" y1="238" x2="410" y2="266" />
        <line x1="392" y1="250" x2="428" y2="250" />
        <line x1="392" y1="260" x2="428" y2="260" />
        <line x1="392" y1="302" x2="428" y2="302" />
        <line x1="392" y1="312" x2="428" y2="312" />
      </g>
      <DiagramLabel x={410} y={286} anchor="middle" size={6.5} opacity={0.72}>
        CORE
      </DiagramLabel>

      {/* Arrival hall */}
      <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.6">
        <path d="M 434 402 L 516 410" />
      </g>
      <circle cx="434" cy="402" r="1.6" fill={INK} />
      <DiagramLabel x={522} y={414} size={7} opacity={0.68}>
        ARRIVAL HALL
      </DiagramLabel>
      <rect x="388" y="362" width="44" height="10" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <g fill={INK}>
        <circle cx="382" cy="344" r="2.2" />
        <circle cx="438" cy="344" r="2.2" />
        <circle cx="382" cy="372" r="2.2" />
        <circle cx="438" cy="372" r="2.2" />
      </g>

      {/* Projected sky garden */}
      <ellipse
        cx="410"
        cy="300"
        rx="27"
        ry="38"
        fill="none"
        stroke={INK}
        strokeWidth="1"
        strokeDasharray="6 5"
        opacity="0.55"
      />
      <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.6">
        <path d="M 438 294 L 528 266" />
      </g>
      <circle cx="438" cy="294" r="1.6" fill={INK} />
      <DiagramLabel x={534} y={270} size={7} opacity={0.66}>
        SKY GARDEN ABOVE
      </DiagramLabel>

      {/* Reflecting pools and causeway */}
      <rect
        x="286"
        y="482"
        width="108"
        height="54"
        fill="url(#hw-plan-water)"
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect
        x="426"
        y="482"
        width="108"
        height="54"
        fill="url(#hw-plan-water)"
        stroke={INK}
        strokeWidth="1.2"
      />
      <g stroke={INK} strokeWidth="0.7" opacity="0.5">
        {[488, 496, 504, 512, 520, 528].map((y) => (
          <line key={y} x1="396" y1={y} x2="424" y2={y} />
        ))}
      </g>
      <DiagramLabel x={340} y={512} anchor="middle" size={7} opacity={0.68}>
        REFLECTING POOL
      </DiagramLabel>
      <DiagramLabel x={480} y={512} anchor="middle" size={7} opacity={0.68}>
        REFLECTING POOL
      </DiagramLabel>

      {/* Promenade and entry */}
      <g fill="none" stroke={INK} strokeWidth="1" opacity="0.5">
        <line x1="394" y1="620" x2="394" y2="538" />
        <line x1="426" y1="620" x2="426" y2="538" />
      </g>
      <g fill="none" stroke={INK} strokeWidth="1.3">
        <line x1="410" y1="478" x2="410" y2="456" />
        <path d="M 405 464 L 410 454 L 415 464" />
      </g>
      <DiagramLabel x={438} y={464} size={7} opacity={0.68}>
        ENTRY
      </DiagramLabel>
      <DiagramLabel x={440} y={596} size={7} opacity={0.62}>
        PROMENADE
      </DiagramLabel>

      {/* Plaza trees */}
      <PlazaTree x={204} y={256} r={24} opacity={0.55} />
      <PlazaTree x={616} y={256} r={24} opacity={0.55} />
      <PlazaTree x={200} y={470} r={22} opacity={0.5} />
      <PlazaTree x={622} y={470} r={22} opacity={0.5} />

      {/* Section line A–A */}
      <g stroke={BRONZE} fill="none">
        <line x1="150" y1="312" x2="680" y2="312" strokeWidth="1" strokeDasharray="10 4 2 4" />
        <line x1="150" y1="305" x2="150" y2="319" strokeWidth="1.1" />
        <line x1="680" y1="305" x2="680" y2="319" strokeWidth="1.1" />
      </g>
      <DiagramLabel x={136} y={316} anchor="end" fill={BRONZE} opacity={1} size={9}>
        A
      </DiagramLabel>
      <DiagramLabel x={692} y={316} fill={BRONZE} opacity={1} size={9}>
        A
      </DiagramLabel>

      {/* Overall depth dimension */}
      <g stroke={INK} strokeWidth="0.7" opacity="0.62">
        <line x1="270" y1="190" x2="270" y2="444" />
        <line x1="262" y1="190" x2="278" y2="190" />
        <line x1="262" y1="444" x2="278" y2="444" />
      </g>
      <DiagramLabel x={258} y={317} anchor="middle" rotate={-90} size={7.5} opacity={0.78}>
        56 000
      </DiagramLabel>

      <NorthPoint x={760} y={158} />
      <ScaleBar x={48} y={580} width={160} labels={["0", "10", "20 m"]} />
    </svg>
  );
}

/** Long section A–A — wings, sky garden, lantern crown, shaft and pool. */
export function HighwaterSection({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="hw-sec-concrete" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.7" opacity="0.5" />
        </pattern>
        <pattern id="hw-sec-water" width="14" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q3.5 2 7 4 T14 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.38"
          />
        </pattern>
        <clipPath id="hw-sec-crown">
          <path d="M 366 44 C 372 24 390 14 410 14 C 430 14 448 24 454 44 Z" />
        </clipPath>
      </defs>

      <SheetTitle project="HIGHWATER TOWER" drawing="LONG SECTION A–A · 1:500" />

      {/* Ground and earth */}
      <line x1="44" y1="400" x2="776" y2="400" stroke={INK} strokeWidth="2" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.24">
        {Array.from({ length: 46 }, (_, i) => {
          const x = 52 + i * 16;
          return <line key={i} x1={x} y1="404" x2={x - 11} y2="424" />;
        })}
      </g>

      {/* Reflecting pool */}
      <rect
        x="600"
        y="400"
        width="150"
        height="14"
        fill="url(#hw-sec-water)"
        stroke={INK}
        strokeWidth="1.1"
      />
      <DiagramLabel x={675} y={434} anchor="middle" size={7} opacity={0.68}>
        REFLECTING POOL
      </DiagramLabel>

      {/* Glazed central shaft */}
      <rect x="388" y="44" width="44" height="356" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <g stroke={INK} strokeWidth="0.6" opacity="0.28">
        {Array.from({ length: 39 }, (_, i) => {
          const y = 54 + i * 9;
          return <line key={i} x1="392" y1={y} x2="428" y2={y} />;
        })}
      </g>
      <g stroke={INK} strokeWidth="0.6" opacity="0.4">
        <line x1="402" y1="54" x2="402" y2="396" />
        <line x1="418" y1="54" x2="418" y2="396" />
      </g>

      {/* Lantern crown */}
      <path
        d="M 366 44 C 372 24 390 14 410 14 C 430 14 448 24 454 44 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.6"
      />
      <g clipPath="url(#hw-sec-crown)" stroke={INK} strokeWidth="0.7" opacity="0.55">
        {Array.from({ length: 13 }, (_, i) => {
          const x = 358 + i * 8;
          return (
            <g key={i}>
              <line x1={x} y1="10" x2={x + 44} y2="48" />
              <line x1={x + 44} y1="10" x2={x} y2="48" />
            </g>
          );
        })}
      </g>
      <path
        d="M 366 44 C 372 24 390 14 410 14 C 430 14 448 24 454 44 Z"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
      />
      <line x1="366" y1="44" x2="454" y2="44" stroke={INK} strokeWidth="1.4" />

      {/* Fluted wings — left, then mirrored right */}
      <g>
        <path
          d="M 352 400 C 362 360 370 330 370 300 C 370 268 374 244 374 212 C 374 176 366 118 366 44 L 388 44 C 388 118 390 176 390 212 C 390 244 388 268 388 300 C 388 330 384 362 376 400 Z"
          fill="url(#hw-sec-concrete)"
          stroke={INK}
          strokeWidth="1.7"
        />
        <g fill="none" stroke={INK} strokeWidth="0.8" opacity="0.5">
          <path d="M 360 400 C 369 361 376 331 376 300 C 376 268 380 244 380 212 C 380 176 372 118 372 44" />
          <path d="M 368 400 C 376 361 381 331 381 300 C 381 268 384 244 384 212 C 384 176 377 118 378 44" />
        </g>
        <g transform="translate(820 0) scale(-1 1)">
          <path
            d="M 352 400 C 362 360 370 330 370 300 C 370 268 374 244 374 212 C 374 176 366 118 366 44 L 388 44 C 388 118 390 176 390 212 C 390 244 388 268 388 300 C 388 330 384 362 376 400 Z"
            fill="url(#hw-sec-concrete)"
            stroke={INK}
            strokeWidth="1.7"
          />
          <g fill="none" stroke={INK} strokeWidth="0.8" opacity="0.5">
            <path d="M 360 400 C 369 361 376 331 376 300 C 376 268 380 244 380 212 C 380 176 372 118 372 44" />
            <path d="M 368 400 C 376 361 381 331 381 300 C 381 268 384 244 384 212 C 384 176 377 118 378 44" />
          </g>
        </g>
      </g>

      {/* Sky garden */}
      <ellipse cx="410" cy="212" rx="23" ry="34" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
      <g fill="none" stroke={INK} strokeWidth="0.8" opacity="0.6">
        <path d="M 392 214 Q 410 222 428 214" />
        <path d="M 393 226 Q 410 234 427 226" />
      </g>
      <g fill="none" stroke={INK} strokeWidth="0.9">
        <circle cx="400" cy="205" r="3" fill="#ffffff" />
        <line x1="400" y1="208" x2="400" y2="213" />
        <circle cx="419" cy="216" r="3" fill="#ffffff" />
        <line x1="419" y1="219" x2="419" y2="224" />
      </g>
      <ellipse cx="410" cy="188" rx="9" ry="6" fill="#ffffff" stroke={INK} strokeWidth="1" opacity="0.85" />
      <g fill="none" stroke={BRONZE} strokeWidth="0.8" opacity="0.9">
        <line x1="386" y1="212" x2="300" y2="212" />
      </g>
      <DiagramLabel x={292} y={215} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        SKY GARDEN · +168 m
      </DiagramLabel>
      <DiagramLabel x={466} y={34} size={7} opacity={0.68}>
        LANTERN CROWN
      </DiagramLabel>

      {/* Arrival portal */}
      <path d="M 396 400 L 410 378 L 424 400 Z" fill="#ffffff" stroke={INK} strokeWidth="1.3" />

      {/* Scale figures */}
      <ScaleFigure x={492} y={400} />
      <ScaleFigure x={512} y={400} />
      <ScaleFigure x={536} y={400} />

      {/* Level markers */}
      <g>
        <line x1="70" y1="400" x2="96" y2="400" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="70" y1="212" x2="96" y2="212" stroke={BRONZE} strokeWidth="0.9" opacity="0.9" />
        <line x1="70" y1="44" x2="96" y2="44" stroke={BRONZE} strokeWidth="0.9" opacity="0.9" />
      </g>
      <DiagramLabel x={64} y={403} anchor="end" size={7} opacity={0.68}>
        ±0.00
      </DiagramLabel>
      <DiagramLabel x={64} y={215} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        +168.00
      </DiagramLabel>
      <DiagramLabel x={64} y={47} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        +320.00
      </DiagramLabel>

      {/* Overall height */}
      <g stroke={INK} strokeWidth="0.7" opacity="0.62">
        <line x1="764" y1="44" x2="764" y2="400" />
        <line x1="758" y1="44" x2="770" y2="44" />
        <line x1="758" y1="400" x2="770" y2="400" />
      </g>
      <DiagramLabel x={780} y={222} anchor="middle" rotate={-90} size={7.5} opacity={0.78}>
        320 000
      </DiagramLabel>

      <DiagramLabel x={736} y={392} anchor="end" size={7} opacity={0.62}>
        QUAY
      </DiagramLabel>
      <ScaleBar x={48} y={430} width={180} labels={["0", "80", "160 m"]} />
    </svg>
  );
}

/** Harbour elevation — fluted wings, sky garden, lantern crown and pool. */
export function HighwaterElevation({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 340"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="hw-el-water" width="16" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q4 2 8 4 T16 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.34"
          />
        </pattern>
        <clipPath id="hw-el-crown">
          <path d="M 368 36 C 372 20 388 12 410 12 C 432 12 448 20 452 36 Z" />
        </clipPath>
      </defs>

      <SheetTitle project="HIGHWATER TOWER" drawing="HARBOUR ELEVATION · 1:500" />

      {/* Reflecting pool */}
      <rect x="140" y="288" width="540" height="28" fill="url(#hw-el-water)" />
      <line x1="140" y1="288" x2="140" y2="316" stroke={INK} strokeWidth="0.9" opacity="0.5" />
      <line x1="680" y1="288" x2="680" y2="316" stroke={INK} strokeWidth="0.9" opacity="0.5" />
      <line x1="140" y1="316" x2="680" y2="316" stroke={INK} strokeWidth="0.9" opacity="0.5" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.2">
        {Array.from({ length: 10 }, (_, i) => {
          const x = 356 + i * 12;
          return <line key={i} x1={x} y1="292" x2={x} y2="312" strokeDasharray="3 5" />;
        })}
      </g>

      {/* Ground line */}
      <line x1="30" y1="286" x2="790" y2="286" stroke={INK} strokeWidth="2" />

      {/* Low quay neighbours */}
      <g fill="#ffffff" stroke={INK}>
        <rect x="40" y="258" width="74" height="28" strokeWidth="1.1" />
        <rect x="706" y="250" width="84" height="36" strokeWidth="1.1" />
      </g>
      <g stroke={INK} strokeWidth="0.6" opacity="0.4">
        <line x1="40" y1="268" x2="114" y2="268" />
        <line x1="40" y1="278" x2="114" y2="278" />
        <line x1="706" y1="262" x2="790" y2="262" />
        <line x1="706" y1="272" x2="790" y2="272" />
        <line x1="706" y1="280" x2="790" y2="280" />
        <line x1="748" y1="250" x2="748" y2="286" />
      </g>
      <PlazaTree x={140} y={270} r={14} opacity={0.5} />
      <PlazaTree x={688} y={270} r={14} opacity={0.5} />

      {/* Central glazed shaft */}
      <rect x="386" y="48" width="48" height="238" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <g stroke={INK} strokeWidth="0.6" opacity="0.25">
        {Array.from({ length: 29 }, (_, i) => {
          const y = 58 + i * 8;
          return <line key={i} x1="388" y1={y} x2="432" y2={y} />;
        })}
      </g>
      <g stroke={INK} strokeWidth="0.6" opacity="0.4">
        <line x1="398" y1="52" x2="398" y2="284" />
        <line x1="410" y1="52" x2="410" y2="284" />
        <line x1="422" y1="52" x2="422" y2="284" />
      </g>

      {/* Lantern crown */}
      <path
        d="M 368 36 C 372 20 388 12 410 12 C 432 12 448 20 452 36 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.6"
      />
      <g clipPath="url(#hw-el-crown)" stroke={INK} strokeWidth="0.7" opacity="0.55">
        {Array.from({ length: 12 }, (_, i) => {
          const x = 360 + i * 9;
          return (
            <g key={i}>
              <line x1={x} y1="8" x2={x + 42} y2="42" />
              <line x1={x + 42} y1="8" x2={x} y2="42" />
            </g>
          );
        })}
      </g>
      <path
        d="M 368 36 C 372 20 388 12 410 12 C 432 12 448 20 452 36 Z"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
      />
      <line x1="366" y1="36" x2="454" y2="36" stroke={INK} strokeWidth="1.3" />

      {/* Fluted wings — left, then mirrored right */}
      <g>
        <path
          d="M 340 286 C 354 244 364 210 364 176 C 364 140 372 108 370 78 C 368 60 360 46 356 34 L 382 34 C 386 46 392 62 392 80 C 394 110 390 142 390 176 C 390 212 384 246 372 286 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1.8"
        />
        <g fill="none" stroke={INK} strokeWidth="0.8" opacity="0.5">
          <path d="M 348 286 C 361 245 370 210 370 176 C 370 140 377 108 375 78 C 373 62 366 48 363 34" />
          <path d="M 356 286 C 368 245 376 210 377 176 C 378 140 384 108 382 79 C 380 62 374 48 370 34" />
          <path d="M 364 286 C 375 246 382 211 383 176 C 384 141 388 109 386 80 C 385 63 379 48 376 34" />
        </g>
        <g transform="translate(820 0) scale(-1 1)">
          <path
            d="M 340 286 C 354 244 364 210 364 176 C 364 140 372 108 370 78 C 368 60 360 46 356 34 L 382 34 C 386 46 392 62 392 80 C 394 110 390 142 390 176 C 390 212 384 246 372 286 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.8"
          />
          <g fill="none" stroke={INK} strokeWidth="0.8" opacity="0.5">
            <path d="M 348 286 C 361 245 370 210 370 176 C 370 140 377 108 375 78 C 373 62 366 48 363 34" />
            <path d="M 356 286 C 368 245 376 210 377 176 C 378 140 384 108 382 79 C 380 62 374 48 370 34" />
            <path d="M 364 286 C 375 246 382 211 383 176 C 384 141 388 109 386 80 C 385 63 379 48 376 34" />
          </g>
        </g>
      </g>

      {/* Sky garden */}
      <ellipse cx="410" cy="166" rx="22" ry="32" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
      <ellipse cx="410" cy="166" rx="16" ry="25" fill="none" stroke={INK} strokeWidth="0.7" opacity="0.45" />
      <g fill="none" stroke={INK} strokeWidth="0.8" opacity="0.6">
        <path d="M 392 168 Q 410 176 428 168" />
        <path d="M 394 180 Q 410 188 426 180" />
      </g>
      <g fill="none" stroke={INK} strokeWidth="0.9">
        <circle cx="401" cy="159" r="3" fill="#ffffff" />
        <line x1="401" y1="162" x2="401" y2="167" />
        <circle cx="418" cy="170" r="3" fill="#ffffff" />
        <line x1="418" y1="173" x2="418" y2="178" />
      </g>
      <ellipse cx="410" cy="142" rx="8" ry="6" fill="#ffffff" stroke={INK} strokeWidth="1" />

      {/* Arrival portal */}
      <path d="M 396 286 L 410 260 L 424 286 Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
      <path d="M 402 286 L 410 270 L 418 286 Z" fill="none" stroke={INK} strokeWidth="0.7" opacity="0.6" />

      <ScaleFigure x={378} y={286} />
      <ScaleFigure x={442} y={286} />

      {/* Labels */}
      <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.6">
        <path d="M 434 164 L 488 162" />
        <circle cx="434" cy="164" r="1.6" fill={INK} stroke="none" />
        <path d="M 362 154 L 330 151" />
        <circle cx="362" cy="154" r="1.6" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={472} y={26} size={7} opacity={0.66}>
        LANTERN CROWN
      </DiagramLabel>
      <DiagramLabel x={496} y={165} size={7} opacity={0.66}>
        SKY GARDEN
      </DiagramLabel>
      <DiagramLabel x={322} y={154} anchor="end" size={7} opacity={0.62}>
        FLUTED IVORY WINGS
      </DiagramLabel>
      <DiagramLabel x={672} y={308} anchor="end" size={7} opacity={0.64}>
        REFLECTING POOL
      </DiagramLabel>
    </svg>
  );
}

/** Sky-garden edge detail — fluted edge beam, drainage channel, balustrade and planter. */
export function HighwaterDetail({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 760 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="hw-det-concrete" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.7" opacity="0.5" />
        </pattern>
        <pattern id="hw-det-oak" width="10" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 2.5 H10" stroke={INK} strokeWidth="0.6" opacity="0.45" />
        </pattern>
        <pattern id="hw-det-soil" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.7" fill={INK} opacity="0.4" />
          <circle cx="6.5" cy="6.5" r="0.6" fill={INK} opacity="0.32" />
          <circle cx="4" cy="8" r="0.5" fill={INK} opacity="0.28" />
        </pattern>
      </defs>

      <SheetTitle project="HIGHWATER TOWER" drawing="SKY-GARDEN EDGE — TYPICAL SECTION · 1:20" />

      {/* Planter and planting */}
      <rect x="60" y="178" width="176" height="30" fill="url(#hw-det-soil)" stroke={INK} strokeWidth="1.2" />
      <rect x="236" y="170" width="12" height="38" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
      <g fill="none" stroke={INK}>
        <line x1="150" y1="178" x2="150" y2="128" strokeWidth="1.3" />
        <circle cx="150" cy="112" r="22" strokeWidth="1" />
        <circle cx="131" cy="104" r="13" strokeWidth="0.7" opacity="0.6" />
        <circle cx="169" cy="108" r="13" strokeWidth="0.7" opacity="0.6" />
        <circle cx="150" cy="96" r="10" strokeWidth="0.7" opacity="0.5" />
        <path d="M 106 178 l -4 -12 M 106 178 l 4 -10" strokeWidth="0.9" opacity="0.6" />
        <path d="M 200 178 l -4 -11 M 200 178 l 4 -9" strokeWidth="0.9" opacity="0.6" />
      </g>

      {/* Floor slab and pale oak soffit */}
      <rect x="44" y="208" width="256" height="42" fill="url(#hw-det-concrete)" stroke={INK} strokeWidth="1.7" />
      <rect x="44" y="250" width="256" height="12" fill="url(#hw-det-oak)" stroke={INK} strokeWidth="1.5" />

      {/* Recessed bronze drainage channel */}
      <rect x="248" y="194" width="48" height="16" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.55">
        <line x1="256" y1="194" x2="264" y2="206" />
        <line x1="268" y1="194" x2="276" y2="206" />
        <line x1="280" y1="194" x2="288" y2="206" />
      </g>

      {/* Fluted ivory edge beam */}
      <path
        d="M 296 150 C 322 146 344 150 356 160 L 356 240 C 344 250 322 254 296 250 Z"
        fill="url(#hw-det-concrete)"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 304 158 C 326 155 342 158 350 165"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.35"
      />

      {/* Low-iron glass balustrade in a bronze shoe */}
      <rect x="312" y="140" width="26" height="10" fill="#ffffff" stroke={INK} strokeWidth="1.3" />
      <g fill="none" stroke={INK}>
        <line x1="319" y1="140" x2="319" y2="58" strokeWidth="1.2" />
        <line x1="331" y1="140" x2="331" y2="58" strokeWidth="0.8" />
        <line x1="315" y1="58" x2="335" y2="58" strokeWidth="1.2" />
        <line x1="315" y1="96" x2="335" y2="86" strokeWidth="0.5" opacity="0.25" />
        <line x1="315" y1="120" x2="335" y2="110" strokeWidth="0.5" opacity="0.25" />
      </g>

      {/* Sightline to the sky-garden void */}
      <g fill="none" stroke={BRONZE} strokeWidth="0.9" opacity="0.85">
        <path d="M 470 96 C 430 120 420 190 448 300" strokeDasharray="4 5" />
        <path d="M 440 288 L 449 302 L 458 290" />
      </g>
      <DiagramLabel x={468} y={88} size={7} fill={BRONZE} opacity={0.9}>
        TO SKY GARDEN
      </DiagramLabel>

      {/* 450 mm edge beam dimension */}
      <g stroke={BRONZE} fill="none" opacity="0.95">
        <line x1="284" y1="150" x2="284" y2="250" strokeWidth="0.9" />
        <line x1="278" y1="154" x2="290" y2="146" strokeWidth="0.9" />
        <line x1="278" y1="254" x2="290" y2="246" strokeWidth="0.9" />
        <line x1="286" y1="150" x2="296" y2="150" strokeWidth="0.6" opacity="0.7" />
        <line x1="286" y1="250" x2="296" y2="250" strokeWidth="0.6" opacity="0.7" />
      </g>
      <DiagramLabel x={272} y={200} anchor="middle" rotate={-90} fill={BRONZE} opacity={1}>
        450
      </DiagramLabel>

      {/* Leaders and labels */}
      <g stroke={INK} strokeWidth="0.7" fill="none">
        <path d="M 330 176 L 552 112" />
        <circle cx="330" cy="176" r="1.8" fill={INK} stroke="none" />
        <path d="M 272 198 L 552 166" />
        <circle cx="272" cy="198" r="1.8" fill={INK} stroke="none" />
        <path d="M 330 96 L 552 216" />
        <circle cx="330" cy="96" r="1.8" fill={INK} stroke="none" />
        <path d="M 228 256 L 552 262" />
        <circle cx="228" cy="256" r="1.8" fill={INK} stroke="none" />
        <path d="M 160 188 L 552 312" />
        <circle cx="160" cy="188" r="1.8" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={560} y={116}>
        01 FLUTED IVORY EDGE BEAM
      </DiagramLabel>
      <DiagramLabel x={560} y={170}>
        02 BRONZE DRAINAGE CHANNEL
      </DiagramLabel>
      <DiagramLabel x={560} y={220}>
        03 LOW-IRON GLASS BALUSTRADE
      </DiagramLabel>
      <DiagramLabel x={560} y={266}>
        04 PALE OAK SOFFIT
      </DiagramLabel>
      <DiagramLabel x={560} y={316}>
        05 PLANTER &amp; PLANTING
      </DiagramLabel>
    </svg>
  );
}
