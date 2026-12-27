import {
  DRAWING_BRONZE as BRONZE,
  DRAWING_FONT as FONT,
  DRAWING_INK as INK,
  DiagramLabel,
  SheetTitle,
} from "./primitives";

/** Four concept diagrams for Northlight Hall — one drawing per move. */
export function NorthlightMoveDiagram({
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
        {/* Two wings */}
        <g fill="none" stroke={BRONZE} strokeWidth="0.7" opacity="0.85">
          <line x1="34" y1="64" x2="246" y2="64" strokeDasharray="4 4" />
          <line x1="34" y1="58" x2="34" y2="70" />
          <line x1="246" y1="58" x2="246" y2="70" />
        </g>
        <g fill="none" stroke={INK}>
          <line x1="24" y1="176" x2="256" y2="176" strokeWidth="1.5" />
          <path d="M 140 172 C 128 132 100 100 34 84" strokeWidth="5" strokeLinecap="round" />
          <path d="M 140 172 C 152 132 180 100 246 84" strokeWidth="5" strokeLinecap="round" />
          <rect x="76" y="128" width="46" height="48" fill="#ffffff" strokeWidth="1.2" />
          <line x1="99" y1="128" x2="99" y2="176" strokeWidth="0.7" opacity="0.5" />
          <line x1="76" y1="152" x2="122" y2="152" strokeWidth="0.7" opacity="0.5" />
          <rect x="158" y="128" width="46" height="48" fill="#ffffff" strokeWidth="1.2" />
          <line x1="181" y1="128" x2="181" y2="176" strokeWidth="0.7" opacity="0.5" />
          <line x1="158" y1="152" x2="204" y2="152" strokeWidth="0.7" opacity="0.5" />
          <rect x="126" y="120" width="28" height="56" fill="#ffffff" strokeWidth="1.4" />
          <line x1="140" y1="120" x2="140" y2="176" strokeWidth="0.7" opacity="0.5" />
        </g>
        <circle cx="140" cy="165" r="3.2" fill={BRONZE} />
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
        {/* Two drums */}
        <g fill="none">
          <rect x="116" y="86" width="48" height="48" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
          <circle cx="86" cy="110" r="40" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <circle cx="194" cy="110" r="40" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <g stroke={BRONZE} strokeWidth="0.8" opacity="0.85" strokeDasharray="4 5">
            <line x1="140" y1="24" x2="140" y2="196" />
          </g>
          <circle cx="86" cy="110" r="32" stroke={INK} strokeWidth="0.8" opacity="0.45" />
          <circle cx="194" cy="110" r="32" stroke={INK} strokeWidth="0.8" opacity="0.45" />
          <g stroke={INK} strokeWidth="0.7" opacity="0.55">
            {Array.from({ length: 12 }, (_, i) => {
              const rad = (i * 30 * Math.PI) / 180;
              return (
                <g key={i}>
                  <line
                    x1={86 + Math.cos(rad) * 32}
                    y1={110 + Math.sin(rad) * 32}
                    x2={86 + Math.cos(rad) * 40}
                    y2={110 + Math.sin(rad) * 40}
                  />
                  <line
                    x1={194 + Math.cos(rad) * 32}
                    y1={110 + Math.sin(rad) * 32}
                    x2={194 + Math.cos(rad) * 40}
                    y2={110 + Math.sin(rad) * 40}
                  />
                </g>
              );
            })}
          </g>
          <circle cx="86" cy="110" r="2.4" fill={BRONZE} stroke="none" />
          <circle cx="194" cy="110" r="2.4" fill={BRONZE} stroke="none" />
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
        {/* A hall between */}
        <g fill="none" stroke={INK}>
          <circle cx="68" cy="104" r="30" fill="#ffffff" strokeWidth="1.5" />
          <circle cx="212" cy="104" r="30" fill="#ffffff" strokeWidth="1.5" />
          <circle cx="68" cy="104" r="23" strokeWidth="0.7" opacity="0.45" />
          <circle cx="212" cy="104" r="23" strokeWidth="0.7" opacity="0.45" />
          <rect x="98" y="68" width="84" height="76" fill="#ffffff" strokeWidth="1.5" />
          <line x1="98" y1="86" x2="182" y2="86" strokeWidth="0.7" opacity="0.45" />
          <line x1="122" y1="68" x2="122" y2="144" strokeWidth="0.7" opacity="0.45" />
          <line x1="158" y1="68" x2="158" y2="144" strokeWidth="0.7" opacity="0.45" />
          <rect x="98" y="160" width="84" height="26" strokeWidth="1.1" />
          <path
            d="M 104 173 Q 112 168 120 173 T 136 173 T 152 173 T 168 173 T 176 173"
            strokeWidth="0.7"
            opacity="0.45"
          />
          <line x1="28" y1="144" x2="252" y2="144" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.35" />
        </g>
        <g fill="none" stroke={BRONZE} strokeWidth="1">
          <line x1="140" y1="192" x2="140" y2="48" />
          <path d="M 135 58 L 140 46 L 145 58" />
        </g>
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
      {/* A court for the sky */}
      <g fill="none">
        <path d="M 32 152 Q 140 48 248 152" stroke={INK} strokeWidth="1.8" />
        <path d="M 54 144 Q 140 76 226 144" stroke={INK} strokeWidth="0.7" opacity="0.35" />
        <line x1="24" y1="152" x2="70" y2="152" stroke={INK} strokeWidth="1.5" />
        <line x1="210" y1="152" x2="256" y2="152" stroke={INK} strokeWidth="1.5" />
        <rect x="70" y="152" width="140" height="24" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        <path
          d="M 80 164 Q 92 158 104 164 T 128 164 T 152 164 T 176 164 T 200 164"
          stroke={INK}
          strokeWidth="0.7"
          opacity="0.4"
        />
      </g>
      <g fill="none" stroke={BRONZE}>
        <line x1="218" y1="34" x2="156" y2="158" strokeWidth="1" />
        <path d="M 155 148 L 156 159 L 165 153" strokeWidth="0.9" />
        <line x1="240" y1="52" x2="178" y2="162" strokeWidth="1" />
        <path d="M 177 152 L 178 163 L 187 157" strokeWidth="0.9" />
        <line x1="156" y1="160" x2="92" y2="82" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.75" />
        <line x1="178" y1="164" x2="114" y2="90" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.75" />
        <path d="M 114 90 L 124 92 M 114 90 L 118 100" strokeWidth="0.7" opacity="0.75" />
      </g>
    </svg>
  );
}

