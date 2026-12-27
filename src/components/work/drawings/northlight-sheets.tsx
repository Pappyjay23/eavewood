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

/** Site plan — coastal headland, dunes, the hall footprint and the mirror court. */
export function NorthlightSitePlan({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 960 640"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="nl-site-water" width="14" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q3.5 2 7 4 T14 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.38"
          />
        </pattern>
      </defs>

      <rect x="32" y="22" width="200" height="46" fill="#ffffff" />
      <SheetTitle project="NORTHLIGHT HALL" drawing="SITE PLAN · 1:1000" />

      {/* Atlantic edge */}
      <path
        d="M0 0 H960 V158 C928 172 868 170 800 170 S 656 198 392 188 S 142 174 0 190 Z"
        fill="url(#nl-site-water)"
      />
      <path
        d="M0 190 C142 174 258 206 392 188 S 656 198 800 170 S 928 172 960 158"
        fill="none"
        stroke={INK}
        strokeWidth="1.3"
      />
      <DiagramLabel x={782} y={102} opacity={0.72} size={9}>
        ATLANTIC
      </DiagramLabel>

      {/* Headland contours */}
      <g fill="none" stroke={INK} strokeWidth="0.7" opacity="0.16">
        <path d="M 20 368 C 190 344 330 374 486 356 S 762 372 940 346" />
        <path d="M 20 438 C 210 412 352 444 512 424 S 786 442 940 414" />
        <path d="M 20 508 C 206 482 356 512 508 492 S 780 508 940 480" />
        <path d="M 20 578 C 214 552 350 580 502 562 S 776 578 940 552" />
      </g>

      {/* Dune grass stippling */}
      <g fill="none" stroke={INK} strokeWidth="0.8" opacity="0.34">
        {Array.from({ length: 23 }, (_, i) => {
          const x = 46 + i * 41;
          if (x > 286 && x < 654) return null;
          const y = 220 + ((i * 37) % 64);
          return (
            <g key={i}>
              <path d={`M${x} ${y} l-4 -10 M${x} ${y} l4 -8`} />
              <path d={`M${x + 12} ${y + 16} l-3 -8 M${x + 12} ${y + 16} l4 -7`} />
            </g>
          );
        })}
      </g>
      <DiagramLabel x={704} y={284} opacity={0.62}>
        DUNE GRASS
      </DiagramLabel>

      {/* North light axis */}
      <g stroke={BRONZE} fill="none" opacity="0.85">
        <line x1="480" y1="322" x2="480" y2="228" strokeWidth="0.9" strokeDasharray="4 4" />
        <path d="M476 234 L480 224 L484 234" strokeWidth="1" fill="none" />
      </g>
      <DiagramLabel x={488} y={238} fill={BRONZE} opacity={0.9} size={7}>
        NORTH LIGHT
      </DiagramLabel>

      {/* Roof canopies (projected) */}
      <g fill="none" stroke={INK} strokeWidth="0.8" strokeDasharray="6 5" opacity="0.32">
        <circle cx="392" cy="408" r="84" />
        <circle cx="568" cy="408" r="84" />
      </g>

      {/* Building footprint */}
      <rect
        x="426"
        y="252"
        width="108"
        height="64"
        fill="url(#nl-site-water)"
        stroke={INK}
        strokeWidth="1.2"
      />
      <rect x="456" y="316" width="48" height="28" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <circle cx="392" cy="408" r="64" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <circle cx="568" cy="408" r="64" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <rect x="456" y="344" width="48" height="128" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <g fill="none" stroke={INK} strokeWidth="0.6" opacity="0.35">
        <circle cx="392" cy="408" r="55" />
        <circle cx="568" cy="408" r="55" />
        <line x1="456" y1="372" x2="504" y2="372" />
        <line x1="456" y1="400" x2="504" y2="400" />
        <line x1="456" y1="428" x2="504" y2="428" />
      </g>
      <DiagramLabel x={480} y={288} anchor="middle" size={7.5} opacity={0.72}>
        MIRROR COURT
      </DiagramLabel>

      {/* Approach walk */}
      <path
        d="M 480 642 C 468 588 494 548 480 520 L 480 474"
        fill="none"
        stroke={INK}
        strokeWidth="11"
      />
      <path
        d="M 480 642 C 468 588 494 548 480 520 L 480 474"
        fill="none"
        stroke="#ffffff"
        strokeWidth="8"
      />
      <path d="M 475 482 L 480 471 L 485 482" fill="none" stroke={INK} strokeWidth="1.3" />
      <DiagramLabel x={502} y={566} opacity={0.68}>
        APPROACH WALK
      </DiagramLabel>

      {/* Service lane + cycle store */}
      <path
        d="M 960 570 C 852 566 762 540 704 500 L 666 482"
        fill="none"
        stroke={INK}
        strokeWidth="7"
        opacity="0.8"
      />
      <path
        d="M 960 570 C 852 566 762 540 704 500 L 666 482"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.4"
      />
      <rect x="628" y="468" width="38" height="24" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
      <line x1="628" y1="480" x2="666" y2="480" stroke={INK} strokeWidth="0.6" opacity="0.5" />
      <DiagramLabel x={676} y={502} opacity={0.66}>
        CYCLE STORE
      </DiagramLabel>
      <DiagramLabel x={774} y={556} opacity={0.62}>
        SERVICE LANE
      </DiagramLabel>

      {/* Town edge */}
      <line
        x1="42"
        y1="612"
        x2="302"
        y2="612"
        stroke={INK}
        strokeWidth="0.8"
        strokeDasharray="10 4 2 4"
        opacity="0.35"
      />
      <DiagramLabel x={42} y={630} opacity={0.62}>
        TOWN EDGE
      </DiagramLabel>

      <NorthPoint x={902} y={78} />
      <ScaleBar x={44} y={556} width={200} labels={["0", "25", "50 m"]} />
    </svg>
  );
}

