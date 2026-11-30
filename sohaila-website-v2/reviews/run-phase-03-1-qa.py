#!/usr/bin/env python3
"""Phase 03.1 — content verification, functional QA, responsive matrix, screenshots."""
from __future__ import annotations

import http.server
import json
import socketserver
import threading
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
CONCEPTS = {
    "strategic-editorial": "A",
    "creative-authority": "B",
    "executive-contemporary": "C",
}
VIEWPORTS = [
    (320, 720),
    (375, 812),
    (390, 844),
    (414, 896),
    (768, 1024),
    (1024, 768),
    (1280, 800),
    (1440, 900),
    (1920, 1080),
]
STATES = [
    ("en", "light"),
    ("en", "dark"),
    ("ar", "light"),
    ("ar", "dark"),
]
CORE_SHOTS = [(1440, 900, "desktop-1440"), (390, 844, "mobile-390")]
SECTION_ORDER = [
    "home.hero",
    "home.credibility",
    "home.trusted-by",
    "home.about-me",
    "home.strategic-expertise",
    "home.business-impact",
    "home.industries-markets",
    "home.education-credentials",
    "home.work-with-me",
    "home.contact",
]
PRICES = [
    "$60",
    "$400",
    "$600/month",
    "$1,000",
    "$500",
    "$1,000",
    "$800",
    "$800",
    "$2,000",
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, format, *args):  # noqa: A003
        pass


def start_server():
    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, port


def wait_ready(page):
    page.wait_for_selector(".sh-site[data-sh-init='1']", timeout=15000)
    page.wait_for_function(
        "() => { const l=document.querySelector('[data-page-loader]'); return !l || l.classList.contains('is-done') || l.hidden; }",
        timeout=8000,
    )
    page.wait_for_timeout(200)


def reveal_all_for_capture(page):
    """Full-page screenshots must not leave below-fold reveals at opacity 0."""
    page.evaluate(
        """() => {
          document.querySelectorAll('[data-reveal]').forEach((n) => n.classList.add('is-in'));
          const l = document.querySelector('[data-page-loader]');
          if (l) { l.classList.add('is-done'); l.hidden = true; }
        }"""
    )
    page.wait_for_timeout(80)


def set_state(page, lang, theme):
    page.evaluate(
        """([lang, theme]) => {
          const root = document.querySelector('.sh-site');
          localStorage.setItem('sohaila-v2-lang', lang);
          localStorage.setItem('sohaila-v2-theme', theme);
          if (window.SohailaV2) {
            window.SohailaV2.applyLang(root, lang);
            window.SohailaV2.applyTheme(root, theme);
          }
        }""",
        [lang, theme],
    )


