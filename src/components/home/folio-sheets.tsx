type SheetProps = {
  className?: string;
};

/** Site plan sheet — contour lines, shoreline, footprint, view line, north, scale bar. */
export function SitePlanSheet({ className }: SheetProps) {
  return (
    <svg viewBox="0 0 430 330" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <g fill="none" stroke="#0d0d0d" strokeWidth="0.7" opacity="0.32">
        <path d="M0 52 C 90 34, 170 76, 270 52 S 390 66, 430 54" />
        <path d="M0 108 C 100 88, 180 130, 280 106 S 396 120, 430 108" />
        <path d="M0 164 C 96 146, 190 186, 286 162 S 400 176, 430 164" />
        <path d="M0 220 C 110 202, 182 240, 290 218 S 402 230, 430 220" />
      </g>
      <path d="M0 268 C 110 250, 220 286, 430 256" fill="none" stroke="#0d0d0d" strokeWidth="1.1" />
      <g stroke="#0d0d0d" strokeWidth="0.6" opacity="0.35">
        <line x1="20" y1="286" x2="60" y2="282" />
        <line x1="90" y1="290" x2="140" y2="286" />
        <line x1="180" y1="290" x2="230" y2="287" />
        <line x1="270" y1="288" x2="320" y2="282" />
        <line x1="350" y1="280" x2="410" y2="272" />
        <line x1="40" y1="304" x2="110" y2="300" />
        <line x1="170" y1="304" x2="250" y2="300" />
        <line x1="320" y1="298" x2="400" y2="288" />
      </g>
      <g transform="rotate(-8 215 165)">
        <rect x="150" y="132" width="132" height="64" fill="#fff" stroke="#0d0d0d" strokeWidth="2" />
        <rect x="162" y="142" width="108" height="44" fill="none" stroke="#0d0d0d" strokeWidth="0.8" opacity="0.6" />
        <line x1="150" y1="196" x2="120" y2="196" stroke="#0d0d0d" strokeWidth="0.8" />
        <path d="M120 196 L104 236 L146 236" fill="none" stroke="#0d0d0d" strokeWidth="0.7" opacity="0.6" />
      </g>
      <line x1="216" y1="160" x2="290" y2="254" stroke="#7a4d12" strokeWidth="0.8" strokeDasharray="6 4" opacity="0.8" />
      <circle cx="292" cy="256" r="2.4" fill="#7a4d12" />
      <g transform="translate(378 44)">
        <line x1="0" y1="26" x2="0" y2="0" stroke="#0d0d0d" strokeWidth="1" />
        <path d="M-5 8 L0 0 L5 8" fill="none" stroke="#0d0d0d" strokeWidth="1" />
        <text x="-4" y="38" fontFamily="'DM Sans', sans-serif" fontSize="8" fontWeight="500" fill="#0d0d0d">
          N
        </text>
      </g>
      <g transform="translate(26 306)">
        <rect x="0" y="0" width="18" height="5" fill="#0d0d0d" />
        <rect x="18" y="0" width="18" height="5" fill="none" stroke="#0d0d0d" strokeWidth="0.8" />
        <rect x="36" y="0" width="18" height="5" fill="#0d0d0d" />
        <rect x="54" y="0" width="18" height="5" fill="none" stroke="#0d0d0d" strokeWidth="0.8" />
        <text x="80" y="5.5" fontFamily="'DM Sans', sans-serif" fontSize="6.5" letterSpacing="1" fill="#0d0d0d" opacity="0.6">
          0 — 40 M
        </text>
      </g>
      <text x="26" y="30" fill="#0d0d0d" fontFamily="'DM Sans', sans-serif" fontSize="6" letterSpacing="1.6" opacity="0.62">
        SITE PLAN — LAKESIDE
      </text>
    </svg>
  );
}

