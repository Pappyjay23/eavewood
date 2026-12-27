import {
  DRAWING_BRONZE as BRONZE,
  DRAWING_FONT as FONT,
  DRAWING_INK as INK,
  DiagramLabel,
  SheetTitle,
} from "./primitives";

type SheetSvgProps = { className?: string };

/**
 * Four concept diagrams for Highwater Tower — one drawing per move:
 * 01 two fluted wings, 02 a sky garden held open, 03 a lantern crown,
 * 04 a harbour plinth.
 */
export function HighwaterMoveDiagram({
  index,
  className,
}: {
  index: number;
  className?: string;
}) {
  if (index === 0) {
    return (
      <svg
        viewBox="0 0 280 210"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        {/* Two fluted wings */}
        <g fill="none">
          <line x1="22" y1="178" x2="258" y2="178" stroke={INK} strokeWidth="1.5" />
          {/* Central glazed shaft */}
          <rect x="112" y="34" width="56" height="144" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
          <g stroke={INK} strokeWidth="0.6" opacity="0.3">
            {Array.from({ length: 15 }, (_, i) => {
              const y = 46 + i * 9;
              return <line key={i} x1="116" y1={y} x2="164" y2={y} />;
            })}
          </g>
          <g stroke={INK} strokeWidth="0.6" opacity="0.45">
            <line x1="131" y1="34" x2="131" y2="178" />
            <line x1="149" y1="34" x2="149" y2="178" />
          </g>
          {/* Left wing */}
          <path
            d="M 62 178 C 76 146 94 122 96 98 C 98 72 84 54 86 34 L 106 34 C 102 56 116 74 114 98 C 112 124 100 148 90 178 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.8"
          />
          <g stroke={INK} strokeWidth="0.8" opacity="0.55">
            <path d="M 70 178 C 83 147 100 123 101 98 C 103 73 90 55 92 34" />
            <path d="M 80 178 C 91 147 106 123 107 98 C 109 73 96 55 99 34" />
          </g>
          {/* Right wing — mirrored */}
          <g transform="translate(280 0) scale(-1 1)">
            <path
              d="M 62 178 C 76 146 94 122 96 98 C 98 72 84 54 86 34 L 106 34 C 102 56 116 74 114 98 C 112 124 100 148 90 178 Z"
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1.8"
            />
            <g stroke={INK} strokeWidth="0.8" opacity="0.55">
              <path d="M 70 178 C 83 147 100 123 101 98 C 103 73 90 55 92 34" />
              <path d="M 80 178 C 91 147 106 123 107 98 C 109 73 96 55 99 34" />
            </g>
          </g>
          {/* Sky garden */}
          <ellipse cx="140" cy="96" rx="17" ry="24" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
          <g stroke={INK} strokeWidth="0.7" opacity="0.6">
            <path d="M 127 99 Q 140 105 153 99" />
            <path d="M 130 108 Q 140 113 150 108" />
          </g>
          <circle cx="136" cy="92" r="2.2" fill={INK} stroke="none" opacity="0.7" />
          <circle cx="145" cy="101" r="2" fill={INK} stroke="none" opacity="0.6" />
          {/* Crown arc */}
          <path d="M 86 34 C 104 22 176 22 194 34" stroke={INK} strokeWidth="1.4" />
        </g>
        <g fill="none" stroke={BRONZE} strokeWidth="0.9" opacity="0.8">
          <line x1="140" y1="14" x2="140" y2="184" strokeDasharray="3 5" />
        </g>
        <circle cx="140" cy="178" r="2.6" fill={BRONZE} />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg
        viewBox="0 0 280 210"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        {/* A sky garden held open */}
        <g fill="none">
          <path
            d="M 92 186 C 102 154 106 130 106 104 C 106 76 112 48 114 24"
            stroke={INK}
            strokeWidth="1"
            opacity="0.35"
            strokeDasharray="4 5"
          />
          <path
            d="M 188 186 C 178 154 174 130 174 104 C 174 76 168 48 166 24"
            stroke={INK}
            strokeWidth="1"
            opacity="0.35"
            strokeDasharray="4 5"
          />
          <ellipse cx="140" cy="104" rx="44" ry="60" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <ellipse cx="140" cy="104" rx="35" ry="49" stroke={INK} strokeWidth="0.7" opacity="0.4" />
          {/* Oculus to the sky */}
          <ellipse cx="140" cy="66" rx="13" ry="9" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
          <ellipse cx="140" cy="66" rx="7.5" ry="4.5" stroke={INK} strokeWidth="0.7" opacity="0.5" />
          {/* Planted terraces */}
          <g stroke={INK} strokeWidth="1.1">
            <path d="M 103 112 Q 140 126 177 112" />
            <path d="M 104 128 Q 140 142 176 128" />
            <path d="M 110 144 Q 140 156 170 144" />
          </g>
          {/* Trees */}
          <g stroke={INK} strokeWidth="0.9">
            <line x1="122" y1="116" x2="122" y2="108" />
            <circle cx="122" cy="104" r="4.2" fill="#ffffff" />
            <circle cx="127" cy="107" r="2.4" fill="#ffffff" opacity="0.8" />
            <line x1="158" y1="128" x2="158" y2="119" />
            <circle cx="158" cy="115" r="4.2" fill="#ffffff" />
            <circle cx="153" cy="118" r="2.4" fill="#ffffff" opacity="0.8" />
            <line x1="134" y1="140" x2="134" y2="132" />
            <circle cx="134" cy="128" r="4" fill="#ffffff" />
            <line x1="150" y1="151" x2="150" y2="143" />
            <circle cx="150" cy="139" r="3.8" fill="#ffffff" />
          </g>
        </g>
        <g fill="none" stroke={BRONZE} strokeWidth="1" opacity="0.9">
          <line x1="140" y1="10" x2="140" y2="48" strokeDasharray="3 4" />
          <path d="M 135 42 L 140 52 L 145 42" />
          <line x1="140" y1="200" x2="140" y2="172" />
          <path d="M 135 180 L 140 170 L 145 180" />
        </g>
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg
        viewBox="0 0 280 210"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        {/* A lantern crown */}
        <defs>
          <clipPath id="hw-mv-crown">
            <path d="M 92 122 C 92 74 112 42 140 40 C 168 42 188 74 188 122 A 48 14 0 0 1 92 122 Z" />
          </clipPath>
        </defs>
        <g fill="none">
          {/* Shaft below */}
          <rect
            x="114"
            y="112"
            width="52"
            height="74"
            stroke={INK}
            strokeWidth="0.9"
            opacity="0.35"
            strokeDasharray="4 5"
          />
          {/* Lantern dome */}
          <path
            d="M 92 122 C 92 74 112 42 140 40 C 168 42 188 74 188 122 A 48 14 0 0 1 92 122 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.6"
          />
          <g clipPath="url(#hw-mv-crown)" stroke={INK} strokeWidth="0.8" opacity="0.55">
            {Array.from({ length: 13 }, (_, i) => {
              const x = 84 + i * 10;
              return (
                <g key={i}>
                  <line x1={x} y1="34" x2={x + 64} y2="142" />
                  <line x1={x + 64} y1="34" x2={x} y2="142" />
                </g>
              );
            })}
            <path d="M 92 82 Q 140 94 188 82" opacity="0.6" />
            <path d="M 92 104 Q 140 116 188 104" opacity="0.6" />
          </g>
          <path
            d="M 92 122 C 92 74 112 42 140 40 C 168 42 188 74 188 122 A 48 14 0 0 1 92 122 Z"
            stroke={INK}
            strokeWidth="1.6"
          />
          {/* Wing tips flaring around the crown */}
          <path
            d="M 58 190 L 58 132 C 58 102 72 80 94 64 L 110 76 C 94 88 84 106 84 132 L 84 190 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.7"
          />
          <g stroke={INK} strokeWidth="0.8" opacity="0.55">
            <path d="M 66 190 L 66 132 C 66 106 78 86 98 70" />
            <path d="M 75 190 L 75 132 C 75 104 85 88 104 73" />
          </g>
          <g transform="translate(280 0) scale(-1 1)">
            <path
              d="M 58 190 L 58 132 C 58 102 72 80 94 64 L 110 76 C 94 88 84 106 84 132 L 84 190 Z"
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1.7"
            />
            <g stroke={INK} strokeWidth="0.8" opacity="0.55">
              <path d="M 66 190 L 66 132 C 66 106 78 86 98 70" />
              <path d="M 75 190 L 75 132 C 75 104 85 88 104 73" />
            </g>
          </g>
        </g>
        <g fill="none" stroke={BRONZE} strokeWidth="0.9" opacity="0.8">
          <line x1="140" y1="16" x2="140" y2="196" strokeDasharray="3 5" />
        </g>
        <circle cx="140" cy="28" r="3" fill={BRONZE} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 210"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* A harbour plinth */}
      <g fill="none">
        <line x1="20" y1="150" x2="260" y2="150" stroke={INK} strokeWidth="1.5" />
        {/* Central glazed shaft */}
        <rect x="110" y="54" width="60" height="96" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
        <g stroke={INK} strokeWidth="0.6" opacity="0.3">
          {Array.from({ length: 10 }, (_, i) => {
            const y = 64 + i * 9;
            return <line key={i} x1="114" y1={y} x2="166" y2={y} />;
          })}
        </g>
        <g stroke={INK} strokeWidth="0.6" opacity="0.45">
          <line x1="130" y1="54" x2="130" y2="150" />
          <line x1="150" y1="54" x2="150" y2="150" />
        </g>
        {/* Left wing flaring to the quay */}
        <path
          d="M 46 150 C 62 122 86 104 92 88 C 98 72 92 64 90 50 L 106 50 C 106 64 116 74 114 90 C 112 110 94 126 82 150 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1.8"
        />
        <g stroke={INK} strokeWidth="0.8" opacity="0.55">
          <path d="M 55 150 C 69 124 92 106 98 89 C 103 74 97 65 95 50" />
          <path d="M 65 150 C 77 125 99 107 104 90 C 108 75 102 65 100 50" />
          <path d="M 74 150 C 84 126 104 108 109 90 C 113 75 106 65 104 50" />
        </g>
        <g transform="translate(280 0) scale(-1 1)">
          <path
            d="M 46 150 C 62 122 86 104 92 88 C 98 72 92 64 90 50 L 106 50 C 106 64 116 74 114 90 C 112 110 94 126 82 150 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.8"
          />
          <g stroke={INK} strokeWidth="0.8" opacity="0.55">
            <path d="M 55 150 C 69 124 92 106 98 89 C 103 74 97 65 95 50" />
            <path d="M 65 150 C 77 125 99 107 104 90 C 108 75 102 65 100 50" />
            <path d="M 74 150 C 84 126 104 108 109 90 C 113 75 106 65 104 50" />
          </g>
        </g>
        {/* Arrival portal */}
        <path d="M 116 150 L 140 116 L 164 150 Z" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
        <path d="M 124 150 L 140 126 L 156 150 Z" stroke={INK} strokeWidth="0.8" opacity="0.55" />
        {/* Reflecting pool */}
        <rect x="70" y="160" width="140" height="22" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
        <path
          d="M 78 168 Q 88 164 98 168 T 118 168 T 138 168 T 158 168 T 178 168 T 198 168"
          stroke={INK}
          strokeWidth="0.7"
          opacity="0.5"
        />
        <path
          d="M 86 176 Q 96 172 106 176 T 126 176 T 146 176 T 166 176 T 186 176"
          stroke={INK}
          strokeWidth="0.7"
          opacity="0.35"
        />
      </g>
      <g fill="none" stroke={BRONZE} strokeWidth="1" opacity="0.9">
        <line x1="140" y1="194" x2="140" y2="158" />
        <path d="M 135 166 L 140 156 L 145 166" />
      </g>
      <circle cx="140" cy="136" r="2.8" fill={BRONZE} />
    </svg>
  );
}

/**
 * Exploded axonometric — four layers: lantern crown, sky garden, fluted
 * wings around the glazed shaft, and the harbour plinth with reflecting pool.
 */
export function HighwaterExploded({ className }: SheetSvgProps = {}) {
  return (
    <svg
      viewBox="0 0 760 700"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="hw-ex-water" width="12" height="7" patternUnits="userSpaceOnUse">
          <path
            d="M0 3.5 Q3 1.5 6 3.5 T12 3.5"
            fill="none"
            stroke={INK}
            strokeWidth="0.55"
            opacity="0.38"
          />
        </pattern>
        <pattern id="hw-ex-concrete" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.6" opacity="0.4" />
        </pattern>
        <clipPath id="hw-ex-crown">
          <path d="M 310 176 C 310 122 338 92 380 90 C 422 92 450 122 450 176 A 70 18 0 0 1 310 176 Z" />
        </clipPath>
      </defs>

      <SheetTitle project="HIGHWATER TOWER" drawing="EXPLODED AXONOMETRIC · NOT TO SCALE" />

      {/* Assembly guides */}
      <g stroke={INK} strokeWidth="0.7" strokeDasharray="3 6" opacity="0.26">
        <line x1="212" y1="176" x2="212" y2="606" />
        <line x1="380" y1="84" x2="380" y2="660" />
        <line x1="548" y1="176" x2="548" y2="606" />
      </g>

      {/* 01 — Lantern crown */}
      <g>
        <path
          d="M 310 176 C 310 122 338 92 380 90 C 422 92 450 122 450 176 A 70 18 0 0 1 310 176 Z"
          fill="url(#hw-ex-concrete)"
          stroke={INK}
          strokeWidth="1.7"
        />
        <g clipPath="url(#hw-ex-crown)" stroke={INK} strokeWidth="0.8" opacity="0.55">
          {Array.from({ length: 14 }, (_, i) => {
            const x = 298 + i * 13;
            return (
              <g key={i}>
                <line x1={x} y1="82" x2={x + 74} y2="200" />
                <line x1={x + 74} y1="82" x2={x} y2="200" />
              </g>
            );
          })}
          <path d="M 310 130 Q 380 142 450 130" opacity="0.6" />
          <path d="M 310 156 Q 380 168 450 156" opacity="0.6" />
        </g>
        <path
          d="M 310 176 C 310 122 338 92 380 90 C 422 92 450 122 450 176 A 70 18 0 0 1 310 176 Z"
          fill="none"
          stroke={INK}
          strokeWidth="1.7"
        />
        <ellipse cx="380" cy="176" rx="70" ry="18" fill="none" stroke={INK} strokeWidth="1" opacity="0.6" />
      </g>

      {/* 02 — Sky garden */}
      <g>
        <ellipse cx="380" cy="296" rx="78" ry="34" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="380" cy="296" rx="48" ry="19" fill="none" stroke={INK} strokeWidth="1.1" opacity="0.75" />
        <g fill="none" stroke={INK} strokeWidth="0.8" opacity="0.55">
          <path d="M 322 302 Q 380 318 438 302" />
          <path d="M 340 282 Q 380 294 420 282" />
        </g>
        {/* Sky-garden trees */}
        <g fill="none" stroke={INK} strokeWidth="1">
          <circle cx="350" cy="284" r="7" fill="#ffffff" opacity="0.9" />
          <circle cx="343" cy="280" r="4" opacity="0.6" />
          <line x1="350" y1="291" x2="350" y2="298" strokeWidth="1.2" />
          <circle cx="404" cy="300" r="7" fill="#ffffff" opacity="0.9" />
          <circle cx="411" cy="296" r="4" opacity="0.6" />
          <line x1="404" y1="307" x2="404" y2="313" strokeWidth="1.2" />
          <circle cx="418" cy="284" r="5" fill="#ffffff" opacity="0.8" />
          <line x1="418" y1="289" x2="418" y2="295" strokeWidth="1.1" />
          <circle cx="358" cy="308" r="4.6" fill="#ffffff" opacity="0.8" />
          <line x1="358" y1="312.6" x2="358" y2="318" strokeWidth="1.1" />
        </g>
      </g>

      {/* 03 — Fluted wings and glazed shaft */}
      <g fill="none">
        <rect
          x="338"
          y="384"
          width="84"
          height="146"
          stroke={INK}
          strokeWidth="1"
          opacity="0.4"
          strokeDasharray="5 5"
        />
        <g stroke={INK} strokeWidth="0.6" opacity="0.22">
          {Array.from({ length: 13 }, (_, i) => {
            const y = 396 + i * 10;
            return <line key={i} x1="340" y1={y} x2="420" y2={y} />;
          })}
          <line x1="366" y1="384" x2="366" y2="530" opacity="1" />
          <line x1="394" y1="384" x2="394" y2="530" opacity="1" />
        </g>
        <g>
          <path
            d="M 252 530 C 282 482 306 446 306 414 C 306 398 310 390 314 382 L 344 382 C 340 390 338 398 338 414 C 338 448 318 486 292 530 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.7"
          />
          <g stroke={INK} strokeWidth="0.8" opacity="0.55">
            <path d="M 262 530 C 291 483 314 447 314 414 C 314 398 318 390 322 382" />
            <path d="M 272 530 C 300 484 322 447 322 414 C 322 398 326 390 330 382" />
            <path d="M 282 530 C 309 485 330 447 330 414 C 330 398 334 390 338 382" />
          </g>
        </g>
        <g transform="translate(760 0) scale(-1 1)">
          <path
            d="M 252 530 C 282 482 306 446 306 414 C 306 398 310 390 314 382 L 344 382 C 340 390 338 398 338 414 C 338 448 318 486 292 530 Z"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.7"
          />
          <g stroke={INK} strokeWidth="0.8" opacity="0.55">
            <path d="M 262 530 C 291 483 314 447 314 414 C 314 398 318 390 322 382" />
            <path d="M 272 530 C 300 484 322 447 322 414 C 322 398 326 390 330 382" />
            <path d="M 282 530 C 309 485 330 447 330 414 C 330 398 334 390 338 382" />
          </g>
        </g>
      </g>

      {/* 04 — Harbour plinth and reflecting pool */}
      <g>
        <path d="M 380 548 L 548 600 L 380 652 L 212 600 Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        <path
          d="M 380 562 L 524 600 L 380 638 L 236 600 Z"
          fill="none"
          stroke={INK}
          strokeWidth="0.7"
          opacity="0.4"
        />
        <path
          d="M 380 598 L 470 620 L 380 642 L 290 620 Z"
          fill="url(#hw-ex-water)"
          stroke={INK}
          strokeWidth="1.1"
        />
        <path
          d="M 358 588 L 380 564 L 402 588 L 402 600 L 358 600 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1.4"
        />
        <path d="M 366 600 L 380 578 L 394 600" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.55" />
      </g>

      {/* Layer numbers */}
      {[
        { n: "01", x: 646, y: 140 },
        { n: "02", x: 646, y: 296 },
        { n: "03", x: 646, y: 456 },
        { n: "04", x: 626, y: 590 },
      ].map((l) => (
        <g key={l.n}>
          <circle cx={l.x} cy={l.y} r="12" fill="#ffffff" stroke={BRONZE} strokeWidth="1" />
          <text
            x={l.x}
            y={l.y + 3.3}
            textAnchor="middle"
            fontFamily={FONT}
            fontSize="9"
            fontWeight="600"
            letterSpacing="0.06em"
            fill={BRONZE}
          >
            {l.n}
          </text>
        </g>
      ))}
      <DiagramLabel x={372} y={682} anchor="middle" opacity={0.55} size={7.5}>
        HIGHWATER TOWER · ASSEMBLY SEQUENCE
      </DiagramLabel>
    </svg>
  );
}
