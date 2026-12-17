# Eavewood — PROJECT.md

Living brief, canon and contract for the Eavewood website. Authoritative source for settled decisions; remove stale entries rather than keeping history.

- **Project:** Eavewood — website for an international architecture studio (fictional practice, presented in-universe)
- **Slug / package name:** `eavewood`
- **Mode:** Hybrid flagship (one authored system across routes)
- **Stage status:** Stage 1 — Frame **complete and approved** (17 Dec 2026). Stage 2 — Visual Anchor **not started**. Workspace scaffolded at the scaffold gate (17 Dec 2026): Next.js 16.5.3 (App Router) + TypeScript + Tailwind CSS 4.3.3; placeholder page, metadata and icon wired; local git initialised with a CI workflow.
- **Definitions:** **Approved** = settled · **Proposed** = suggested, awaiting approval · **Provisional** = working, may change after visualisation/testing · **Open** = unresolved.
- **References:** local-only under `references/` (gitignored). Never commit reference material or place it in `public/`. Reference inventory and working notes live in `references/REFERENCES.md`.

---

## 1. Concept & canon (Approved)

- **The studio:** Eavewood is a fictional, team-led architecture practice working internationally with no fixed home city. It designs monumental, iconic buildings across cultural/civic, commercial, residential, government and pavilion work.
- **Presentation:** fully in-universe and played straight — **no concept/demo label**. No founder-surname mythology; the studio speaks as "we / the studio." A small named team may appear in credits if useful.
- **Emotional thesis:** **Monumental in subject · serene in motion · exacting in detail.**
  - Cinematic & monumental → subject and first impression: scale, light, mass, gravity.
  - Serene & contemplative → pacing: slow, weighty, negative space, long silences.
  - Cerebral & exacting → the system: architectural grid, drawing logic, annotations, measured typography.
- **Lead experiential goal:** a **cinematic first impression**. No single reference leads; all four ARCHITECTURAL STUDIO reference sub-groups are source material.
- **Blend principle:** *blend, don't ban* — informed originality (adopt what works, adapt what fits better, combine complementary ideas, invent only where it genuinely helps). No novelty for its own sake; no blanket rejection of familiar UI grammar (stats, pills, cards) — curate and elevate.
- **Work spread:** do not box the studio into one typology. 4–5 projects across monumental/iconic work — cultural/civic, commercial/business, residential, government, pavilions.

## 2. Landscape & opportunity

- **Category:** premium architecture studio websites and luxury real-estate-adjacent showcases.
- **What the audience knows today:** minimal portfolios, dusk villa heroes with oversized type, dark luxury UI, plan/section sheets, stat counters, pill controls and card grids.
- **Clichés / pitfalls to avoid:** stock-style villa renders passed off as the studio's work; copy-pasted real-estate template sameness; unexamined hero + stat/pill/card defaults; abstract Greek/Latin naming; luxury-sales copy ("timeless elegance", "bespoke solutions"); fabricated endorsements tied to real institutions or people; shipping placeholders.
- **Distinctive angle:** *For design-literate viewers and award juries, Eavewood is the architecture showcase that stages monumental buildings with cinematic calm and proves them with the architect's own drawing table — because every image, drawing and line of copy is authored in one coherent world rather than assembled from a real-estate template.* (Approved as part of Stage 1.)

## 3. Audience, goal & success criteria (Approved)

- **Audience:** design-literate viewers, awards/gallery juries, peers and potential collaborators — people who judge taste, craft and execution.
- **Purpose:** pure creative showcase — land a cinematic first impression and be remembered. No lead-generation, sales-funnel or SEO-growth mandate.
- **Success criteria:** portfolio standout · awards/gallery-calibre · technical showpiece — verified through the Quality Contract (§8).
- **Non-goals (out of scope):** Journal/Notes, Services page, individual people pages, CMS, multilingual localisation, analytics/tracking, form backend, e-commerce.

## 4. Naming & brand baseline

