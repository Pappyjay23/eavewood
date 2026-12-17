# Eavewood

Website for **Eavewood** — a fictional international architecture studio, presented in-universe as a creative showcase.

> **Status:** Stage 1 — Frame is complete and approved (17 Dec 2026). The scaffold gate is in place. **Stage 2 — Visual Anchor is next and not started.** The current page, metadata and icon are scaffold placeholders, not a design.

## Stack

- **Next.js 16.5.3** (App Router) · **React 19** · **TypeScript 5**
- **Tailwind CSS 4** (via `@tailwindcss/turbopack`)
- **Vercel** (deploy target) · **GitHub + CI** (lint, type-check, production build)
- Motion: GSAP + ScrollTrigger when needed; Lenis only if the scroll choreography requires it *(not installed yet)*

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with `tsc --noEmit` |
| `npm run build` | Create the production build |
| `npm run start` | Serve the production build locally |

## Project docs

- [`docs/PROJECT.md`](docs/PROJECT.md) — brief, canon, visual direction, stack, budgets and Quality Contract (authoritative)
- [`docs/ASSETS.md`](docs/ASSETS.md) — served assets, provenance, rights and placeholders
- [`AGENTS.md`](AGENTS.md) — operating contract for AI collaborators
- `references/` — local-only reference material (gitignored; never committed, never placed in `public/`)

## Naming & voice

- **Name:** Eavewood *(EEV-wood)* — always one word; wordmark **EAVEWOOD**. "Studio" is a descriptor in titles, metadata and speech ("Eavewood Studio"), not part of the name.
- **Thesis:** monumental in subject · serene in motion · exacting in detail.
- **Voice:** exacting modernist + warm humanist — exact without coldness; generous without fluff.