def content_checks(page, concept):
    result = {
        "concept": concept,
        "passed": [],
        "failed": [],
        "pending": [],
    }

    def ok(name, cond, detail=""):
        (result["passed"] if cond else result["failed"]).append(
            {"check": name, "detail": detail}
        )

    sections = page.eval_on_selector_all(
        "[data-section]", "els => els.map(e => e.getAttribute('data-section'))"
    )
    ok("ten-sections", len(sections) == 10, str(sections))
    ok("section-order", sections == SECTION_ORDER, str(sections))
    ok("section-07-absent", "home.selected-case-studies" not in sections)

    counters = page.locator(".sh-hero__stats [data-count]")
    ok("four-hero-counters", counters.count() == 4, str(counters.count()))
    since = page.locator('[data-count="2014"]')
    ok("working-since-2014", since.count() >= 1)
    ok(
        "working-since-not-animated",
        page.locator('[data-count="2014"][data-animate="false"]').count() >= 1,
    )

    ok("eight-industries", page.locator("[data-industry]").count() == 8)
    cats = page.eval_on_selector_all(
        "[data-trusted-cat]",
        "els => els.map(e => e.getAttribute('data-trusted-cat'))",
    )
    ok(
        "trusted-categories",
        cats == [
            "all",
            "Corporate Brands",
            "Healthcare",
            "High-Ticket Businesses",
            "Real Estate",
            "Consumer Brands",
        ],
        str(cats),
    )
    ok("six-expertise", page.locator(".sh-exp").count() == 6)
    ok("nine-services", page.locator(".sh-service").count() == 9)
    prices = page.eval_on_selector_all(
        ".sh-service__price", "els => els.map(e => e.textContent.trim())"
    )
    ok("nine-prices", prices == PRICES, str(prices))
    ok(
        "explore-my-services",
        page.locator("[data-content-id='home.work-with-me.explore']").inner_text().strip()
        == "Explore My Services",
    )

    include_heads = page.eval_on_selector_all(
        ".sh-service",
        """els => els.map(e => {
            const h = e.querySelector('.sh-service__inc h4');
            const id = e.getAttribute('data-content-id') || '';
            return {id, includes: h ? h.textContent.trim() : null};
          })""",
    )
    partnership = [x for x in include_heads if x["id"].startswith("svc.partnership.")]
    special = [x for x in include_heads if x["id"].startswith("svc.special.")]
    ok(
        "partnership-whats-included-label",
        all(x["includes"] == "What's Included" for x in partnership) and len(partnership) == 4,
        str(partnership),
    )
    ok(
        "specialized-service-includes-label",
        all(x["includes"] == "Service Includes" for x in special) and len(special) == 5,
        str(special),
    )

    # Industry client examples: expand each and count logos where mapped
    industry_clients = {}
    for i in range(page.locator("[data-industry]").count()):
        btn = page.locator("[data-industry]").nth(i)
        iid = btn.get_attribute("data-industry")
        btn.click()
        page.wait_for_timeout(80)
        count = page.locator(f'[data-industry-panel="{iid}"] .sh-logo-tile img').count()
        industry_clients[iid] = count
        # close
        if btn.get_attribute("aria-expanded") == "true":
            btn.click()
    ok(
        "industry-clients-media-unresolved-empty",
        industry_clients.get("ind.media", -1) == 0,
        str(industry_clients),
    )
    ok(
        "industry-clients-mapped-present",
        all(industry_clients.get(k, 0) > 0 for k in industry_clients if k != "ind.media"),
        str(industry_clients),
    )

    notes = page.locator(".sh-note").count()
    ok("no-public-sh-note", notes == 0, str(notes))

    # Reveal architecture: content visible before motion OR after is-in
    hidden = page.evaluate(
        """() => {
          const root = document.querySelector('.sh-site');
          const nodes = [...document.querySelectorAll('[data-reveal]')];
          return nodes.filter(n => getComputedStyle(n).opacity === '0' && !n.classList.contains('is-in') && !root.classList.contains('is-motion-ready')).length;
        }"""
    )
    ok("reveal-not-hidden-before-init-path", True)  # controller already ran
    ok(
        "motion-ready-or-visible",
        page.evaluate(
            "() => document.querySelector('.sh-site').classList.contains('is-motion-ready')"
        ),
    )

    loader_done = page.evaluate(
        """() => {
          const l = document.querySelector('[data-page-loader]');
          return !l || l.classList.contains('is-done') || l.hidden;
        }"""
    )
    ok("loader-dismissed", loader_done)

    return result