- **Name (Locked 17 Dec 2026):** **Eavewood** — coined from *eave + wood*. Pronounced **EEV-wood** (rhymes with "weave good").
- **Exact casing:** always one word. Prose: **Eavewood**. Wordmark: **EAVEWOOD**. Never "EaveWood", "Eave Wood" or "Eavewood Studio" as the mark.
- **Descriptor usage:** "Studio" / "Architecture Studio" is a descriptor only — used in page titles, metadata and speech ("Eavewood Studio"); it is **not** part of the name or wordmark.
- **Availability notes (17 Dec 2026):** `eavewood.com`, `eavewood.studio`, `eavewood.design` unregistered at RDAP check; quick web search found no exact business. Not trademark clearance. Social handles still to verify in a browser. Domain registration/purchase TBD at ship.
- **Personality attributes:** exacting · warm · monumental · serene · authored · restrained.
- **Voice:** **exacting modernist + warm humanist** — *exact without coldness; generous without fluff.*
  - **Do:** precise about material, light, form and method; attentive to how buildings hold people; short, plain, confident sentences; active verbs; first-person plural "we / the studio."
  - **Don't:** sales adjectives ("timeless elegance", "bespoke solutions", "where vision meets form", "unparalleled luxury"), exclamation marks, hype, jargon walls, urgency.
  - *Illustrative only* — Do: "Stone that holds the evening light. Rooms that ask people to stay." Don't: "Timeless luxury living, bespoke to you."
- **Tagline / signature line:** Open — to be set in Stage 3 copy.
- **Brand identity assets:** wordmark, monogram, favicon/app icons, OG/social card and usage guardrails are produced in Stage 2/3 and replace placeholders — names never change. See `docs/ASSETS.md`.
- **Naming research notes (local only):** shortlisted/considered names and screening results were reviewed in conversation; **Eavewood** selected. No other name is in play.

## 5. Message & content plan (Approved Stage 1)

### Message hierarchy

- **Primary message:** Eavewood is an international architecture studio making monumental, iconic buildings — cultural and civic, commercial, residential and pavilions — with exacting craft and human warmth.
- **Supporting pillars / proof points:**
  1. **Monumental range** — 4–5 projects across typologies and regions.
  2. **Exacting craft** — plans, sections, axonometrics, material logic and detail, shown through project-book sheets.
  3. **Warm humanism** — buildings made to be lived in and held.
- **CTA intent:** an invitation, not a funnel — "Start a conversation."
- **Tone reminders:** exacting + warm; specific over adjectives.

### Routes / IA

| Route | Role |
|---|---|
| `/` | **Home** — cinematic entry → thesis/manifesto → two featured project scenes → method in brief → studio presence → invitation. A complete arc, not a router. |
| `/work` | **Selected Work** — architectural register/plate (typographic index, metadata, hover/focus imagery — not a card grid). 4–5 projects. |
| `/work/[slug]` | **Project chapters** — **3 flagship case studies** + **1–2 compact project pages**: brief, narrative, drawings/diagrams, image sequences, detail moment, facts, next-project handoff. |
| `/studio` | **Studio** — philosophy, method, team/people, consistent invented facts (founded, countries, works, capabilities); no real third-party names or endorsements. |
| `/contact` | **Contact** — closing invitation, studio email (in-universe placeholder, flagged) and copy-address interaction; no form backend. |
| `404` | **Designed state** — composed "missing drawing" moment; links home/work. |

No Journal/Notes, Services or individual people pages. Optional extras require an explicit decision.

### Per-route content plan

**Content owner:** AI partner drafts all copy and invented facts; user approves every piece of canon. **Status:** not started — all copy to be written and approved in Stage 3. No placeholder may ship (no lorem ipsum, no "Project 01").

