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
    for c in [
        "creative-graphic-editorial",
        "kinetic-brand-experience",
        "contemporary-strategic-luxury",
    ]:
        page.goto(f"{base}/redesign-concepts/{c}/index.html", wait_until="domcontentloaded")
        try:
            page.wait_for_selector(".rd-site[data-rd-init='1']", timeout=15000)
        except Exception as e:
            print("INIT FAIL", c, e)
            print(page.content()[:500])
            continue
        page.wait_for_timeout(800)
        info = page.evaluate(
            """() => ({
          sections: document.querySelectorAll('[data-section]').length,
          services: document.querySelectorAll('.rd-service').length,
          prices: [...document.querySelectorAll('.rd-service__price')].map(e => e.textContent.trim()),
          explore: document.querySelector('[data-content-id="home.work-with-me.explore"]')?.textContent,
          name: document.querySelector('h1')?.textContent,
          partnership: document.querySelector('.rd-subhead')?.textContent
        })"""
        )
        print(c, info)
    b.close()
httpd.shutdown()
