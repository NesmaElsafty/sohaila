"""Recapture hero crops after CTA/scrub readability fix."""
from pathlib import Path
import http.server
import socketserver
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
CONCEPTS = [
    "creative-graphic-editorial",
    "kinetic-brand-experience",
    "contemporary-strategic-luxury",
]


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(ROOT), **k)

    def log_message(self, *a):
        pass


httpd = socketserver.TCPServer(("127.0.0.1", 0), H)
port = httpd.server_address[1]
threading.Thread(target=httpd.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{port}"

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    for concept in CONCEPTS:
        for w, h, label in [(1440, 900, "desktop-1440"), (390, 844, "mobile-390")]:
            page.set_viewport_size({"width": w, "height": h})
            page.goto(f"{base}/redesign-concepts/{concept}/index.html", wait_until="domcontentloaded")
            page.wait_for_selector(".rd-site[data-rd-init='1']")
            page.wait_for_timeout(600)
            page.evaluate(
                """() => {
                  const root = document.querySelector('.rd-site');
                  localStorage.setItem('sohaila-v2-lang','en');
                  localStorage.setItem('sohaila-v2-theme','light');
                  window.SohailaRedesign.applyLang(root,'en');
                  window.SohailaRedesign.applyTheme(root,'light');
                  const l=document.querySelector('[data-page-loader]');
                  if(l){l.classList.add('is-done'); l.hidden=true;}
                  if(root.__rdScrubUpdate) root.__rdScrubUpdate();
                }"""
            )
            dest = ROOT / "reviews" / "redesign-screenshots" / concept / f"hero-en-light-{label}.png"
            page.screenshot(path=str(dest), full_page=False)
            print("wrote", dest.name)
    browser.close()
httpd.shutdown()
