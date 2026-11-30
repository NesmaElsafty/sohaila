from pathlib import Path

root = Path(__file__).resolve().parents[2]
src = root / "concepts" / "shared" / "interactions.js"
dst = Path(__file__).with_name("interactions.js")
text = src.read_text(encoding="utf-8")
text = text.replace(
    "Sohaila V2 — shared interactions (per-root init, GHL-safe) — Phase 03.1",
    "Sohaila V2 Redesign interactions — Phase 03.2",
)

start = text.find("  function rebuildLogoTrack(root, category) {")
end = text.find("  function initLogoWall(root) {")
if start < 0 or end < 0:
    raise SystemExit(f"rebuild block not found {start} {end}")

new_fn = '''  function rebuildLogoTrack(root, category) {
    const C = window.SohailaContent;
    const track = $(root, "[data-logo-track]");
    const trackB = $(root, "[data-logo-track-b]");
    const wall = $(root, "[data-logo-wall]");
    if (!track || !C) return;
    const items = window.SohailaRender.logoItems(C.trustedBy.clients, category);
    const fill = (host, nodes, seam) => {
      host.innerHTML = "";
      nodes.forEach((n) => host.appendChild(n));
      if (seam) {
        nodes.forEach((n) => {
          const clone = n.cloneNode(true);
          clone.setAttribute("aria-hidden", "true");
          clone.querySelectorAll("img").forEach((img) => img.setAttribute("alt", ""));
          host.appendChild(clone);
        });
      }
    };
    if (wall && wall.getAttribute("data-logo-wall") === "dual" && trackB) {
      const mid = Math.ceil(items.length / 2);
      fill(track, items.slice(0, mid), true);
      fill(trackB, items.slice(mid), true);
      return;
    }
    const seam =
      wall &&
      (wall.getAttribute("data-logo-wall") === "creative" ||
        wall.getAttribute("data-logo-wall") === "dual");
    fill(track, items, !!seam);
  }

'''
text = text[:start] + new_fn + text[end:]
text = text.replace(
    'track.classList.toggle("is-paused", paused);',
    'track.classList.toggle("is-paused", paused);\n      const trackBPause = $(root, "[data-logo-track-b]");\n      if (trackBPause) trackBPause.classList.toggle("is-paused", paused);',
)
text = text.replace(".sh-field__error", ".rx-field__error")
text = text.replace('className = "sh-field__error"', 'className = "rx-field__error"')

dst.write_text(text, encoding="utf-8")
print("wrote", dst)
