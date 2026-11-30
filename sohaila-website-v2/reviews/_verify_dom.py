from pathlib import Path
import http.server
import socketserver
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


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
    b = p.chromium.launch(headless=True)
    page = b.new_page(viewport={"width": 1440, "height": 900})
    for c in ["strategic-editorial", "creative-authority", "executive-contemporary"]:
        page.goto(f"{base}/concepts/{c}/index.html", wait_until="domcontentloaded")
        page.wait_for_selector(".sh-site[data-sh-init='1']")
        page.wait_for_timeout(1000)
        texts = page.evaluate(
            """() => ({
          name: document.querySelector('.sh-hero__name')?.textContent,
          explore: document.querySelector('[data-content-id="home.work-with-me.explore"]')?.textContent,
          notes: document.querySelectorAll('.sh-note').length,
          sections: document.querySelectorAll('[data-section]').length,
          services: document.querySelectorAll('.sh-service').length,
          prices: [...document.querySelectorAll('.sh-service__price')].map(e => e.textContent.trim()),
          since: document.querySelector('[data-count="2014"]')?.textContent,
          loaderDone: document.querySelector('[data-page-loader]')?.classList.contains('is-done'),
          motion: document.querySelector('.sh-site')?.classList.contains('is-motion-ready'),
          overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
          meta: document.querySelector('meta[name=description]')?.content,
          publicDevStrings: [...document.body.querySelectorAll('p,li,span')].map(e => e.textContent || '').filter(t => /pending confirmation|pending classification|Logos pending|Market list status/i.test(t)).slice(0,5)
        })"""
        )
        print(c, texts)
    b.close()
httpd.shutdown()
