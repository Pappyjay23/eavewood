<div align="center">

# Eavewood

**Monumental buildings, made for the people who live in them.**

An editorial architecture studio site built to showcase beautiful structures and the ideas behind them.

[Live demo](https://eavewood-vp.vercel.app) · Built by [Peace Jinadu-Paul](https://github.com/Pappyjay23)

</div>

![Eavewood Home hero — EAVEWOOD above a cantilevered lakeside house lit warmly at night, with the headline "Monumental buildings, made for the people who live in them."](docs/screenshots/home-hero-desktop.jpg)

## At a glance

- **Type** — Multi-page editorial site: Home, Selected Work register, seven project chapters, Studio, Contact and a custom 404
- **Focus** — Art direction, scroll choreography, motion systems, responsive layout and accessibility
- **Stack** — Next.js 16.5 (App Router) · React 19.3 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger
- **Lighthouse** — 100 Accessibility · 100 Best Practices · 100 SEO
- **Gallery** — [Full desktop and mobile screenshot gallery](docs/screenshots/README.md)

## The experience

Eavewood is an international architecture studio working across cultural and civic, commercial, residential and hospitality buildings. The site is composed as one continuous reading: **night → daylight → night**.

- **Home — After hours** — Opens on a lakeside house at night where the `eavewood` wordmark sits physically behind the roofline. An entrance through the wordmark settles into the hero, then the page moves through **Belief → Selected Work → Method → Warm hour → Studio → Invitation**. Selected Work is four full-bleed plates carried on a rising Daylight sheet; Method is a quiet folio of drawings and principles; Warm hour lingers on a dusk interior; Studio returns to black with amber facts and a closing invitation.
- **Selected Work & seven project chapters** — The `/work` register pairs seven hairline rows with a sticky uncropped 4:5 preview plate that follows the reading line, hover and keyboard focus. Each project opens into its own chapter: three **flagship** books (Northlight Hall, Ashgrove Retreat, Highwater Tower) with First marks sketches, an annotated Reading plate, a Daylight project book of site plans, plans, sections, elevations and exploded axonometrics, a Warm hour interior interlude, materials and record; and four **compact** chapters (Solstice Hall, Cove House, Windward Tower, Tidecliff House) with the same register in a tighter spread.
- **Studio** — Warm interiors from the work, the studio manifesto, four movements of method, the people, five fields of practice and an invitation.
- **Contact & 404** — A quiet typographic close with a direct studio address and copy-address interaction, closed by the night house; dead addresses land on a hand-drawn “missing sheet” 404.

## Snapshots

| Selected Work register | Northlight Hall — Overture |
| --- | --- |
| ![Selected Work register with seven hairline rows and the Northlight Hall preview plate](docs/screenshots/work-register-desktop.jpg) | ![Northlight Hall Night Overture with title and uncropped 4:5 dusk plate](docs/screenshots/northlight-overture-desktop.jpg) |

| Annotated Reading | The project book — Daylight drawings |
| --- | --- |
| ![Northlight Hall Reading section with numbered pins and the annotation legend](docs/screenshots/northlight-reading-desktop.jpg) | ![Northlight Hall project book showing ground floor plan, long section and north elevation](docs/screenshots/northlight-book-desktop.jpg) |

| Warm hour — Ashgrove Retreat | Studio |
| --- | --- |
| ![Ashgrove Retreat warm-hour interior at golden hour with caption](docs/screenshots/ashgrove-warm-hour-desktop.jpg) | ![Studio page headline "A small studio with a long view." above a warm skylit interior](docs/screenshots/studio-hero-desktop.jpg) |

| Home — Selected Work plates | Contact |
| --- | --- |
| ![Selected Work sheet with four full-bleed project plates in daylight](docs/screenshots/home-selected-work-desktop.jpg) | ![Contact page with "Tell us about the place.", studio email, actions and night-house bookend](docs/screenshots/contact-desktop.jpg) |

| Home — mobile | Selected Work — mobile | Studio — mobile | Contact — mobile |
| :---: | :---: | :---: | :---: |
| ![Home mobile hero](docs/screenshots/home-hero-mobile.jpg) | ![Work register mobile](docs/screenshots/work-register-mobile.jpg) | ![Studio mobile](docs/screenshots/studio-mobile.jpg) | ![Contact mobile](docs/screenshots/contact-mobile.jpg) |

More captures — including Studio interiors, the mobile project Overture, the mobile menu and the custom 404 — are in the [screenshot gallery](docs/screenshots/README.md).

## Engineering highlights

- **Scroll choreography that reverses and degrades gracefully** — Pinned and scrubbed GSAP + ScrollTrigger sequences drive the Home opening (Belief read → Daylight sheet rise with cascading labels), the Warm hour interior crossfades, the Studio facts and the Chapter warm-hour dip-to-dark. Animations touch transform and opacity only, scrub 0.4–0.8, reverse on scroll-back, clean up with `gsap.matchMedia()`, and every chapter has a composed reduced-motion alternative: static stacks, visible copy, native scroll, zero hidden content.
- **A project-book system drawn entirely in code** — Every plan, section, elevation, site diagram, move diagram and exploded axonometric across the seven chapters is an original inline SVG built from a shared drafting kit, with `role="img"` labels and figure captions. Chapters are data-driven from typed local content, so numbering and sections adapt to whichever optional chapters are present.
- **Accessible, custom interactions** — The Selected Work preview dialog is built with GSAP core and native DOM: FLIP from the clicked plate, prev/next crossfade, focus trap, inert background, scroll lock, Escape/backdrop close and focus return, with an instant reduced-motion path. The Reading plates use real pressed-state buttons and an always-visible legend; the contact Copy-address control offers a live status region and a selection fallback for non-secure contexts.
- **Exposure-led design system** — `src/app/globals.css` holds colour primitives, animation tokens and Night/Daylight semantic role maps; components consume roles only, never raw hex values. Typography is DM Sans paired with one Playfair italic accent per display heading; layouts share a 1200px rail. A custom Tailwind canonical-class lint (`npm run lint:tailwind`) runs alongside ESLint in `npm run lint`.
- **Route craft & motion details** — React 19.3 View Transitions morph the `/work` preview plate into the project cover while the header stays anchored; a route scroll manager lands forward navigations at the top while preserving Back/Forward restoration; CSS-only `cover-rise` / `cover-plate` entrances run on `/work`, project Overtures, Studio, Contact and 404; links prefetch only live routes.
- **Image & loading pipeline** — Self-hosted variable fonts via `next/font/local`; responsive AVIF/WebP through `next/image`; Home hero layers switch 16:9 ↔ 4:5 by aspect ratio with responsive preload hints; project covers carry high fetch priority; below-fold imagery and reveals load on approach. No analytics, cookies or third-party scripts.

## Tech stack

- [Next.js 16.5](https://nextjs.org/) — App Router, Turbopack builds, Cache Components, partial prefetching, metadata routes
- [React 19.3](https://react.dev/) + [TypeScript 5](https://www.typescriptlang.org/)
- [Tailwind CSS v4.3](https://tailwindcss.com/) — CSS-first theme setup with a custom canonical-class check
- [GSAP 3.15](https://gsap.com/) — ScrollTrigger timelines and core FLIP interactions
- `next/font/local` — self-hosted DM Sans (opsz + wght) and Playfair Display italic
- [Playwright](https://playwright.dev/) — lean cross-browser smoke suite (Chromium + WebKit)
- [Vercel](https://vercel.com/) — hosting target

## Run locally

**Prerequisites:** Node.js 22+ and npm. No environment variables are required for local development.

```bash
git clone https://github.com/Pappyjay23/eavewood.git
cd eavewood
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build     # production build
npm run start     # serve the production build
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint + canonical Tailwind class check |
| `npm run lint:tailwind` | Verify every Tailwind utility is canonical |
| `npm run typecheck` | Generate Next route types + `tsc --noEmit` |
| `npm run test:e2e` | Playwright smoke suite (Chromium + WebKit) against the production build on port 3100 |

To run the browser suite the first time:

```bash
npx playwright install chromium webkit
npm run build
npm run test:e2e
```

**Deploying on Vercel:** import the repository; no configuration is required. The canonical origin for metadata, Open Graph and `sitemap.xml` resolves from `NEXT_PUBLIC_SITE_URL` when set, otherwise Vercel’s production URL, falling back to `https://eavewood.com` (see `.env.example`).

## Project structure

```text
src/
  app/                 routes (Home, /work, /work/[slug], /studio, /contact), layout + metadata, sitemap, robots, 404
  components/
    home/              hero + opening sequence, Selected Work, Method, Warm hour, Studio, Invitation, preview dialog
    work/              register + project chapter sections, media map
      drawings/        shared SVG drafting primitives and per-project plan/section/axon sets
    studio/            Studio chapter sections
    contact/           Contact close + copy-address action
    layout/            header, footer, mobile menu, route scroll manager
    ui/                ActionPill, icons, masthead
  content/             typed local content: site, home, work, projects, studio, contact, not-found
  lib/                 rail, GSAP setup, SEO metadata helper, work preview event bus
  assets/              hero layers, project plates, warm-hour interiors, sketches, reading plates
  app/fonts/           self-hosted DM Sans + Playfair Display italic woff2
docs/
  screenshots/         desktop + mobile capture gallery
  PROJECT.md           brief, canon, visual contract, decisions
  MOTION.md            choreography, pins, reduced-motion alternatives, QA log
  ASSETS.md            served assets, provenance and usage
tests/e2e/             Playwright smoke suite
scripts/               canonical Tailwind class lint
```

## Notes

- Project imagery was generated with Google Flow and art-directed for one world; architectural drawings, site plans, sections and axonometrics are original code-built SVG.
- Studio enquiries use the in-universe address `studio@eavewood.com` — there is no form backend, and the site sets no cookies, analytics or PII.
- Motion, scroll choreography and reduced-motion alternatives are documented in [docs/MOTION.md](docs/MOTION.md); visual rules and decisions in [docs/PROJECT.md](docs/PROJECT.md); asset provenance in [docs/ASSETS.md](docs/ASSETS.md).

## Credits

Designed and built by [@Pappyjay23](https://github.com/Pappyjay23).
