import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import heroNightImage from "@/assets/hero-night-image.jpg";
import {
  APERTURE,
  ENTRANCE,
  ENTRANCE_FALLBACK,
  ENTRANCE_GLOW,
  WORDMARK_BASE,
  WORDMARK_EM,
} from "./hero-styles";

/**
 * Warm interior crop used to fill the aperture wordmark. Served through the
 * image optimizer at the locked q90 (no bitmap zoom — the letters are text).
 */
const aperture = getImageProps({
  src: heroNightImage,
  width: 2048,
  quality: 90,
  alt: "",
}).props;

const overlayStyle = {
  "--entrance-image": `url("${aperture.src}")`,
} as CSSProperties;

/**
 * First-visit entrance overlay: "the wordmark is the window".
 * CSS-shown only while <html data-entrance="pending"> (raw head script, motion
 * allowed). Reuses the hero wordmark register so the aperture aligns exactly
 * with the final wordmark behind the roof. Cues live in use-hero-motion.ts.
 */
export function HeroEntranceOverlay() {
  return (
    <div
      className={ENTRANCE}
      style={overlayStyle}
      data-entrance-overlay
      data-aperture-src={aperture.src}
      aria-hidden="true"
    >
      <div
        className={`${ENTRANCE_GLOW} ${ENTRANCE_FALLBACK}`}
        data-entrance-glow
      />
      <div
        className={`${WORDMARK_BASE} ${APERTURE} ${ENTRANCE_FALLBACK}`}
        data-aperture
      >
        eave<em className={WORDMARK_EM}>wood</em>
      </div>
    </div>
  );
}
