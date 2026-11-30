# 02 — Content Inventory

**Authority for V2 structure:** Scope of Work + latest brief  
**Supporting copy sources:** SOW embedded content; V1 HTML + `page-content.js` + locales  
**Do not rewrite approved copy in production.**

---

## Approved V2 sitemap (exact)

1. Home  
2. About  
3. Expertise  
4. Selected Work  
5. Insights  
6. Work With Me  

---

## Home — section order (SOW)

| Order | Stable ID | Section | Active? | EN | AR | Notes |
|---|---|---|---|---|---|---|
| 01 | `home.hero` | Hero & Positioning | Yes | Partial (SOW + V1 mix) | Partial (V1 draft) | SOW CTAs/counters differ from V1 |
| 02 | `home.credibility` | Credibility Metrics | Yes | Structure in SOW | Missing dedicated AR | 8 industry categories |
| 03 | `home.trusted-by` | Trusted By | Yes | Structure in SOW | Missing | 5 client categories; logos in V1 |
| 04 | `home.about-me` | About Me | Yes | SOW + richer V1 | V1 draft AR | Prefer SOW headlines |
| 05 | `home.strategic-expertise` | Strategic Expertise | Yes | SOW titles/desc | Partial V1 AR | Card 5–6 naming conflict |
| 06 | `home.business-impact` | Business Impact & Results | Yes | SOW + V1 cards | V1 draft AR | Impact cards from V1 usable if approved |
| 07 | `home.selected-case-studies` | Selected Case Studies | **REMOVED** | — | — | Do not restore |
| 08 | `home.industries-markets` | Industries & Markets | Yes | SOW | Arabic note in SOW | Map asset in V1 |
| 09 | `home.education-credentials` | Education & Professional Credentials | Yes | SOW list | Missing | Differs from V1 About |
| 10 | `home.work-with-me` | Work With Me | Yes | SOW services/prices | Missing | 9 priced services |
| 11 | `home.contact` | Contact & Conversion | Yes | SOW | Partial V1 AR | Form schema incomplete |

**Confirmed active homepage sections: 10** (11 listed; §07 removed).

### Home §01 — Hero (SOW)

- Positioning role; supporting description  
- CTAs: **Work With Me**; **Explore My Work**  
- Counters: **12+** / Years of Experience; **600+** / Projects & Engagements; **2014** / Working Since *(render year once)*; **6+** / Regional Markets

V1 hero (legacy, not authoritative for V2 CTAs):  
`SOHAILA HALIM` · `Brand, Marketing & Business Growth Strategist` · `Building Brands. Shaping Strategies. Driving Growth.` · services line · CTAs Explore Expertise / View Portfolio / Contact · only 2 counters.

### Home §02 — Credibility Metrics

8 interactive industry categories (exact SOW):

1. High-Ticket & Education → Coaches, Consultants, Training, Personal Brands  
2. Healthcare & Medical → Hospitals, Clinics, Healthcare Products  
3. Real Estate & Engineering → Developers, Construction, Architecture, Interior Design  
4. Retail & Consumer Brands → FMCG, Beauty, Skincare, E-commerce  
5. Corporate & B2B → Manufacturing, Professional Services, Industrial Businesses  
6. Digital Platforms → Apps, Marketplaces, Technology  
7. Government & Public Sector → Institutional Projects, Digital Services  
8. Media & Creative Industries → Marketing Agencies, Media, Creative Services  

### Home §03 — Trusted By

Categories: Corporate Brands; Healthcare; High-Ticket Businesses; Real Estate; Consumer Brands.  
Reference UX: mahmoudkholief.com “Trusted By” — animated logo cards (not text).

### Home §04 — About Me (SOW exact)

- Eyebrow/title: **BEYOND THE STRATEGY**  
- Headline: **I Don't Just Build Marketing Strategies. I Build the Thinking Behind Business Growth**  
- Bio paragraphs as in SOW p.5  

### Home §05 — Strategic Expertise (SOW exact)

- **WHAT I BRING TO YOUR BUSINESS**  
- **Strategy Across Every Dimension of Growth**  
- Cards:  
  1. Brand Strategy & Positioning — *Building distinctive brands…*  
  2. Marketing Strategy & Market Development — *Designing integrated strategies…*  
  3. Business Growth & Development — *Identifying growth opportunities…*  
  4. Product & Offer Development — *Transforming expertise…*  
  5. Customer Acquisition & Sales Funnels — *Building conversion-focused acquisition systems…*  
  6. Strategic Marketing Leadership — *Providing strategic direction…*

### Home §06 — Business Impact (SOW exact)

- **BEYOND VISIBILITY**  
- **The Value Is in the Business Impact**  
- Supporting paragraph from SOW p.6  
- Additional outcome cards exist in V1 (pending approval for reuse on home)

#### SOW page 6 image metrics — **pending confirmation** (do not publish as confirmed)

| Value | Label | Status |
|---|---|---|
| AED 10M | Revenue generated for our clients. | pending-confirmation |
| Up to 90% | Lead quality improvement. | pending-confirmation |
| Up to 9x | Return on ad spend. | pending-confirmation |

