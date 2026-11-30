# 17 — Redesign Visual QA (Phase 03.2)

**Harness:** `reviews/run-phase-03-2-redesign-qa.py`  
**Results:** `planning/_phase-03-2-redesign-qa.json`  
**Screenshot root:** `reviews/redesign-screenshots/`

## Executive measured results

| Check | Result |
|---|---|
| Content failures | **0** |
| Responsive matrix | **108/108** |
| CTA failures (9×3) | **0** |
| Scroll scrub concepts passing | **3/3** |
| Core screenshots | **24** |
| Hero comparison crops | captured (`hero-en-light-*`) |
| Scroll recordings | **6** webm (desktop+mobile × 3) + frame stills |
| Dashboard | `redesign-concepts/index.html` loads 3 cards |

## Visual refinement passes (executed)

### Pass 01 — composition / brand / originality
- Rebuilt heroes as editorial / kinetic / luxury boards (not prior two-column clones)
- Introduced lime as structural color (frames, actives, bands, footers, chips)
- Differentiated Trusted By + industry systems per concept
- Implemented sticky scrub storytelling

### Pass 02 — responsive / AR / dark / motion / conversion / a11y
- Fixed kinetic 320px AR overflow (logo rails + stack transforms)
- Ensured CTA/copy opacity remains 1 at scrub progress 0
- Mobile kinetic logos fall back to static grid
- Reduced-motion + reveal fallbacks retained
- Dark Mode remains plum-based (not black-and-lime)

## Screenshot inventory (core)

For each of:
`creative-graphic-editorial`, `kinetic-brand-experience`, `contemporary-strategic-luxury`

Files:
- `{en|ar}-{light|dark}-{desktop-1440|mobile-390}.png`
- `hero-en-light-desktop-1440.png`, `hero-en-light-mobile-390.png`
- `scroll-frame-{desktop|mobile}-{0|700|1600}.png`
- `recordings/scroll-{desktop|mobile}-en-light.webm`

## Functional regression checklist

| Item | Status |
|---|---|
| Section order / §07 absent | Pass |
| Nine prices | Pass |
| Industry interactions + verified clients | Pass |
| Logo filters / pause (kinetic) | Pass |
| Theme + language persistence | Pass |
| Mobile nav semantics | Pass (shared redesign nav) |
| Form validation + mailto prep | Pass |
| Nine service CTA mappings | Pass |
| Logo SVG reveal dismiss-on-ready | Pass |
| Reduced motion path | Implemented |
| V1 unmodified | Pass |
| axe | Not run |
| Lighthouse | Not run |

## Scroll evidence honesty

- Static full-page screenshots force `.is-in` for content completeness and are **not** used as proof of scrub animation.
- Scrub quality evidenced by: live Playwright wheel tests (`scrubChanged`), webm recordings, and scroll-frame stills captured **without** reveal-all during recording sequences.

## Known limitations

- Arabic marketing copy pending
- Privacy URL pending
- Media industry clients unresolved
- Owner has not approved a visual winner
- recent.design reference was a payment swipe, not an identical scroll template

## Gate

Phase 03.2 complete for visual review. **No concept is marked approved.**
