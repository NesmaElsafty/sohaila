# 16 — Creative Redesign Report (Phase 03.2)

**Date:** 2026-11-30  
**Editable root:** `D:/Projects/Sohaila/sohaila-website-v2/redesign-concepts/`  
**Historical rejected prototypes preserved:** `concepts/` (untouched as reference)  
**V1:** READ-ONLY (not modified)  
**Gate:** Visual approval only — no production pages; no winner selected

## Why this is not a polish pass

The Phase 03 / 03.1 prototypes were rejected for creative quality. Phase 03.2 rebuilds the **presentation layer** in a separate directory with new HTML structures, new section compositions, a lime-forward Light Mode system, and scroll-driven motion identities.

Shared business data/logic was reused. Shared generic layouts were not.

## Interaction reference note

URL inspected: `https://recent.design/i/bqdwuaq-payment-swipe-interaction`  
Observed content: payment swipe → glow loading → success confirm (not a scroll-story template).  
**Exact visual replication is not claimed.** Implemented instead: native bidirectional scroll scrubbing, sticky storytelling stages, mask/clip transforms, kinetic layers, and section-specific motion — without wheel/touch hijacking.

## Three new concepts

| ID | Folder | Art direction |
|---|---|---|
| A | `creative-graphic-editorial/` | Bold editorial grids, fuchsia/lime slabs, slash industry index, magazine service sheets |
| B | `kinetic-brand-experience/` | Fuchsia immersive stage, dual logo rails, stacked expertise, deepest scrub storytelling |
| C | `contemporary-strategic-luxury/` | Color-blocked flagship board hero, institutional framing, modular luxury services |

## How they differ from rejected prototypes

Rejected concepts shared a similar mount skeleton and differed mostly by theme skins. New redesigns:

- New hero architectures (editorial stage / kinetic canvas / luxury board) — not left-text/right-image clones
- Meaningful **lime participation** across Light Mode (shapes, active states, frames, footers, price chips, expertise bands)
- Distinct Trusted By systems (slash grid / dual kinetic rails / modular groups)
- Distinct industry UIs (slash index / orbit tiles / stack rail)
- Sticky scroll-scrub hero stages with personality-specific layer motion
- Separate CSS design systems under `rd-*` tokens

## Brand color audit (Light Mode intent)

Approximate visual balance pursued:

- White ~40% · Blush ~25% · Fuchsia ~20% · Lime ~15%
- Charcoal for typography only
- No black nav/footer/buttons/cards in Light Mode

Dark Mode uses plum surfaces (`#211820` / `#2D2029` / `#382831`), fuchsia primary accents, limited lime — not black-and-lime.

## Motion audit

- Sticky scrub pins drive `--scrub` progress from native scroll (rAF)
- Forward/reverse scrubbing supported
- Reduced-motion: static scrub class; reveals visible; marquees off
- Content visible by default; `.is-motion-ready` gating
- CTA/copy remain readable at scrub progress 0
- Logo reveal: original SVG mask assets (handwriting-inspired; no stroke-path claim)
- Evidence: Playwright wheel scrub tests + `.webm` recordings + scroll frame stills

## Content preservation

Authoritative source: `planning/08-CONTENT-LOCK.json` / `redesign-concepts/shared/content.js`

Verified in DOM QA (`planning/_phase-03-2-redesign-qa.json`):

- 10 sections, correct order, §07 absent
- 9 prices with `$`
- Explore My Services present
- 8 industries + verified client examples (media unresolved)
- 6 expertise cards
- Form schema + 9 CTA mappings
- Working Since **2014** non-animated

## Functional regression summary

- Matrix **108/108** pass after mobile kinetic overflow fixes
- CTA failures **0**
- Scroll scrub detected on all 3 concepts
- Console: see JSON (no blocking errors expected)
- axe/Lighthouse: not run (not claimed)

## Deliverables

- Working prototypes + dashboard: `redesign-concepts/index.html`
- Screenshots: `reviews/redesign-screenshots/{concept}/`
- Hero crops + scroll frames + webm recordings under each concept
- QA JSON: `planning/_phase-03-2-redesign-qa.json`
- Visual QA: `planning/17-REDESIGN-VISUAL-QA.md`

## Remaining approval dependencies

- Final Arabic marketing copy
- Privacy Policy URL
- Pending SOW page-6 metrics (still not published as verified)
- Unresolved media industry client associations
- Remaining government/startup Trusted By classifications
- Owner visual selection (Phase gate)

## Honest creative note

These redesigns prioritize distinctive brand expression and scroll storytelling. Subjective preference among A/B/C remains an owner decision. Scores are not inflated; this report does not mark any concept approved.
