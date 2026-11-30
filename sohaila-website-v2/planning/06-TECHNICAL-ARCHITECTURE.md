# 06 — Technical Architecture

**Stack (locked):** HTML5 · CSS3 · Vanilla JavaScript · Native browser APIs · Lightweight SVG  
**No:** React/Next/Vue/Angular/Svelte · Tailwind · Bootstrap · jQuery · bundlers · CMS · DB · custom backend  
**Deploy target:** Standalone static pages + GoHighLevel-ready snippets

---

## 1. Independent page architecture

Each of the six pages is a self-contained deployable unit:

| Page | Proposed file | Notes |
|---|---|---|
| Home | `index.html` | 10 active sections |
| About | `about.html` | |
| Expertise | `expertise.html` | |
| Selected Work | `selected-work.html` | |
| Insights | `insights.html` | Content TBD |
| Work With Me | `work-with-me.html` | Services + form |

**Independence rules:**
- No runtime references to parent V1 paths (`../assets`, `../locales`, Windows absolutes).  
- Assets copied under V2 `assets/` or referenced via configurable hosted base URL.  
- Shared CSS/JS may live in V2 `assets/css` + `assets/js` for standalone delivery; for GHL, inline or namespaced embeds per page.

---

## 2. HTML structure

```html
<html lang="en" dir="ltr" data-theme="light">
  <body class="sh-site" data-page="home">
    <!-- skip link, header, main#main sections, footer -->
  </body>
</html>
```

- Stable section IDs matching `08-CONTENT-LOCK.json`  
- `data-i18n` keys for chrome; locked content nodes marked `data-content-id`  
- Semantic landmarks; one `h1` per page  

---

## 3. CSS organization (proposed)

```
assets/css/
  sh-tokens.css       /* colors, type, space — light/dark */
  sh-base.css         /* reset, typography, utilities */
  sh-layout.css       /* header, footer, grid, sections */
  sh-components.css   /* buttons, forms, logo wall, services */
  sh-rtl.css
  sh-theme-dark.css   /* or [data-theme=dark] blocks in tokens */
  sh-motion.css
  sh-ghl.css          /* containment / reset vs GHL chrome */
```

**Namespacing:** prefix `sh-` (Sohaila) on classes/IDs/custom properties to reduce GHL collisions.

---

## 4. JavaScript organization (proposed)

```
assets/js/
  sh-config.js        /* ASSET_BASE, routes, form mode, GHL ids */
  sh-i18n.js
  sh-theme.js
  sh-nav.js
  sh-counters.js
  sh-industries.js
  sh-logo-wall.js
  sh-services.js      /* service select → form payload */
  sh-form.js
  sh-tabs.js / filters / lightbox / load-more (ported)
  sh-main.js
```

Scope via IIFE / `window.SohailaV2` namespace. No globals that clash with GHL.

---

## 5. GoHighLevel compatibility strategy

| Concern | Approach |
|---|---|
| CSS collisions | `sh-` namespace; optional shadow-free containment wrapper `.sh-embed` |
| JS collisions | Single namespace; feature detect; no `$` |
| Routing | Configurable page URLs in `sh-config.js` |
| Assets | `ASSET_BASE` (CDN or GHL media library URL) |
| Forms | Mode switch: `mailto` / `ghl-form-embed` / `ghl-webhook` |
| Delivery formats | (1) full HTML pages (2) body snippets + CSS/JS bundles per page |
| Page transitions | Disable or simplify inside GHL SPA shells |

**Config values required before deploy (unknown now):**
- `ASSET_BASE_URL`  
- Per-page public routes  
- GHL form/embed IDs  
- Inquiry email address confirmation  
- Analytics IDs (if any; out of SOW SEO scope)

---

## 6. Language switching

- Languages: `en` (LTR), `ar` (RTL)  
- Persist: `localStorage` key proposed `sohaila-v2-lang` (do not collide with V1 `sohaila-lang` if both hosted)  
- Set `document.documentElement.lang` + `dir`  
- Prefer **key-based dictionaries** for V2 (avoid V1 EN-string reverse lookup fragility)  
- Arabic layouts intentionally designed in `sh-rtl.css`

---

## 7. Theme switching

- Themes: `light` | `dark`  
- Persist: `localStorage` key `sohaila-v2-theme`  
- Attribute: `data-theme` on `<html>`  
- Optional: respect `prefers-color-scheme` only as initial default if no stored preference  
- Logo swap: dark logo on light; light logo on dark  

**Note:** Conflicts with SOW exclusion — implemented per latest brief; confirm with client.

---

## 8. Asset configuration

```js
window.SohailaV2Config = {
  assetBase: "", // e.g. "https://cdn.example.com/sohaila/"
  routes: { home: "...", about: "...", /* ... */ },
  form: { mode: "mailto", email: "Sohaila.a.halim@gmail.com", ghlFormId: null },
  contact: { phones: ["+201012537915", "+201060420920"], linkedin: "..." }
};
```

---

## 9. Navigation configuration

V2 labels: Home, About, Expertise, Selected Work, Insights, Work With Me (+ Work With Me / Let's Talk CTA).  
Arabic labels pending approval.  
Active state via `data-page` comparison.

---

## 10. Interaction requirements (from SOW + reusable V1)

| Feature | Source | V2 plan |
|---|---|---|
| Animated counters | SOW + V1 `animations.js` | Reimplement lightly |
| Interactive industries + expanders | SOW | New module |
| Animated logo wall + categories | SOW + V1 carousel | Reimplement |
| Geographic map | SOW + V1 image | Static/interactive hotspots TBD |
| Service request buttons | SOW | Wire to form selection |
| Tabs / filters / lightbox / load-more | V1 modules | Port with new selectors |
| Accordion | V1 unused | Use for mobile industries/services |
| Page transition logo wipe | V1 | Optional; off in GHL |

---

## 11. Form behavior

**SOW:** redirect to email with selected services.  
**Brief:** GHL deployment.

Proposed behavior:
1. User selects one/many services via “Request This Service”.  
2. Form includes selected service IDs/titles/prices in payload.  
3. On submit:  
   - `mailto:` mode builds body with selections, or  
   - GHL embed/API receives same fields.  
4. Fields (pending confirmation — pages 13–14 unreadable): name, email, phone, company, message, service multi-select, budget/timeline optional.

Until schema is confirmed, do not invent production field labels beyond SOW-known service selection + standard contact basics marked as **proposed**.

---

## 12. Accessibility

- Keyboard for all interactive widgets  
- Focus trap in lightbox/menus  
- ARIA for expanders, tabs, dialogs  
- Contrast AA both themes  
- Reduced motion support  

---

## 13. Performance strategy

- Self-contained pages; critical CSS optional later  
- Compressed images; modern formats where GHL allows  
- Lazy-load below-fold images  
- Avoid heavy animation libraries  
- Font subsetting if self-hosted  
- No render-blocking unused JS per page (page-level includes)

---

## 14. Delivery outputs

1. **Standalone site folder** — drop-in static hosting  
2. **GHL pack** — per-page `embed.html` snippet + `page.css` + `page.js` + asset URL readme  
