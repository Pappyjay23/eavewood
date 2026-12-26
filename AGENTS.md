<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# Eavewood — operating contract

Short operating contract for AI collaborators. **Authoritative decisions:** `docs/PROJECT.md`. **Served assets & provenance:** `docs/ASSETS.md`. **Local reference notes:** `references/REFERENCES.md` — gitignored; never commit reference material or place it in `public/`.

## Roles & approvals

- **User:** creative director and owner of taste, canon, approvals and final judgement.
- **AI partner:** researcher, art director, UX strategist, design/dev partner, critic and verifier.
- Never silently promote **Proposed** to **Approved**; mark deviations explicitly; ask instead of inventing undocumented creative decisions.
- No new dependency without approval. No work beyond the approved stage and scope.

## Stage status & gates

- **Stage 1 — Frame:** complete and approved 17 Dec 2026. Scaffold gate executed 17 Dec 2026.
- **Stage 2 — Visual Anchor:** complete and approved 18 Dec 2026 (2A–2F: Home anchor, tokens, brand identity, Visual Contract).
- **Stage 3 — Build:** in progress (Home story locked; choreography spec in `docs/MOTION.md`). GSAP + ScrollTrigger approved. **26 Dec 2026:** Home hero, shared 1200px rail, mobile menu, mobile overflow fix, custom 404, canonical Tailwind pass and the combined Belief → white-sheet opening approved. **26 Dec 2026 later:** Selected Work rebuilt as four full-bleed clear image plates on the rising Daylight sheet (no visible title — sr-only h2; 01 Northlight Hall museum pavilion / 02 Solstice Hall bronze crown hall / 03 Ashgrove Retreat interior / 04 Highwater Tower; Stillwater hero-only; plates fill the full viewport from the top edge behind the fixed Daylight header (no white lip/top clearance; copy inset 76/84/92px below header), desktop 4-up with 3px white seams, mobile full-height snap strip; images unblurred with only slight dark local scrims (top 28%, bottom 20%, left 16%; no white overlays; all plates white + amber Night type); labels cascade 1.56–2.0 as the sheet rises, dwell 2.0–2.35, header swap .8213, pin `+=235%`, `scrub: 0.6`; WorkReel deleted). Preview dialog added (portal + custom GSAP core FLIP, 58/42 desktop split, facts, prev/next wrap, Esc/backdrop/close, focus trap, inert background, scroll lock, focus return, reduced 0.12s crossfade) wired to all plates + hero card; prev/next switching uses four stacked eager plates with a soft directional crossfade (outgoing drifts −16px/scales 1.018 and fades over .42s; incoming enters from +22px / scale 1.03→1 over .56s; copy follows at +.06s; direction reverses on Previous; reduced instant). Hero landscape stage widened to fill the viewport (`--img-w:min(100cqw,200cqh)`, roofline 30.8cqh, vertical wordmark cap, 2.5% side feather, z-7 bottom scrim 58%/42%, portrait untouched); headline stacks above the featured card with an exact 8px gap; featured card now Northlight Hall (museum crop, opens preview); `View selected work` CTA scrolls to the sheet landing. Flow-selected plates wired into `src/assets/work-*.jpg` (1856×2304). **`/work` Selected Work register built 26 Dec 2026, switched to Night register same day (awaiting review):** Night editorial gallery register breaking from Home's image grid — heading `Work, in full light.` (white sans + amber Playfair italic `full light`), lead, seven projects in shared `src/content/work.ts` (01–04 Home selected + 05 Cove House, 06 Windward Tower, 07 Tidecliff House) with new assets; top tightened (`pt-24/md:pt-26/lg:pt-28`, H1 `mt-8/lg:mt-12`), default Night header + Night footer seamless (`SiteHeader initialSkin` prop removed); desktop 7-col hairline rows + 5-col sticky frameless uncropped 4:5 preview plate (hairline border, `rounded-xs`, no white card/mat) that crossfades via 300ms opacity/translate; active row = `focusIndex ?? hoverIndex ?? scrollIndex`: desktop ScrollTrigger reading line at 60% scroll-syncs the active row and preview (default 01, reverses up, holds 07 at bottom, handles jumps/reload), pointermove hover overrides, scroll clears stationary hover, mouse leave/blur fall back to scroll row, keyboard focus persists inside register; persistent amber active-row hairline; preview `aria-hidden`; mobile inline uncropped 4:5 dark hairline plates (`max-w-105`), whole row link, no hover-only info; no pin/scrub/parallax; reduced motion instant with scroll sync still active; project routes `/work/[slug]` are the next unit (prefetch off until built). Remaining Flow imagery, project pages, `/studio`, `/contact` routes, page-level canon approval and OG refresh remain queued.
- **Quality Contract / Definition of Done:** `docs/PROJECT.md` §8. No placeholder copy or assets may ship.

## Code standards