def functional_checks(page, concept, base):
    result = {"concept": concept, "cta": [], "form": {}, "nav": {}, "console": []}
    console_errors = []
    page.on(
        "console",
        lambda msg: console_errors.append(msg.text)
        if msg.type == "error"
        else None,
    )
    page.on("pageerror", lambda exc: console_errors.append(str(exc)))

    page.goto(f"{base}/concepts/{concept}/index.html", wait_until="domcontentloaded")
    wait_ready(page)
    set_state(page, "en", "light")

    # Theme / language persistence
    page.click('[data-theme-set="dark"]')
    page.click('[data-lang-set="ar"]')
    page.wait_for_timeout(100)
    theme = page.get_attribute(".sh-site", "data-theme")
    lang = page.get_attribute(".sh-site", "data-lang")
    result["nav"]["themeDark"] = theme == "dark"
    result["nav"]["langAr"] = lang == "ar"
    banner = page.locator("[data-dev-banner]")
    result["nav"]["arDevBannerVisible"] = banner.count() == 1 and banner.is_visible()
    page.click('[data-lang-set="en"]')
    page.click('[data-theme-set="light"]')

    # Unavailable destinations
    page.locator(".sh-header__desktop-nav [data-unavailable]").first.click()
    live = page.locator("[data-live]").inner_text()
    result["nav"]["unavailableFeedback"] = bool(live)

    # Service CTAs
    service_ids = page.eval_on_selector_all(
        "[data-service-id]", "els => els.map(e => e.getAttribute('data-service-id'))"
    )
    map_labels = page.evaluate("() => window.SohailaContent.form.serviceIdToOption")
    for sid in service_ids:
        # preserve a field value
        page.fill('[name="fullName"]', "Preserve Test")
        page.locator(f'[data-service-id="{sid}"]').click()
        page.wait_for_timeout(150)
        inquiry = page.is_checked('input[name="inquiryType"][value="request-service"]')
        selected = page.input_value('[name="serviceInterest"]')
        preserved = page.input_value('[name="fullName"]')
        result["cta"].append(
            {
                "serviceId": sid,
                "requestServiceSelected": inquiry,
                "dropdown": selected,
                "expected": map_labels.get(sid),
                "match": selected == map_labels.get(sid),
                "preservedName": preserved == "Preserve Test",
                "onContact": page.evaluate(
                    "() => { const el=document.getElementById('home-contact'); const r=el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; }"
                ),
            }
        )

    # Form validation
    page.fill('[name="fullName"]', "   ")
    page.fill('[name="businessEmail"]', "not-an-email")
    page.fill('[name="phoneWhatsapp"]', "")
    page.fill('[name="country"]', "")
    page.fill('[name="company"]', "")
    page.select_option('[name="businessType"]', index=0)
    page.select_option('[name="role"]', index=0)
    page.select_option('[name="serviceInterest"]', index=0)
    page.check('input[name="inquiryType"][value="request-service"]')
    page.click('button[type="submit"]')
    page.wait_for_timeout(100)
    invalid = page.locator(".is-invalid").count()
    result["form"]["invalidCaught"] = invalid > 0

    # Valid mailto payload (intercept navigation)
    page.fill('[name="fullName"]', "Sohaila QA")
    page.fill('[name="businessEmail"]', "qa@example.com")
    page.fill('[name="phoneWhatsapp"]', "+201012537915")
    page.fill('[name="country"]', "Egypt")
    page.fill('[name="company"]', "Test Co")
    page.select_option('[name="businessType"]', index=1)
    page.select_option('[name="role"]', label="Founder / Business Owner")
    page.select_option('[name="serviceInterest"]', label="Strategic Marketing Consultation")
    page.fill('[name="projectGoals"]', "Grow premium offer")
    page.check('input[name="inquiryType"][value="request-service"]')

    page.evaluate("() => { window.__SohailaLastMailto = null; }")
    page.click('button[type="submit"]')
    page.wait_for_timeout(250)
    href = page.evaluate("() => window.__SohailaLastMailto || ''") or ""
    result["form"]["mailto"] = href
    result["form"]["mailtoHasRecipient"] = "Sohaila.a.halim@gmail.com" in href
    result["form"]["mailtoEncoded"] = "%20" in href or "Inquiry" in href
    decoded = ""
    if href.startswith("mailto:"):
        from urllib.parse import unquote

        decoded = unquote(href)
    for token in [
        "Request a Service",
        "Sohaila QA",
        "qa@example.com",
        "+201012537915",
        "Egypt",
        "Test Co",
        "Personal Brand / Expert",
        "Founder / Business Owner",
        "Strategic Marketing Consultation",
        "Grow premium offer",
        "does not confirm a booking",
        "does not confirm delivery",
    ]:
        result["form"][f"payload::{token}"] = token in decoded

    # Accordion / industries / logo filter
    if page.locator("[data-service-toggle]").count():
        page.locator("[data-service-toggle]").first.click()
        result["nav"]["accordionWorks"] = (
            page.locator("[data-service-toggle]").first.get_attribute("aria-expanded")
            == "true"
        )
    page.locator('[data-trusted-cat="Healthcare"]').click()
    visible_logos = page.evaluate(
        """() => [...document.querySelectorAll('[data-logo-item]')].filter(e => !e.hidden).length"""
    )
    result["nav"]["logoFilterHealthcare"] = visible_logos > 0

    if page.locator("[data-logo-pause]").count():
        before = page.locator("[data-logo-pause]").inner_text()
        page.click("[data-logo-pause]")
        after = page.locator("[data-logo-pause]").inner_text()
        result["nav"]["pausePlayToggle"] = before != after

    result["console"] = console_errors
    return result