/** Exploded axonometric — wings, glass drums, hall and threshold, mirror court. */
export function NorthlightExploded({ className }: SheetSvgProps = {}) {
  const wingPath =
    "M 380 168 C 350 132 304 108 246 106 C 200 104 162 118 124 148 L 136 160 C 170 134 204 122 248 122 C 300 124 342 146 366 178 Z";
  const drums = [
    { cx: 286, cy: 270 },
    { cx: 474, cy: 270 },
  ];
  const mullions = [-48, -24, 0, 24, 48];
  return (
    <svg
      viewBox="0 0 760 700"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="nl-ex-water" width="12" height="7" patternUnits="userSpaceOnUse">
          <path
            d="M0 3.5 Q3 1.5 6 3.5 T12 3.5"
            fill="none"
            stroke={INK}
            strokeWidth="0.55"
            opacity="0.38"
          />
        </pattern>
      </defs>

      <SheetTitle project="NORTHLIGHT HALL" drawing="EXPLODED AXONOMETRIC · NOT TO SCALE" />

      {/* Assembly guides */}
      <g stroke={INK} strokeWidth="0.7" strokeDasharray="3 6" opacity="0.28">
        <line x1="176" y1="170" x2="176" y2="594" />
        <line x1="380" y1="192" x2="380" y2="650" />
        <line x1="584" y1="170" x2="584" y2="594" />
      </g>

      {/* 01 — Ivory wings */}
      <g>
        <path d={wingPath} fill="#ffffff" stroke={INK} strokeWidth="1.6" />
        <path
          d="M 364 158 C 336 128 298 120 248 120 C 210 120 178 130 152 148"
          fill="none"
          stroke={INK}
          strokeWidth="0.6"
          opacity="0.35"
        />
        <g transform="translate(760 0) scale(-1 1)">
          <path d={wingPath} fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <path
            d="M 364 158 C 336 128 298 120 248 120 C 210 120 178 130 152 148"
            fill="none"
            stroke={INK}
            strokeWidth="0.6"
            opacity="0.35"
          />
        </g>
      </g>

      {/* 02 — Glass drums */}
      <g fill="none">
        {drums.map(({ cx, cy }) => (
          <g key={cx}>
            <ellipse cx={cx} cy={cy} rx="74" ry="23" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
            <ellipse cx={cx} cy={cy} rx="65" ry="18" stroke={INK} strokeWidth="0.7" opacity="0.4" />
            <path
              d={`M ${cx - 74} ${cy} V ${cy + 64} A 74 23 0 0 0 ${cx + 74} ${cy + 64} V ${cy}`}
              stroke={INK}
              strokeWidth="1.4"
            />
            {mullions.map((dx) => {
              const off = 23 * Math.sqrt(1 - (dx / 74) * (dx / 74));
              return (
                <line
                  key={dx}
                  x1={cx + dx}
                  y1={cy + off}
                  x2={cx + dx}
                  y2={cy + 64 + off}
                  stroke={INK}
                  strokeWidth="0.7"
                  opacity="0.55"
                />
              );
            })}
          </g>
        ))}
      </g>

      {/* 03 — Hall and threshold */}
      <g fill="#ffffff" stroke={INK}>
        <path d="M 218 456 L 380 404 L 542 456 L 380 510 Z" strokeWidth="1.2" />
        <path d="M 218 456 L 218 466 L 380 520 L 542 466 L 542 456" fill="none" strokeWidth="0.9" />
        <path d="M 332 392 H 428 V 462 H 332 Z" strokeWidth="1.4" />
        <path d="M 332 392 L 360 376 H 456 L 428 392" strokeWidth="1.2" />
        <path d="M 428 392 L 456 376 V 446 L 428 462" strokeWidth="1.2" />
        <path
          d="M 316 470 L 380 492 L 444 470 L 444 456 L 380 478 L 316 456 Z"
          strokeWidth="1.3"
        />
        <g fill="none" strokeWidth="0.6" opacity="0.5">
          <line x1="348" y1="392" x2="348" y2="462" />
          <line x1="364" y1="392" x2="364" y2="462" />
          <line x1="380" y1="392" x2="380" y2="462" />
          <line x1="396" y1="392" x2="396" y2="462" />
          <line x1="412" y1="392" x2="412" y2="462" />
        </g>
        <g fill="none" strokeWidth="2.2">
          <line x1="332" y1="392" x2="332" y2="462" />
          <line x1="428" y1="392" x2="428" y2="462" />
        </g>
      </g>

      {/* 04 — Mirror court */}
      <g>
        <path d="M 214 594 L 380 536 L 546 594 L 380 652 Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        <path
          d="M 246 594 L 380 548 L 514 594 L 380 640 Z"
          fill="url(#nl-ex-water)"
          stroke={INK}
          strokeWidth="0.9"
        />
      </g>

      {/* Layer numbers */}
      {[
        { n: "01", x: 652, y: 140 },
        { n: "02", x: 610, y: 292 },
        { n: "03", x: 614, y: 428 },
        { n: "04", x: 634, y: 590 },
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
      <DiagramLabel x={372} y={672} anchor="middle" opacity={0.55} size={7.5}>
        NORTHLIGHT HALL · ASSEMBLY SEQUENCE
      </DiagramLabel>
    </svg>
  );
}

type SheetSvgProps = { className?: string };
