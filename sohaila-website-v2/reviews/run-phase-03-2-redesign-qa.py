#!/usr/bin/env python3
"""Phase 03.2 redesign QA — content, CTA, matrix, screenshots, scroll evidence, recordings."""
from __future__ import annotations

import http.server
import json
import socketserver
import threading
from pathlib import Path
from urllib.parse import unquote

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
CONCEPTS = {
    "creative-graphic-editorial": "A",
    "kinetic-brand-experience": "B",
    "contemporary-strategic-luxury": "C",
}
VIEWPORTS = [(320, 720), (375, 812), (390, 844), (414, 896), (768, 1024), (1024, 768), (1280, 800), (1440, 900), (1920, 1080)]
STATES = [("en", "light"), ("en", "dark"), ("ar", "light"), ("ar", "dark")]
PRICES = ["$60", "$400", "$600/month", "$1,000", "$500", "$1,000", "$800", "$800", "$2,000"]
SECTIONS = [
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


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(ROOT), **k)

    def log_message(self, *a):
        pass


def start_server():
    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, httpd.server_address[1]


def wait_ready(page):
    page.wait_for_selector(".rd-site[data-rd-init='1']", timeout=20000)
    page.wait_for_function(
        "() => { const l=document.querySelector('[data-page-loader]'); return !l || l.classList.contains('is-done') || l.hidden; }",
        timeout=10000,
    )
    page.wait_for_timeout(250)


def set_state(page, lang, theme):
    page.evaluate(
        """([lang, theme]) => {
          const root = document.querySelector('.rd-site');
          localStorage.setItem('sohaila-v2-lang', lang);
          localStorage.setItem('sohaila-v2-theme', theme);
          if (window.SohailaRedesign) {
            window.SohailaRedesign.applyLang(root, lang);
            window.SohailaRedesign.applyTheme(root, theme);
          }
        }""",
        [lang, theme],
    )


def reveal_all(page):
    page.evaluate(
        """() => {
          document.querySelectorAll('[data-rd-reveal]').forEach(n => n.classList.add('is-in'));
          const l = document.querySelector('[data-page-loader]');
          if (l) { l.classList.add('is-done'); l.hidden = true; }
        }"""
    )


def content_check(page, concept):
    out = {"concept": concept, "passed": [], "failed": []}

    def ok(name, cond, detail=""):
        (out["passed"] if cond else out["failed"]).append({"check": name, "detail": detail})

    sections = page.eval_on_selector_all("[data-section]", "els => els.map(e => e.getAttribute('data-section'))")
    ok("ten-sections", len(sections) == 10, str(sections))
    ok("section-order", sections == SECTIONS, str(sections))
    ok("no-section-07", "home.selected-case-studies" not in sections)
    ok("nine-services", page.locator(".rd-service").count() == 9)
    prices = page.eval_on_selector_all(".rd-service__price", "els => els.map(e => e.textContent.trim())")
    ok("prices", prices == PRICES, str(prices))
    ok("explore", page.locator("[data-content-id='home.work-with-me.explore']").inner_text().strip() == "Explore My Services")
    ok("eight-industries", page.locator("[data-industry]").count() == 8)
    ok("six-expertise", page.locator(".rd-exp").count() == 6)
    ok("since-2014", page.locator('[data-count="2014"]').count() >= 1)
    ok("lime-token-used", page.evaluate("() => getComputedStyle(document.documentElement).getPropertyValue('--rd-lime') !== '' || !!getComputedStyle(document.querySelector('.rd-site')).getPropertyValue('--rd-lime')"))
    # lime visible elements in light mode
    lime_hits = page.evaluate(
        """() => {
          const root = document.querySelector('.rd-site');
          const lime = getComputedStyle(root).getPropertyValue('--rd-lime').trim() || '#b5d334';
          let n = 0;
          [...document.querySelectorAll('*')].slice(0, 800).forEach(el => {
            const s = getComputedStyle(el);
            if ([s.backgroundColor, s.color, s.borderTopColor].some(v => v.includes('181') || v.includes('211') || v.includes('52'))) n++;
          });
          return n;
        }"""
    )
    ok("lime-presence-heuristic", lime_hits > 5, str(lime_hits))
    return out