Same treatment across all three concepts: preserve approved written content only; do not display these as verified achievements unless separately approved.

### Home §08 — Industries & Markets (SOW exact)

- **CROSS-INDUSTRY EXPERIENCE**  
- **Different Industries. One Strategic Mindset**  
- **Markets I've Worked Across** + map note (Arabic)

### Home §09 — Credentials (SOW exact)

- **PROFESSIONAL FOUNDATION** / **Strategic Thinking Backed by Continuous Learning**  
- Google Certified; Meta Certified (+ Media Planning Professional)  
- Qualifications: MBA–AI AAST; Mini MBA Marketing Uppsala; Neuromarketing Harvard; PMP training ESLSCA; Professional Marketing Diploma AUC; Google Certified Marketing Professional  
- Experience: Former Media Consultant at Facebook  

### Home §10 — Work With Me services & prices (SOW exact)

**Intro:** WAYS TO COLLABORATE / The Right Strategic Partnership for Your Next Stage of Growth. / Explore My Services + supporting paragraph.

#### Strategic Partnership Services

| ID | Label | Title | Price | CTA |
|---|---|---|---|---|
| `svc.partnership.consultation` | 01 · One-to-One Advisory | Strategic Marketing Consultation | $60 | Request This Service |
| `svc.partnership.strategy` | 02 · Project-Based Engagement | Brand & Marketing Strategy Development | $400 | Request This Service |
| `svc.partnership.retainer` | 03 · Monthly Strategic Retainer | Ongoing Marketing & Growth Partnership | $600/month | Request This Service |
| `svc.partnership.fractional` | 04 · Executive-Level Partnership | Fractional Marketing Leadership | $1,000 | Request This Service |

Inclusions & outcomes: see SOW pp.9–10 (locked).

#### Specialized Marketing Services

| ID | Label | Title | Price | CTA |
|---|---|---|---|---|
| `svc.special.copy` | 01 / Messaging & Conversion | High-Ticket Sales Copywriting | $500 | Request This Service |
| `svc.special.funnel` | 02 / Funnel Strategy & Architecture | High-Ticket Funnel Development | $1,000 | Request This Service |
| `svc.special.ads` | 03 / Performance Marketing | High-Ticket Advertising Campaigns | $800 | Request This Service |
| `svc.special.brand-ads` | 04 / Brand & Performance | Business Brand Advertising & Growth | $800 | Request This Service |
| `svc.special.offer` | 05 / Offer Strategy | High-Ticket Product & Offer Development | $2,000 | Request This Service |

Inclusions: see SOW pp.11–12 (locked).

### Home §11 — Contact (SOW exact)

- **LET'S BUILD WHAT'S NEXT**  
- **Your Next Stage of Growth Deserves a Stronger Strategy**  
- Supporting paragraph (SOW p.12)  
- Form redirects to email with selected services  
- Contact channels from V1 (still valid unless superseded):  
  - Email: `Sohaila.a.halim@gmail.com`  
  - Phone/WhatsApp: `01012537915`, `01060420920`  
  - LinkedIn: `https://www.linkedin.com/in/sohailahalim/`

---

## Internal pages

SOW §06: About, Expertise, Selected Work, Insights, Work With Me — “detailed structure follows approved client-provided content.”  
**Website Flow missing** → section orders below are **proposed from V1 mapping**, not fully locked.

### About (proposed from V1 `about.html`)

| Order | ID | EN | AR |
|---|---|---|---|
| 1 | `about.introduction` | Yes (V1) | Draft in page-content |
| 2 | `about.experience` | Yes | Draft |
| 3 | `about.credentials` | Partial vs SOW | Draft |
| 4 | `about.education` | Partial vs SOW | Draft |
| 5 | `about.professional-experience` | Yes | Draft |
| 6 | `about.core-expertise` | Yes | Draft |
| 7 | `about.where-we-work` | Yes | Draft |
| 8 | `about.why-work-with-me` | Yes | Draft |

### Expertise (proposed from V1 `expertise.html`)

| Order | ID | EN | AR |
|---|---|---|---|
| 1 | `expertise.strategic-philosophy` | Yes | Draft |
| 2 | `expertise.who-i-work-with` | Yes | Draft |
| 3 | `expertise.strategic-expertise` | Yes (titles conflict SOW) | Draft |
| 4 | `expertise.business-impact` | Yes | Draft |
| 5 | `expertise.specialized` | Yes | Draft |
| 6 | `expertise.strategic-approach` | Yes | Draft |

### Selected Work (maps V1 Portfolio + Results + Testimonials)

| Candidate block | Source | EN | AR | Approval |
|---|---|---|---|---|
| Client logo gallery + filters | `portfolio.html` + `portfolio.js` | Yes | Partial roles | Logos available; 10 uncertain names |
| Results tables | `results.html` | Yes | Numbers kept | Not on homepage |
| Results evidence gallery | 26 screenshots | Image | N/A | Available |
| Testimonials gallery | 52 screenshots | Image | N/A | Available |

### Insights

| Status | Detail |
|---|---|
| Content | **Missing** — no V1 page, no SOW body copy |
| Assets | Missing |
| Action | Block production until client supplies approved Insights content |

