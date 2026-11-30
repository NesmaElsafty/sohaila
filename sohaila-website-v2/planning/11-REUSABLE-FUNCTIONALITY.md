# 11 — Reusable Functionality

V1 functional reference for V2. Reuse reliable behavior; reimplement against new DOM/CSS. Do not depend on parent runtime files.

---

## Feature inventory

### 1. Language switching

| Field | Detail |
|---|---|
| Source | `assets/js/i18n.js`, `translations.js`, `page-content.js`, `locales/*.json` |
| Behavior | Toggle EN/AR; set `lang`/`dir`; persist `localStorage` `sohaila-lang`; apply `[data-i18n*]`; map body EN↔AR strings; dispatch `sohaila:langchange` |
| Reusability | **Concept reusable**; implementation should become key-based dictionaries |
| Limitations | Fragile EN text reverse-lookup; dual source of truth; V1 keys don’t match V2 nav |
| Improvements | Single keyed dictionary; content-id binding; `sohaila-v2-lang` key |
| GHL | Works if localStorage available; provide URL `?lang=` fallback |
| Strategy | **Reimplement** with V1 lessons |

### 2. Theme switching

| Field | Detail |
|---|---|
| Source | None in V1 |
| Behavior | N/A |
| Strategy | **New build** per latest brief (`data-theme`, `sohaila-v2-theme`) |

### 3. Navigation / header-footer injection

| Field | Detail |
|---|---|
| Source | `main.js`, `navigation.js` |
| Behavior | Inject header/footer; mobile drawer ≤860px; `aria-current`; lang buttons |
| Reusability | Pattern reusable |
| Limitations | Hardcoded V1 routes/labels |
| GHL | Prefer static header markup per page embed over document injection |
| Strategy | **Reimplement** with config routes |

### 4. Animated counters

| Field | Detail |
|---|---|
| Source | `animations.js` (`data-count`, IntersectionObserver) |
| Behavior | Count-up on view |
| Reusability | High |
| Strategy | **Port/adapt** selectors; support 4 hero metrics |

### 5. Motion / reveal

| Field | Detail |
|---|---|
| Source | `animations.js`, `animations.css` |
| Behavior | Reveal/stagger; reduced-motion support |
| Limitations | Hardcoded V1 class list |
| Strategy | **Reimplement** tokenized motion system |

### 6. Page transition (logo wipe)

| Field | Detail |
|---|---|
| Source | `page-transition.js` |
| Behavior | 2s logo mask between HTML pages |
| Reusability | Medium for standalone; poor in GHL |
| Strategy | Optional standalone enhancement; **disable in GHL mode** |

### 7. Tabs

| Field | Detail |
|---|---|
| Source | `tabs.js` |
| Behavior | Horizontal/vertical tabs; hash deep-links; RTL arrows |
| Used on | Expertise |
| Reusability | High |
| Strategy | **Reuse module** with `sh-` selectors |

### 8. Filters

| Field | Detail |
|---|---|
| Source | `filters.js` + `portfolio.js` |
| Behavior | Category filter grid + empty state |
| Used on | Portfolio |
| Strategy | **Reuse** for Selected Work clients |

### 9. Lightbox

| Field | Detail |
|---|---|
| Source | `lightbox.js` |
| Behavior | `<dialog>` gallery; keyboard; focus trap |
| Used on | Results, Testimonials |
| Strategy | **Reuse** |

### 10. Load more / infinite scroll batching

| Field | Detail |
|---|---|
| Source | `load-more.js` |
| Behavior | Sentinel scroll; page size by breakpoint |
| Used on | Testimonials |
| Strategy | **Reuse** |

### 11. Accordion

| Field | Detail |
|---|---|
| Source | `accordion.js` (unused in V1 HTML) |
| Strategy | **Activate** for mobile industries/services FAQ-style |

### 12. Clients carousel / logo wall

| Field | Detail |
|---|---|
| Source | Inline script on `index.html` + `SOHAILA_PORTFOLIO` |
| Behavior | Drag + autoplay carousel |
| SOW need | Animated logo wall + 5 categories |
| Strategy | **Reimplement** to match SOW categorization (not only V1 filters) |

### 13. Interactive industry categories

| Field | Detail |
|---|---|
| Source | Not in V1 |
| SOW need | 8 clickable categories + sub-sectors + examples |
| Strategy | **New module** (`sh-industries.js`) |

### 14. Geographic map

| Field | Detail |
|---|---|
| Source | Static image `multi-market-map.png` in About |
| Strategy | Start static; optional hotspots later — no invented map data |

### 15. Contact / service request form

| Field | Detail |
|---|---|
| Source | V1: none (`formUnavailable` + mailto channels) |
| Approved schema | SOW pages 13–14 + Phase 02 transcription → `form.business-inquiry` |
| Behavior | Email inquiry **preparation**; **single-service** dropdown; `Prepare Service Request` |
| Book a Call | Inquiry type only — no confirmed booking without approved integration |
| Out of scope now | CRM, payment, webhook, GHL form submission backends |
| Strategy | **New** `sh-services.js` (prefill single select) + `sh-form.js` (mailto compose) |

### 16. Data modules

| Module | Source | Reuse |
|---|---|---|
| Portfolio clients | `portfolio.js` | Yes — copy data into V2 |
| Results evidence list | `results.js` | Yes for gallery; tables currently HTML-duplicated |
| Testimonials list | `testimonials.js` | Yes |

---

## Reuse vs reimplement summary

| Reuse / port with adapter | Reimplement | New |
|---|---|---|
| Tabs, filters, lightbox, load-more, accordion | i18n, nav/chrome, motion selectors, logo wall | Theme, industries expander, priced services + form, GHL config |
| Portfolio/results/testimonials data | Counters wiring for SOW metrics | |

---

## Known limitations carrying risk into V2

1. V1 i18n string matching breaks if copy changes — do not copy that pattern.  
2. `results.js` tables unused vs HTML — pick one source of truth.  
3. Page transitions conflict with GHL embedding — use safe fallback (off/simplified).  
4. No dark-mode logo variants for client marks — use neutral containers; never CSS-invert.  
5. Form EN schema now locked; Arabic form strings still missing. Mockup black submit → use accessible fuchsia tokens.  
6. Logo reveal SVG is mask-based — handwriting-inspired reveal only; do not claim authentic stroke paths.  
7. Arabic approval pending — exploration may proceed without presenting missing AR as final.

---

## GHL compatibility checklist

- [ ] Namespaced CSS/JS  
- [ ] Configurable `ASSET_BASE`  
- [ ] Form mode: mailto email-inquiry preparation (no CRM/webhook required at this stage)  
- [ ] Disable full-page transitions in embed mode  
- [ ] Per-page snippet builds  
- [ ] No dependency on multi-file relative nav assumptions without config  

---

## Recommended build order for functionality

1. Config + theme + i18n shells  
2. Counters + nav  
3. Industries + logo wall  
4. Services selection + form  
5. Port gallery stack (filter/lightbox/load-more) for Selected Work  
6. GHL embed mode flag + QA  