/** Long section sheet — ground hatch, roof, slabs, core and hearth, levels, bronze datum. */
export function SectionSheet({ className }: SheetProps) {
  return (
    <svg viewBox="0 0 470 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <line x1="24" y1="298" x2="446" y2="298" stroke="#0d0d0d" strokeWidth="1.8" />
      <g stroke="#0d0d0d" strokeWidth="0.6" opacity="0.3">
        <line x1="36" y1="298" x2="60" y2="330" />
        <line x1="66" y1="298" x2="90" y2="330" />
        <line x1="96" y1="298" x2="120" y2="330" />
        <line x1="126" y1="298" x2="150" y2="330" />
        <line x1="156" y1="298" x2="180" y2="330" />
        <line x1="186" y1="298" x2="210" y2="330" />
        <line x1="216" y1="298" x2="240" y2="330" />
        <line x1="246" y1="298" x2="270" y2="330" />
        <line x1="300" y1="298" x2="324" y2="330" />
        <line x1="330" y1="298" x2="354" y2="330" />
        <line x1="360" y1="298" x2="384" y2="330" />
        <line x1="390" y1="298" x2="414" y2="330" />
      </g>
      <line x1="40" y1="88" x2="440" y2="88" stroke="#0d0d0d" strokeWidth="2" />
      <line x1="40" y1="92.5" x2="440" y2="92.5" stroke="#0d0d0d" strokeWidth="0.6" opacity="0.6" />
      <line x1="70" y1="212" x2="430" y2="212" stroke="#0d0d0d" strokeWidth="2" />
      <line x1="70" y1="216.5" x2="430" y2="216.5" stroke="#0d0d0d" strokeWidth="0.6" opacity="0.6" />
      <rect x="88" y="90" width="16" height="212" fill="none" stroke="#0d0d0d" strokeWidth="1.4" />
      <rect x="352" y="90" width="36" height="124" fill="none" stroke="#0d0d0d" strokeWidth="1.4" />
      <g stroke="#0d0d0d" strokeWidth="0.7" opacity="0.55">
        <line x1="150" y1="94" x2="150" y2="214" />
        <line x1="190" y1="94" x2="190" y2="214" />
        <line x1="230" y1="94" x2="230" y2="214" />
        <line x1="270" y1="94" x2="270" y2="214" />
        <line x1="310" y1="94" x2="310" y2="214" />
      </g>
      <line x1="24" y1="150" x2="446" y2="150" stroke="#7a4d12" strokeWidth="0.9" strokeDasharray="8 4 1.5 4" opacity="0.85" />
      <circle cx="24" cy="150" r="2.2" fill="#7a4d12" />
      <g fill="#0d0d0d" fontFamily="'DM Sans', sans-serif" fontSize="6.4" letterSpacing="1.2">
        <text x="24" y="280">±0.00</text>
        <text x="24" y="206">+3.20</text>
        <text x="24" y="80">+9.60</text>
        <text x="98" y="264" opacity="0.62">LIVING</text>
        <text x="360" y="264" opacity="0.62">HEARTH</text>
        <text x="30" y="348" opacity="0.62" letterSpacing="1.8">LONG SECTION — EAST WEST</text>
      </g>
      <g stroke="#0d0d0d" strokeWidth="0.7">
        <line x1="440" y1="88" x2="440" y2="298" />
        <line x1="436" y1="88" x2="444" y2="88" />
        <line x1="436" y1="298" x2="444" y2="298" />
      </g>
    </svg>
  );
}

