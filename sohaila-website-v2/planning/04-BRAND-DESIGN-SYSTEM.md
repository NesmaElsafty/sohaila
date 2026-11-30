# 04 — Brand Design System (Planning)

**Updated:** Phase 02 — Discovery Corrections  
**Confirmed brand identity:** SOW + Visual Brand Guidelines PNG  
**Theme rules:** latest brief (Light/Dark) with accessible CTA tokens

---

## 1. Official brand colors (locked)

| Name | Hex | Role |
|---|---|---|
| Fuchsia Pink | `#ED0C65` | Official primary brand accent (both themes) |
| Lime Green | `#B5D334` | Limited secondary decorative accent only |
| Blush Pink | `#FBEFF3` | Soft secondary surface / Dark Mode primary type |
| White | `#FFFFFF` | Light Mode main background |
| Charcoal | `#202020` | **Typography only** in Light Mode |

**Brand personality:** Strategic · Confident · Energetic · Growth-focused · Modern · Professional · Creative · Premium

**Rule:** Official brand colors are not automatically accessible in every combination. Use semantic tokens below.

---

## 2. WCAG contrast calculations (measured)

Ratios vs WCAG AA: normal text **4.5:1**, large text / UI components **3.0:1**.

| Pair | Ratio | AA normal | AA large / UI |
|---|---|---|---|
| White `#FFFFFF` on `#ED0C65` | **4.34:1** | Fail | Pass |
| White `#FFFFFF` on `#C70B55` | **5.82:1** | Pass | Pass |
| White `#FFFFFF` on `#B50A4C` | **6.75:1** | Pass | Pass |
| `#ED0C65` on white | **4.34:1** | Fail (as body text) | Pass |
| `#ED0C65` on blush `#FBEFF3` | **3.87:1** | Fail | Pass (large only) |
| `#ED0C65` on dark `#211820` | **3.98:1** | Fail | Pass (large only) |
| `#FF82B1` on dark `#211820` | **7.47:1** | Pass | Pass |
| `#202020` on white | **16.29:1** | Pass | Pass |
| `#FBEFF3` on dark `#211820` | **15.41:1** | Pass | Pass |
| `#B5D334` on charcoal / dark | ~9.5–10.1:1 | Pass | Pass |

**Conclusion:** `#ED0C65` remains the official brand accent and may be used for large type, icons, and graphic marks. For **primary buttons with white normal-sized text**, use accessible fuchsia `#C70B55` (or darker tonal variants for hover).

---

## 3. Proposed complementary / derived colors

| Token purpose | Hex / value | Notes |
|---|---|---|
| Accessible button fuchsia | `#C70B55` | Primary button fill (white label) — measured **5.82:1** |
| Button hover | `#A30945` | White text — measured **7.83:1** (AA pass) |
| Button active | `#8F083C` | Pressed state — measured **≥ AA** with white |
| Soft fuchsia wash | `rgba(237, 12, 101, 0.08)` | Soft fills |
| Soft blush border | `rgba(237, 12, 101, 0.14)` | Light Mode borders |
| Warm neutral border | `rgba(80, 48, 62, 0.12)` | Light Mode dividers/surfaces |
| Soft pink shadow | `0 8px 28px rgba(237, 12, 101, 0.10)` | Light elevation — **not charcoal** |
| Soft blush overlay | `rgba(251, 239, 243, 0.88)` | Soft overlays |
| Lime soft | `rgba(181, 211, 52, 0.14)` | Rare accent wash |
| Secondary text (light) | `#5C4A52` | Warm muted — not pure charcoal gray chrome |
| Interactive pink (dark) | `#FF82B1` | Links / interactive text on dark |
| Dark border | `rgba(251, 239, 243, 0.12)` | Dark Mode borders |
| Dark soft shadow | `0 12px 32px rgba(20, 8, 16, 0.35)` | Plum-tinted, not pure black glow |

---

## 4. Light Mode semantic tokens

| Token | Value | Rule |
|---|---|---|
| `--sh-bg-main` | `#FFFFFF` | Main background |
| `--sh-bg-secondary` | `#FBEFF3` | Alternating sections |
| `--sh-bg-surface` | `#F7F4F5` | Neutral surface / panels |
| `--sh-text-primary` | `#202020` | Primary typography (charcoal OK) |
| `--sh-text-secondary` | `#5C4A52` | Supporting text |
| `--sh-brand-accent` | `#ED0C65` | Brand marks, large accents |
| `--sh-accent-secondary` | `#B5D334` | Limited decorative only |
| `--sh-interactive` | `#C70B55` | Interactive text needing AA on light |
| `--sh-btn-primary-bg` | `#C70B55` | Accessible primary CTA |
| `--sh-btn-primary-text` | `#FFFFFF` | |
| `--sh-btn-primary-hover` | `#A30945` | |
| `--sh-btn-primary-focus-ring` | `#ED0C65` + white halo | Visible focus |
| `--sh-border` | blush/warm pink-tint | **No charcoal-derived borders** |
| `--sh-shadow` | soft pink-tint | **No charcoal-derived shadows** |
| `--sh-overlay` | blush translucent | **No charcoal overlays** |
| `--sh-nav-bg` | `#FFFFFF` / blush translucent | No black/charcoal nav |
| `--sh-footer-bg` | `#FFFFFF` or `#FBEFF3` | No black/charcoal footer |

**Forbidden in Light Mode:** black/charcoal section backgrounds, cards, buttons, navigation, footer; charcoal borders/shadows/overlays/decorative surfaces.

---

## 5. Dark Mode semantic tokens

