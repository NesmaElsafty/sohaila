# 07 — Implementation Plan

**Updated:** Phase 03.2 — Complete Creative Redesign delivered in `redesign-concepts/`; awaiting visual approval  
**Rule:** Do not select a single design direction before three homepage concepts are visually reviewed.  
**Rule:** Every homepage concept must consider EN / AR / Light / Dark / Desktop / Tablet / Mobile from the start.  
**Rule:** No remaining production pages until Phase 04 design selection.

---

## Phase 00 — Project Preparation

- Keep workspace root with V1 + V2 accessible  
- V1 strictly read-only  
- All writes inside `sohaila-website-v2/`  
- Initialize reference/assets/planning structure  
- **Status:** Complete  

---

## Phase 01 — Discovery & Content Audit

- Inspect SOW, brand guideline PNG, V1 code/assets/docs  
- Produce planning docs `01`–`11`  
- Record conflicts, missing items, mapping  
- **Status:** Complete  

---

## Phase 02 — Planning Corrections & Pre-Design Preparation

- Correct brand tokens, accessible CTAs, typography direction  
- Recover and lock contact form schema from SOW pages 13–14  
- Strengthen content lock with exact source text + status classes  
- Copy/verify homepage-critical and curated assets into V2  
- Correct GHL architecture + motion requirements  
- Approve all three creative directions for exploration (not final selection)  
- **Status:** Complete  

---

## Phase 03 — Three Complete Homepage Concepts *(current complete — awaiting Phase 04 review)*

Implemented **three distinct, complete homepage concepts** inside V2:

| Concept | Direction |
|---|---|
| A | Strategic Editorial |
| B | Creative Authority |
| C | Executive Contemporary |

Requirements for **each** concept:
- Same 10 active homepage sections in the same order (§07 not restored)  
- Same locked content + available assets  
- Distinct composition, hero, type scale, photography, section layouts, cards, nav, graphics, rhythm, services, conversion hierarchy  
- Designed with EN, AR, Light, Dark, Desktop, Tablet, Mobile in mind from the beginning  
- Missing Arabic must not be presented as finalized  
- Motion planned per design system; reduced-motion safe  

**Status:** Complete for exploration — see `concepts/`, `13-CONCEPT-REVIEW.md`, `14-PROTOTYPE-QA-REPORT.md`  

### Phase 03.1 — Independent Prototype Refinement

- Content mount corrections, remove public dev notes, SVG mask logo reveal, reveal reliability  
- Industry client mappings, concept-specific Trusted By, bilingual UI foundation  
- Comparison dashboard with real screenshots, 108-combo responsive matrix, regenerated evidence  
- Reports: `15-PROTOTYPE-REFINEMENT-REPORT.md`, updated `13`/`14`, `ARABIC-TRANSLATION-INVENTORY.md`  
- **Status:** Complete  
- **Gate:** superseded by Phase 03.2 redesign for visual selection

### Phase 03.2 — Complete Creative Redesign

- New art-directed concepts in `redesign-concepts/` (rejected Phase 03 prototypes preserved under `concepts/`)
- A Creative Graphic Editorial · B Kinetic Brand Experience · C Contemporary Strategic Luxury
- Lime-forward Light Mode, plum Dark Mode, scroll-scrub motion, new comparison dashboard
- Evidence: `reviews/redesign-screenshots/`, reports `16` + `17`
- **Status:** Complete for visual approval gate  
- **Gate:** Owner visual selection (do not start remaining production pages)

---

## Phase 04 — Visual Review & Design Selection

- Compare A / B / C against high-ticket conversion, brand fidelity, accessibility, bilingual quality  
- Select final direction (or approved hybrid)  
- Freeze tokens, components, photography treatments  
- **Status:** Not approved / not started  
- **Gate:** Design selection approval  

---

## Phase 05 — Complete Website Development

- Build remaining pages: About, Expertise, Selected Work, Work With Me  
- Insights only when approved content arrives (non-blocking for other pages)  
- Standalone pages + self-contained GHL snippets per page  
- Form = email inquiry preparation (single-service dropdown)  
- Language + theme persistence (`sohaila-v2-lang`, `sohaila-v2-theme`)  
- Motion + branded logo reveal (mask-based if no stroke paths)  

---

## Phase 06 — UI/UX Refinement & QA

- Content lock verification  
- Accessibility / contrast audit  
- EN×AR × Light×Dark × breakpoints matrix  
- No parent-path runtime dependencies  
- Performance + reduced-motion checks  
- Form behavior QA (no false booking confirmation)  

---

## Phase 07 — GoHighLevel Deployment

- Export one complete self-contained snippet per page (HTML + scoped CSS + isolated JS)  
- Configure hosted asset URLs + routes  
- Verify inside GHL (no host HTML/BODY mutation)  
- Safe page-transition fallback in GHL  

---

## Phase 08 — Final Delivery

- Standalone site folder  
- GHL snippet pack  
- Config readme  
- Asset mapping + content lock verification report  
- Handoff checklist  

---

## Dependency overview

```
00 Prep → 01 Discovery → 02 Corrections (now)
 → 03 Three homepage concepts
 → 04 Selection
 → 05 Full build → 06 QA → 07 GHL → 08 Delivery
```

## Non-blocking vs blocking reminders

| Item | Class |
|---|---|
| Missing Insights content | Blocking final Insights page only — **not** homepage exploration |
| Missing Arabic for SOW-only strings | Non-blocking for visual exploration; blocking final bilingual production |
| Website Flow for inner pages | Blocking precise inner-page section lock; not homepage concepts |
| Official font files | Non-blocking (proposed fonts for exploration) |
| Booking integration | Non-blocking; Book a Call remains a request, not a confirmation |
