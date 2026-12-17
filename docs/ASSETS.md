# Eavewood — ASSETS.md

Served assets, brand files, provenance and rights. Update whenever served assets change.

- **Rule:** raw/source files and references stay out of version control (raw sources locally; reference material only under gitignored `references/`). Only processed, served assets are committed. Never put reference material in `public/`.
- **Status:** no final visual or brand assets exist yet (Stage 2+). Everything marked *Placeholder* must be replaced before ship.

## Served / committed assets

| Asset | Path | Role | Dimensions / format | Source & licence | Status |
|---|---|---|---|---|---|
| Placeholder icon | `src/app/icon.svg` | Browser tab placeholder, wired at scaffold | SVG | Original simple placeholder mark (letter "E") | **Placeholder** — replace in Stage 2E |
| Wordmark / logotype | — | Primary brand mark; wordmark text **EAVEWOOD** | SVG + tokens | Original (Stage 2E) | Not produced |
| Monogram / brand mark | — | One-colour mark, crisp at 16/32px, light/dark | SVG | Original (Stage 2E) | Not produced |
| Favicon / app icons | — | Browser + touch icons derived from mark; remove placeholder | SVG / PNG | Original (Stage 2E) | Not produced |
| OG / social card | — | Open Graph + Twitter preview | 1200×630 (PNG/JPG) with alt text | Original (Stage 2E/5) | Not produced |
| Fonts | — | Display / body / interface roles; ≤ 2 families, ≤ 160 KB woff2 total, subset, swap | WOFF2 + fallback stack | Web-licensed (open-source preferred); record foundry + licence | Not selected (Stage 2D) |
| Project imagery (AI) | — | Hero / story imagery for 4–5 projects | AVIF/WebP responsive; hero LCP ≤ 350 KB | AI-generated originals, art-directed for one world; log prompts/provenance below | Not produced (Stage 2/3) |
| Architectural drawings | — | Plans, sections, axonometrics, site diagrams, annotations | SVG / code-built | Original, code-built | Not produced (Stage 2/3) |
| Stock texture / atmosphere | — | Optional sparing secondary texture/atmosphere only; never the face of built work | AVIF/WebP | Licensed stock; record source URL, licence, date | Not used; requires approval |

### AI / drawing provenance log (fill as assets are created)

| Asset | Tool / method | Prompt / source notes | Date | Reviewer | Status |
|---|---|---|---|---|---|
| — | — | — | — | — | — |

### Stock licence log (if used)

| Asset | Source URL | Licence | Date | Notes |
|---|---|---|---|---|
| — | — | — | — | — |

## Brand & browser identity wiring

- **Name / casing:** Eavewood — one word; prose "Eavewood"; wordmark **EAVEWOOD**; descriptor "Studio" only in titles, metadata and speech ("Eavewood Studio").
- **Placeholder icon (scaffold):** replace with the Stage 2E mark/favicon; verify at 16px and 32px on light and dark.
- **Metadata:** wired at scaffold in `src/app/layout.tsx` + `src/lib/site.ts` — default title "Eavewood Studio — Architecture", template "%s — Eavewood Studio", description from the approved primary message, `metadataBase` placeholder `https://eavewood.com`, basic Open Graph/Twitter fields. **No OG image yet** (1200×630 pending Stage 2E/Stage 5). Finalise metadata copy in Stage 3/5.
- **Theme colour:** placeholder `#1c1a17` in `viewport` until Stage 2 colour tokens are locked.
- **Placeholder page:** `src/app/page.tsx` (minimal in-universe scaffold holding page, not a design) and `src/app/globals.css` (placeholder base only). Both are replaced in Stage 4.

## Reference material (local only — never committed, never served)

Location: `references/` (gitignored).

- **Source:** user's Figma board `MoodBoard & Ideating` — file key `s8v0UM1VPqcHzRbsT13Jrf`, node `0:1`. In scope: **ARCHITECTURAL STUDIO** cluster (36 tiles, images #18–#53). Out of scope: **VESPERA** fragrance cluster (#1–#17).
- **Access note:** Figma Starter-plan MCP quota was exhausted during Stage 1 inspection. The renders below are local zoomed crops of the 2048px full-board render for Stage 2 orientation only; fine detail for all tiles still needs a board export or quota reset.
- **Files saved:** `references/board-exports/board-overview.png`, `arch-r1-left.png`, `arch-r1-right.png`, `arch-r2-left.png`, `arch-r2-right.png`, `arch-r3-left.png`, `arch-r3-right.png`, `arch-r4-left.png`, `arch-r4-right.png`.
- **Rights:** reference images belong to their respective creators; they inform direction only and must never be reproduced, shipped, committed or placed in `public/`.
- **Notes:** `references/REFERENCES.md` (local-only working notes; Proposed until user approval).

## Asset hygiene checklist

- [x] `/references/` added to `.gitignore` before any reference material was saved.
- [x] Placeholder icon wired (not the default framework icon).
- [ ] Final wordmark, monogram, favicon/app icons and OG card produced and verified (Stage 2E/5).
- [ ] Font licences recorded; fallback stack tested.
- [ ] AI imagery provenance logged; stock (if any) licensed and recorded.
- [ ] Placeholder email and domain decisions tracked before public deploy.
- [ ] No reference material tracked in git or present in `public/`.
