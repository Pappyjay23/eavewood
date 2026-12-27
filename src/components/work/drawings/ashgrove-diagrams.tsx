import {
  DRAWING_BRONZE as BRONZE,
  DRAWING_FONT as FONT,
  DRAWING_INK as INK,
  DiagramLabel,
  SheetTitle,
} from "./primitives";

type SheetSvgProps = { className?: string };

/**
 * Four concept diagrams for Ashgrove Retreat — one drawing per move:
 * 01 a wall that folds, 02 a slot for the day, 03 a veranda of oak,
 * 04 a room in the garden.
 */
export function AshgroveMoveDiagram({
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
        {/* A wall that folds */}
        <g fill="none">
          <line x1="20" y1="176" x2="260" y2="176" stroke={INK} strokeWidth="1.5" />
          <path
            d="M 254 164 C 214 164 184 152 158 130 C 136 112 122 88 116 52"
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 238 160 C 206 156 180 144 160 124"
            stroke={INK}
            strokeWidth="0.8"
            opacity="0.45"
          />
          {/* Tall hall wall / roof line */}
          <path d="M 116 52 L 230 52" stroke={INK} strokeWidth="1.8" />
          <path d="M 116 52 L 116 176" stroke={INK} strokeWidth="2.4" />
          <g stroke={INK} strokeWidth="0.8" opacity="0.55">
            <line x1="136" y1="52" x2="136" y2="176" />
            <line x1="156" y1="52" x2="156" y2="176" />
            <line x1="176" y1="52" x2="176" y2="176" />
            <line x1="196" y1="52" x2="196" y2="176" />
            <line x1="116" y1="94" x2="230" y2="94" />
            <line x1="116" y1="136" x2="230" y2="136" />
          </g>
          <path d="M 178 176 V 132 H 208 V 176" stroke={INK} strokeWidth="1.4" />
        </g>
        <g fill="none" stroke={BRONZE} strokeWidth="1" opacity="0.9">
          <path d="M 222 148 C 198 132 176 104 156 72" strokeDasharray="3 4" />
          <path d="M 158 82 L 155 70 L 167 74" />
        </g>
        <circle cx="158" cy="130" r="3" fill={BRONZE} />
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
        {/* A slot for the day */}
        <g fill="none" stroke={INK}>
          <line x1="24" y1="176" x2="256" y2="176" strokeWidth="1.5" />
          <line x1="42" y1="70" x2="42" y2="176" strokeWidth="2.4" />
          <line x1="238" y1="70" x2="238" y2="176" strokeWidth="2.4" />
          <rect x="42" y="48" width="92" height="22" fill="#ffffff" strokeWidth="1.8" />
          <rect x="146" y="48" width="92" height="22" fill="#ffffff" strokeWidth="1.8" />
          <g strokeWidth="0.7" opacity="0.4">
            <line x1="58" y1="48" x2="58" y2="70" />
            <line x1="78" y1="48" x2="78" y2="70" />
            <line x1="98" y1="48" x2="98" y2="70" />
            <line x1="118" y1="48" x2="118" y2="70" />
            <line x1="162" y1="48" x2="162" y2="70" />
            <line x1="182" y1="48" x2="182" y2="70" />
            <line x1="202" y1="48" x2="202" y2="70" />
            <line x1="222" y1="48" x2="222" y2="70" />
          </g>
          <line x1="134" y1="48" x2="134" y2="70" strokeWidth="1.1" />
          <line x1="146" y1="48" x2="146" y2="70" strokeWidth="1.1" />
          <line x1="134" y1="48" x2="146" y2="48" strokeWidth="0.9" />
          <line x1="134" y1="70" x2="146" y2="70" strokeWidth="0.9" />
          <path d="M 70 152 Q 92 142 114 152 T 158 152 T 202 152" strokeWidth="0.8" opacity="0.5" />
        </g>
        <g fill="none" stroke={BRONZE} strokeWidth="1" opacity="0.95">
          <line x1="140" y1="26" x2="140" y2="44" />
          <path d="M 136 38 L 140 46 L 144 38" />
          <path d="M 140 70 L 100 170 L 118 174 L 140 70" strokeWidth="0.8" strokeDasharray="3 4" />
          <line x1="90" y1="176" x2="142" y2="176" strokeWidth="2.2" />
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
        {/* A veranda of oak */}
        <g fill="none" stroke={INK}>
          <line x1="20" y1="176" x2="260" y2="176" strokeWidth="1.5" />
          <rect x="40" y="52" width="200" height="16" fill="#ffffff" strokeWidth="1.8" />
          <line x1="40" y1="68" x2="40" y2="176" strokeWidth="2.6" />
          <line x1="54" y1="68" x2="54" y2="176" strokeWidth="1.1" />
          {/* Pivot door */}
          <rect x="86" y="88" width="22" height="88" fill="#ffffff" strokeWidth="1.5" />
          <circle cx="90" cy="134" r="2" fill={INK} stroke="none" />
          {/* Oak slat screen */}
          <g strokeWidth="1.2" opacity="0.85">
            {Array.from({ length: 11 }, (_, i) => {
              const x = 126 + i * 10;
              return <line key={i} x1={x} y1="74" x2={x} y2="162" />;
            })}
          </g>
          <line x1="118" y1="74" x2="240" y2="74" strokeWidth="1.1" />
          <line x1="118" y1="162" x2="240" y2="162" strokeWidth="1.1" />
          <line x1="40" y1="162" x2="240" y2="162" strokeWidth="0.8" opacity="0.5" />
        </g>
        <g fill="none" stroke={BRONZE} strokeWidth="1" opacity="0.9">
          <path d="M 246 34 L 196 154" strokeDasharray="3 4" />
          <path d="M 191 146 L 195 156 L 203 150" />
          <line x1="182" y1="176" x2="238" y2="176" strokeWidth="2.2" />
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
      {/* A room in the garden */}
      <g fill="none" stroke={INK}>
        <line x1="20" y1="176" x2="260" y2="176" strokeWidth="1.5" />
        <rect x="118" y="76" width="106" height="86" fill="#ffffff" strokeWidth="1.8" />
        <g strokeWidth="0.7" opacity="0.45">
          <line x1="144" y1="76" x2="144" y2="162" />
          <line x1="170" y1="76" x2="170" y2="162" />
          <line x1="196" y1="76" x2="196" y2="162" />
          <line x1="118" y1="104" x2="224" y2="104" />
          <line x1="118" y1="132" x2="224" y2="132" />
        </g>
        {/* Veranda / terrace */}
        <rect x="224" y="76" width="30" height="86" fill="#ffffff" strokeWidth="1.1" />
        <g strokeWidth="0.8" opacity="0.7">
          {Array.from({ length: 6 }, (_, i) => {
            const x = 230 + i * 5;
            return <line key={i} x1={x} y1="76" x2={x} y2="162" />;
          })}
        </g>
        {/* Guest wing */}
        <rect x="46" y="118" width="58" height="44" fill="#ffffff" strokeWidth="1.3" />
        <line x1="46" y1="130" x2="104" y2="130" strokeWidth="0.8" opacity="0.5" />
        {/* Olive tree */}
        <g>
          <circle cx="76" cy="92" r="20" strokeWidth="1" opacity="0.65" />
          <circle cx="66" cy="86" r="12" strokeWidth="0.7" opacity="0.45" />
          <circle cx="86" cy="96" r="11" strokeWidth="0.7" opacity="0.45" />
          <line x1="76" y1="92" x2="76" y2="118" strokeWidth="1.3" />
        </g>
        {/* Sweeping garden wall */}
        <path
          d="M 258 162 C 232 162 206 150 186 132 C 170 118 160 104 156 88"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <line x1="104" y1="162" x2="224" y2="162" strokeWidth="1" opacity="0.5" />
      </g>
      <g fill="none" stroke={BRONZE} strokeWidth="1" opacity="0.9">
        <path d="M 140 176 L 186 128 L 196 162" strokeDasharray="3 4" />
        <path d="M 182 134 L 187 126 L 191 134" />
      </g>
      <circle cx="186" cy="128" r="2.6" fill={BRONZE} />
    </svg>
  );
}

