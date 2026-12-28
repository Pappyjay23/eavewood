import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import heroEnvironment from "@/assets/hero-environment.jpg";
import heroEnvironmentMobile from "@/assets/hero-environment-mobile.jpg";
import heroHouse from "@/assets/hero-house.png";
import heroHouseMobile from "@/assets/hero-house-mobile.png";
import lightsDesktopLiving from "@/assets/lights-desktop-living.webp";
import lightsDesktopKitchen from "@/assets/lights-desktop-kitchen.webp";
import lightsDesktopReflection from "@/assets/lights-desktop-reflection.webp";
import lightsMobileLiving from "@/assets/lights-mobile-living.webp";
import lightsMobileKitchen from "@/assets/lights-mobile-kitchen.webp";
import lightsMobileReflection from "@/assets/lights-mobile-reflection.webp";
import { heroImageAlt, homeContent } from "@/content/home";
import { RAIL } from "@/lib/layout";
import {
  BOTTOM_FADE,
  CAPTION,
  CAPTION_EM,
  FEATHER,
  FRAME,
  LIGHT_MASK,
  LIGHT_MASKS,
  LINE,
  LINE_MASK,
  PICTURE_IMG,
  WORDMARK_BASE,
  WORDMARK_EM,
} from "./hero-styles";

const { caption } = homeContent.hero;

const SIZES = "100vw";
const QUALITY = 90;

function pictureProps(
  desktop: typeof heroEnvironment,
  portrait: typeof heroEnvironmentMobile,
  width: number,
  height: number,
  mobileWidth: number,
  mobileHeight: number,
  alt: string,
) {
  const base = { alt, sizes: SIZES, quality: QUALITY };
  const desktopProps = getImageProps({
    ...base,
    src: desktop,
    width,
    height,
  }).props;
  const portraitProps = getImageProps({
    ...base,
    src: portrait,
    width: mobileWidth,
    height: mobileHeight,
  }).props;
  return { desktop: desktopProps, portrait: portraitProps };
}

const env = pictureProps(
  heroEnvironment,
  heroEnvironmentMobile,
  2688,
  1512,
  1790,
  2240,
  "",
);
const house = pictureProps(
  heroHouse,
  heroHouseMobile,
  2688,
  1512,
  1790,
  2240,
  heroImageAlt,
);

const maskVars = {
  "--mask-living": `url("${lightsDesktopLiving.src}")`,
  "--mask-kitchen": `url("${lightsDesktopKitchen.src}")`,
  "--mask-reflection": `url("${lightsDesktopReflection.src}")`,
  "--mask-living-portrait": `url("${lightsMobileLiving.src}")`,
  "--mask-kitchen-portrait": `url("${lightsMobileKitchen.src}")`,
  "--mask-reflection-portrait": `url("${lightsMobileReflection.src}")`,
} as CSSProperties;

function ArtPicture({
  desktop,
  portrait,
  alt,
  eager = false,
}: {
  desktop: ReturnType<typeof getImageProps>["props"];
  portrait: ReturnType<typeof getImageProps>["props"];
  alt: string;
  eager?: boolean;
}) {
  return (
    <picture>
      <source
        media="(aspect-ratio < 1)"
        srcSet={portrait.srcSet}
        sizes={portrait.sizes}
      />
      <img
        src={desktop.src}
        srcSet={desktop.srcSet}
        sizes={desktop.sizes}
        width={desktop.width}
        height={desktop.height}
        alt={alt}
        className={PICTURE_IMG}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding={eager ? "async" : undefined}
      />
    </picture>
  );
}

/**
 * The single hero art stage: environment → grade → wordmark → house cutout
 * (true alpha occlusion) → light masks. Shape, not device width, chooses the
 * 16:9 or 4:5 cutout source. Geometry custom properties live on the hero
 * section (`hero-styles.ts`), shared with the entrance overlay.
 */
export function HeroArt() {
  return (
    <>
      {/* Preload the active aspect's environment + house before the body parse
          reaches the <picture> elements; both are eager + high priority. */}
      <link
        rel="preload"
        as="image"
        media="(aspect-ratio >= 1)"
        imageSrcSet={env.desktop.srcSet}
        imageSizes={env.desktop.sizes}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media="(aspect-ratio < 1)"
        imageSrcSet={env.portrait.srcSet}
        imageSizes={env.portrait.sizes}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media="(aspect-ratio >= 1)"
        imageSrcSet={house.desktop.srcSet}
        imageSizes={house.desktop.sizes}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media="(aspect-ratio < 1)"
        imageSrcSet={house.portrait.srcSet}
        imageSizes={house.portrait.sizes}
        fetchPriority="high"
      />

      <div
        className="pointer-events-none absolute inset-0 z-0 font-sans"
        style={maskVars}
        data-hero-art
        aria-hidden="false"
      >
        <div
          className={`${FRAME} ${FEATHER} z-0`}
          data-hero-scene
          aria-hidden="true"
        >
          <ArtPicture
            desktop={env.desktop}
            portrait={env.portrait}
            alt=""
            eager
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-1 [background-image:var(--veil-h-role),var(--veil-v-role)]"
          aria-hidden="true"
        />

        <div
          className={`${WORDMARK_BASE} text-white`}
          data-hero-wordmark
          aria-hidden="true"
        >
          eave<em className={WORDMARK_EM}>wood</em>
        </div>

        <div
          className={`${FRAME} ${FEATHER} z-3`}
          data-hero-scene
        >
          <ArtPicture
            desktop={house.desktop}
            portrait={house.portrait}
            alt={heroImageAlt}
            eager
          />
          <div className={BOTTOM_FADE} aria-hidden="true" />
        </div>

        <div
          className={`${FRAME} ${FEATHER} z-4`}
          data-hero-scene
          aria-hidden="true"
        >
          <div
            className={`${LIGHT_MASK} ${LIGHT_MASKS.living}`}
            data-hero-light="living"
          />
          <div
            className={`${LIGHT_MASK} ${LIGHT_MASKS.kitchen}`}
            data-hero-light="kitchen"
          />
          <div
            className={`${LIGHT_MASK} ${LIGHT_MASKS.reflection}`}
            data-hero-light="reflection"
          />
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-17.5 z-6">
          <div className={`${RAIL} flex justify-end`}>
            <p className={CAPTION} data-hero-caption>
              <span className={LINE_MASK}>
                <span className={LINE} data-hero-caption-line>
                  {caption.line1}
                </span>
              </span>
              <span className={LINE_MASK}>
                <span className={LINE} data-hero-caption-line>
                  <em className={CAPTION_EM}>{caption.line2}</em>
                </span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
