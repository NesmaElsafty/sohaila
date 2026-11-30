# Arabic Translation Review Inventory — Phase 03.1 (Development Only)

**Status:** Marketing Arabic is **not approved**. Functional UI strings below are **provisional** for bilingual interaction testing only.

**Policy:** Reuse V1 Arabic only where the English source still matches the locked V2 English. Do not reuse outdated V1 copy for changed SOW marketing content. Do not invent final Arabic marketing copy.

## Summary

| Layer | Coverage | Approval |
| --- | --- | --- |
| Functional UI controls (`content.js` → `i18n.ar`) | Complete provisional set for chrome/testing | Pending approval |
| Matched identity (`arMatched`) | Role + tagline from V1 where still equivalent | Pending approval |
| Marketing sections (hero body, about, expertise, services, form marketing, industries, etc.) | Missing / English fallback with `lang="en"` / `dir="ltr"` where needed | Pending client Arabic |
| Navigation labels beyond Home | Missing Arabic marketing labels | Pending |

## Functional UI (provisional)

| Stable ID | English source | Existing Arabic | Status | Source |
| --- | --- | --- | --- | --- |
| ui.themeLight | Light | فاتح | provisional-pending-approval | content.js i18n.ar |
| ui.themeDark | Dark | داكن | provisional-pending-approval | content.js i18n.ar |
| ui.langEn | EN | EN | provisional-pending-approval | content.js i18n.ar |
| ui.langAr | AR | ع | provisional-pending-approval | content.js i18n.ar |
| ui.menuOpen | Open menu | فتح القائمة | provisional-pending-approval | content.js i18n.ar |
| ui.menuClose | Close menu | إغلاق القائمة | provisional-pending-approval | content.js i18n.ar |
| ui.skip | Skip to content | تخطَّ إلى المحتوى | provisional-pending-approval | content.js i18n.ar |
| ui.requestService | Request This Service | اطلب هذه الخدمة | provisional-pending-approval | content.js i18n.ar |
| ui.details | Details | التفاصيل | provisional-pending-approval | content.js i18n.ar |
| ui.pauseWall | Pause | إيقاف | provisional-pending-approval | content.js i18n.ar |
| ui.playWall | Play | تشغيل | provisional-pending-approval | content.js i18n.ar |
| ui.pageUnavailable | This page will be available in a later phase. | ستتوفر هذه الصفحة في مرحلة لاحقة. | provisional-pending-approval | content.js i18n.ar |
| ui.validationRequired | Please complete the required fields. | يرجى إكمال الحقول المطلوبة. | provisional-pending-approval | content.js i18n.ar |
| ui.validationEmail | Enter a valid business email. | أدخل بريدًا إلكترونيًا تجاريًا صالحًا. | provisional-pending-approval | content.js i18n.ar |
| ui.emailPrepared | Your email application should open… | يفترض أن يفتح تطبيق البريد… | provisional-pending-approval | content.js i18n.ar |
| ui.devBanner | Development preview — Arabic marketing copy pending approval. | معاينة تطوير — المحتوى التسويقي العربي بانتظار الاعتماد. | provisional-pending-approval | content.js i18n.ar |
| ui.required | required | مطلوب | provisional-pending-approval | content.js i18n.ar |
| ui.selectService | Select a service | اختر خدمة | provisional-pending-approval | content.js i18n.ar |
| ui.select | Select | اختر | provisional-pending-approval | content.js i18n.ar |
| ui.privacyMissing | Privacy Policy URL pending deployment configuration | رابط سياسة الخصوصية بانتظار إعداد النشر | provisional-pending-approval | content.js i18n.ar |

## Matched identity (from V1, pending approval)

| Stable ID | English source | Existing Arabic | Status | Source |
| --- | --- | --- | --- | --- |
| home.hero.role | Brand, Marketing & Business Growth Strategist | خبيرة استراتيجيات العلامة التجارية والتسويق ونمو الأعمال | matched-from-v1-pending-approval | arMatched.roleEn |
| home.hero.tagline | Building Brands. Shaping Strategies. Driving Growth. | بناء العلامات التجارية. صياغة الاستراتيجيات. قيادة النمو. | matched-from-v1-pending-approval | arMatched.taglineEn |

## Marketing content (missing Arabic)

All remaining homepage marketing fields listed in `content.js` → `meta.missingArabicContentIds` remain **missing**. In Arabic mode they stay in English with appropriate `lang`/`dir` attributes on mixed tokens (prices, phones, emails, URLs, brand names, service names).

Do **not** treat English fallback in AR mode as approved bilingual marketing.

## Mixed-direction tokens (implementation)

Handled with `dir="ltr"` + `lang="en"` wrappers for prices, phones, emails, URLs, and selected English service labels inside Arabic layout direction.
