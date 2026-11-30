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
    page = b.new_page(viewport={"width": 320, "height": 720})
    page.goto(
        f"{base}/redesign-concepts/kinetic-brand-experience/index.html",
        wait_until="domcontentloaded",
    )
    page.wait_for_selector(".rd-site[data-rd-init='1']")
    page.evaluate(
        """() => {
          const root = document.querySelector('.rd-site');
          window.SohailaRedesign.applyLang(root, 'ar');
          window.SohailaRedesign.applyTheme(root, 'light');
          document.querySelectorAll('[data-rd-reveal]').forEach(n => n.classList.add('is-in'));
        }"""
    )
    page.wait_for_timeout(300)
    info = page.evaluate(
        """() => {
          const w = window.innerWidth;
          const offenders = [...document.querySelectorAll('*')].filter(el => {
            const r = el.getBoundingClientRect();
            return r.right > w + 1 || r.left < -1;
          }).slice(0, 20).map(el => ({
            tag: el.tagName,
            cls: el.className?.toString?.().slice(0,80),
            left: Math.round(el.getBoundingClientRect().left),
            right: Math.round(el.getBoundingClientRect().right),
            width: Math.round(el.getBoundingClientRect().width)
          }));
          return {
            scrollWidth: document.documentElement.scrollWidth,
            inner: w,
            offenders
          };
        }"""
    )
    print(info)
    b.close()
httpd.shutdown()