### Work With Me

| Block | Source | Status |
|---|---|---|
| Service cards (9) | SOW §10 | **Locked** EN; AR missing |
| Contact/conversion | SOW §11 + V1 channels | **Locked** EN headlines; AR missing/pending |
| Business inquiry form | SOW pp.13–14 + Phase 02 transcription | **Locked** EN schema |
| Why Work With Me differentiators | V1 about/home | Candidate-from-V1 |

---

## Contact form schema (locked)

**Source:** SOW PDF pages 13–14 (visual cross-check via `reference/sow-page-13.png`, `sow-page-14.png`) + Phase 02 transcription.  
**Behavior:** Email inquiry preparation · **single-service** dropdown · no CRM/webhook/GHL submit at this stage · Book a Call does **not** confirm a booking.  
**Full machine lock:** `08-CONTENT-LOCK.json` → `form.business-inquiry`.

### Introduction (exact)

- Eyebrow: `GET IN TOUCH - BUSINESS INQUIRIES`
- Headline: `Tell Me About Your Business.`
- Description: `Complete the form below so I can better understand your business, your role, and how I can support your goals.`

### Inquiry type (exact)

Question: `How would you like to get started?`

1. `Request a Service` — `Discuss a specific marketing or strategic service.`  
2. `Book a Call` — `Request a call with Dr. Sohaila.`

### Group 01 — Contact Information (required)

- Full Name  
- Business Email  
- Phone / WhatsApp  
- Country  

### Group 02 — Business Information (required)

- Company / Brand / Project Name  
- Business Type / Industry options (exact): Personal Brand / Expert · High-Ticket Coaching & Consulting · E-commerce / Consumer Brand · Healthcare / Medical · Real Estate / Construction · Corporate / B2B · Digital Platform / Technology · Education / Training · Other  
- Your Role in the Business options (exact): Founder / Business Owner · CEO / Managing Director · Marketing Director / Manager · Business Development Manager · Executive / Decision Maker · Team Member / Representative · Other  

### Group 03 — Your Inquiry

Service You're Interested In (single-select, exact):

1. Strategic Marketing Consultation  
2. Brand & Marketing Strategy Development  
3. Ongoing Marketing & Growth Partnership  
4. Fractional Marketing Leadership  
5. High-Ticket Sales Copywriting  
6. High-Ticket Funnel Development  
7. High-Ticket Advertising Campaigns  
8. Business Brand Advertising & Growth  
9. Product & Offer Development  
10. Not Sure — Need Guidance  

- Textarea label: `Tell Me About Your Project & Goals`  
- Placeholder: `Share your business challenges, objectives, and what you're looking to achieve...`  
- Submit: `Prepare Service Request`  
- Privacy: `Your information will only be used to respond to your inquiry, subject to the website's Privacy Policy.`

**Unauthorized (do not add):** budget, timeline, qualification score, revenue, multi-service selection.

**Arabic:** all form strings `missing` — listed under `missingArabicContentIds` in content lock.

### Status classification legend

| Status | Meaning |
|---|---|
| Locked | Approved V2 source — preserve exactly |
| Existing V1 / candidate-from-v1 | Available in V1; use only if matches approved V2 or explicitly approved |
| Pending approval | Present (esp. Arabic) but not confirmed |
| Missing | Not supplied |
| Conflict | Sources disagree |
| Removed | Homepage §07 — do not restore |

---

## Navigation labels

### V2 (required by sitemap — exact EN labels)

Home · About · Expertise · Selected Work · Insights · Work With Me  

Arabic nav labels: **not supplied in SOW**; V1 AR labels exist for old sitemap only — mark for translation approval.

### V1 (legacy)

| EN | AR |
|---|---|
| Home | الرئيسية |
| About | عنّي |
| Expertise | الخبرات |
| Portfolio | المحفظة |
| Results | النتائج |
| Testimonials | الشهادات |
| Contact | تواصل |
| Let's Talk | لنتحدث |

---

## Statistics (approved in SOW hero)

- 12+ Years of Experience  
- 600+ Projects & Engagements  
- Working Since 2014  
- 6+ Regional Markets  

V1 markets list (candidate): Libya, Egypt, Jordan, Saudi Arabia, Kuwait, Qatar, UAE, Oman.

---

## Content conflicts summary

See `01-PROJECT-AUDIT.md` C03–C11. Highest impact: expertise naming, credentials list, hero CTAs/counters, contact lead line, Arabic approval, Insights missing.

---

## Missing content checklist

- [x] Contact form field labels / dropdown options — **resolved Phase 02 (EN locked)**  
- [ ] Insights entire page — **blocking Insights production only; not homepage exploration**  
- [ ] Arabic for SOW services/prices/inclusions/form — see `08-CONTENT-LOCK.json` `missingArabicContentIds`  
- [ ] Arabic for SOW home section headlines that differ from V1  
- [ ] Website Flow internal page section lock  
- [ ] Confirmed Arabic approval for V1 `page-content.js` body  
- [ ] Uncertain client display names (10)  
- [ ] Approved booking integration (optional; Book a Call remains a request)  