- Stack: Next.js 16.5.3 (App Router) + TypeScript + Tailwind CSS 4; typed local content; Vercel; GitHub + CI. Read the bundled Next docs in `node_modules/next/dist/docs/` before using unfamiliar APIs — this version has breaking changes.
- Single source for design tokens once Stage 2 locks them; no ad-hoc colour/type drift. `src/app/globals.css` holds only fonts, colours, base styles and animation tokens/keyframes — type sizes, spacing and blur are Tailwind utilities in components.
- **Tailwind hygiene — fix and avoid `tailwindcss(cssConflict)`:** never leave two utilities that set the same CSS property at the same variant on one element (e.g. two padding, font-size, tracking, colour or width utilities). Keep one authoritative utility per property, switch values with explicit variants (`lg:`, `hover:`, `focus-visible:`, `motion-reduce:`), and keep `text-*` size vs colour unambiguous (arbitrary lengths/`text-(length:…)` for size, theme colour utilities for colour).
- **Tailwind canonical classes — zero `suggestCanonicalClasses` suggestions (clean editor):** write canonical Tailwind v4 utilities (`bg-black`, `bg-(--token)`, `mask-(--var)`, `mask-size-[…]`, `mask-no-repeat`, `mask-exclude`, `text-[clamp(…)]`, `text-(length:--var)`, `leading-tight`, `tracking-widest`, `z-1`, `bg-linear-to-b`, `aspect-16/10`, `aspect-video`, `backdrop-blur-md`, `@container-size`, `not-[@supports_(…)]`, `max-w-87.5`, `h-7.5`, `rounded-t-xl`, `pt-19`, …) and no underscore padding around `+`/`-` inside arbitrary `calc()`. Pixel values on Tailwind's scales are written as canonical scale values (`h-7.5` = 30px, `max-w-120` = 480px, `leading-3.5` = 14px), not `[…px]`; arbitrary brackets stay only where no scale token exists (e.g. `rounded-[5px]`, `w-[62.86%]`). `npm run lint` runs ESLint **and** `scripts/lint-tailwind.mjs` (now including spacing-scale, radius and rem-calc conversions); fix every finding before closing a unit. In the editor, `tailwindCSS.lint.suggestCanonicalClasses` stays at advisory `"warning"` severity — any new suggestion is visible without turning red, and there should be none. Tailwind utilities first; plain CSS only as a last resort (globals.css = tokens, keyframes, base, SSR gate).
- Selected Work: plates stay unblurred and unwashed — full viewport height from the top edge behind the fixed Daylight header, plate copy inset below the header, only slight DARK local scrims (top 28%, bottom 20%, left 16%) behind type — never white overlays; every plate uses Night white + amber type; no visible section title (sr-only h2). Hero copy stacks the headline above the featured card with an 8px gap; bottom legibility scrim 58% below lg / 42% at lg+. Hero landscape image fills the viewport; keep copy legible with the bottom scrim. Preview overlay is GSAP core only (no plugin/dialog library) with full focus/inert/scroll-lock handling and a reduced-motion crossfade.
- `/work` register: Night editorial gallery — no pin/scrub/parallax, no filters/cards; desktop ScrollTrigger at 60% reading line scroll-syncs the active row + sticky frameless uncropped 4:5 preview plate (300ms opacity/translate crossfade; default 01, reverses up, holds 07, handles jumps/restored reload); pointermove hover override, scroll clears stationary hover, re-arm on move, mouse leave/blur fall back to scroll row, focus persists while inside; persistent amber active-row hairline; mobile rows carry inline uncropped 4:5 hairline dark plates, whole row link; preview `aria-hidden`; reduced motion instant (sync stays active). Shared seven-project canon in `src/content/work.ts`.
- Motion: `transform` / `opacity` only; scroll choreography scrubbed (`scrub: 0.8`; opening sequence stage `scrub: 0.6`, compact in-flow reader `scrub: 0.4` per `docs/MOTION.md`) and reversible; composed reduced-motion alternative for every key moment; clean up effects and timelines. GSAP + ScrollTrigger only (approved 18 Dec 2026); choreography follows `docs/MOTION.md`.
- Accessibility and performance gates apply to every unit, not as later cleanup.

## Name & voice guardrails

- **Name:** Eavewood (EEV-wood) — always one word; wordmark **EAVEWOOD**; "Studio" is a descriptor in titles, metadata and speech, not part of the name.
- **Voice:** exacting modernist + warm humanist — *exact without coldness; generous without fluff.* No sales adjectives, no hype, no exclamation marks.
- **Canon boundaries:** fictional studio presented in-universe (no concept/demo label); no fabricated endorsements tied to real institutions or real people; no analytics/cookies/PII; contact is an invitation + in-universe studio address `studio@eavewood.com` shown without a placeholder caveat (no form backend; domain registration / inbox forwarding tracked internally in docs for pre-launch).

## Commands

- `npm run dev` · `npm run lint` · `npm run typecheck` · `npm run build` · `npm run start`
- Check `docs/PROJECT.md` §7 (budgets) and §8 (Definition of Done) before closing any unit.
