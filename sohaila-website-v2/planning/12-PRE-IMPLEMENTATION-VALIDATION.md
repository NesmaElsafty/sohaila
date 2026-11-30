# 12 — Pre-Implementation Validation

**Phase:** 03  
**Date:** 2026-11-30  
**Scope:** Mandatory corrections before homepage concept HTML

---

## A. Service prices

| Service ID | Approved | Verified in `08-CONTENT-LOCK.json` |
|---|---|---|
| svc.partnership.consultation | `$60` | Pass |
| svc.partnership.strategy | `$400` | Pass |
| svc.partnership.retainer | `$600/month` | Pass |
| svc.partnership.fractional | `$1,000` | Pass |
| svc.special.copy | `$500` | Pass |
| svc.special.funnel | `$1,000` | Pass |
| svc.special.ads | `$800` | Pass |
| svc.special.brand-ads | `$800` | Pass |
| svc.special.offer | `$2,000` | Pass |

**Method:** Python JSON load/serialize (no PowerShell `$` interpolation). Programmatic equality check: **allOk = true**, all nine contain literal `$`.

Corruption cause: earlier PowerShell here-string expansion stripped `$…` tokens. Corrected via file-based Python writer.

---

## B. Counter duplication (Working Since 2014)

| Field | Value |
|---|---|
| `value` | `2014` |
| `labelEn` | `Working Since` |
| Display | `{label} {value}` → **Working Since 2014** once |

Verified in content lock. Concepts must not append the year again in the label.

---

## C. Business Impact image metrics

Recorded in content inventory + content lock as **pending-confirmation**:

- AED 10M — Revenue generated for our clients.  
- Up to 90% — Lead quality improvement.  
- Up to 9x — Return on ad spend.  

**Public display:** Not shown as confirmed results in prototypes. Approved written SOW copy only.

---

## D. Form corrections

| Rule | Status |
|---|---|
| Email inquiry preparation only | Documented; GHL CRM modes removed from behavior notes |
| Single-service dropdown | Locked |
| `form.projectGoals` required | **false** (no visible required marker in SOW reference) |
| Other contact/business/service fields | remain required |
| `serviceIdToOption` map including Product & Offer Development | Added |
| Unauthorized fields | Still excluded |

---

## E. Accessible button states (measured)

WCAG relative luminance formula applied:

| Pair | Ratio | AA normal (4.5:1) |
|---|---|---|
| `#FFFFFF` on `#C70B55` (default) | **5.82:1** | Pass |
| `#FFFFFF` on `#A30945` (hover) | **7.83:1** | Pass |
| `#FFFFFF` on `#8F083C` (active) | **9.26:1** | Pass |
| `#FFFFFF` on `#ED0C65` | **4.34:1** | **Fail** — not used for primary button hover |

Dark Mode primary button hover updated from `#ED0C65` → `#A30945` in `04-BRAND-DESIGN-SYSTEM.md`.

---

## F. Technical inconsistencies

| Topic | Correction |
|---|---|
| GHL init | Per-root initialization guards (WeakMap / `data-sh-init` on `.sh-site`), not a single global boolean that blocks remount |
| Scope | Lang/theme/selectors scoped to concept root |
| Stale blockers | Form schema no longer listed as active blocker; Insights remains non-blocking for homepage exploration |

---

## Proceed decision

No genuine blocking conflict for homepage concept implementation.  
Proceeding to Phase 03 concept builds.