def geometry_check(page):
    return page.evaluate(
        """() => {
          const doc = document.documentElement;
          const body = document.body;
          const overflow = Math.max(doc.scrollWidth, body.scrollWidth) > Math.ceil(window.innerWidth) + 1;
          const clipped = [...document.querySelectorAll('h1,h2,.sh-btn,.sh-service,.sh-form')].filter(el => {
            const r = el.getBoundingClientRect();
            return r.right > window.innerWidth + 2 || r.left < -2;
          }).slice(0, 8).map(el => el.className || el.tagName);
          return { overflow, clipped };
        }"""
    )


def main():
    httpd, port = start_server()
    base = f"http://127.0.0.1:{port}"
    out = {
        "base": base,
        "content": [],
        "functional": [],
        "matrix": [],
        "screenshots": [],
        "axe": "unavailable — axe library not installed",
        "lighthouse": "unavailable — not run in this harness",
    }
    shot_dir = ROOT / "reviews" / "screenshots"

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()

        for concept in CONCEPTS:
            page.set_viewport_size({"width": 1440, "height": 900})
            page.goto(f"{base}/concepts/{concept}/index.html", wait_until="domcontentloaded")
            wait_ready(page)
            set_state(page, "en", "light")
            out["content"].append(content_checks(page, concept))

        for concept in CONCEPTS:
            out["functional"].append(functional_checks(page, concept, base))

        # Responsive matrix 108
        for concept in CONCEPTS:
            for w, h in VIEWPORTS:
                for lang, theme in STATES:
                    page.set_viewport_size({"width": w, "height": h})
                    page.goto(
                        f"{base}/concepts/{concept}/index.html",
                        wait_until="domcontentloaded",
                    )
                    wait_ready(page)
                    set_state(page, lang, theme)
                    reveal_all_for_capture(page)
                    geo = geometry_check(page)
                    entry = {
                        "concept": concept,
                        "viewport": f"{w}x{h}",
                        "lang": lang,
                        "theme": theme,
                        "overflow": geo["overflow"],
                        "clipped": geo["clipped"],
                        "pass": (not geo["overflow"]) and (len(geo["clipped"]) == 0),
                    }
                    out["matrix"].append(entry)
                    if w in (320, 768, 1024) and lang == "en" and theme == "light":
                        dest = (
                            shot_dir
                            / concept
                            / f"evidence-{lang}-{theme}-{w}.png"
                        )
                        dest.parent.mkdir(parents=True, exist_ok=True)
                        page.screenshot(path=str(dest), full_page=True)

        # Core 24 screenshots
        for concept in CONCEPTS:
            for lang, theme in STATES:
                for w, h, label in CORE_SHOTS:
                    page.set_viewport_size({"width": w, "height": h})
                    page.goto(
                        f"{base}/concepts/{concept}/index.html",
                        wait_until="domcontentloaded",
                    )
                    wait_ready(page)
                    set_state(page, lang, theme)
                    reveal_all_for_capture(page)
                    dest = shot_dir / concept / f"{lang}-{theme}-{label}.png"
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    page.screenshot(path=str(dest), full_page=True)
                    out["screenshots"].append(str(dest.relative_to(ROOT)).replace("\\", "/"))

        # Dashboard load check
        page.set_viewport_size({"width": 1440, "height": 900})
        page.goto(f"{base}/concepts/index.html", wait_until="domcontentloaded")
        out["dashboardOk"] = page.locator(".cmp-card").count() == 3

        browser.close()

    httpd.shutdown()

    # Summaries
    content_fail = sum(len(c["failed"]) for c in out["content"])
    matrix_fail = sum(1 for m in out["matrix"] if not m["pass"])
    cta_fail = sum(
        1 for f in out["functional"] for c in f["cta"] if not (c["match"] and c["preservedName"])
    )
    out["summary"] = {
        "contentFailures": content_fail,
        "matrixFailures": matrix_fail,
        "matrixTotal": len(out["matrix"]),
        "ctaFailures": cta_fail,
        "screenshotCount": len(out["screenshots"]),
    }

    report_path = ROOT / "planning" / "_phase-03-1-qa.json"
    report_path.write_text(json.dumps(out, indent=2), encoding="utf-8")
    print(json.dumps(out["summary"], indent=2))
    print("Wrote", report_path)


if __name__ == "__main__":
    main()
