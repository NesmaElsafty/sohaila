# 14 — Prototype QA Report

**Phase:** 03 — Homepage concepts  
**Date:** 2026-11-30  
**Server used:** `python -m http.server 8765` from `sohaila-website-v2/`

---

## 1. Pre-implementation corrections completed

Documented in `12-PRE-IMPLEMENTATION-VALIDATION.md`:

- Service prices restored with literal `$`  
- Working Since counter structured to show year once  
- SOW p.6 image metrics recorded as pending-confirmation (not published)  
- Form: email-prepare only; projectGoals not required; serviceIdToOption map  
- Accessible button hover `#A30945` (measured 7.83:1)  
- Per-root init guards in `interactions.js`  

## 2. Exact service price verification

Programmatic check (content.js + live DOM for all 3 concepts): **PASS**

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

## 3. Three implemented concepts

| Concept | Path |
|---|---|
| A Strategic Editorial | `concepts/strategic-editorial/` |
| B Creative Authority | `concepts/creative-authority/` |
| C Executive Contemporary | `concepts/executive-contemporary/` |

Shared: `concepts/shared/{content,config,render,mount,interactions,base.css}.js|css`

## 4. Preview entry paths

- Comparison: `http://127.0.0.1:8765/concepts/` or `concepts/index.html`  
- A: `concepts/strategic-editorial/index.html`  
- B: `concepts/creative-authority/index.html`  
- C: `concepts/executive-contemporary/index.html`  

## 5. Actual screenshot paths (24)

Under `reviews/screenshots/{strategic-editorial,creative-authority,executive-contemporary}/`:

For each concept:  
`en-light-desktop-1440.png`, `en-dark-desktop-1440.png`, `ar-light-desktop-1440.png`, `ar-dark-desktop-1440.png`,  
`en-light-mobile-390.png`, `en-dark-mobile-390.png`, `ar-light-mobile-390.png`, `ar-dark-mobile-390.png`

Captured with Playwright Chromium (full page).

## 6. Content verification results

- Active sections: **10** / concept  
- Removed §07: **absent**  
- Industries: **8** · Trusted categories: **5** · Expertise: **6** · Services: **4+5**  
- Form schema present with locked labels  
- Identical content data source across A/B/C (`content.js`)  
- Unverified AED 10M / 90% / 9x **not rendered** as confirmed results  

## 7. Responsive testing results

Tested widths via Playwright viewports **1440** and **390** (screenshots). Additional CSS breakpoints at 900/1024.  
No horizontal overflow detected at 1440 in functional QA.  
Tablet widths covered by CSS media queries; dedicated tablet screenshot matrix not separately exported (limitation noted).

## 8. Theme testing results

Light/Dark toggles persist via `sohaila-v2-theme`. Logo swaps light/dark variants. Dark Mode uses plum tokens — no pure black page background.

## 9. Language testing results

EN LTR / AR RTL toggles persist via `sohaila-v2-lang`.  
Matched AR identity strings applied; remaining SOW-only copy shows pending marker in AR mode — **not** claimed as fully translated.

## 10. Functional testing results

Per concept (Playwright): console errors **none** · broken images **none** · industry expand works · service CTA prefill for offer → `Product & Offer Development` **PASS** · form validation marks empty required fields · overflow **false**.

Email: `mailto` preparation only — QA does not send messages.

## 11. Accessibility results

- Primary CTA colors measured AA for white text on `#C70B55` / `#A30945` / `#8F083C`  
- Skip link, focus rings, ARIA expanded on industries/services, reduced-motion CSS paths present  
- Full axe/Lighthouse audit **not** run in this pass (tooling limitation / time) — do not claim scores  

## 12. Performance results

No Lighthouse run claimed. Architecture is static HTML/CSS/vanilla JS with lazy-loaded below-fold images and prioritized hero image. Shared content avoids triple asset duplication beyond CSS/JS entry files.

## 13. Remaining Arabic content gaps

See `08-CONTENT-LOCK.json` → `missingArabicContentIds` (nav V2 labels, SOW home/services/form strings, insights, etc.).

## 14. Remaining approval requirements

- Phase 04 concept selection  
- Arabic approval  
- Website Flow for inner pages  
- Pending Trusted By classification (government/startups)  
- Market list candidate approval  
- Unverified impact image metrics (if ever to be shown)  
- Privacy Policy URL  

## 15. Remaining missing assets

Self-hosted fonts · icon/favicon pack · individual cert badges · design references · Insights assets · Brand Guidelines PDF (PNG available)

## 16. Known browser/testing limitations

- Vision-model screenshot descriptions may hallucinate; trust DOM/QA JSON over narrative image captions  
- Tablet-specific screenshot set not exported as separate files  
- axe/Lighthouse not executed  
- Local server required for ES-less relative module workflow (file:// may block in some browsers)  

## 17. V1 change verification

Root HTML timestamps remain **2026-11-20**. No V1 source edits in this phase. All work under `sohaila-website-v2/`.

## 18. Recommended design direction

**Concept A — Strategic Editorial** as primary discussion lead for Phase 04, optionally hybridizing B hero energy + C service modules. **Not approved** — user decides.

## 19. Improvements during refinement pass

- Fixed header logo CSS specificity (`.sh-site img` was overriding `.sh-logo`)  
- Constrained loader + creative watermark image sizes  
- Corrected dollar prices via non-PowerShell JSON writer  
- Counter structure for Working Since  
- Form projectGoals non-required; service ID mapping  
- Accessible hover tokens documented + applied  
- Functional QA automation + 24 screenshots  

## 20. Readiness for Phase 04

**Ready for visual review and selection.**  
Do **not** mark Phase 04 approved.  
Do **not** build remaining production pages until direction is chosen.
