/* Redesign interactions — Phase 03.2 — business logic + scroll-driven motion */
(function () {
  const INIT = (window.__SohailaRedesignRoots = window.__SohailaRedesignRoots || new WeakMap());

  function $(root, sel) {
    return root.querySelector(sel);
  }
  function $$(root, sel) {
    return Array.from(root.querySelectorAll(sel));
  }
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function safeGet(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }
  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }
  function uiFor(root) {
    const C = window.SohailaContent;
    const lang = root.getAttribute("data-lang") || "en";
    return (C && C.i18n && C.i18n[lang]) || C.i18n.en;
  }
  function announce(root, msg) {
    const live = $(root, "[data-live]");
    if (live) live.textContent = msg || "";
  }
  function isStandalone(root) {
    return root.parentElement === document.body || root === document.body.firstElementChild;
  }

  function applyTheme(root, theme) {
    root.setAttribute("data-theme", theme);
    const C = window.SohailaContent;
    const logo = $(root, "[data-brand-logo]");
    if (logo && C) logo.src = theme === "dark" ? C.brand.logoLight : C.brand.logoDark;
    $$ (root, "[data-theme-set]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-theme-set") === theme ? "true" : "false");
    });
  }

  function applyLang(root, lang) {
    const dir = lang === "ar" ? "rtl" : "ltr";
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    root.setAttribute("dir", dir);
    if (isStandalone(root)) {
      document.documentElement.setAttribute("lang", lang);
      document.documentElement.setAttribute("dir", dir);
    }
    $$ (root, "[data-lang-set]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-set") === lang ? "true" : "false");
    });
    const C = window.SohailaContent;
    const matched = (C && C.arMatched) || {};
    $$ (root, "[data-i18n-match]").forEach((el) => {
      const key = el.getAttribute("data-i18n-match");
      if (lang === "ar" && matched[key]) {
        if (!el.dataset.srcEn) el.dataset.srcEn = el.textContent;
        el.textContent = matched[key];
        el.setAttribute("lang", "ar");
      } else if (el.dataset.srcEn) {
        el.textContent = el.dataset.srcEn;
        el.setAttribute("lang", "en");
      }
    });
    $$ (root, "[data-ar-pending]").forEach((el) => {
      el.hidden = lang !== "ar";
    });
    const ui = C && C.i18n && C.i18n[lang];
    if (ui) {
      $$ (root, "[data-ui]").forEach((el) => {
        const k = el.getAttribute("data-ui");
        if (!ui[k] || k === "pauseWall" || k === "playWall") return;
        el.textContent = ui[k];
      });
      const pauseBtn = $(root, "[data-logo-pause]");
      if (pauseBtn) {
        const paused = pauseBtn.getAttribute("aria-pressed") === "true";
        pauseBtn.textContent = paused ? ui.playWall : ui.pauseWall;
      }
      const toggle = $(root, "[data-nav-toggle]");
      const panel = $(root, "[data-nav-panel]");
      if (toggle && panel) {
        const open = panel.classList.contains("is-open");
        toggle.textContent = open ? ui.menuClose : ui.menuOpen;
      }
    }
  }

  function initThemeLang(root) {
    const cfg = window.SohailaConfig;
    let theme = safeGet(cfg.storageKeys.theme, null);
    if (!theme) {
      theme =
        window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(root, safeGet(cfg.storageKeys.theme, theme));
    applyLang(root, safeGet(cfg.storageKeys.lang, "en"));
    root.addEventListener("click", (e) => {
      const th = e.target.closest("[data-theme-set]");
      if (th && root.contains(th)) {
        const next = th.getAttribute("data-theme-set");
        safeSet(cfg.storageKeys.theme, next);
        applyTheme(root, next);
      }
      const lg = e.target.closest("[data-lang-set]");
      if (lg && root.contains(lg)) {
        const next = lg.getAttribute("data-lang-set");
        safeSet(cfg.storageKeys.lang, next);
        applyLang(root, next);
      }
    });
  }

  function initNav(root) {
    const toggle = $(root, "[data-nav-toggle]");
    const panel = $(root, "[data-nav-panel]");
    if (!toggle || !panel) return;
    if (!panel.id) panel.id = "rd-nav-panel";
    toggle.setAttribute("aria-controls", panel.id);
    const setFocusable = (enabled) => {
      panel.setAttribute("aria-hidden", enabled ? "false" : "true");
      if ("inert" in panel) panel.inert = !enabled;
    };
    setFocusable(false);
    const close = (returnFocus) => {
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      const ui = uiFor(root);
      toggle.textContent = ui.menuOpen;
      setFocusable(false);
      if (returnFocus) toggle.focus();
    };
    const open = () => {
      panel.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      const ui = uiFor(root);
      toggle.textContent = ui.menuClose;
      setFocusable(true);
      panel.querySelector("a,button")?.focus();
    };
    toggle.addEventListener("click", () => (panel.classList.contains("is-open") ? close(false) : open()));
    root.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        e.preventDefault();
        close(true);
      }
    });
    panel.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (a && a.getAttribute("href")?.startsWith("#") && a.getAttribute("href") !== "#") close(false);
    });
    root.addEventListener("click", (e) => {
      const u = e.target.closest("[data-unavailable]");
      if (!u || !root.contains(u)) return;
      e.preventDefault();
      announce(root, u.getAttribute("data-unavailable-note") || uiFor(root).pageUnavailable);
    });
  }

  function animateCounters(root) {
    const nodes = $$ (root, "[data-count]");
    nodes.forEach((el) => {
      if (el.getAttribute("data-animate") === "false") {
        el.textContent = el.getAttribute("data-count") + (el.getAttribute("data-suffix") || "");
      }
    });
    const animated = nodes.filter((el) => el.getAttribute("data-animate") !== "false");
    const run = (el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const end = Number(el.getAttribute("data-count"));
      const suffix = el.getAttribute("data-suffix") || "";
      if (prefersReducedMotion()) {
        el.textContent = end + suffix;
        return;
      }
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1100);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      animated.forEach(run);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          run(en.target);
          obs.unobserve(en.target);
        });
      },
      { threshold: 0.35 }
    );
    animated.forEach((el) => obs.observe(el));
  }

  function initReveals(root) {
    const nodes = $$ (root, "[data-rd-reveal]");
    root.classList.add("is-motion-ready");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const delay = Number(en.target.style.getPropertyValue("--i") || 0) * 60;
          window.setTimeout(() => en.target.classList.add("is-in"), delay);
          obs.unobserve(en.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    nodes.forEach((n) => obs.observe(n));
  }

  function initIndustries(root) {
    $$ (root, "[data-industry]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-industry");
        const panel = $(root, `[data-industry-panel="${id}"]`);
        const expanded = btn.getAttribute("aria-expanded") === "true";
        $$ (root, "[data-industry]").forEach((b) => b.setAttribute("aria-expanded", "false"));
        $$ (root, "[data-industry-panel]").forEach((p) => {
          p.hidden = true;
        });
        if (!expanded && panel) {
          btn.setAttribute("aria-expanded", "true");
          panel.hidden = false;
        }
      });
    });
  }

  function rebuildLogos(root, cat) {
    const C = window.SohailaContent;
    const wall = $(root, "[data-logo-wall]");
    const track = $(root, "[data-logo-track]");
    if (!track || !C) return;
    const items = window.SohailaRedesignRender.logoItems(C.trustedBy.clients, cat);
    const fill = (target, reverse) => {
      target.innerHTML = "";
      const list = reverse ? items.slice().reverse() : items;
      list.forEach((n) => target.appendChild(n));
      if (wall && wall.getAttribute("data-logo-wall") === "kinetic") {
        list.forEach((n) => {
          const clone = n.cloneNode(true);
          clone.setAttribute("aria-hidden", "true");
          clone.querySelectorAll("img").forEach((img) => img.setAttribute("alt", ""));
          target.appendChild(clone);
        });
      }
    };
    fill(track, false);
    const trackB = $(root, "[data-logo-track-b]");
    if (trackB) fill(trackB, true);
  }

  function initLogoWall(root) {
    const pauseBtn = $(root, "[data-logo-pause]");
    const tracks = $$ (root, "[data-logo-track], [data-logo-track-b]");
    let paused = prefersReducedMotion();
    const setPaused = (p) => {
      paused = p;
      tracks.forEach((t) => t.classList.toggle("is-paused", paused));
      if (pauseBtn) {
        const ui = uiFor(root);
        pauseBtn.textContent = paused ? ui.playWall : ui.pauseWall;
        pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
        pauseBtn.setAttribute("data-ui", paused ? "playWall" : "pauseWall");
      }
    };
    setPaused(paused);
    pauseBtn?.addEventListener("click", () => setPaused(!paused));
    $$ (root, "[data-trusted-cat]").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$ (root, "[data-trusted-cat]").forEach((x) => x.setAttribute("aria-selected", "false"));
        tab.setAttribute("aria-selected", "true");
        rebuildLogos(root, tab.getAttribute("data-trusted-cat"));
        setPaused(paused);
      });
    });
  }

  function selectService(root, serviceId) {
    const C = window.SohailaContent;
    const label = (C.form.serviceIdToOption || {})[serviceId];
    const select = $(root, '[name="serviceInterest"]');
    const inquiry = $(root, 'input[name="inquiryType"][value="request-service"]');
    if (inquiry) {
      inquiry.checked = true;
      inquiry.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (select && label) {
      select.value = label;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const form = $(root, "#home-contact");
    form?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    select?.focus();
  }

  function initServiceCtas(root) {
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-service-id]");
      if (!btn || !root.contains(btn)) return;
      e.preventDefault();
      selectService(root, btn.getAttribute("data-service-id"));
    });
  }

  function initServiceAccordions(root) {
    $$ (root, "[data-service-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-service-toggle");
        const panel = $(root, `[data-service-panel="${id}"]`);
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
        if (panel) panel.hidden = open;
      });
    });
  }

  function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());
  }

  function initForm(root) {
    const form = $(root, "[data-inquiry-form]");
    if (!form) return;
    const cfg = window.SohailaConfig;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      $$ (form, ".rd-field__error").forEach((n) => n.remove());
      $$ (form, ".is-invalid").forEach((n) => n.classList.remove("is-invalid"));
      const fd = new FormData(form);
      const ui = uiFor(root);
      const required = [
        "fullName",
        "businessEmail",
        "phoneWhatsapp",
        "country",
        "company",
        "businessType",
        "role",
        "serviceInterest",
      ];
      let ok = true;
      let first = null;
      const setErr = (input, msg) => {
        input.classList.add("is-invalid");
        const label = input.closest("label") || input.parentElement;
        if (!label) return;
        let err = label.querySelector(".rd-field__error");
        if (!err) {
          err = document.createElement("span");
          err.className = "rd-field__error";
          err.setAttribute("role", "alert");
          label.appendChild(err);
        }
        err.textContent = msg;
      };
      required.forEach((name) => {
        const el = form.elements[name];
        if (!el) return;
        if (!String(fd.get(name) || "").trim()) {
          ok = false;
          setErr(el, ui.validationRequired);
          if (!first) first = el;
        }
      });
      const emailEl = form.elements.businessEmail;
      if (emailEl && String(fd.get("businessEmail") || "").trim() && !isValidEmail(fd.get("businessEmail"))) {
        ok = false;
        setErr(emailEl, ui.validationEmail);
        if (!first) first = emailEl;
      }
      const inquiry = fd.get("inquiryType");
      if (!inquiry) {
        ok = false;
        announce(root, ui.validationRequired);
        if (!first) first = form.querySelector('input[name="inquiryType"]');
      }
      if (!ok) {
        announce(root, ui.validationRequired);
        first?.focus();
        return;
      }
      const subject =
        inquiry === "book-call"
          ? "Business Inquiry — Book a Call — Sohaila Halim"
          : "Business Inquiry — Request a Service — Sohaila Halim";
      const lines = [
        "Inquiry Type: " + (inquiry === "book-call" ? "Book a Call" : "Request a Service"),
        "Full Name: " + String(fd.get("fullName")).trim(),
        "Business Email: " + String(fd.get("businessEmail")).trim(),
        "Phone / WhatsApp: " + String(fd.get("phoneWhatsapp")).trim(),
        "Country: " + String(fd.get("country")).trim(),
        "Company / Brand / Project Name: " + String(fd.get("company")).trim(),
        "Business Type / Industry: " + fd.get("businessType"),
        "Your Role in the Business: " + fd.get("role"),
        "Service You're Interested In: " + fd.get("serviceInterest"),
        "",
        "Project & Goals:",
        String(fd.get("projectGoals") || "").trim() || "(not provided)",
        "",
        "Note: This message was prepared from the website inquiry form. A call is requested only if selected — this does not confirm a booking. Opening your email client does not confirm delivery.",
      ];
      const href =
        "mailto:" +
        encodeURIComponent(cfg.contact.email).replace(/%40/g, "@") +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\n"));
      window.__SohailaLastMailto = href;
      try {
        window.location.href = href;
      } catch (err) {}
      announce(root, ui.emailPrepared);
    });
  }

  function dismissLoader(loader) {
    if (!loader || loader.classList.contains("is-done")) return;
    loader.classList.add("is-done");
    window.setTimeout(() => {
      loader.hidden = true;
      loader.setAttribute("aria-hidden", "true");
    }, 420);
  }

  function initLoader(root) {
    const loader = $(root, "[data-page-loader]");
    if (!loader) return;
    const cfg = window.SohailaConfig;
    const C = window.SohailaContent;
    const theme = root.getAttribute("data-theme") || "light";
    const svgSrc = theme === "dark" ? C.brand.logoRevealLightSvg : C.brand.logoRevealFuchsiaSvg;
    const pngSrc = theme === "dark" ? C.brand.logoRevealLightPng : C.brand.logoRevealFuchsiaPng;
    loader.innerHTML = "";
    loader.removeAttribute("hidden");
    const fallback = document.createElement("img");
    fallback.setAttribute("data-loader-fallback", "");
    fallback.className = "rd-page-loader__fallback";
    fallback.src = pngSrc;
    fallback.alt = "";
    fallback.width = 372;
    fallback.height = 233;
    if (!cfg.features.pageTransition || prefersReducedMotion()) {
      loader.classList.add("is-static");
      loader.appendChild(fallback);
      const ready = () => dismissLoader(loader);
      if (document.readyState === "complete") ready();
      else window.addEventListener("load", ready, { once: true });
      window.setTimeout(ready, 2500);
      return;
    }
    const frame = document.createElement("object");
    frame.className = "rd-page-loader__svg";
    frame.setAttribute("type", "image/svg+xml");
    frame.setAttribute("data", svgSrc);
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    loader.append(frame, fallback);
    let dismissed = false;
    const finish = () => {
      if (dismissed) return;
      dismissed = true;
      dismissLoader(loader);
    };
    if (document.readyState === "complete") window.setTimeout(finish, 180);
    else window.addEventListener("load", () => window.setTimeout(finish, 180), { once: true });
    window.setTimeout(finish, 900);
    window.setTimeout(finish, 3200);
    window.addEventListener("pageshow", (ev) => {
      if (ev.persisted) finish();
    }, { once: true });
  }

  /** Scroll-scrub: native scroll progress drives transforms. No wheel hijacking. */
  function initScrollScrub(root) {
    const pins = $$ (root, "[data-scrub-pin]");
    if (!pins.length || prefersReducedMotion()) {
      root.classList.add("is-scrub-static");
      return;
    }

    const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
    const personality = root.getAttribute("data-motion") || "editorial";

    function applyProgress(pin, p) {
      pin.style.setProperty("--scrub", String(p));
      const bar = pin.querySelector(".rd-scrub-progress");
      if (bar) bar.style.width = p * 100 + "%";
      const stage = pin.querySelector("[data-scrub-stage]") || pin.querySelector(".rd-scrub-stage");
      if (!stage) return;

      if (personality === "kinetic") {
        const portrait = stage.querySelector('[data-scrub-layer="portrait"]');
        const copy = stage.querySelector('[data-scrub-layer="copy"]');
        const shapeF = stage.querySelector('[data-scrub-layer="shapeF"]');
        const shapeL = stage.querySelector('[data-scrub-layer="shapeL"]');
        const metrics = stage.querySelector('[data-scrub-layer="metrics"]');
        const cta = stage.querySelector('[data-scrub-layer="cta"]');
        if (portrait) {
          const compact = window.innerWidth < 720;
          const x = compact ? 0 : (1 - p) * -4;
          portrait.style.transform = `translate3d(${x}%, ${(1 - p) * 6}%, 0) scale(${1.08 - p * 0.08})`;
          portrait.style.clipPath = `inset(${(1 - p) * 18}% ${(1 - p) * 12}% ${(1 - p) * 10}% ${(1 - p) * 12}% round 0)`;
        }
        // Copy + CTA stay fully readable at p=0 (no decorative blocking of conversion)
        if (copy) {
          copy.style.transform = `translate3d(0, ${(1 - p) * 18}px, 0)`;
          copy.style.opacity = "1";
        }
        if (shapeF) shapeF.style.transform = `translate3d(${p * -12}%, ${p * 8}%, 0) rotate(${p * -6}deg)`;
        if (shapeL) shapeL.style.transform = `translate3d(${p * 14}%, ${p * -10}%, 0) rotate(${p * 8}deg)`;
        if (metrics) {
          metrics.style.opacity = String(clamp(0.55 + p * 0.45, 0, 1));
          metrics.style.transform = `translate3d(0, ${(1 - p) * 28}px, 0)`;
        }
        if (cta) cta.style.opacity = "1";
      } else if (personality === "luxury") {
        const ink = stage.querySelector('[data-scrub-layer="blockInk"]');
        const photo = stage.querySelector('[data-scrub-layer="blockPhoto"]');
        const lime = stage.querySelector('[data-scrub-layer="blockLime"]');
        const metrics = stage.querySelector('[data-scrub-layer="blockMetrics"]');
        if (ink) ink.style.transform = `translate3d(${(1 - p) * -6}%, 0, 0)`;
        if (photo) photo.style.transform = `scale(${1.06 - p * 0.06})`;
        if (lime) lime.style.transform = `translate3d(${(1 - p) * 8}%, ${(1 - p) * 4}%, 0)`;
        if (metrics) metrics.style.opacity = String(clamp(p * 1.5 - 0.15, 0, 1));
      } else {
        const type = stage.querySelector('[data-scrub-layer="type"]');
        const media = stage.querySelector('[data-scrub-layer="media"]');
        const metrics = stage.querySelector('[data-scrub-layer="metrics"]');
        if (type) {
          type.style.transform = `translate3d(0, ${(1 - p) * 16}px, 0)`;
          type.style.opacity = "1";
        }
        if (media) {
          media.style.transform = `translate3d(${(1 - p) * 4}%, 0, 0) rotate(${(1 - p) * -1.5}deg)`;
          media.style.clipPath = `polygon(${8 - p * 8}% 0, 100% 0, 100% 100%, 0 100%)`;
        }
        if (metrics) {
          metrics.style.opacity = String(clamp(0.6 + p * 0.4, 0, 1));
          metrics.style.transform = `translate3d(0, ${(1 - p) * 22}px, 0)`;
        }
      }
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 1;
      pins.forEach((pin) => {
        const rect = pin.getBoundingClientRect();
        const total = Math.max(1, pin.offsetHeight - vh);
        const scrolled = clamp(-rect.top, 0, total);
        applyProgress(pin, scrolled / total);
      });

      // Card stack scrub for kinetic expertise
      $$ (root, "[data-stack-track]").forEach((track) => {
        const cards = $$ (track, "[data-stack-card]");
        const rect = track.getBoundingClientRect();
        const p = clamp(1 - rect.top / (vh * 0.85), 0, 1);
        const compact = window.innerWidth < 720;
        cards.forEach((card, i) => {
          const local = clamp(p * cards.length - i, 0, 1);
          if (compact) {
            card.style.transform = "none";
            card.style.opacity = "1";
            return;
          }
          card.style.transform = `translate3d(0, ${(1 - local) * (28 + i * 8)}px, 0) scale(${0.96 + local * 0.04})`;
          card.style.opacity = String(0.35 + local * 0.65);
        });
      });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    root.__rdScrubUpdate = update;
  }

  window.SohailaRedesign = {
    init(root) {
      if (!root || INIT.has(root)) return;
      INIT.set(root, true);
      root.setAttribute("data-rd-init", "1");
      initThemeLang(root);
      initNav(root);
      initLoader(root);
      animateCounters(root);
      initReveals(root);
      initIndustries(root);
      initLogoWall(root);
      initServiceCtas(root);
      initServiceAccordions(root);
      initForm(root);
      initScrollScrub(root);
    },
    selectService,
    applyLang,
    applyTheme,
  };
})();