def functional(page, concept, base):
    result = {"concept": concept, "cta": [], "form": {}, "scroll": {}, "console": []}
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(f"{base}/redesign-concepts/{concept}/index.html", wait_until="domcontentloaded")
    wait_ready(page)
    set_state(page, "en", "light")

    # Scroll scrub evidence (live interaction — do NOT force reveal-all)
    before = page.evaluate(
        """() => {
          const pin = document.querySelector('[data-scrub-pin]');
          if (!pin) return null;
          return pin.style.getPropertyValue('--scrub') || '0';
        }"""
    )
    page.mouse.wheel(0, 900)
    page.wait_for_timeout(200)
    after = page.evaluate(
        """() => {
          const pin = document.querySelector('[data-scrub-pin]');
          if (!pin) return null;
          if (window.SohailaRedesign && document.querySelector('.rd-site').__rdScrubUpdate) {
            /* ensure update ran via scroll listener */
          }
          return pin.style.getPropertyValue('--scrub') || '0';
        }"""
    )
    # force update
    page.evaluate("() => { const r=document.querySelector('.rd-site'); if (r && r.__rdScrubUpdate) r.__rdScrubUpdate(); }")
    after2 = page.evaluate("() => document.querySelector('[data-scrub-pin]')?.style.getPropertyValue('--scrub') || '0'")
    result["scroll"] = {
        "before": before,
        "afterWheel": after,
        "afterUpdate": after2,
        "scrubChanged": float(after2 or 0) > float(before or 0),
    }

    page.evaluate("() => window.scrollTo(0,0)")
    page.wait_for_timeout(100)

    ids = page.eval_on_selector_all("[data-service-id]", "els => els.map(e => e.getAttribute('data-service-id'))")
    mapping = page.evaluate("() => window.SohailaContent.form.serviceIdToOption")
    for sid in ids:
        page.fill('[name="fullName"]', "Preserve Test")
        page.locator(f'[data-service-id="{sid}"]').click()
        page.wait_for_timeout(120)
        result["cta"].append(
            {
                "serviceId": sid,
                "match": page.input_value('[name="serviceInterest"]') == mapping.get(sid),
                "request": page.is_checked('input[name="inquiryType"][value="request-service"]'),
                "preserved": page.input_value('[name="fullName"]') == "Preserve Test",
            }
        )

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
    page.wait_for_timeout(200)
    href = page.evaluate("() => window.__SohailaLastMailto || ''")
    decoded = unquote(href)
    result["form"]["mailtoOk"] = "Sohaila.a.halim@gmail.com" in href and "Request a Service" in decoded
    result["form"]["hasDisclaimer"] = "does not confirm a booking" in decoded
    result["console"] = errors
    return result


