# 14 — Prototype QA Report

**Phase:** 03.1 — Independent prototype refinement  
**Date:** 2026-11-30  
**Harness:** `reviews/run-phase-03-1-qa.py` → `planning/_phase-03-1-qa.json`  
**Server:** ephemeral localhost via QA script (V2 root)

---

## 1. Pre-implementation / refinement corrections

See `12-PRE-IMPLEMENTATION-VALIDATION.md` and `15-PROTOTYPE-REFINEMENT-REPORT.md`.

Phase 03.1 additionally corrected:

- Explore My Services mount  
- Specialized **Service Includes** labeling  
- Removal of public pending/dev notes from marketing sections  
- SVG mask logo reveal (original artwork; no stroke paths)  
- Reveal visibility architecture (visible by default)  
- Industry client example panels (verified only)  
- Concept-specific Trusted By compositions  
- Bilingual UI foundation + Arabic inventory  
- Comparison dashboard real screenshots  
- Meta descriptions for B/C  

---

## 2. Exact service price verification

Programmatic DOM check for all 3 concepts: **PASS**

| ID | Price |
|---|---|
| consultation | `$60` |
| strategy | `$400` |
| retainer | `$600/month` |
| fractional | `$1,000` |
| copy | `$500` |
| funnel | `$1,000` |
| ads | `$800` |
| brand-ads | `$800` |
| offer | `$2,000` |

---

## 3. Concepts under test

| Concept | Path |
|---|---|
| A Strategic Editorial | `concepts/strategic-editorial/` |
| B Creative Authority | `concepts/creative-authority/` |
| C Executive Contemporary | `concepts/executive-contemporary/` |

Shared: `concepts/shared/{content,config,render,mount,interactions,base}.js|css`

---

## 4. Preview entry paths

- Comparison dashboard: `concepts/index.html`  
- A/B/C concept `index.html` files as above  

---

## 5. Screenshot evidence (regenerated)

Under `reviews/screenshots/{strategic-editorial,creative-authority,executive-contemporary}/`:

- Core 24: `{en|ar}-{light|dark}-{desktop-1440|mobile-390}.png`  
- Extra evidence: `evidence-en-light-{320|768|1024}.png`  

Capture forces reveal `.is-in` so full-page evidence is not blanked by scroll-reveal opacity.

---

## 6. Content verification (rendered DOM)

From `_phase-03-1-qa.json` summary: **contentFailures: 0**

- 10 sections, correct order, §07 absent  
- Explore My Services present  
- Partnership What's Included / Specialized Service Includes  
- 8 industries with client logos where verified; media unresolved empty  
- No public `.sh-note` pending strings  
- Loader dismissed; motion-ready set  

---

## 7. Responsive matrix (executed)

| Dimension | Values |
|---|---|
| Viewports | 320, 375, 390, 414, 768, 1024, 1280, 1440, 1920 |
| Languages | en, ar |
| Themes | light, dark |
| Concepts | 3 |
| **Combinations** | **108** |
| **Failures** | **0** (document overflow / sampled element clip) |

CSS media queries alone were **not** treated as sufficient evidence.

---

## 8. Theme / language

- Persistence keys: `sohaila-v2-theme`, `sohaila-v2-lang`  
- Logo swap light/dark variants  
- Dark Mode plum tokens — no pure black page background  
- AR mode: provisional UI strings + one concisereview banner; marketing remains EN fallback  

---

## 9. Functional QA

| Area | Result |
|---|---|
| 9 service CTAs × 3 concepts | **PASS** (prefill + Request a Service + preserve values) |
| Mailto payload fields | **PASS** (not sent; `__SohailaLastMailto`) |
| Form validation | **PASS** (empty/whitespace/invalid email) |
| Industry expand + clients | **PASS** |
| Logo category filter | **PASS** |
| Pause/play (Concept B) | **PASS** |
| Unavailable nav feedback | **PASS** |
| Console errors | **none observed** in harness |
| Dashboard cards | **3** |

---

## 10. Accessibility tooling

- Manual/automated interaction checks executed in Playwright  
- **axe:** unavailable (not installed) — not scored  
- **Lighthouse:** not run — not scored  

---

## 11. Limitations (honest)

- Arabic marketing copy not approved  
- Privacy Policy URL missing  
- Impact metrics AED 10M / 90% / 9x pending confirmation  
- Unmapped government/startup Trusted By classifications  
- `ind.media` unresolved client associations  
- GHL live embed not verified  

---

## 12. Gate

Phase 03.1 QA complete for Phase 04 visual selection. No winner selected in this document.