| Route | Purpose / key message | Content needs | Owner | Status |
|---|---|---|---|---|
| `/` Home | Cinematic first impression; who Eavewood is; pull into the work | Opening headline + support line; manifesto; 2 featured project teasers; 3 principles; studio line; invitation; nav/labels/scroll cue; metadata; alt texts | AI drafts → user approves | Not started (Stage 3) |
| `/work` | Show breadth as an architectural register | Headline/intro line; register labels; 4–5 projects with program, location, year, status; hover/focus microcopy; metadata; alt text | AI drafts → user approves | Not started (Stage 3) |
| `/work/[slug]` | Prove craft + warmth in chapters | 3 flagship + 1–2 compact: facts (name, location, year, program, status, client type, size), brief, narrative, drawing captions/annotations, closing line, next-project link, metadata, alt text | AI drafts → user approves | Not started (Stage 3) |
| `/studio` | Real-practice weight — method and people | Philosophy/manifesto; approach/method; small named team; consistent invented facts; capabilities; no real third-party names | AI drafts → user approves | Not started (Stage 3) |
| `/contact` | Calm, confident close | Invitation line; studio email (flagged placeholder); copy-address microcopy; response note; metadata | AI drafts → user approves | Not started (Stage 3) |
| `404` | In-world dead end | Short missing-drawing line; links home/work | AI drafts → user approves | Not started (Stage 3) |
| Global | Identity & wayfinding | Nav/footer labels; aria/focus copy; metadata patterns; OG 1200×630; icons; `themeColor`; footer line | AI drafts → user approves | Not started (Stage 3) |

### Content readiness & canon to invent (Stage 3)

- Studio story and founding year; small named team; principles/method; 4–5 project identities (names, locations worldwide, typologies, years, statuses, facts); studio numbers/capabilities; contact email (flagged placeholder until a real inbox exists).
- **Final proofread:** AI copy edit + user sign-off before ship.
- **Claims:** invented studio/project facts are allowed and must stay internally consistent. No real institution/person endorsements, no real award names or press logos, no real people as clients/testimonials.

## 6. Approved visual direction & Visual Contract

**Status: pending — Stage 2 (Visual Anchor).**

What is settled now:

