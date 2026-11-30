# 07 — Implementation Plan

Discovery phase ends at design planning review. No production HTML/CSS/JS in this phase.

---

## Phase 0 — Discovery (COMPLETE in this pass)

- Inspect V1 + SOW + brand guideline PNG  
- Produce planning docs `01`–`11`  
- Record conflicts, missing items, asset/functionality maps  
- **Gate:** Client confirms conflicts C01–C12 priorities + supplies missing Website Flow / Insights / AR approval where possible  

---

## Phase 1 — Design exploration

1. Select creative direction (recommended: A + selective B accents).  
2. Produce desktop homepage wireframes for all 10 active sections.  
3. Produce Dark + Light artboards for hero + services + contact.  
4. Produce Arabic RTL hero sample.  
5. Mobile homepage key screens.  
6. **Gate:** Creative direction + homepage visual approval  

---

## Phase 2 — Homepage prototyping

1. Build standalone `index.html` prototype (EN first) inside V2 only.  
2. Implement design tokens + section layouts.  
3. Wire counters, industries expander, logo wall, service select stubs.  
4. Add theme + language toggles (AR may use placeholders only where missing).  
5. **Gate:** Homepage prototype review (content lock verification)  

---

## Phase 3 — Design approval lock

1. Freeze visual system tokens.  
2. Freeze component patterns (buttons, services, nav).  
3. Confirm photography crops and logo treatments.  

---

## Phase 4 — Final website development

1. Build remaining pages: About, Expertise, Selected Work, Insights (when content arrives), Work With Me.  
2. Copy approved assets into V2 per `10-ASSET-MAPPING.json`.  
3. Port/adapt reusable JS modules.  
4. Implement form email + GHL-configurable modes.  

---

## Phase 5 — Responsive implementation

- Desktop → laptop → tablet → mobile QA for each page  
- Touch targets, sticky nav, tables/galleries  

---

## Phase 6 — Bilingual implementation

1. Key-based EN/AR dictionaries from approved sources  
2. RTL layout pass (not mirrored blindly)  
3. Arabic typography QA  
4. Persist language across pages  

---

## Phase 7 — Theme implementation

1. Light Mode compliance (no charcoal surfaces)  
2. Dark Mode plum system  
3. Logo/theme persistence  
4. Contrast audit  

---

## Phase 8 — Visual refinement

- Spacing, type scale, motion polish  
- Remove generic patterns  
- High-ticket conversion hierarchy pass  

---

## Phase 9 — Quality assurance

- Content lock diff vs `08-CONTENT-LOCK.json`  
- Section order verification; §07 absent  
- Keyboard/accessibility  
- EN/AR × Light/Dark × breakpoints matrix  
- No parent-path dependencies  
- Performance smoke checks  

---

## Phase 10 — GoHighLevel delivery

1. Produce standalone build  
2. Produce per-page embed snippets  
3. Document `sh-config.js` values  
4. Test inside GHL preview with hosted assets  
5. Handoff checklist  

---

## Suggested sequence dependency

```
Discovery → Direction pick → Homepage prototype → Approval
 → Asset copy → Inner pages → i18n/theme → QA → GHL pack
```

Insights page development waits on content supply.  
Dark Mode / GHL proceed per latest brief unless client reverts to SOW exclusions.
