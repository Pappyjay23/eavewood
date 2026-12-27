import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { RouteScrollManager } from "@/components/layout/route-scroll-manager";
import { siteConfig } from "@/lib/site";
import "./globals.css";

/**
 * Two self-hosted variable families (Stage 2D rev 3, approved 18 Dec 2026):
 * DM Sans 400–800 (opsz + wght) + Playfair Display italic 400–900 (italic voice only).
 * next/font/local preloads, hashes and metric-adjusts the fallbacks — no third-party request.
 */
const dmSans = localFont({
  src: "./fonts/dmsans-latin-var.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-dm-sans",
  display: "swap",
});

const playfairItalic = localFont({
  src: "./fonts/playfair-display-italic-var-latin.woff2",
  weight: "400 900",
  style: "italic",
  variable: "--font-playfair-italic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  applicationName: `${siteConfig.name} ${siteConfig.descriptor}`,
  openGraph: {
    type: "website",
    locale: "en",
    url: siteConfig.url,
    siteName: `${siteConfig.name} ${siteConfig.descriptor}`,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage.path,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: siteConfig.ogImage.path, alt: siteConfig.ogImage.alt }],
  },
};

// Locked Stage 2D Night ground.
export const viewport: Viewport = {
  themeColor: "#0b0b0b",
};

/**
 * Parser-blocking entrance gate (docs/MOTION.md §2.1). Runs before first paint
 * so first visit paints the black overlay and every load paints the hero at
 * embers with copy gated — never an un-gated flash. Skipped under reduced
 * motion; the motion controller clears the timer on mount.
 */
const ENTRANCE_GATE = `(function(){try{var d=document.documentElement;if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;var k="ew-entered",f=new URLSearchParams(location.search).get("intro")==="1",s=false;try{s=sessionStorage.getItem(k)==="1"}catch(e){}var n=f||!s;d.setAttribute("data-arrival","pending");if(n){d.setAttribute("data-entrance","pending");try{sessionStorage.setItem(k,"1")}catch(e){}}window.__ewGateTimer=setTimeout(function(){d.removeAttribute("data-arrival");d.removeAttribute("data-entrance")},f?120000:12000)}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${playfairItalic.variable} group/root`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: ENTRANCE_GATE }} />
      </head>
      <body className="overflow-x-clip font-sans">
        <RouteScrollManager />
        {children}
      </body>
    </html>
  );
}
