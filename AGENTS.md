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
- **Stage 2 — Visual Anchor:** next; not started. Do not build real UI, pages or final visuals before Stage 2/Stage 3 direction is approved.
- **Quality Contract / Definition of Done:** `docs/PROJECT.md` §8. No placeholder copy or assets may ship. The current page, icon and metadata are scaffold placeholders.

## Code standards

- Stack: Next.js 16.5.3 (App Router) + TypeScript + Tailwind CSS 4; typed local content; Vercel; GitHub + CI. Read the bundled Next docs in `node_modules/next/dist/docs/` before using unfamiliar APIs — this version has breaking changes.
- Single source for design tokens once Stage 2 locks them; no ad-hoc colour/type drift.
- Motion: `transform` / `opacity` only; scroll choreography scrubbed and reversible; composed reduced-motion alternative for every key moment; clean up effects and timelines.
- Accessibility and performance gates apply to every unit, not as later cleanup.

## Name & voice guardrails

- **Name:** Eavewood (EEV-wood) — always one word; wordmark **EAVEWOOD**; "Studio" is a descriptor in titles, metadata and speech, not part of the name.
- **Voice:** exacting modernist + warm humanist — *exact without coldness; generous without fluff.* No sales adjectives, no hype, no exclamation marks.
- **Canon boundaries:** fictional studio presented in-universe (no concept/demo label); no fabricated endorsements tied to real institutions or real people; no analytics/cookies/PII; contact is an invitation + flagged placeholder email (no form backend).

## Commands

- `npm run dev` · `npm run lint` · `npm run typecheck` · `npm run build` · `npm run start`
- Check `docs/PROJECT.md` §7 (budgets) and §8 (Definition of Done) before closing any unit.
