# 15 — Prototype Refinement Report (Phase 03.1)

**Date:** 2026-11-30  
**Workspace:** `D:/Projects/Sohaila/sohaila-website-v2/`  
**V1 protection:** No V1 source files modified. All corrections, tests, screenshots, and reports remain inside V2.  
**Gate:** Stop at Phase 04 visual selection — no production pages started; no winning concept selected.

## Original discrepancies addressed

| Area | Issue | Correction |
| --- | --- | --- |
| Content | `Explore My Services` missing from `mountServices()` | Mounted via `data-content-id="home.work-with-me.explore"` |
| Content | Specialized services used “What's Included” | Specialized use **Service Includes**; partnership retain **What's Included** |
| Content | Invented public headlines / pending notes in marketing UI | Removed public `.sh-note` pending copy; industries use approved structure only |
| Loader | Opacity/scale + fixed 1400ms delay | Original SVG mask reveal (`sohaila_logo_reveal_*.svg`); dismiss on page ready + safety ceiling |
| Motion | `[data-reveal]{opacity:0}` by default | Content visible by default; hide only after `.is-motion-ready` |
| Counters | Risk of animating Working Since through years | `data-animate="false"`; final value **2014** |
| Industries | Sub-sectors only; no client examples | Verified logo mappings rendered in expanded panels |
| Trusted By | Near-identical marquees | A editorial rows · B layered track + pause · C modular groups |
| Bilingual | Direction flip only | Provisional AR UI chrome + matched identity; EN fallback `lang`/`dir`; inventory doc |
| Meta | B/C descriptions referenced Concept A | Corrected concept-specific meta descriptions |
| Dashboard | A/B/C placeholder thumbs | Real screenshot crops + state comparison controls |
| QA depth | Only 1440/390 documented previously | Full **108** viewport×theme×lang matrix executed |

## Logo reveal implementation (honest)

- Inspected original SVGs: **mask + embedded raster image + SMIL wipe animates**. **No stroke paths.**
- Implementation embeds the original SVG via `<object>` (theme-aware: fuchsia on light, light logo on dark).
- Reduced-motion / feature-off: static PNG fallback; dismiss on ready.
- **Not** claimed as authentic handwriting stroke animation — it is a **handwriting-inspired mask reveal** using the approved artwork.
- Dismiss prioritizes usability (ready + short grace); absolute safety timeout **3200ms**. `pageshow` covers bfcache.

## Animation reliability

- Default: visible content.
- After successful init: `.sh-site.is-motion-ready` enables pre-reveal hiding for unseen nodes.
- IntersectionObserver path with staggered `--i` delays; **no IO → all `.is-in`**.
- Reduced-motion: no hide/marquee; counters finalize immediately.
- Print CSS forces visible reveals.
- Screenshot harness forces `.is-in` before full-page capture so evidence is not blank.

## Verified industry → client mappings

| Industry | Mapping | Notes |
| --- | --- | --- |
| High-Ticket & Education | Verified personal brands | Rendered |
| Healthcare & Medical | Verified healthcare logos | Rendered |
| Real Estate & Engineering | Verified real-estate logos | Rendered |
| Retail & Consumer Brands | Verified care-beauty logos | Rendered |
| Corporate & B2B | Verified corporate logos | Rendered |
| Digital Platforms | Verified marketplace/startup subset | Rendered |
| Government & Public Sector | Limited verified set | Rendered |
| Media & Creative Industries | **Unresolved** | Sub-sectors only; no invented clients |

Unresolved associations documented in dashboard + this report (not as public marketing notes).

## Content preservation results

Automated DOM verification (`reviews/run-phase-03-1-qa.py` → `planning/_phase-03-1-qa.json`):

- 10 active sections in approved order; Section 07 absent
- 4 hero counters; Working Since **2014** non-animated
- 8 industries; 5 Trusted By categories (+ All utility)
- 6 expertise cards; 9 services; 9 locked prices with `$`
- Explore My Services present
- Partnership **What's Included** / Specialized **Service Includes**
- Form structure preserved (single-service select, Request/Book, optional goals)
- Content parity across A/B/C: **0 content failures**

Locked prices (unchanged): `$60`, `$400`, `$600/month`, `$1,000`, `$500`, `$1,000`, `$800`, `$800`, `$2,000`.

## Arabic localization coverage

- Inventory: `planning/ARABIC-TRANSLATION-INVENTORY.md`
- Provisional UI AR for theme/lang/menu/validation/pause-play/dev banner — **pending approval**
- Matched V1 identity (role/tagline) — **pending approval**
- Marketing Arabic — **missing**; AR mode shows one concise `data-dev-banner` notice only
- Mixed-direction tokens: prices/phones/emails/URLs use `dir="ltr"` + `lang="en"`
- Standalone pages sync `documentElement` lang/dir; root-scoped attributes preserved for future GHL embedding

## CTA + email verification

All **9 × 3 concepts = 27** service CTAs tested:

1. Selects Request a Service  
2. Prefills correct dropdown option  
3. Navigates/scrolls to inquiry form  
4. Preserves existing field values  

Mailto payload verified (captured via `__SohailaLastMailto`, not sent): inquiry type, name, email, phone, country, company, business type, role, service, goals, recipient `Sohaila.a.halim@gmail.com`, URL encoding, and notes that delivery/booking are **not** confirmed.

Inline validation covers empty/whitespace required fields and invalid email with focus management.

Privacy Policy URL remains **null** — deployment dependency; no fake link.

## Responsive matrix

- Viewports: 320, 375, 390, 414, 768, 1024, 1280, 1440, 1920  
- States: EN/AR × Light/Dark  
- Concepts: A/B/C  
- **Total: 108**  
- Result: **0 overflow/clip failures** in automated geometry checks  
- Evidence crops also saved at 320/768/1024 (EN light)

## Accessibility (measured vs unavailable)

| Check | Result |
| --- | --- |
| Keyboard unavailable destinations | Live-region feedback; button semantics; no top jump |
| Mobile menu | `aria-expanded`, `aria-controls`, Escape + focus return, closed panel not focusable |
| Logo pause/play (Concept B) | Label syncs with state after language switch |
| Reduced motion | Supported |
| axe | **Unavailable** — library not installed |
| Lighthouse | **Not run** in this harness |

## Screenshot paths (regenerated)

Core 24 under `reviews/screenshots/{concept}/`:

- `{en|ar}-{light|dark}-{desktop-1440|mobile-390}.png`

Representative evidence: `evidence-en-light-{320|768|1024}.png` per concept.

Dashboard: `concepts/index.html` (real thumbs + EN/AR Light/Dark + desktop/mobile compare strip).

## Visual differentiation (subjective)

Measured DOM/CSS show distinct compositions (editorial index industries + belt; fuchsia layered creative; modular executive modules). Shared content/interaction logic retained intentionally. Remaining subjective risk: denser logo grids on mobile may feel long — filters remain available.

## Known limitations / production dependencies

- Final Arabic marketing copy approval  
- Privacy Policy URL  
- SOW page-6 impact metrics pending confirmation (not shown as verified)  
- Trusted By government/startup classification remaining for unmapped logos  
- `ind.media` client associations unresolved  
- Live GoHighLevel embed compatibility **not** verified  
- axe/Lighthouse scores **not** claimed  

## V1 protection verification

Editable work confined to `sohaila-website-v2/`. V1 treated as read-only throughout Phase 03.1. No commit/push performed.

## Phase status

Phase 03.1 refinement complete for selection gate. **Do not select a winner here — proceed to Phase 04 visual selection.**
