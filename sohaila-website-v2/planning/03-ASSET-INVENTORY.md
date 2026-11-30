# 03 — Asset Inventory

**V1 source root:** `D:/Projects/Sohaila/assets/`  
**Proposed V2 root:** `D:/Projects/Sohaila/sohaila-website-v2/assets/`  
**Machine map:** `planning/10-ASSET-MAPPING.json` (200 entries)  
**Rule:** Copy into V2 before production use; no runtime `../` parent paths.

---

## Summary

| Category | Available in V1 | Proposed V2 folder | Notes |
|---|---|---|---|
| Brand logos | 6 primary (+ duplicates) | `assets/logos/` | Light/dark + reveal PNG/SVG |
| Brand guidelines | PNG only | `reference/` (not PDF) | PDF missing |
| Photography | Hero, about, contact, map, why | `assets/photography/` | Multiple portrait variants |
| Client logos | 78 | `assets/client-logos/` | 7 sectors; some uncertain names |
| Certifications | 1 collage | `assets/certifications/` | Individual badges missing |
| Case studies / evidence | 26 results + 52 testimonials + expertise art | `assets/case-studies/` | |
| Fonts | Google Fonts only | `assets/fonts/` | **Empty / missing files** |
| Icons / favicon | None | `assets/icons/` | **Missing** |
| Design references | None | `reference/design-references/` | **Empty** |

---

## Brand logos

| File | Dimensions | Theme use | V2 path |
|---|---|---|---|
| `assets/images/brand/logo-light.png` | 1597×985 | Dark surfaces | `assets/logos/logo-light.png` |
| `assets/images/brand/logo-dark.png` | 1597×985 | Light surfaces | `assets/logos/logo-dark.png` |
| `assets/images/brand/logo-reveal-light.png` | 1488×932 | Transition | `assets/logos/` |
| `assets/images/brand/logo-reveal-fuchsia.png` | 1488×932 | Transition | `assets/logos/` |
| `assets/images/brand/sohaila_logo_reveal_light.svg` | viewBox 372×233 | Transition | `assets/logos/` |
| `assets/images/brand/sohaila_logo_reveal_fuchsia.svg` | viewBox 372×233 | Transition | `assets/logos/` |
| `assets/images/brand/brand-guideline.png` | 1536×1024 | Reference (inspected) | Keep under `reference/` |

**Arabic calligraphy logo:** Preserve original calligraphy mark (light/dark variants). Do not recreate.

**Duplicates to skip:** `sections assets/light logo.png`, `dark logo.png`, `brand guide line.png` (byte-identical).

---

## Photography

| File | Dimensions | Intended use |
|---|---|---|
| `hero/sohaila-hero.png` | 1296×1214 | Home hero |
| `about/sohaila-about-spread.jpg` | 900×1155 | Home About Me |
| `about/sohaila-about.png` | 1300×1320 | About page |
| `brand/about us image.png` | 1021×1540 | Alternate about (different crop) |
| `about/sohaila-contact.png` | 939×1312 | Work With Me / contact |
| `about/multi-market-map.png` | 2720×930 | Industries & Markets |
| `sections/why-01…04-*.png` | — | Why Work With Me visuals |

Theme note: Color portraits work in both themes with careful contrast; avoid auto-invert.

---

## Client logos (78)

| Sector folder | Count | V2 destination |
|---|---|---|
| `clients/personal/` | 23 | `client-logos/personal/` |
| `clients/care-beauty/` | 11 | `client-logos/care-beauty/` |
| `clients/corporate/` | 4 | `client-logos/corporate/` |
| `clients/healthcare/` | 7 | `client-logos/healthcare/` |
| `clients/real-estate/` | 10 | `client-logos/real-estate/` |
| `clients/government/` | 6 | `client-logos/government/` |
| `clients/startups/` | 17 | `client-logos/startups/` |

**Trusted By mapping note:** SOW uses 5 categories (Corporate, Healthcare, High-Ticket, Real Estate, Consumer). V1 uses 7 filter buckets — remapping required during implementation; do not invent logos.

**Name-uncertain:** healthcare-01/07, d-logo, government-01…04/06, startup-08/13.

**Dark mode:** Most logos are light-background crops — may need padded neutral tiles; no dark variants on disk.

---

## Certifications

| Asset | Status |
|---|---|
| `about/sohaila-credentials.png` (939×1464) | Available collage |
| Individual Google / Meta badge files | **Missing** |
| SOW “Certified By” style reference | External site reference only |

---

## Case studies / evidence / supporting art

| Set | Count | Path | V2 use |
|---|---|---|---|
| Results screenshots | 26 | `images/results/result-01…26.png` | Selected Work |
| Testimonials screenshots | 52 | `images/testimonials/testimonial-01…52.png` | Selected Work |
| Expertise icons (cleaned) | 6 | `brand/expertise/*.png` | Expertise cards |
| Philosophy icons | 4 | `brand/Philosophy/*.png` | Expertise philosophy |
| Strategic Approach | 5 | `brand/Strategic Approach/*.png` | Expertise approach |
| Expertise page extras | 15 | `images/expertise/` | Expertise internal |
| ChatGPT intermediate brand drafts | many | `brand/**/ChatGPT Image…` | **Do not ship** |

---

## Fonts

| Requirement | Status |
|---|---|
| Official brand font files | **Missing** |
| V1 temporary fallbacks | Barlow Condensed (display), DM Sans (body), Noto Sans Arabic (Arabic) via Google Fonts |
| SOW typography direction | Bold Condensed Sans headlines; Clean Sans body; Expressive Arabic calligraphy logo |
| V2 `assets/fonts/` | Empty |

**Recommendation (proposed, not approved brand fonts):** Self-host fallbacks if offline/GHL CSP requires; otherwise configurable font CDN. Arabic must use dedicated Arabic family — never apply English uppercase/tracking to Arabic.

---

## Icons

| Item | Status |
|---|---|
| Icon pack / sprite | **Missing** |
| Favicon | V1 uses `logo-dark.png` as favicon substitute |
| Brand personality icons on guideline sheet | Embedded in PNG only — not extracted as SVG set |

---

## Theme-specific asset requirements

| Theme | Needs |
|---|---|
| Light | `logo-dark.png`; soft blush surfaces; photography with charcoal type |
| Dark | `logo-light.png`; plum/burgundy surfaces per brief; logos on neutral tiles; accessible bright pink `#FF82B1` for links |
| Both | Calligraphy watermark (tint per theme); no lime-dominant blocks |

---

## Missing assets (genuine)

1. Brand Guidelines PDF  
2. Design references 01–03  
3. Website Flow document  
4. Official font files  
5. Icon system + proper favicon  
6. Individual certification badges  
7. Insights imagery/content  
8. Populated V2 asset folders (copy not yet executed — discovery only)

---

## Copy policy for next phase

- Copy only curated available assets listed in `10-ASSET-MAPPING.json` with `availabilityStatus: available`.  
- Skip duplicates and ChatGPT intermediates.  
- Maintain mapping document when copying.  
- Use configurable hosted URLs for GHL — never Windows absolute paths in production HTML.
