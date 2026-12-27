import { RAIL } from "@/lib/layout";

/**
 * Tailwind class tokens for the Home hero. Geometry flows through CSS custom
 * properties set with arbitrary utilities; the `tall:` variant is the single
 * aspect-ratio breakpoint (strictly taller than wide → 4:5, otherwise 16:9),
 * declared in globals.css. No component CSS modules.
 */

/* Art geometry — 16:9 (landscape / square) defaults, then 4:5 overrides.
   Frame top clears the fixed header; the wordmark sits behind the roof and
   its size is capped so the italic d stops clear of the top-right caption. */
export const HERO_GEOMETRY = [
  "[--frame-ratio:16/9]",
  /* Landscape: let the photograph own the viewport (no 140cqh black mat).
     The stage spans the full width; frame-top solves for the same roofline
     anchor (~30.8% viewport height) so the wordmark stays in place. */
  "[--img-w:min(100cqw,200cqh)]",
  "[--frame-h:calc(var(--img-w)*9/16)]",
  "[--frame-top:max(calc(30.8cqh-var(--img-w)*0.125),56px)]",
  "[--roof-y:calc(var(--frame-top)+var(--frame-h)*0.2222)]",
  "[--wm-cap:calc((50cqw-clamp(16px,4.5cqw,40px)-7.2*clamp(12px,1.05cqw,14px)-16px)/2.01)]",
  "[--wm-size:min(calc(var(--img-w)*0.21),var(--wm-cap),calc((var(--roof-y)-88px)/0.661))]",
  "[--wm-top:calc(var(--roof-y)-var(--wm-size)*0.661)]",
  /* Portrait: 4:5 frame taller than the viewport, bottom-aligned; roofline at
     31% of the frame; --push slides it down (≤ 7cqh) so the wordmark keeps a
     109px top under the header while its shared baseline (0.807em below the
     wordmark top) sits ~3px above the roof, ink just touching. */
  "tall:[--frame-ratio:4/5]",
  "tall:[--frame-h:113.4cqh]",
  "tall:[--img-w:calc(var(--frame-h)*0.8)]",
  "tall:[--roof-inset:calc(var(--frame-h)*0.31)]",
  "tall:[--roof-y:calc(100cqh-var(--frame-h)+var(--roof-inset))]",
  "tall:[--m-fs:clamp(60px,19cqw,150px)]",
  "tall:[--wm-natural-top:calc(var(--roof-y)-0.807*var(--m-fs)-3px)]",
  "tall:[--push:clamp(0px,calc(109px-var(--wm-natural-top)),7cqh)]",
  "tall:[--frame-top:calc(100cqh-var(--frame-h)+var(--push))]",
  "tall:[--wm-size:var(--m-fs)]",
  "tall:[--wm-top:calc(var(--wm-natural-top)+var(--push))]",
].join(" ");

/** Shared frame geometry for the three art plates (environment, house, lights). */
export const FRAME =
  "absolute left-1/2 top-(--frame-top) aspect-(--frame-ratio) w-(--img-w) origin-[50%_42%] [translate:-50%_0]";

export const PICTURE_IMG =
  "absolute inset-0 block h-full w-full object-cover object-center";

/** Feather only the outermost landscape edges softly into the night field. */
export const FEATHER = [
  "mask-[linear-gradient(to_right,transparent_0%,#000_2.5%,#000_97.5%,transparent_100%)]",
  "mask-size-[100%_100%] mask-no-repeat",
  "tall:mask-none",
].join(" ");

export const BOTTOM_FADE =
  "absolute inset-x-0 bottom-0 h-[16%] bg-[linear-gradient(to_bottom,transparent,var(--color-black))] tall:h-[10%]";

/** House-light dim masks (only tungsten glazing/reflections dim). */
export const LIGHT_MASK = [
  "absolute inset-0 bg-[#040302] opacity-0",
  "mask-size-[100%_100%] mask-no-repeat mask-center",
].join(" ");

export const LIGHT_MASKS = {
  living:
    "mask-(--mask-living) tall:mask-(--mask-living-portrait)",
  kitchen:
    "mask-(--mask-kitchen) tall:mask-(--mask-kitchen-portrait)",
  reflection:
    "mask-(--mask-reflection) tall:mask-(--mask-reflection-portrait)",
} as const;

export const CAPTION = [
  "m-0 text-right",
  "text-[clamp(12px,1.05cqw,14px)] leading-tight tracking-wide text-ui-80 lowercase",
  "tall:text-[clamp(12px,3.3cqw,14px)]",
].join(" ");

export const CAPTION_EM =
  "font-serif-italic font-normal italic text-(--color-cream-90)";

/* Wordmark register — shared by the hero signature and the entrance aperture
   so both stay pixel-aligned. Plain inline flow (no flex) keeps `eave` and
   `wood` on one shared baseline; the italic half is scaled to optically match
   DM Sans's x-height. Colour is applied by each consumer. */
export const WORDMARK_BASE = [
  "absolute left-1/2 top-(--wm-top) z-2 block w-(--img-w) text-center",
  "px-[calc(var(--img-w)*0.01111)] [translate:-50%_0]",
  "text-(length:--wm-size) leading-[0.85] font-normal tracking-[-0.045em] whitespace-nowrap lowercase select-none",
].join(" ");

