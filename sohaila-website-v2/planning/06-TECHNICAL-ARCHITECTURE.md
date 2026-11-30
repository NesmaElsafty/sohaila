# 06 — Technical Architecture

**Updated:** Phase 02  
**Stack (locked):** HTML5 · CSS3 · Vanilla JavaScript · Native browser APIs · Lightweight SVG  
**No:** React/Next/Vue/Angular/Svelte · Tailwind · Bootstrap · jQuery · bundlers · CMS · DB · custom backend  
**No (this stage):** CRM integration · payment · webhook · GHL form submission backends  

---

## 1. Delivery formats (mandatory)

### A. Standalone HTML pages
Complete multi-file or self-contained static pages under V2, independently deployable with local/relative or configurable hosted assets.

### B. GoHighLevel snippets (one per page)
Each page must export **one complete self-contained snippet** containing:

1. Page HTML rooted in a single `.sh-site` wrapper  
2. **Scoped CSS inside a `<style>` element**  
3. **Isolated Vanilla JS inside a `<script>` element**  

Do **not** require manual reconstruction from separate HTML/CSS/JS files at deploy time.

Shared source files may be used during development; the **final exported GHL code for each page must be independently usable**.

---

## 2. Independent page architecture

| Page | Standalone file | GHL export |
|---|---|---|
| Home | `index.html` | `ghl/home.snippet.html` (name TBD) |
| About | `about.html` | one snippet |
| Expertise | `expertise.html` | one snippet |
| Selected Work | `selected-work.html` | one snippet |
| Insights | `insights.html` | one snippet (content pending) |
| Work With Me | `work-with-me.html` | one snippet |

**Independence rules:**
- No runtime `../` parent V1 paths  
- No Windows absolute paths in production markup  
- Assets from V2 `assets/` or `ASSET_BASE` hosted URLs  

---

## 3. GoHighLevel containment model

```html
<div class="sh-site" data-page="home" data-lang="en" data-theme="light" dir="ltr" lang="en">
  <!-- all site chrome + content -->
  <style>/* all CSS scoped under .sh-site */</style>
  <script>(function(){ /* isolated init */ })();</script>
</div>
```

### Hard rules
- **One unique `.sh-site` root wrapper** per deployed snippet  
- Scope all component styles and resets **inside** `.sh-site`  
- Prefix all CSS classes, custom properties, and component IDs (`sh-`)  
- **Do not modify** host page `HTML`, `BODY`, or unrelated GHL elements  
- Language + theme attributes apply to the **website root** (`.sh-site`) in GHL mode; to `document.documentElement` in standalone mode when safe  
- Isolated JS initialization; prevent duplicate init / duplicate listeners (guard flag e.g. `window.__SOHAILA_V2_INIT__` per root)  
- Namespaced storage keys:  
  - `sohaila-v2-lang`  
  - `sohaila-v2-theme`  
- Handle `localStorage` access failures gracefully (try/catch; in-memory fallback)  
- Configurable production routes + hosted asset URLs via config object embedded in the snippet  
- Actual GHL compatibility verified during Phase 07 deployment — not assumed complete now  

---

## 4. HTML structure (standalone)

```html
<html lang="en" dir="ltr" data-theme="light">
  <body>
    <div class="sh-site" data-page="home">
      <!-- skip link, header, main sections, footer -->
    </div>
  </body>
</html>
```

- Stable section IDs from `08-CONTENT-LOCK.json`  
- `data-content-id` on locked content nodes  
- One `h1` per page  

---

## 5. CSS organization (development source)

```
assets/css/
  sh-tokens.css
  sh-base.css
  sh-layout.css
  sh-components.css
  sh-form.css
  sh-rtl.css
  sh-motion.css
```

For GHL export: concatenate and nest/scope under `.sh-site` into the snippet `<style>`.

---

## 6. JavaScript organization (development source)

```
assets/js/
  sh-config.js
  sh-i18n.js
  sh-theme.js
  sh-nav.js
  sh-counters.js
  sh-industries.js
  sh-logo-wall.js
  sh-services.js      /* Request This Service → sets single dropdown */
  sh-form.js          /* email inquiry preparation */
  sh-motion.js
  sh-main.js
```

Namespace: `window.SohailaV2`. Feature modules check root element + init guards.

---

## 7. Language & theme

| Concern | Approach |
|---|---|
| Languages | `en` LTR · `ar` RTL |
| Storage | `sohaila-v2-lang` |
| Theme | `light` \| `dark` |
| Storage | `sohaila-v2-theme` |
| Dictionaries | Key-based (not V1 EN reverse-lookup) |
| Missing AR | Exploration may show EN or mark pending — never fake final copy |

---

## 8. Asset configuration

```js
window.SohailaV2Config = {
  assetBase: "", // hosted CDN / GHL media base
  routes: { home: "", about: "", expertise: "", selectedWork: "", insights: "", workWithMe: "" },
  form: {
    mode: "mailto", // email inquiry preparation
    email: "Sohaila.a.halim@gmail.com"
  },
  contact: {
    phones: ["+201012537915", "+201060420920"],
    linkedin: "https://www.linkedin.com/in/sohailahalim/"
  },
  features: {
    pageTransition: true,      // standalone
    pageTransitionGhl: false   // safe fallback: off / instant
  }
};
```

---

## 9. Form behavior (locked schema)

Source: SOW pages 13–14 + Phase 02 transcription → `08-CONTENT-LOCK.json` → `form.business-inquiry`.

| Rule | Detail |
|---|---|
| Flow | Email inquiry **preparation** (`mailto:` or equivalent client email compose) |
| Service control | **Single-select** dropdown |
| Request This Service | Prefills the single service dropdown + navigates to form |
| Book a Call | Inquiry type only — **does not** confirm a booking |
| Unauthorized | No budget/timeline/revenue/qualification; no multi-service selection; no CRM/webhook/GHL submit at this stage |
| CTA label | `Prepare Service Request` |
| Button styling | Accessible fuchsia tokens — **not** the mockup’s black button |

---

## 10. Interaction & motion requirements

| Feature | Plan |
|---|---|
| Scroll reveal / fade-in | Yes |
| Staggered card entrance | Yes |
| Card hover + focus | Yes |
| Animated counters | Yes |
| Animated logo wall | Yes |
| Industry category transitions | Yes |
| Nav typography / interaction | Yes |
| Branded loading / page transition | Yes — approved logo reveal assets; mask-based handwriting-inspired reveal; no logo redraw; no artificial delay |
| Reduced motion | Disable non-essential motion |
| Usability | Never depend on animation completion |
| GHL transitions | Safe fallback (disabled or simplified) |

---

## 11. Accessibility & performance

- WCAG AA via design-system tokens (`#C70B55` primary buttons, `#FF82B1` dark interactive text)  
- Keyboard support for all widgets  
- Lazy-load below-fold images  
- No heavy animation libraries  
- Fonts: proposed families via self-host or configurable CDN  

---

## 12. What is out of scope for architecture now

- Implementing production HTML/CSS/JS (starts Phase 03)  
- Unrequested CRM/webhook integrations  
- Assuming GHL verified until Phase 07  