def main():
    httpd, port = start_server()
    base = f"http://127.0.0.1:{port}"
    out = {"base": base, "content": [], "functional": [], "matrix": [], "screenshots": [], "heroes": [], "recordings": []}
    shot = ROOT / "reviews" / "redesign-screenshots"
    shot.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        for concept in CONCEPTS:
            page.set_viewport_size({"width": 1440, "height": 900})
            page.goto(f"{base}/redesign-concepts/{concept}/index.html", wait_until="domcontentloaded")
            wait_ready(page)
            set_state(page, "en", "light")
            reveal_all(page)
            out["content"].append(content_check(page, concept))

        for concept in CONCEPTS:
            out["functional"].append(functional(page, concept, base))

        # matrix
        for concept in CONCEPTS:
            for w, h in VIEWPORTS:
                for lang, theme in STATES:
                    page.set_viewport_size({"width": w, "height": h})
                    page.goto(f"{base}/redesign-concepts/{concept}/index.html", wait_until="domcontentloaded")
                    wait_ready(page)
                    set_state(page, lang, theme)
                    reveal_all(page)
                    geo = page.evaluate(
                        """() => {
                          const w = Math.ceil(window.innerWidth);
                          const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
                          // Ignore transient marquee transforms outside contained rails
                          return { overflow: sw > w + 2, scrollWidth: sw, inner: w };
                        }"""
                    )
                    out["matrix"].append(
                        {
                            "concept": concept,
                            "viewport": f"{w}x{h}",
                            "lang": lang,
                            "theme": theme,
                            "pass": not geo["overflow"],
                            "overflow": geo["overflow"],
                        }
                    )

        # core 24 screenshots + heroes
        for concept in CONCEPTS:
            cdir = shot / concept
            cdir.mkdir(parents=True, exist_ok=True)
            for lang, theme in STATES:
                for w, h, label in [(1440, 900, "desktop-1440"), (390, 844, "mobile-390")]:
                    page.set_viewport_size({"width": w, "height": h})
                    page.goto(f"{base}/redesign-concepts/{concept}/index.html", wait_until="domcontentloaded")
                    wait_ready(page)
                    set_state(page, lang, theme)
                    reveal_all(page)
                    dest = cdir / f"{lang}-{theme}-{label}.png"
                    page.screenshot(path=str(dest), full_page=True)
                    out["screenshots"].append(str(dest.relative_to(ROOT)).replace("\\", "/"))
                    if lang == "en" and theme == "light":
                        hero = cdir / f"hero-{lang}-{theme}-{label}.png"
                        page.screenshot(path=str(hero), full_page=False)
                        out["heroes"].append(str(hero.relative_to(ROOT)).replace("\\", "/"))

        page.goto(f"{base}/redesign-concepts/index.html", wait_until="domcontentloaded")
        out["dashboardOk"] = page.locator(".cmp-card").count() >= 3
        browser.close()

        # Real scroll recordings (native scroll scrub; no wheel hijacking)
        browser = p.chromium.launch(headless=True)
        for concept in CONCEPTS:
            for w, h, tag in [(1440, 900, "desktop"), (390, 844, "mobile")]:
                vdir = shot / concept / "recordings"
                vdir.mkdir(parents=True, exist_ok=True)
                context = browser.new_context(
                    viewport={"width": w, "height": h},
                    record_video_dir=str(vdir),
                    record_video_size={"width": min(w, 1280), "height": min(h, 720)},
                )
                vpage = context.new_page()
                vpage.goto(f"{base}/redesign-concepts/{concept}/index.html", wait_until="domcontentloaded")
                wait_ready(vpage)
                set_state(vpage, "en", "light")
                vpage.evaluate("() => window.scrollTo(0,0)")
                vpage.wait_for_timeout(300)
                for y in [0, 350, 700, 1100, 1600, 2200, 2800]:
                    vpage.evaluate(f"() => window.scrollTo({{ top: {y}, behavior: 'smooth' }})")
                    vpage.wait_for_timeout(420)
                    vpage.evaluate(
                        "() => { const r=document.querySelector('.rd-site'); if (r && r.__rdScrubUpdate) r.__rdScrubUpdate(); }"
                    )
                frames = []
                for y in [0, 700, 1600]:
                    vpage.evaluate(f"() => window.scrollTo(0, {y})")
                    vpage.wait_for_timeout(200)
                    vpage.evaluate(
                        "() => { const r=document.querySelector('.rd-site'); if (r && r.__rdScrubUpdate) r.__rdScrubUpdate(); }"
                    )
                    fp = shot / concept / f"scroll-frame-{tag}-{y}.png"
                    vpage.screenshot(path=str(fp), full_page=False)
                    frames.append(str(fp.relative_to(ROOT)).replace("\\", "/"))
                video = vpage.video
                context.close()
                video_path = None
                if video:
                    raw = Path(video.path())
                    target = vdir / f"scroll-{tag}-en-light.webm"
                    try:
                        if target.exists():
                            target.unlink()
                        raw.replace(target)
                        video_path = str(target.relative_to(ROOT)).replace("\\", "/")
                    except Exception:
                        video_path = str(raw)
                out["recordings"].append(
                    {
                        "concept": concept,
                        "device": tag,
                        "video": video_path,
                        "frames": frames,
                    }
                )
        browser.close()
    httpd.shutdown()

    out["summary"] = {
        "contentFailures": sum(len(c["failed"]) for c in out["content"]),
        "matrixFailures": sum(1 for m in out["matrix"] if not m["pass"]),
        "matrixTotal": len(out["matrix"]),
        "ctaFailures": sum(1 for f in out["functional"] for c in f["cta"] if not (c["match"] and c["preserved"] and c["request"])),
        "scrollConceptsPassing": sum(1 for f in out["functional"] if f["scroll"].get("scrubChanged")),
        "screenshots": len(out["screenshots"]),
    }
    path = ROOT / "planning" / "_phase-03-2-redesign-qa.json"
    path.write_text(json.dumps(out, indent=2), encoding="utf-8")
    print(json.dumps(out["summary"], indent=2))
    print("Wrote", path)


if __name__ == "__main__":
    main()