type Pt = readonly [number, number];

function points(pts: Pt[]) {
  return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

/**
 * Exploded axonometric — four layers: concrete shell, slot skylight, oak
 * veranda, and the glazed hall, guest wing and terrace.
 */
export function AshgroveExploded({ className }: SheetSvgProps = {}) {
  const layer = (baseY: number, s = 10, zs = 8) => ({
    p: (x: number, y: number, z = 0): Pt => [
      380 + (x - y) * s,
      baseY + (x + y) * s * 0.46 - z * zs,
    ],
  });
  const shell = layer(150, 9, 9);
  const slot = layer(292, 10, 8);
  const veranda = layer(424, 9, 8);
  const hall = layer(566, 9, 8);

  const wall = [
    shell.p(0, 0, 0),
    shell.p(14, 0, 0),
    shell.p(14, 0, 8.5),
    shell.p(0, 0, 8.5),
  ];
  const roofFront = [
    shell.p(0, 0, 8.5),
    shell.p(14, 0, 8.5),
    shell.p(14, 3.5, 8.5),
    shell.p(0, 3.5, 8.5),
  ];
  const roofBack = [
    shell.p(0, 4.5, 8.5),
    shell.p(14, 4.5, 8.5),
    shell.p(14, 8, 8.5),
    shell.p(0, 8, 8.5),
  ];
  const gardenWall = [
    shell.p(14, 0, 0),
    shell.p(24, 0, 0),
    shell.p(24, 0, 3.2),
    shell.p(14, 0, 3.2),
  ];
  const gardenReturn = [
    shell.p(24, 0, 0),
    shell.p(24, 5, 0),
    shell.p(24, 5, 3.2),
    shell.p(24, 0, 3.2),
  ];

  const slotGlass = [
    slot.p(0, 3.6, 0),
    slot.p(14, 3.6, 0),
    slot.p(14, 4.4, 0),
    slot.p(0, 4.4, 0),
  ];
  const slotEdgeL = [
    slot.p(0, 3.2, 0),
    slot.p(14, 3.2, 0),
    slot.p(14, 3.6, 0),
    slot.p(0, 3.6, 0),
  ];
  const slotEdgeR = [
    slot.p(0, 4.4, 0),
    slot.p(14, 4.4, 0),
    slot.p(14, 4.8, 0),
    slot.p(0, 4.8, 0),
  ];

  const verandaDeck = [
    veranda.p(0, 0, 0),
    veranda.p(14, 0, 0),
    veranda.p(14, 3, 0),
    veranda.p(0, 3, 0),
  ];
  const verandaRoof = [
    veranda.p(0, 0, 3.2),
    veranda.p(14, 0, 3.2),
    veranda.p(14, 3, 3.2),
    veranda.p(0, 3, 3.2),
  ];
  const slatScreen = [
    veranda.p(0, 3, 0),
    veranda.p(14, 3, 0),
    veranda.p(14, 3, 3.2),
    veranda.p(0, 3, 3.2),
  ];

  const terrace = [
    hall.p(0, -4, 0),
    hall.p(14, -4, 0),
    hall.p(14, 0, 0),
    hall.p(0, 0, 0),
  ];
  const hallFloor = [
    hall.p(0, 0, 0),
    hall.p(14, 0, 0),
    hall.p(14, 8, 0),
    hall.p(0, 8, 0),
  ];
  const hallGlazing = [
    hall.p(0, 0, 0),
    hall.p(14, 0, 0),
    hall.p(14, 0, 4.2),
    hall.p(0, 0, 4.2),
  ];
  const guestWing = [
    hall.p(-9, 1, 0),
    hall.p(-1, 1, 0),
    hall.p(-1, 5, 0),
    hall.p(-9, 5, 0),
  ];
  const guestRoof = [
    hall.p(-9.6, 0.4, 3),
    hall.p(-0.4, 0.4, 3),
    hall.p(-0.4, 5.6, 3),
    hall.p(-9.6, 5.6, 3),
  ];

  return (
    <svg
      viewBox="0 0 760 700"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id="ag-ex-concrete" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 L7 0" stroke={INK} strokeWidth="0.6" opacity="0.4" />
        </pattern>
        <pattern id="ag-ex-terrace" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12 L12 0" stroke={INK} strokeWidth="0.5" opacity="0.28" />
        </pattern>
      </defs>

      <SheetTitle project="ASHGROVE RETREAT" drawing="EXPLODED AXONOMETRIC · NOT TO SCALE" />

      {/* Assembly guides */}
      <g stroke={INK} strokeWidth="0.7" strokeDasharray="3 6" opacity="0.26">
        <line x1="170" y1="112" x2="170" y2="622" />
        <line x1="380" y1="86" x2="380" y2="650" />
        <line x1="590" y1="112" x2="590" y2="622" />
      </g>

      {/* 01 — Concrete shell */}
      <g>
        <polygon points={points(roofFront)} fill="url(#ag-ex-concrete)" stroke={INK} strokeWidth="1.5" />
        <polygon points={points(roofBack)} fill="url(#ag-ex-concrete)" stroke={INK} strokeWidth="1.5" />
        <polygon points={points(wall)} fill="#ffffff" stroke={INK} strokeWidth="1.7" />
        <polygon points={points(gardenWall)} fill="url(#ag-ex-concrete)" stroke={INK} strokeWidth="1.5" />
        <polygon points={points(gardenReturn)} fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        <g stroke={INK} strokeWidth="0.6" opacity="0.32">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <line
              key={i}
              x1={wall[0][0]}
              y1={wall[0][1] - i * 9}
              x2={wall[1][0]}
              y2={wall[1][1] - i * 9}
            />
          ))}
        </g>
        <path
          d={`M ${gardenWall[3][0]} ${gardenWall[3][1]} L ${gardenWall[2][0]} ${gardenWall[2][1]}`}
          stroke={INK}
          strokeWidth="1.2"
        />
      </g>

      {/* 02 — Slot skylight */}
      <g>
        <polygon points={points(slotEdgeL)} fill="#ffffff" stroke={INK} strokeWidth="1.2" />
        <polygon points={points(slotEdgeR)} fill="#ffffff" stroke={INK} strokeWidth="1.2" />
        <polygon points={points(slotGlass)} fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        <g stroke={INK} strokeWidth="0.7" opacity="0.55">
          {Array.from({ length: 10 }, (_, i) => {
            const x = 1 + i * 1.4;
            const a = slot.p(x, 3.6, 0);
            const b = slot.p(x, 4.4, 0);
            return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
          })}
          <line
            x1={slot.p(0, 4, 0)[0]}
            y1={slot.p(0, 4, 0)[1]}
            x2={slot.p(14, 4, 0)[0]}
            y2={slot.p(14, 4, 0)[1]}
          />
        </g>
      </g>

      {/* 03 — Oak veranda */}
      <g>
        <polygon points={points(verandaDeck)} fill="#ffffff" stroke={INK} strokeWidth="1.2" />
        <polygon points={points(verandaRoof)} fill="#ffffff" stroke={INK} strokeWidth="1.3" />
        <polygon points={points(slatScreen)} fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        <g stroke={INK} strokeWidth="0.8" opacity="0.7">
          {Array.from({ length: 15 }, (_, i) => {
            const x = 0.4 + i * 0.95;
            const a = veranda.p(x, 3, 0.2);
            const b = veranda.p(x, 3, 3);
            return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
          })}
        </g>
        <g fill="none" stroke={INK} strokeWidth="1.1">
          <polygon
            points={points([
              veranda.p(8.4, 3.04, 0.1),
              veranda.p(9.8, 3.04, 0.1),
              veranda.p(9.8, 3.04, 3),
              veranda.p(8.4, 3.04, 3),
            ])}
            fill="#ffffff"
          />
        </g>
        <circle
          cx={veranda.p(8.5, 3.04, 1.5)[0]}
          cy={veranda.p(8.5, 3.04, 1.5)[1]}
          r="2.2"
          fill={BRONZE}
        />
      </g>

      {/* 04 — Hall, guest wing and terrace */}
      <g>
        <polygon points={points(terrace)} fill="url(#ag-ex-terrace)" stroke={INK} strokeWidth="1.2" />
        <polygon points={points(hallFloor)} fill="#ffffff" stroke={INK} strokeWidth="1.2" />
        <polygon points={points(hallGlazing)} fill="#ffffff" stroke={INK} strokeWidth="1.5" />
        <g stroke={INK} strokeWidth="0.65" opacity="0.5">
          {Array.from({ length: 7 }, (_, i) => {
            const x = 1.6 + i * 1.8;
            const a = hall.p(x, 0, 0);
            const b = hall.p(x, 0, 4.2);
            return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
          })}
          <line
            x1={hall.p(0, 0, 2.1)[0]}
            y1={hall.p(0, 0, 2.1)[1]}
            x2={hall.p(14, 0, 2.1)[0]}
            y2={hall.p(14, 0, 2.1)[1]}
          />
        </g>
        <polygon points={points(guestWing)} fill="#ffffff" stroke={INK} strokeWidth="1.3" />
        <polygon points={points(guestRoof)} fill="#ffffff" stroke={INK} strokeWidth="1.4" />
        {/* Olive tree symbol */}
        <g fill="none" stroke={INK} strokeWidth="1">
          <circle cx={hall.p(-3, -2.6, 1.6)[0]} cy={hall.p(-3, -2.6, 1.6)[1]} r="13" opacity="0.7" />
          <circle cx={hall.p(-3, -2.6, 1.6)[0] - 8} cy={hall.p(-3, -2.6, 1.6)[1] - 4} r="8" opacity="0.45" />
          <line
            x1={hall.p(-3, -2.6, 0)[0]}
            y1={hall.p(-3, -2.6, 0)[1]}
            x2={hall.p(-3, -2.6, 1.6)[0]}
            y2={hall.p(-3, -2.6, 1.6)[1]}
            strokeWidth="1.2"
          />
        </g>
      </g>

      {/* Layer numbers */}
      {[
        { n: "01", x: 656, y: 132 },
        { n: "02", x: 624, y: 294 },
        { n: "03", x: 640, y: 428 },
        { n: "04", x: 626, y: 588 },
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
        ASHGROVE RETREAT · ASSEMBLY SEQUENCE
      </DiagramLabel>
    </svg>
  );
}