| Token | Value | Rule |
|---|---|---|
| `--sh-bg-main` | `#211820` | Deep plum — not pure black |
| `--sh-bg-secondary` | `#2D2029` | Secondary |
| `--sh-bg-surface` | `#382831` | Elevated surface |
| `--sh-text-primary` | `#FBEFF3` | |
| `--sh-text-secondary` | `rgba(251, 239, 243, 0.72)` | |
| `--sh-brand-accent` | `#ED0C65` | Brand accent |
| `--sh-interactive` | `#FF82B1` | Accessible interactive text/links |
| `--sh-accent-secondary` | `#B5D334` | Tiny details only |
| `--sh-btn-primary-bg` | `#C70B55` | Accessible CTA (not lime) |
| `--sh-btn-primary-text` | `#FFFFFF` | |
| `--sh-btn-primary-hover` | `#A30945` | Accessible hover — do **not** use `#ED0C65` for white normal text |
| `--sh-btn-primary-active` | `#8F083C` | Active/pressed |
| `--sh-border` | `rgba(251, 239, 243, 0.12)` | |
| `--sh-nav-bg` / `--sh-footer-bg` | plum family | No pure black |

**Forbidden in Dark Mode:** pure black backgrounds; black-and-lime identity; lime primary buttons; neon cyberpunk glow; lime-dominant sections.

Themes are art-directed independently — not inverted clones.

---

## 6. Accessible CTA token model

| Semantic role | Token | Value | Use |
|---|---|---|---|
| Brand accent | `--sh-brand-accent` | `#ED0C65` | Logos marks, large headlines accents, icons |
| Accessible interactive text (light) | `--sh-interactive` | `#C70B55` | Inline links on light surfaces |
| Accessible interactive text (dark) | `--sh-interactive` | `#FF82B1` | Links on dark surfaces |
| Primary button background | `--sh-btn-primary-bg` | `#C70B55` | White normal label |
| Primary button hover | `--sh-btn-primary-hover` | `#A30945` | |
| Primary button text | `--sh-btn-primary-text` | `#FFFFFF` | |
| Focus ring | `--sh-focus-ring` | fuchsia + contrasting halo | Keyboard focus |

Secondary buttons: blush fill or fuchsia outline using accessible interactive tokens — never charcoal/black fills.

**Note:** SOW form mockups show a black submit button; production V2 must **not** implement black CTAs. Use accessible fuchsia button tokens instead while preserving label **Prepare Service Request**.

---

## 7. Typography (proposed for visual exploration)

| Role | Proposed family | Status |
|---|---|---|
| English display | **Barlow Condensed** | Proposed — visual testing |
| English body | **DM Sans** | Proposed — visual testing |
| Arabic display | **Alexandria** | Proposed — evaluate independently |
| Arabic body | **IBM Plex Sans Arabic** | Proposed — evaluate independently |
| Arabic logo | Expressive calligraphy **asset** | Locked identity — do not redraw |
| Numerals / stats | Tabular figures via EN display | Large metric typography |

**Arabic rules:**
- Design Arabic headline and body typography independently from English.
- Do **not** apply English tracking or uppercase treatments to Arabic.
- Never mirror the calligraphy logo.
- Equal design attention to Arabic and English.

Official brand font files remain unspecified; these pairings are **proposed**, subject to visual testing and any future official brand font requirements.

---

## 8. Spacing, grid, breakpoints

**Spacing:** `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128`  
**Grid:** 12-col desktop · 4-col tablet · 2/1 mobile · max width `72–80rem` · gutter `clamp(1rem, 3vw, 2rem)`  
**Breakpoints:** Mobile 0 · Tablet 768 · Laptop 1024 · Desktop 1280 · Wide 1440+

---

## 9. Radius, buttons, cards

| Element | Guidance |
|---|---|
| Radius | Modest `4–12px` for controls; avoid pill-everything as default system |
| Primary button | Accessible fuchsia `#C70B55` + white text |
| Secondary | Outline / blush |
| Cards | Only when interaction needs a container; prefer bespoke editorial compositions |
| Shadows | Soft pink/plum tint only — never charcoal-derived in Light Mode |

---

## 10. Iconography

Minimal custom SVG set aligned to brand. Prefer line icons with fuchsia moments. No emoji as brand voice. Favicon TBD from logo mark.

---

## 11. Motion principles

Preserve the requested motion experience:

- Section fade-in / scroll reveal  
- Staggered card entrance  
- Refined card hover + focus  
- Animated counters  
- Animated client logo walls  
- Smooth industry category transitions  
- Smooth navigation typography / interaction states  
- Branded page-loading / page-transition using approved logo reveal assets  

**Logo reveal:** Use existing SVG/PNG reveal variants. Visually reveal the original Arabic calligraphy in a handwriting-**inspired** style via a **faithful reveal mask**. Do not redraw or distort the logo. Do not claim authentic stroke-by-stroke paths if the SVG lacks genuine handwriting strokes.

**Rules:** No artificial loading delays; respect `prefers-reduced-motion`; site usable without animation completion; GHL gets a safe transition fallback (instant or simplified).

---

## 12. Accessibility requirements

- WCAG AA for text/UI in both themes using the token model above  
- Visible focus rings  
- Skip link; keyboard for tabs, filters, lightbox, form, expanders  
- Language/theme attributes on the **site root** (`.sh-site` in GHL mode)  
- Do not convey meaning by color alone  
- Form errors announced  
- Decorative images `alt=""`; portraits descriptive  

---

## 13. Visual elements (brand sheet)

Arabic calligraphy watermark · bold fuchsia blocks (sparingly) · minimal dividers · dynamic lime strokes (accent only) · brand photography as primary visual anchor  

---

## 14. High-ticket conversion notes (visual only)

Authority via typography + whitespace · clear price hierarchy · accessible fuchsia CTAs · executive photography · curated service presentation — not SaaS pricing grids · no urgency/scarcity inventions  
