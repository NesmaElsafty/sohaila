# 09 — V1 → V2 Content Mapping

**Rule:** Map approved content into the V2 sitemap. Do not copy V1 page structure automatically.  
**Do not restore homepage Selected Case Studies.**  
**Items with no V2 destination stay in inventory only.**

---

## Page-level mapping

| V1 page | V1 role | Proposed V2 destination | Notes |
|---|---|---|---|
| `index.html` | Home | `Home` | Rebuild to SOW 10 active sections; discard V1 section order |
| `about.html` | About | `About` (+ Home About/Credentials candidates) | Align credentials to SOW |
| `expertise.html` | Expertise | `Expertise` (+ Home Expertise/Impact) | Rename cards 5–6 to SOW |
| `portfolio.html` | Our Clients | `Selected Work` | Client gallery |
| `results.html` | Case Studies & Results | `Selected Work` | Not homepage |
| `testimonials.html` | Testimonials | `Selected Work` | Social proof gallery |
| `contact.html` | Contact | `Work With Me` | Channels + conversion |
| — | — | `Insights` | **No V1 source** |

---

## Home (V2) detailed mapping

| V2 section ID | SOW title | V1 source file | V1 section | Content ID / notes | EN | AR | Approval | Conflicts |
|---|---|---|---|---|---|---|---|---|
| `home.hero` | Hero & Positioning | `index.html` hero | `.hero` | Identity/tagline from V1+guidelines; **CTAs/counters from SOW** | Mixed | Draft | Partial | C05, C06 |
| `home.credibility` | Credibility Metrics | Partial (`index` stats; industries new) | stats-row | Industry taxonomy **SOW-only** | SOW | Missing | Structure locked | — |
| `home.trusted-by` | Trusted By | `index` clients preview + `portfolio.js` | `#home-portfolio-preview` | Remap 7 V1 filters → 5 SOW cats | Logos yes | Missing labels | Logos OK | Category remap |
| `home.about-me` | About Me | `index` `#about-me` + SOW p.5 | about-spread | Prefer SOW headline/body | SOW+V1 | Draft | Conflict if both used | Prefer SOW |
| `home.strategic-expertise` | Strategic Expertise | `index` expertise-areas + SOW | `#exp-preview` | Titles/desc **SOW** | SOW | Partial | Conflict C03 | SOW wins |
| `home.business-impact` | Business Impact | `index` impact + SOW | `#impact-preview` | SOW headline; V1 cards candidate | Mixed | Draft | Review cards | — |
| `home.selected-case-studies` | (removed) | `index` results-preview | results-preview | **Do not map onto Home** | — | — | Removed | C09 |
| `home.industries-markets` | Industries & Markets | `about.html` `#where-we-work` + SOW | where-we-work | Copy + map asset | SOW+V1 | Draft | Review markets list | — |
| `home.education-credentials` | Education & Credentials | `about.html` education/creds + SOW | `#education` etc. | **SOW list authoritative** | SOW | Missing | Conflict C04 | SOW wins |
| `home.work-with-me` | Work With Me | **No V1 priced services** | — | Entirely from SOW services | SOW | Missing | Locked EN | — |
| `home.contact` | Contact & Conversion | `index` cta-close + `contact.html` + SOW | `#cta-home` | SOW headline; V1 channels | Mixed | Draft | C07 lead line | SOW wins |

---

## About page mapping

| V2 section (proposed) | V1 source | Section | EN | AR | Status |
|---|---|---|---|---|---|
| `about.introduction` | `about.html` | `#introduction` | Yes | Draft | Candidate |
| `about.experience` | `about.html` | `#experience` | Yes | Draft | Candidate |
| `about.credentials` | `about.html` | `#credentials` | Yes | Draft | **Reconcile to SOW** |
| `about.education` | `about.html` | `#education` | Yes | Draft | **Reconcile to SOW** |
| `about.professional-experience` | `about.html` | `#professional-experience` | Yes | Draft | Candidate |
| `about.core-expertise` | `about.html` | `#core-expertise` | Yes | Draft | Candidate |
| `about.where-we-work` | `about.html` | `#where-we-work` | Yes | Draft | Also feeds Home §08 |
| `about.why-work-with-me` | `about.html` | `#why-work-with-me` | Yes | Draft | Also WWM candidate |

Website Flow missing → order is proposed, not locked.

---

## Expertise page mapping

