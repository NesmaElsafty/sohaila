# 04 — Brand Design System (Planning)

**Confirmed brand identity (SOW + Visual Brand Guidelines PNG):** preserve.  
**Theme rules below:** latest brief overrides SOW exclusion of Dark Mode and Light Mode charcoal surfaces.

---

## 1. Official brand colors (locked)

| Name | Hex | Role |
|---|---|---|
| Fuchsia Pink | `#ED0C65` | Primary brand accent (both themes) |
| Lime Green | `#B5D334` | Secondary, limited decorative accent only |
| Blush Pink | `#FBEFF3` | Soft secondary surface / light text on dark |
| White | `#FFFFFF` | Light main background |
| Charcoal | `#202020` | Typography (Light Mode); not Light Mode section fills |

**Brand personality:** Strategic · Confident · Energetic · Growth-focused · Modern · Professional · Creative · Premium

---

## 2. Proposed complementary colors

| Token | Hex | Purpose |
|---|---|---|
| Fuchsia dark (hover) | `#C40A54` | Primary button hover (Light) |
| Fuchsia soft | `rgba(237,12,101,0.08)` | Soft fills / focus washes |
| Lime soft | `rgba(181,211,52,0.14)` | Rare highlight washes |
| Neutral surface (light) | `#F7F4F5` | Alternate soft surface |
| Charcoal muted | `#4A4A4A` | Secondary text (Light) |
| Accessible bright pink | `#FF82B1` | Interactive text/links on dark surfaces |
| Dark main | `#211820` | Dark Mode background (starting point) |
| Dark secondary | `#2D2029` | Dark Mode secondary |
| Dark card | `#382831` | Dark Mode elevated surface |
| Border light | `rgba(32,32,32,0.10)` | Light borders |
| Border dark | `rgba(251,239,243,0.12)` | Dark borders |

---

## 3. Light Mode semantic tokens

| Token | Value | Rule |
|---|---|---|
| `--bg-main` | `#FFFFFF` | Main background |
| `--bg-secondary` | `#FBEFF3` | Alternating sections |
| `--bg-surface` | `#F7F4F5` | Soft panels |
| `--text-primary` | `#202020` | Body/headlines |
| `--text-secondary` | `#4A4A4A` | Supporting |
| `--accent-primary` | `#ED0C65` | CTAs, links, key marks |
| `--accent-secondary` | `#B5D334` | Sparse accents only |
| `--btn-primary-bg` | `#ED0C65` | Never charcoal/black |
| `--btn-primary-text` | `#FFFFFF` | |
| `--nav-bg` | `#FFFFFF` / blush translucent | No charcoal nav |
| `--footer-bg` | `#FBEFF3` or `#FFFFFF` | No charcoal footer |

**Forbidden in Light Mode:** black/charcoal section backgrounds, black cards, black CTAs, black nav, black footer.

---

## 4. Dark Mode semantic tokens

| Token | Value | Rule |
|---|---|---|
| `--bg-main` | `#211820` | Warm plum — not pure black |
| `--bg-secondary` | `#2D2029` | |
| `--bg-surface` | `#382831` | Cards/panels |
| `--text-primary` | `#FBEFF3` | |
| `--text-secondary` | `rgba(251,239,243,0.72)` | |
| `--accent-primary` | `#ED0C65` | Brand accent remains fuchsia |
| `--accent-interactive` | `#FF82B1` | Accessible interactive text |
| `--accent-secondary` | `#B5D334` | Tiny details only |
| `--btn-primary-bg` | `#ED0C65` | Not lime |
| `--btn-primary-text` | `#FFFFFF` | |

**Forbidden in Dark Mode:** pure black backgrounds; black-and-lime identity; lime primary buttons; neon cyberpunk glow; lime-dominant sections.

Themes must be art-directed independently — not inverted clones.

---

## 5. Typography

### Locked direction
- Headlines: Bold Condensed Sans-serif  
- Body: Clean Sans-serif  
- Arabic logo: Expressive Calligraphy (asset, not a webfont substitute)

### Proposed implementation pairing (until official fonts supplied)

| Role | Proposed family | Notes |
|---|---|---|
| EN Display | Barlow Condensed (temporary V1 fallback) or similar condensed editorial | Strong scale; fluid `clamp()` |
| EN Body | DM Sans (temporary) | High readability |
| AR Body/UI | Noto Sans Arabic or premium Arabic grotesque when licensed | Equal design attention |
| Numerals / stats | Tabular figures via display family | Large metric typography |

**Arabic rules:** No English uppercase; no tracking treatments that break Arabic; RTL-first composition; calligraphy logo never mirrored.

---

## 6. Spacing scale

`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128` (px-equivalent rem scale)  
Section vertical rhythm: mobile `64–96`, desktop `96–160`.

---

## 7. Grid system

- Max content width: `72–80rem`  
- Columns: 12-col desktop; 4-col tablet; 2/1 mobile  
- Gutter: `clamp(1rem, 3vw, 2rem)`  
- Asymmetry allowed (editorial); avoid repetitive equal card grids as default

---

## 8. Responsive breakpoints

| Name | Min width |
|---|---|
| Mobile | 0 |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1280px |
| Wide | 1440px+ |

---

## 9. Radius, buttons, cards

| Element | Guidance |
|---|---|
| Radius | Modest: `4–12px` for controls; avoid pill-everything |
| Primary button | Fuchsia fill, white text, strong hover darken; high contrast |
| Secondary button | Fuchsia outline / blush fill |
| Ghost | Text + underline/arrow for editorial CTAs |
| Cards | Use only when interaction needs a container; prefer open editorial layouts |
| Shadows | Minimal, soft charcoal-tint — never heavy multi-layer glow |

---

## 10. Iconography

- Missing pack — create minimal custom SVG set aligned to brand (strategic, confident, growth)  
- Prefer line icons with fuchsia accent moments  
- Do not use generic emoji or random icon libraries as brand voice

---

## 11. Motion principles

- Purposeful, restrained, premium  
- Counters, logo wall, industry expanders, page reveals  
- Respect `prefers-reduced-motion`  
- Avoid excessive parallax/glow  
- Reuse V1 timing philosophy (ease-out, short staggers) with new visual language

---

## 12. Accessibility requirements

- WCAG AA contrast for text/UI in both themes  
- Visible focus rings (fuchsia-based)  
- Skip link; keyboard tabs/filters/lightbox/forms  
- `lang` + `dir` on `<html>`  
- Do not convey meaning by color alone  
- Form errors announced; service selection clear  
- Decorative images `alt=""`; portraits descriptive  

---

## 13. Visual elements from brand sheet (use carefully)

- Arabic calligraphy watermark (blush / tinted)  
- Bold fuchsia blocks (sparingly, conversion moments)  
- Minimal dividers  
- Dynamic lime calligraphy-inspired strokes (accent only)  
- Brand photography as primary visual anchor  

---

## 14. High-ticket conversion design notes (visual only)

- Authority via typography scale + whitespace, not noise  
- Price presentation: clear hierarchy, no discount/urgency tricks  
- CTA fuchsia dominance; secondary paths quieter  
- Photography conveys executive presence  
- Services feel curated partnerships, not SaaS pricing grids  