/** Ground floor plan sheet — walls, rooms, stair, glazing, dimensions, bronze axes, north point. */
export function PlanSheet({ className }: SheetProps) {
  return (
    <svg viewBox="0 0 520 410" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <rect x="118" y="78" width="292" height="238" fill="none" stroke="#0d0d0d" strokeWidth="5" />
      <g stroke="#0d0d0d" strokeWidth="2">
        <line x1="234" y1="80" x2="234" y2="172" />
        <line x1="234" y1="212" x2="234" y2="314" />
        <line x1="336" y1="80" x2="336" y2="150" />
        <line x1="336" y1="186" x2="336" y2="314" />
        <line x1="236" y1="168" x2="300" y2="168" />
        <line x1="334" y1="168" x2="408" y2="168" />
      </g>
      <g stroke="#0d0d0d" strokeWidth="1.6">
        <path d="M234 172 A 20 20 0 0 1 254 192" fill="none" transform="rotate(90 234 192)" />
      </g>
      <g stroke="#0d0d0d" strokeWidth="0.9" opacity="0.8">
        <line x1="352" y1="196" x2="398" y2="196" />
        <line x1="352" y1="208" x2="398" y2="208" />
        <line x1="352" y1="220" x2="398" y2="220" />
        <line x1="352" y1="232" x2="398" y2="232" />
        <line x1="352" y1="244" x2="398" y2="244" />
        <line x1="352" y1="256" x2="398" y2="256" />
        <line x1="352" y1="268" x2="398" y2="268" />
        <line x1="352" y1="280" x2="398" y2="280" />
        <line x1="352" y1="196" x2="352" y2="280" />
        <line x1="398" y1="196" x2="398" y2="280" />
      </g>
      <g stroke="#0d0d0d" strokeWidth="0.9">
        <line x1="136" y1="320" x2="392" y2="320" />
        <line x1="136" y1="324" x2="392" y2="324" />
        <line x1="136" y1="328" x2="392" y2="328" />
        <line x1="136" y1="74" x2="172" y2="74" />
        <line x1="136" y1="70" x2="172" y2="70" />
        <line x1="136" y1="78" x2="172" y2="78" />
      </g>
      <g stroke="#0d0d0d" strokeWidth="0.7" opacity="0.55">
        <rect x="418" y="240" width="52" height="76" fill="none" />
        <line x1="418" y1="258" x2="470" y2="258" />
        <line x1="418" y1="276" x2="470" y2="276" />
        <line x1="418" y1="294" x2="470" y2="294" />
      </g>
      <line x1="70" y1="250" x2="462" y2="250" stroke="#7a4d12" strokeWidth="0.9" strokeDasharray="8 4 1.5 4" opacity="0.85" />
      <line x1="304" y1="40" x2="304" y2="384" stroke="#7a4d12" strokeWidth="0.9" strokeDasharray="8 4 1.5 4" opacity="0.85" />
      <g stroke="#0d0d0d" strokeWidth="0.8">
        <line x1="118" y1="366" x2="410" y2="366" />
        <line x1="118" y1="360" x2="118" y2="372" />
        <line x1="410" y1="360" x2="410" y2="372" />
        <line x1="264" y1="362" x2="264" y2="370" />
        <line x1="86" y1="78" x2="86" y2="316" />
        <line x1="80" y1="78" x2="92" y2="78" />
        <line x1="80" y1="316" x2="92" y2="316" />
        <line x1="82" y1="197" x2="90" y2="197" />
      </g>
      <g fill="#0d0d0d" fontFamily="'DM Sans', sans-serif" letterSpacing="1.2">
        <text x="238" y="382" fontSize="6.4" opacity="0.65">24 000</text>
        <text x="46" y="200" fontSize="6.4" opacity="0.65" transform="rotate(-90 46 200)" textAnchor="middle">12 400</text>
        <g fontSize="6.8" opacity="0.62" letterSpacing="1.6">
          <text x="140" y="118">LIVING</text>
          <text x="140" y="150" fontSize="5.6" opacity="0.8">6.4 × 5.2</text>
          <text x="258" y="118">KITCHEN</text>
          <text x="258" y="230">DINING</text>
          <text x="358" y="118">STUDY</text>
          <text x="360" y="238" fontSize="5.6" opacity="0.8">STAIR</text>
          <text x="300" y="344" opacity="0.55">TERRACE</text>
        </g>
        <text x="118" y="44" fontSize="6.4" letterSpacing="1.8" opacity="0.62">GROUND FLOOR PLAN</text>
      </g>
      <g transform="translate(460 60)">
        <line x1="0" y1="24" x2="0" y2="0" stroke="#0d0d0d" strokeWidth="1" />
        <path d="M-5 8 L0 0 L5 8" fill="none" stroke="#0d0d0d" strokeWidth="1" />
        <text x="-4" y="36" fontFamily="'DM Sans', sans-serif" fontSize="7" fontWeight="500" fill="#0d0d0d">N</text>
      </g>
      <g transform="translate(118 32)">
        <circle cx="0" cy="0" r="3" fill="none" stroke="#7a4d12" strokeWidth="1" />
        <line x1="0" y1="0" x2="14" y2="0" stroke="#7a4d12" strokeWidth="1" />
      </g>
    </svg>
  );
}