| V2 section (proposed) | V1 source | EN | AR | Notes |
|---|---|---|---|---|
| `expertise.strategic-philosophy` | `#strategic-philosophy` | Yes | Draft | 4 principles |
| `expertise.who-i-work-with` | `#who-i-work-with` | Yes | Draft | Tabs |
| `expertise.strategic-expertise` | `#strategic-expertise` | Yes | Draft | Align names to SOW |
| `expertise.business-impact` | `#business-impact` | Yes | Draft | |
| `expertise.specialized` | `#specialized` | Yes | Draft | Not the same as SOW specialized **services** |
| `expertise.strategic-approach` | `#strategic-approach` | Yes | Draft | 5 stages |

---

## Selected Work mapping

| V2 block | V1 source | Original section | EN | AR | Approval |
|---|---|---|---|---|---|
| Client gallery | `portfolio.html` + `portfolio.js` | `#portfolio-grid` | Yes | Partial roles | Confirm uncertain names |
| Results tables | `results.html` | `#high-ticket` `#medical` `#ecommerce` | Yes | Metrics Latin | Candidate |
| Evidence gallery | `results` images | `#results-gallery` | Images | N/A | Available |
| Testimonials | `testimonials.html` | gallery | Images | N/A | Available |

Homepage results teaser from V1 is **inventory-only** (not Home §07).

---

## Insights

| Item | Status |
|---|---|
| Any V1 mapping | **None** |
| Action | Preserve empty slot; await approved content |

---

## Work With Me mapping

| V2 block | Source | EN | AR | Notes |
|---|---|---|---|---|
| 9 service cards | SOW §10 | Locked | Missing | Not in V1 |
| Contact conversion | SOW §11 + V1 contact channels | Locked + candidate channels | Draft/missing | Prefer SOW headlines |
| Business inquiry form | SOW pp.13–14 + Phase 02 transcription | **Locked** | Missing | Single-service dropdown; email prepare flow |
| Why differentiators | V1 why cards | Candidate | Pending approval | Candidate-from-v1 |
| mailto/tel/LinkedIn | V1 | Candidate | N/A | Candidate channels |

### Form mapping detail

| Form ID | V1 equivalent | V2 status |
|---|---|---|
| `form.business-inquiry` | None (`formUnavailable`) | Locked from SOW visuals |
| Inquiry type cards | None | Locked |
| Contact / business / inquiry fields | None | Locked |
| Service single dropdown | None (and not multi-select) | Locked |
| `Prepare Service Request` | None | Locked |
| Service card CTA `Request This Service` | None | Prefills single dropdown + scrolls to form |

---

## V1 content with no authorized V2 production home

| Content | Reason | Action |
|---|---|---|
| Home “Selected Success Stories” preview | Homepage case studies removed | Inventory only → optional Selected Work |
| V1 nav items Portfolio/Results/Testimonials/Contact | Sitemap replaced | Do not keep as primary nav |
| V1 Digital Marketing expertise card title | Conflicts SOW leadership/funnels naming | Preserve text in inventory; use SOW on V2 |
| `common.formUnavailable` note | Form schema now locked | Replace with locked form in production |
| ChatGPT intermediate brand images | Not production assets | Do not ship |
| Outdated V1 Arabic for changed SOW strings | Source text changed | Do not reuse; keep in missing-AR list |

---

## CTA destination remaps

| V1 CTA | V1 href | V2 proposal |
|---|---|---|
| Explore Expertise | `expertise.html` | Keep → Expertise |
| View Portfolio | `portfolio.html` | → Selected Work |
| Contact / Let's Talk | `contact.html` | → Work With Me |
| Work With Me (SOW) | — | → `work-with-me.html` or `#home.work-with-me` |
| Explore My Work (SOW) | — | → Selected Work |
| Request This Service | — | Prefill **single** service dropdown + scroll to form |
| Prepare Service Request | — | Build email inquiry body (no CRM/webhook at this stage) |

---

## Translation dictionary mapping

| V1 source | Use in V2 |
|---|---|
| `locales/en.json` / `ar.json` | Chrome patterns only; rebuild keys for new nav |
| `assets/js/page-content.js` | Candidate body EN/AR for About/Expertise/shared; pending approval |
| `assets/js/translations.js` | Pattern reference |
| SOW English service/home copy | **Primary lock** for those sections |
| Arabic for SOW-only sections | **Missing** — do not auto-translate |