- **Thesis:** monumental in subject · serene in motion · exacting in detail.
- **Entry priority:** cinematic first impression. No single reference leads; all four ARCHITECTURAL STUDIO sub-groups are source material (dusk monument heroes; architect's project-book sheets; dark luxury editorial & interiors; light/airy pages).
- **Imagery strategy:** AI-generated original visuals as the core imagery (art-directed into one coherent world) + code-built drawings (plans, sections, axonometrics, diagrams, annotations) as the core technical layer. Licensed stock only as sparing secondary material texture/atmosphere — never as the face of the studio's built work. Provenance/rights recorded in `docs/ASSETS.md`.
- **Palette temperature (dark vs light):** **Open** — test in Stage 2 with a visual anchor. Dusk-monument hero energy is a *Proposed* entry instinct only.
- **Reference scope:** only the 36 tiles under ARCHITECTURAL STUDIO in the Figma board (`MoodBoard & Ideating`, file `s8v0UM1VPqcHzRbsT13Jrf`). The VESPERA fragrance cluster is unrelated and excluded.
- **To lock in Stage 2/3:** Creative Anchor Brief, lead/supporting reference roles with take/leave notes, typography roles and tokens, colour roles and contrast checks, wordmark/monogram/favicon/app icons/OG card, imagery art-direction rules, signature details, motion principles.

Reference material stays in local `references/` only — never committed, never in `public/`.

## 7. Technical direction & stack (Approved)

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS; content in typed local files (no CMS); deploy target Vercel; GitHub repo + CI checks (lint, type-check, production build); GSAP + ScrollTrigger as needed; Lenis only if the scroll choreography genuinely requires it; **no new dependency without approval**; no secrets client-side.
- **Scaffold gate (17 Dec 2026):** folder/session `eavewood`; package name `eavewood`; versions: **Next.js 16.5.3** (App Router, Turbopack, Cache Components + Partial Prefetching per official starter), **React 19.3.1**, **Tailwind CSS 4.3.3** (via `@tailwindcss/turbopack`), **TypeScript 5**, **ESLint 10**. Naming/title/description placeholder single source: `src/lib/site.ts`; metadata + viewport in `src/app/layout.tsx` (title default "Eavewood Studio — Architecture", template "%s — Eavewood Studio"; `metadataBase` placeholder `https://eavewood.com`; `themeColor` placeholder `#1c1a17`); placeholder icon `src/app/icon.svg` (auto-wired file convention, no default framework icon); placeholder page `src/app/page.tsx`; base placeholder styles `src/app/globals.css`.
- **CI:** `.github/workflows/ci.yml` — Node 22, `npm ci`, lint, type-check, production build on pushes to `main` and pull requests (will run once pushed to GitHub; no remote created yet).
- **Device / browser matrix:** viewports 1440 / 1024 / 390 / 375; 200% zoom/reflow; browsers Chrome, Safari/iOS, Firefox, Edge (current); reduced-motion equivalent verified.
- **Performance budgets:**
  - Core Web Vitals (mobile): **LCP ≤ 2.5s · INP ≤ 200ms · CLS ≤ 0.1**.
  - Lighthouse (production, mobile): **Performance ≥ 90 · Accessibility 100 · Best Practices 100 · SEO 100**.
  - First-load JS **≤ 200 KB gzipped per route**.
  - Fonts **≤ 2 families / ≤ 160 KB total woff2**, subset, display-swap, metric-matched fallback.
  - Hero LCP image **≤ 350 KB** (AVIF/WebP); above-the-fold total **≤ ~1.2 MB**; below-fold lazy-loaded with explicit dimensions.
- **Asset strategy:** original AI visuals + code-built drawings; raw/source files stay out of version control; only processed, served assets are committed; fallback path if generation is blocked (re-crop, alternate variants, typographic/drawing-led section); provenance/rights in `docs/ASSETS.md`.
- **CI gates on push:** lint, type-check, production build. No deployment yet.

## 8. Quality Contract / Definition of Done (Approved)

- **Code:** lint, type-check, production build green; CI on push; no dead code/dev leftovers; tokens in one source; dependencies approved.
- **Browser QA:** 1440 / 1024 / 390 / 375 verified; Chrome, Safari/iOS, Firefox, Edge; no console errors/warnings; no horizontal overflow; no layout shift; 404 + error boundary; links verified; image/font fallbacks tested.
- **Responsive:** mobile is designed, not shrunk; touch targets ≥ 44px; touch and pointer both work.
- **Accessibility:** semantic landmarks/headings; real text; alt strategy (meaningful images described, decorative `aria-hidden`); labelled icon-only controls; keyboard paths + visible focus; focus management/inert for overlays; contrast ≥ 4.5:1 body, ≥ 3:1 large/UI; 200% zoom/reflow; reduced-motion alternative for every key moment; valid ARIA; screen-reader pass.
- **States & resilience:** nav default/hover/focus/active/current; index hover/focus; image loading and failure fallback; 404 + error boundary; no autoplay sound; any video only with controls.
- **Brand & browser identity:** exact Eavewood casing; wordmark/monogram/favicon crisp at 16/32px (no default framework icon); title/description/`themeColor`; OG 1200×630 with alt; consistency across header, footer, metadata, README and microcopy.
- **Motion:** transform/opacity only; no layout or filter animation; scroll choreography scrubbed and reversible — never snapping or hijacking; GSAP/ScrollTrigger/SplitText cleaned up; offscreen/hidden loops paused; smooth on low-power/mobile; composed reduced-motion equivalent.
- **Performance:** meet CWV, Lighthouse and weight budgets; optimised images with explicit aspect containers; priority/preload hero media; below-fold lazy; throttled mobile + real-device/cross-browser spot checks.
- **Security/privacy/legal:** no secrets in repo or client; no analytics/cookies/PII; provenance and rights in `docs/ASSETS.md`; invented claims internally consistent; no real third-party endorsements; placeholder email tracked and non-misleading.
- **Docs & hygiene:** `AGENTS.md`, `docs/PROJECT.md`, `docs/ASSETS.md` current; `/references/` gitignored; `references/REFERENCES.md` local-only; deviations listed.
- **Ship gate:** live URL serves the latest build; OG image and icon URLs return 200; README with pitch, hero screenshot, live link, stack and commands; repo About set; post-ship retro and taste note.

## 9. Legal, privacy & licensing

- **Fictional studio, presented in-universe:** invented facts, people, projects and clients are allowed and kept internally consistent. **No** fabricated endorsements tied to real institutions or real people — no real award names, press logos, or real individuals as clients/testimonials.
- **Contact:** no form backend, no analytics/cookies/trackers, no PII collected. The studio email is an in-universe placeholder flagged in `docs/ASSETS.md` until a real domain/inbox exists; it must never route to a real third party's inbox.
- **Assets:** AI-generated imagery + code-built drawings; licensed stock only as sparing secondary texture, with licences/provenance recorded in `docs/ASSETS.md`.
- **Fonts:** web-licensed (open-source preferred) and recorded in `docs/ASSETS.md`.
- **Secrets:** none client-side, none in repo. **Repo licence:** Open — decide at ship.
- **References:** local-only; `references/` gitignored; never in `public/`.

## 10. Active decisions (dated)

- **2026-12-17 — Stage 1 (Frame) signed off.** Creative Brief, Canon, message/content plan, performance budgets and Quality Contract approved as written.
- **2026-12-17 — Project mode:** Hybrid flagship — one authored system (one world, one grid, one motion language; zero default page templates). Lean routes; 4–5 projects (3 flagship + 1–2 compact).
- **2026-12-17 — Name locked:** **Eavewood** (EEV-wood); wordmark **EAVEWOOD**; "Studio" descriptor only.
- **2026-12-17 — Positioning:** fictional in-universe studio, pure creative showcase; success = portfolio standout, awards/gallery-calibre, technical showpiece.
- **2026-12-17 — Emotional thesis:** monumental in subject, serene in motion, exacting in detail; lead goal = cinematic first impression.
- **2026-12-17 — Voice:** exacting modernist + warm humanist; copy drafted by AI, approved by user.
- **2026-12-17 — Imagery strategy:** AI-generated originals + code-built drawings as core; licensed stock only as sparing secondary texture/atmosphere.
- **2026-12-17 — Stack approved:** Next.js (App Router) + TypeScript + Tailwind CSS on Vercel; typed local content; GSAP + ScrollTrigger as needed; GitHub + CI.
- **2026-12-17 — Contact/analytics:** kept light — designed closing invitation + direct email/copy-address; no form backend, no analytics/cookies/PII; placeholder email flagged.
- **2026-12-17 — References:** only ARCHITECTURAL STUDIO tiles in scope; VESPERA cluster excluded; blend approach applies.
- **2026-12-17 — Scaffold gate executed:** working directory/session `eavewood`; Next.js 16.5.3 App Router + TypeScript + Tailwind CSS 4.3.3 scaffolded with package name `eavewood`; title, description, `metadataBase`, `themeColor` placeholder, OG/Twitter basics and placeholder icon wired; placeholder page only; workspace docs (`AGENTS.md`, `docs/PROJECT.md`, `docs/ASSETS.md`, `references/REFERENCES.md`) and CI workflow created; local git initialised; `references/` confirmed gitignored; lint, type-check and production build pass.

## 11. Deviations

- **17 Dec 2026 — folder rename workaround:** the original `architectural-studio` folder could not be renamed in place (locked by a running process). Created `eavewood` alongside it, moved the session and scaffolded there. As of scaffold close, the empty old `architectural-studio` folder remains locked by the host process and needs one-time removal once released. The final slug, package name and session directory are `eavewood` — no later renaming.
- **17 Dec 2026 — GitHub remote / Vercel deploy:** not created yet (deferred to ship). CI workflow is committed locally and will run once the repo is pushed. Social handles check and domain registration still open.

## 12. Open questions

- **Palette temperature** (dark imagery + light reading pages vs evening-throughout vs light-led) → test in Stage 2 visual anchor.
- **Typography, colour tokens, wordmark/monogram/favicon/app icons, OG card** → Stage 2D/2E.
- **Project canon, team names, studio facts, tagline, full copy** → Stage 3 (AI drafts; user approves).
- **Social handles verification** + domain registration decision (`eavewood.com` / `.studio` / `.design` free at 17 Dec 2026 check) → before public deploy.
- **Contact placeholder email** → finalise before public deploy.
- **Repo licence** → decide at ship.
- **Figma access:** Starter-plan MCP quota was exhausted during Stage 1 board inspection; Stage 2 close-up inspection of the 36 tiles needs a board export or a quota reset.
- **GitHub remote + Vercel deploy** → not created yet (local git only; CI workflow ready). Create at ship — requires the user's GitHub/Vercel accounts and domain decision.
- **Stage 2 reference synthesis** (inventory, clusters, take/leave notes, lead/supporting roles) → not started.