export const WORDMARK_EM =
  "font-serif-italic font-normal italic text-[0.96em]";

export const LINE_MASK = "block overflow-hidden pb-[0.14em] mb-[-0.14em]";
export const LINE = "block whitespace-nowrap";

/* Copy band — normal flow flex row on the shared 1200px rail, centred column
   in portrait. */
export const COPY = [
  RAIL,
  "pointer-events-none relative z-10 mt-auto flex flex-wrap items-end justify-center",
  "gap-[clamp(8px,min(1.6cqw,2.4cqh),24px)]",
  "pt-[clamp(4px,1.1cqh,12px)] pb-[clamp(8px,2.4cqh,28px)]",
  "tall:flex-col tall:items-center tall:gap-[clamp(8px,2cqh,16px)] tall:pt-0 tall:text-center",
].join(" ");

export const CARD =
  "relative flex-initial w-[clamp(150px,min(16.5cqw,25cqh),236px)] pointer-events-auto tall:hidden";

/** Headline stacked over the featured card, 8px gap, left-aligned cluster. */
export const LEAD_CLUSTER =
  "flex min-w-0 flex-[1_1_auto] flex-col items-start gap-2 tall:flex-none tall:items-center";

export const HEADLINE = [
  "m-0 max-w-full font-sans font-normal text-left text-white",
  "text-[clamp(18px,min(2.6cqw,4.2cqh),30px)] leading-[1.12] tracking-tight",
  "tall:text-center tall:text-[clamp(22px,min(7.8cqw,4.4cqh),34px)] tall:leading-[1.16]",
].join(" ");

export const HEADLINE_EM =
  "font-serif-italic font-normal italic text-(--color-amber)";

export const ASIDE = [
  "flex max-w-full flex-initial flex-col items-end gap-[clamp(10px,1.8cqh,16px)] text-right",
  "tall:max-w-[min(100%,21rem)] tall:items-center tall:text-center",
].join(" ");

export const NOTE = [
  "m-0 w-[clamp(180px,17cqw,260px)] max-w-full",
  "text-[clamp(12px,min(1.05cqw,2.1cqh),14px)] leading-relaxed tracking-[0.01em] text-muted",
  "tall:w-auto",
].join(" ");

/* Entrance overlay — CSS-shown only while <html data-entrance="pending">
   (the raw head gate; html carries group/root). */
export const ENTRANCE = [
  "pointer-events-none absolute inset-0 z-50 hidden overflow-hidden bg-black",
  "group-data-[entrance=pending]/root:block",
].join(" ");

export const ENTRANCE_FALLBACK =
  "not-[@supports_((-webkit-background-clip:text)_or_(background-clip:text))]:hidden";

export const ENTRANCE_GLOW = [
  "pointer-events-none absolute left-1/2 top-[calc(var(--wm-top)+0.425*var(--wm-size))] z-1",
  "h-[calc(var(--wm-size)*2.6)] w-[calc(var(--img-w)*0.86)] [translate:-50%_-50%] rounded-full opacity-0",
  "bg-[radial-gradient(50%_50%_at_50%_50%,rgba(253,185,106,0.28)_0%,rgba(253,185,106,0.14)_38%,rgba(253,185,106,0)_72%)]",
].join(" ");

export const APERTURE = [
  "text-transparent [-webkit-text-fill-color:transparent] opacity-0",
  "[background-image:var(--entrance-image)] bg-no-repeat bg-size-[190%_auto] bg-position-[74%_44%]",
  "bg-clip-text",
].join(" ");

/* Featured-card border shimmer (16:9 / square scenes only — the card is hidden
   in portrait). A 1px amber→transparent conic gradient rotates behind a rounded
   ring mask: 2.6 s draw + 2.6 s rest, transform + opacity only. */
export const CARD_TRACE = [
  "pointer-events-none absolute inset-0 z-2 rounded-[14px] p-px",
  "mask-[linear-gradient(#000_0_0),linear-gradient(#000_0_0)]",
  "[mask-clip:content-box,border-box] [mask-origin:content-box,border-box] mask-exclude",
  "not-[@supports_((-webkit-mask-composite:xor)_or_(mask-composite:exclude))]:hidden",
  "motion-reduce:hidden",
  "before:absolute before:left-1/2 before:top-1/2 before:aspect-square before:w-[170%] before:[translate:-50%_-50%]",
  "before:bg-[conic-gradient(from_0deg,rgba(253,185,106,0)_0deg,rgba(253,185,106,0.08)_46deg,rgba(253,185,106,0.34)_76deg,rgba(253,185,106,0.82)_100deg,rgba(253,185,106,0.94)_111deg,rgba(253,185,106,0)_124deg)]",
  "before:opacity-0 before:animate-card-trace before:content-['']",
  "group-data-[pulse=paused]/hero:before:[animation-play-state:paused]",
].join(" ");

export const DIM =
  "pointer-events-none absolute inset-0 z-8 bg-black opacity-0";