/** Ground floor plan — two round drums, central hall, threshold and mirror court. */
export function NorthlightFloorPlan({ className }: SheetSvgProps) {
  const mullionAngles = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      viewBox="0 0 820 620"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="nl-plan-water" width="12" height="7" patternUnits="userSpaceOnUse">
          <path
            d="M0 3.5 Q3 1.5 6 3.5 T12 3.5"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.4"
          />
        </pattern>
      </defs>

      <SheetTitle project="NORTHLIGHT HALL" drawing="GROUND FLOOR PLAN · 1:500" />

      {/* Projected roof canopies */}
      <g fill="none" stroke={INK} strokeWidth="0.8" strokeDasharray="6 5" opacity="0.3">
        <circle cx="234" cy="340" r="142" />
        <circle cx="586" cy="340" r="142" />
      </g>

      {/* Mirror court */}
      <rect
        x="318"
        y="96"
        width="184"
        height="72"
        fill="url(#nl-plan-water)"
        stroke={INK}
        strokeWidth="1.3"
      />
      <g stroke={INK} strokeWidth="0.7" opacity="0.5">
        <line x1="362" y1="172" x2="458" y2="172" />
        <line x1="362" y1="176" x2="458" y2="176" />
        <line x1="362" y1="180" x2="458" y2="180" />
      </g>
      <DiagramLabel x={410} y={134} anchor="middle" opacity={0.74}>
        MIRROR COURT
      </DiagramLabel>

      {/* Threshold */}
      <line x1="362" y1="180" x2="362" y2="212" stroke={INK} strokeWidth="4" />
      <line x1="458" y1="180" x2="458" y2="212" stroke={INK} strokeWidth="4" />
      <line x1="362" y1="180" x2="458" y2="180" stroke={INK} strokeWidth="1.4" />
      <line x1="362" y1="212" x2="458" y2="212" stroke={INK} strokeWidth="1" opacity="0.5" />
      <DiagramLabel x={410} y={200} anchor="middle" size={7} opacity={0.74}>
        THRESHOLD
      </DiagramLabel>

      {/* West drum — gallery */}
      <circle cx="234" cy="340" r="128" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      <circle cx="234" cy="340" r="123" fill="none" stroke={INK} strokeWidth="0.8" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.6">
        {mullionAngles.map((a) => {
          const rad = (a * Math.PI) / 180;
          const x1 = 234 + Math.cos(rad) * 123;
          const y1 = 340 + Math.sin(rad) * 123;
          const x2 = 234 + Math.cos(rad) * 128;
          const y2 = 340 + Math.sin(rad) * 128;
          return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
      <g fill="none" stroke={INK}>
        <circle cx="234" cy="340" r="104" strokeWidth="0.7" opacity="0.35" />
        <circle cx="234" cy="340" r="88" strokeWidth="0.9" opacity="0.7" />
        <circle
          cx="234"
          cy="340"
          r="70"
          strokeWidth="1"
          strokeDasharray="118 322"
          transform="rotate(116 234 340)"
        />
        <circle cx="234" cy="340" r="18" strokeWidth="0.9" />
        <path d="M 234 322 L 234 358 M 216 340 L 252 340" strokeWidth="0.6" opacity="0.5" />
      </g>

      {/* East drum — reading room */}
      <circle cx="586" cy="340" r="128" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      <circle cx="586" cy="340" r="123" fill="none" stroke={INK} strokeWidth="0.8" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.6">
        {mullionAngles.map((a) => {
          const rad = (a * Math.PI) / 180;
          const x1 = 586 + Math.cos(rad) * 123;
          const y1 = 340 + Math.sin(rad) * 123;
          const x2 = 586 + Math.cos(rad) * 128;
          const y2 = 340 + Math.sin(rad) * 128;
          return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
      <g fill="none" stroke={INK}>
        <circle cx="586" cy="340" r="104" strokeWidth="0.7" opacity="0.35" />
        <circle cx="586" cy="340" r="88" strokeWidth="0.9" opacity="0.7" />
        <circle cx="586" cy="340" r="64" strokeWidth="0.9" strokeDasharray="150 252" transform="rotate(40 586 340)" />
        <circle cx="586" cy="340" r="42" strokeWidth="0.9" strokeDasharray="100 164" transform="rotate(130 586 340)" />
        <g strokeWidth="0.7" opacity="0.45">
          {Array.from({ length: 8 }, (_, i) => {
            const rad = ((i * 45 + 22) * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={586 + Math.cos(rad) * 66}
                y1={340 + Math.sin(rad) * 66}
                x2={586 + Math.cos(rad) * 100}
                y2={340 + Math.sin(rad) * 100}
              />
            );
          })}
        </g>
      </g>

      {/* Central hall */}
      <line x1="362" y1="212" x2="362" y2="448" stroke={INK} strokeWidth="4" />
      <line x1="458" y1="212" x2="458" y2="448" stroke={INK} strokeWidth="4" />
      <line x1="362" y1="448" x2="458" y2="448" stroke={INK} strokeWidth="1.2" opacity="0.6" />
      <g fill={INK}>
        {[244, 296, 348, 400].map((y) => (
          <g key={y}>
            <circle cx="374" cy={y} r="2" />
            <circle cx="446" cy={y} r="2" />
          </g>
        ))}
      </g>
      <line x1="410" y1="212" x2="410" y2="448" stroke={INK} strokeWidth="0.6" strokeDasharray="8 8" opacity="0.25" />
      <DiagramLabel x={410} y={316} anchor="middle" opacity={0.72}>
        HALL
      </DiagramLabel>

      {/* Room names */}
      <DiagramLabel x={234} y={344} anchor="middle" opacity={0.72}>
        GALLERY
      </DiagramLabel>
      <DiagramLabel x={586} y={344} anchor="middle" opacity={0.72}>
        READING ROOM
      </DiagramLabel>

      {/* Entrance */}
      <path d="M 410 502 L 410 456" fill="none" stroke={INK} strokeWidth="1.3" />
      <path d="M 405 464 L 410 454 L 415 464" fill="none" stroke={INK} strokeWidth="1.3" />
      <DiagramLabel x={422} y={478} opacity={0.68}>
        ENTRY
      </DiagramLabel>

      {/* Section line A–A */}
      <g stroke={BRONZE} fill="none">
        <line x1="72" y1="340" x2="748" y2="340" strokeWidth="1" strokeDasharray="10 4 2 4" />
        <line x1="72" y1="333" x2="72" y2="347" strokeWidth="1.1" />
        <line x1="748" y1="333" x2="748" y2="347" strokeWidth="1.1" />
      </g>
      <DiagramLabel x={58} y={343} fill={BRONZE} opacity={1} size={9}>
        A
      </DiagramLabel>
      <DiagramLabel x={758} y={343} fill={BRONZE} opacity={1} size={9}>
        A
      </DiagramLabel>

      {/* Dimensions */}
      <g stroke={INK} strokeWidth="0.7" opacity="0.62">
        <line x1="106" y1="468" x2="106" y2="578" />
        <line x1="362" y1="468" x2="362" y2="548" />
        <line x1="458" y1="468" x2="458" y2="548" />
        <line x1="714" y1="468" x2="714" y2="578" />
        <line x1="106" y1="540" x2="714" y2="540" />
        <line x1="106" y1="572" x2="714" y2="572" />
        <line x1="106" y1="212" x2="78" y2="212" />
        <line x1="106" y1="468" x2="78" y2="468" />
        <line x1="84" y1="212" x2="84" y2="468" />
      </g>
      <g stroke={INK} strokeWidth="0.8" opacity="0.76" fill="none">
        {[362, 458].map((x) => (
          <g key={x}>
            <line x1={x - 4} y1="544" x2={x + 4} y2="536" />
            <line x1={x - 4} y1="576" x2={x + 4} y2="568" />
          </g>
        ))}
        {[106, 714].map((x) => (
          <g key={x}>
            <line x1={x - 4} y1="544" x2={x + 4} y2="536" />
            <line x1={x - 4} y1="576" x2={x + 4} y2="568" />
            <line x1={x - 4} y1="216" x2={x + 4} y2="208" />
            <line x1={x - 4} y1="472" x2={x + 4} y2="464" />
          </g>
        ))}
      </g>
      <DiagramLabel x={234} y={534} anchor="middle" size={7.5} opacity={0.78}>
        32 000
      </DiagramLabel>
      <DiagramLabel x={410} y={534} anchor="middle" size={7.5} opacity={0.78}>
        12 000
      </DiagramLabel>
      <DiagramLabel x={586} y={534} anchor="middle" size={7.5} opacity={0.78}>
        32 000
      </DiagramLabel>
      <DiagramLabel x={410} y={566} anchor="middle" size={7.5} opacity={0.78}>
        76 000
      </DiagramLabel>
      <DiagramLabel x={72} y={340} anchor="middle" rotate={-90} size={7.5} opacity={0.78}>
        32 000
      </DiagramLabel>

      <NorthPoint x={774} y={76} />
      <ScaleBar x={48} y={592} width={160} labels={["0", "10", "20 m"]} />
    </svg>
  );
}

/** Long section A–A — both drums, the hall and the sweeping concrete wings. */
export function NorthlightSection({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="nl-sec-concrete" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        </pattern>
      </defs>

      <SheetTitle project="NORTHLIGHT HALL" drawing="LONG SECTION A–A · 1:500" />

      {/* Ground and earth */}
      <line x1="44" y1="352" x2="776" y2="352" stroke={INK} strokeWidth="2" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.25">
        {Array.from({ length: 52 }, (_, i) => {
          const x = 54 + i * 14;
          return <line key={i} x1={x} y1="356" x2={x - 10} y2="376" />;
        })}
      </g>

      {/* Drum glazing */}
      <g fill="none">
        <path d="M 106 222 H 362 V 352 H 106 Z" stroke={INK} strokeWidth="1.3" />
        <path d="M 458 222 H 714 V 352 H 458 Z" stroke={INK} strokeWidth="1.3" />
        <g stroke={INK} strokeWidth="0.65" opacity="0.5">
          {Array.from({ length: 14 }, (_, i) => {
            const x = 124 + i * 17;
            return <line key={`w${i}`} x1={x} y1="222" x2={x} y2="352" />;
          })}
          {Array.from({ length: 14 }, (_, i) => {
            const x = 476 + i * 17;
            return <line key={`e${i}`} x1={x} y1="222" x2={x} y2="352" />;
          })}
        </g>
        <line x1="106" y1="301" x2="362" y2="301" stroke={INK} strokeWidth="4" />
        <line x1="458" y1="301" x2="714" y2="301" stroke={INK} strokeWidth="4" />
        <line x1="106" y1="222" x2="362" y2="222" stroke={INK} strokeWidth="2" />
        <line x1="458" y1="222" x2="714" y2="222" stroke={INK} strokeWidth="2" />
      </g>

      {/* Slender columns carrying the wings */}
      <g stroke={INK} strokeWidth="1.1" opacity="0.75">
        <line x1="176" y1="301" x2="176" y2="222" />
        <line x1="244" y1="301" x2="244" y2="211" />
        <line x1="318" y1="301" x2="318" y2="201" />
        <line x1="502" y1="301" x2="502" y2="201" />
        <line x1="576" y1="301" x2="576" y2="211" />
        <line x1="644" y1="301" x2="644" y2="222" />
      </g>

      {/* Central hall */}
      <g fill="none" stroke={INK}>
        <line x1="362" y1="286" x2="362" y2="352" strokeWidth="2.2" />
        <line x1="458" y1="286" x2="458" y2="352" strokeWidth="2.2" />
        <line x1="362" y1="286" x2="458" y2="286" strokeWidth="1.4" />
        <line x1="410" y1="286" x2="410" y2="352" strokeWidth="0.8" opacity="0.55" />
        <line x1="386" y1="286" x2="386" y2="352" strokeWidth="0.6" opacity="0.45" />
        <line x1="434" y1="286" x2="434" y2="352" strokeWidth="0.6" opacity="0.45" />
        <line x1="362" y1="301" x2="390" y2="301" strokeWidth="3.4" />
        <line x1="430" y1="301" x2="458" y2="301" strokeWidth="3.4" />
      </g>

      {/* Twin concrete wings — mirrored */}
      <g>
        <path
          d="M 410 236 C 372 200 314 180 252 180 C 196 180 152 200 112 232 L 122 246 C 158 218 202 200 252 200 C 306 200 358 220 392 250 L 406 264 Z"
          fill="url(#nl-sec-concrete)"
          stroke={INK}
          strokeWidth="1.7"
        />
        <path
          d="M 398 248 C 362 216 308 196 254 196 C 202 196 160 214 128 238"
          fill="none"
          stroke={INK}
          strokeWidth="0.6"
          opacity="0.4"
        />
        <g transform="translate(820 0) scale(-1 1)">
          <path
            d="M 410 236 C 372 200 314 180 252 180 C 196 180 152 200 112 232 L 122 246 C 158 218 202 200 252 200 C 306 200 358 220 392 250 L 406 264 Z"
            fill="url(#nl-sec-concrete)"
            stroke={INK}
            strokeWidth="1.7"
          />
          <path
            d="M 398 248 C 362 216 308 196 254 196 C 202 196 160 214 128 238"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.4"
          />
        </g>
        <path
          d="M 392 238 L 428 238 L 434 286 L 386 286 Z"
          fill="url(#nl-sec-concrete)"
          stroke={INK}
          strokeWidth="1.7"
        />
      </g>

      {/* Labels */}
      <DiagramLabel x={234} y={324} anchor="middle" opacity={0.72}>
        GALLERY
      </DiagramLabel>
      <DiagramLabel x={586} y={324} anchor="middle" opacity={0.72}>
        READING ROOM
      </DiagramLabel>
      <DiagramLabel x={410} y={334} anchor="middle" opacity={0.72}>
        HALL
      </DiagramLabel>
      <DiagramLabel x={188} y={276} anchor="middle" opacity={0.52} size={7}>
        UPPER GALLERY
      </DiagramLabel>

      {/* Scale figures */}
      <ScaleFigure x={390} y={352} />
      <ScaleFigure x={426} y={352} />
      <ScaleFigure x={288} y={301} />

      {/* Level markers */}
      <g>
        <line x1="68" y1="352" x2="98" y2="352" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="68" y1="301" x2="98" y2="301" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="68" y1="196" x2="98" y2="196" stroke={INK} strokeWidth="0.7" opacity="0.55" />
      </g>
      <DiagramLabel x={62} y={355} anchor="end" size={7} opacity={0.68}>
        ±0.00
      </DiagramLabel>
      <DiagramLabel x={62} y={304} anchor="end" size={7} opacity={0.68}>
        +6.40
      </DiagramLabel>
      <DiagramLabel x={62} y={199} anchor="end" size={7} fill={BRONZE} opacity={0.95}>
        +19.80
      </DiagramLabel>

      {/* Overall dimension */}
      <g stroke={INK} strokeWidth="0.7" opacity="0.62">
        <line x1="106" y1="398" x2="714" y2="398" />
        <line x1="106" y1="392" x2="106" y2="404" />
        <line x1="714" y1="392" x2="714" y2="404" />
      </g>
      <DiagramLabel x={410} y={394} anchor="middle" size={7.5} opacity={0.78}>
        76 000
      </DiagramLabel>
      <ScaleBar x={48} y={420} width={160} labels={["0", "10", "20 m"]} />
    </svg>
  );
}

/** North elevation — twin wings over the glass drums and mirror pool. */
export function NorthlightElevation({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 820 340"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="nl-elev-water" width="16" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q4 2 8 4 T16 4"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.34"
          />
        </pattern>
      </defs>

      <SheetTitle project="NORTHLIGHT HALL" drawing="NORTH ELEVATION · 1:500" />

      {/* Mirror pool */}
      <rect x="52" y="252" width="716" height="52" fill="url(#nl-elev-water)" />
      <line x1="52" y1="252" x2="768" y2="252" stroke={INK} strokeWidth="2" />
      <line x1="52" y1="304" x2="768" y2="304" stroke={INK} strokeWidth="1" opacity="0.6" />
      <g stroke={INK} strokeWidth="0.7" opacity="0.2">
        {[132, 178, 232, 286, 334, 378, 422, 468, 540, 590, 646, 696].map((x) => (
          <line key={x} x1={x} y1="258" x2={x} y2="296" strokeDasharray="4 6" />
        ))}
      </g>

      {/* Glass drums */}
      <g fill="none">
        <rect x="106" y="117" width="256" height="135" stroke={INK} strokeWidth="1.3" />
        <rect x="458" y="117" width="256" height="135" stroke={INK} strokeWidth="1.3" />
        <g stroke={INK} strokeWidth="0.65" opacity="0.5">
          {Array.from({ length: 14 }, (_, i) => {
            const x = 124 + i * 17;
            return <line key={`w${i}`} x1={x} y1="117" x2={x} y2="252" />;
          })}
          {Array.from({ length: 14 }, (_, i) => {
            const x = 476 + i * 17;
            return <line key={`e${i}`} x1={x} y1="117" x2={x} y2="252" />;
          })}
        </g>
        <line x1="106" y1="184" x2="362" y2="184" stroke={INK} strokeWidth="0.8" opacity="0.6" />
        <line x1="458" y1="184" x2="714" y2="184" stroke={INK} strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* Central hall and concrete portal */}
      <g fill="none">
        <rect x="362" y="150" width="96" height="102" stroke={INK} strokeWidth="1.1" />
        <line x1="386" y1="150" x2="386" y2="252" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="434" y1="150" x2="434" y2="252" stroke={INK} strokeWidth="0.7" opacity="0.55" />
        <line x1="410" y1="150" x2="410" y2="252" stroke={INK} strokeWidth="0.7" opacity="0.55" />
      </g>
      <path
        d="M 356 128 H 464 V 150 H 464 V 252 H 450 V 150 H 370 V 252 H 356 V 150 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.6"
      />
      <g stroke={INK} strokeWidth="0.6" opacity="0.35">
        <line x1="382" y1="128" x2="382" y2="150" />
        <line x1="410" y1="128" x2="410" y2="150" />
        <line x1="438" y1="128" x2="438" y2="150" />
      </g>

      {/* Twin wings */}
      <g>
        <path
          d="M 410 132 C 378 104 326 84 262 82 C 202 80 152 98 104 134 L 118 148 C 160 118 204 102 260 102 C 320 102 368 118 396 146 L 408 154 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M 392 128 C 360 108 320 96 260 96 C 208 94 168 110 130 134"
          fill="none"
          stroke={INK}
          strokeWidth="0.7"
          opacity="0.38"
        />
        <g transform="translate(820 0) scale(-1 1)">
          <path
            d="M 410 132 C 378 104 326 84 262 82 C 202 80 152 98 104 134 L 118 148 C 160 118 204 102 260 102 C 320 102 368 118 396 146 L 408 154 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="2"
          />
          <path
            d="M 392 128 C 360 108 320 96 260 96 C 208 94 168 110 130 134"
            fill="none"
            stroke={INK}
            strokeWidth="0.7"
            opacity="0.38"
          />
        </g>
        <line x1="396" y1="128" x2="424" y2="128" stroke={INK} strokeWidth="1.6" />
      </g>

      <ScaleFigure x={384} y={252} />
      <ScaleFigure x={430} y={252} />
    </svg>
  );
}

/** Wing edge section detail — concrete shell, shadow gap, bronze bead and glass. */
export function NorthlightDetail({ className }: SheetSvgProps) {
  return (
    <svg
      viewBox="0 0 760 460"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="nl-detail-hatch" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.7" opacity="0.5" />
        </pattern>
      </defs>

      <SheetTitle project="NORTHLIGHT HALL" drawing="WING EDGE — TYPICAL SECTION · 1:20" />

      {/* Concrete shell */}
      <path
        d="M 44 170 C 200 136 380 118 552 132 L 552 110 L 584 110 L 584 164 C 560 178 530 182 504 180 C 360 164 200 174 44 208 Z"
        fill="url(#nl-detail-hatch)"
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M 58 178 C 210 146 380 128 540 142"
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        opacity="0.35"
      />

      {/* Shadow gap + bronze bead */}
      <rect x="468" y="188" width="32" height="12" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
      <line x1="472" y1="194" x2="496" y2="194" stroke={INK} strokeWidth="0.7" opacity="0.6" />
      <line x1="486" y1="188" x2="486" y2="200" stroke={INK} strokeWidth="0.7" opacity="0.6" />

      {/* Low-iron glass */}
      <g fill="none" stroke={INK}>
        <line x1="478" y1="200" x2="478" y2="408" strokeWidth="1.2" />
        <line x1="486" y1="200" x2="486" y2="408" strokeWidth="0.8" />
        <line x1="496" y1="200" x2="496" y2="408" strokeWidth="1.2" />
        <line x1="468" y1="216" x2="506" y2="200" strokeWidth="0.5" opacity="0.25" />
        <line x1="468" y1="292" x2="506" y2="276" strokeWidth="0.5" opacity="0.25" />
        <line x1="468" y1="368" x2="506" y2="352" strokeWidth="0.5" opacity="0.25" />
      </g>
      <path
        d="M 456 408 l 8 -5 l 8 5 l 8 -5 l 8 5 l 8 -5 l 8 5 l 8 -5 l 8 5 l 8 -5 l 8 5"
        fill="none"
        stroke={INK}
        strokeWidth="1.1"
      />

      {/* 380 dimension */}
      <g stroke={BRONZE} fill="none" opacity="0.95">
        <line x1="24" y1="170" x2="24" y2="208" strokeWidth="0.9" />
        <line x1="18" y1="174" x2="30" y2="166" strokeWidth="0.9" />
        <line x1="18" y1="212" x2="30" y2="204" strokeWidth="0.9" />
        <line x1="26" y1="170" x2="46" y2="170" strokeWidth="0.6" opacity="0.7" />
        <line x1="26" y1="208" x2="46" y2="208" strokeWidth="0.6" opacity="0.7" />
      </g>
      <DiagramLabel x={13} y={189} anchor="middle" rotate={-90} fill={BRONZE} opacity={1}>
        380
      </DiagramLabel>

      {/* Leader annotations */}
      <g stroke={INK} strokeWidth="0.7" fill="none">
        <path d="M 300 145 L 584 108" />
        <circle cx="300" cy="145" r="1.8" fill={INK} stroke="none" />
        <path d="M 504 184 L 584 164" />
        <circle cx="504" cy="184" r="1.8" fill={INK} stroke="none" />
        <path d="M 502 194 L 584 224" />
        <circle cx="502" cy="194" r="1.8" fill={INK} stroke="none" />
        <path d="M 500 304 L 584 304" />
        <circle cx="500" cy="304" r="1.8" fill={INK} stroke="none" />
      </g>
      <DiagramLabel x={592} y={112}>
        01 BOARD-FORMED CONCRETE
      </DiagramLabel>
      <DiagramLabel x={592} y={168}>
        04 SHADOW GAP · 30 mm
      </DiagramLabel>
      <DiagramLabel x={592} y={229}>
        02 BRONZE-ANODISED BEAD
      </DiagramLabel>
      <DiagramLabel x={592} y={308}>
        03 LOW-IRON GLASS
      </DiagramLabel>
    </svg>
  );
}
