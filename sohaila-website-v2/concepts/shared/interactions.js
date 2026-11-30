/* Sohaila V2 — shared interactions (per-root init, GHL-safe) — Phase 03.1 */
(function () {
  const INIT = (window.__SohailaV2Roots = window.__SohailaV2Roots || new WeakMap());

  function $(root, sel) {
    return root.querySelector(sel);
  }
  function $$(root, sel) {
    return Array.from(root.querySelectorAll(sel));
  }

  function safeStorage(get, set, key, value) {
    try {
      if (typeof value === "undefined") return get(key);
      set(key, value);
      return value;
    } catch (e) {
      return null;
    }
  }

  function getStored(key, fallback) {
    const v = safeStorage((k) => localStorage.getItem(k), null, key);
    return v == null ? fallback : v;
  }

  function setStored(key, value) {
    safeStorage(null, (k, v) => localStorage.setItem(k, v), key, value);
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function t(ui, key) {
    return (ui && ui[key]) || key;
  }

  function uiFor(root) {
    const C = window.SohailaContent;
    const lang = root.getAttribute("data-lang") || "en";
    return (C && C.i18n && C.i18n[lang]) || (C && C.i18n && C.i18n.en) || {};
  }

  function announce(root, message) {
    const live = $(root, "[data-live]");
    if (live) live.textContent = message || "";
  }

  function isStandalonePage(root) {
    return root.parentElement === document.body || root === document.body.firstElementChild;
  }

  function syncDocumentLang(root, lang, dir) {
    if (!isStandalonePage(root)) return;
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", dir);
  }

  function applyTheme(root, theme) {
    root.setAttribute("data-theme", theme);
    root.classList.toggle("is-dark", theme === "dark");
    const logo = $(root, "[data-brand-logo]");
    const C = window.SohailaContent;
    if (logo && C) {
      logo.src = theme === "dark" ? C.brand.logoLight : C.brand.logoDark;
    }
    $$ (root, "[data-theme-set]").forEach((btn) => {
      const on = btn.getAttribute("data-theme-set") === theme;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    const loader = $(root, "[data-page-loader]");
    if (loader && !loader.classList.contains("is-done") && C) {
      const frame = $(loader, "[data-loader-frame]");
      if (frame) {
        frame.setAttribute(
          "data",
          theme === "dark" ? C.brand.logoRevealLightSvg : C.brand.logoRevealFuchsiaSvg
        );
      }
      const fallback = $(loader, "[data-loader-fallback]");
      if (fallback) {
        fallback.src = theme === "dark" ? C.brand.logoRevealLightPng : C.brand.logoRevealFuchsiaPng;
      }
    }
  }

  function applyLang(root, lang) {
    const dir = lang === "ar" ? "rtl" : "ltr";
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    root.setAttribute("dir", dir);
    syncDocumentLang(root, lang, dir);

    $$ (root, "[data-lang-set]").forEach((btn) => {
      const on = btn.getAttribute("data-lang-set") === lang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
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
        if (!ui[k]) return;
        if (k === "pauseWall" || k === "playWall") return;
        el.textContent = ui[k];
      });
      const pauseBtn = $(root, "[data-logo-pause]");
      if (pauseBtn) {
        const paused = pauseBtn.getAttribute("aria-pressed") === "true";
        pauseBtn.textContent = paused ? t(ui, "playWall") : t(ui, "pauseWall");
      }
      const toggle = $(root, "[data-nav-toggle]");
      const panel = $(root, "[data-nav-panel]");
      if (toggle && panel) {
        const open = panel.classList.contains("is-open");
        toggle.textContent = open ? t(ui, "menuClose") : t(ui, "menuOpen");
        toggle.setAttribute("aria-label", open ? t(ui, "menuClose") : t(ui, "menuOpen"));
      }
    }

    $$ (root, "[lang='en']").forEach((el) => {
      if (!el.hasAttribute("dir")) el.setAttribute("dir", "ltr");
    });
  }

  function initThemeLang(root) {
    const cfg = window.SohailaConfig;
    let theme = getStored(cfg.storageKeys.theme, null);
    if (!theme) {
      theme =
        window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    }
    let lang = getStored(cfg.storageKeys.lang, "en");
    applyTheme(root, theme);
    applyLang(root, lang);

    root.addEventListener("click", (e) => {
      const th = e.target.closest("[data-theme-set]");
      if (th && root.contains(th)) {
        const next = th.getAttribute("data-theme-set");
        setStored(cfg.storageKeys.theme, next);
        applyTheme(root, next);
      }
      const lg = e.target.closest("[data-lang-set]");
      if (lg && root.contains(lg)) {
        const next = lg.getAttribute("data-lang-set");
        setStored(cfg.storageKeys.lang, next);
        applyLang(root, next);
      }
    });
  }

  function setNavPanelFocusable(panel, enabled) {
    panel.setAttribute("aria-hidden", enabled ? "false" : "true");
    if ("inert" in panel) {
      panel.inert = !enabled;
      return;
    }
    $$ (panel, "a,button,[tabindex]").forEach((el) => {
      if (enabled) {
        if (el.dataset.prevTab != null) {
          if (el.dataset.prevTab === "") el.removeAttribute("tabindex");
          else el.setAttribute("tabindex", el.dataset.prevTab);
          delete el.dataset.prevTab;
        }
      } else {
        el.dataset.prevTab = el.getAttribute("tabindex") || "";
        el.setAttribute("tabindex", "-1");
      }
    });
  }

  function initNav(root) {
    const toggle = $(root, "[data-nav-toggle]");
    const panel = $(root, "[data-nav-panel]");
    if (!toggle || !panel) return;

    if (!panel.id) panel.id = "sh-nav-panel";
    toggle.setAttribute("aria-controls", panel.id);
    toggle.setAttribute("aria-expanded", "false");
    setNavPanelFocusable(panel, false);

    const close = (returnFocus) => {
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      root.classList.remove("nav-open");
      const ui = uiFor(root);
      toggle.textContent = t(ui, "menuOpen");
      toggle.setAttribute("aria-label", t(ui, "menuOpen"));
      setNavPanelFocusable(panel, false);
      if (returnFocus) toggle.focus();
    };

    const open = () => {
      panel.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      root.classList.add("nav-open");
      const ui = uiFor(root);
      toggle.textContent = t(ui, "menuClose");
      toggle.setAttribute("aria-label", t(ui, "menuClose"));
      setNavPanelFocusable(panel, true);
      const first = panel.querySelector("a,button");
      if (first) first.focus();
    };

    toggle.addEventListener("click", () => {
      panel.classList.contains("is-open") ? close(false) : open();
    });

    root.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        e.preventDefault();
        close(true);
      }
    });

    panel.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (a && a.getAttribute("href")?.startsWith("#") && a.getAttribute("href") !== "#") {
        close(false);
      }
    });

    root.addEventListener("click", (e) => {
      const unavailable = e.target.closest("[data-unavailable]");
      if (!unavailable || !root.contains(unavailable)) return;
      e.preventDefault();
      const note =
        unavailable.getAttribute("data-unavailable-note") || uiFor(root).pageUnavailable;
      announce(root, note);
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
    if (!animated.length) return;

    const finalize = (el) => {
      el.textContent = el.getAttribute("data-count") + (el.getAttribute("data-suffix") || "");
      el.dataset.done = "1";
    };

    if (prefersReducedMotion()) {
      animated.forEach(finalize);
      return;
    }

    const run = (el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const end = Number(el.getAttribute("data-count"));
      const suffix = el.getAttribute("data-suffix") || "";
      const start = performance.now();
      const dur = 1100;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else finalize(el);
      };
      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      animated.forEach(run);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          run(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );
    animated.forEach((el) => obs.observe(el));
  }

  function initReveals(root) {
    const nodes = $$ (root, "[data-reveal]");
    const activate = () => {
      root.classList.add("is-motion-ready");
    };

    if (prefersReducedMotion()) {
      nodes.forEach((n) => n.classList.add("is-in"));
      activate();
      return;
    }

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      activate();
      return;
    }

    activate();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const delay = Number(en.target.style.getPropertyValue("--i") || 0) * 55;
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
      btn.addEventListener("click", () => toggleIndustry(root, btn));
    });
  }

  function toggleIndustry(root, btn) {
    const id = btn.getAttribute("data-industry");
    const panel = $(root, `[data-industry-panel="${id}"]`);
    const expanded = btn.getAttribute("aria-expanded") === "true";
    $$ (root, "[data-industry]").forEach((b) => {
      b.setAttribute("aria-expanded", "false");
      b.setAttribute("aria-selected", "false");
    });
    $$ (root, "[data-industry-panel]").forEach((p) => {
      p.hidden = true;
      p.classList.remove("is-open");
    });
    if (!expanded && panel) {
      btn.setAttribute("aria-expanded", "true");
      btn.setAttribute("aria-selected", "true");
      panel.hidden = false;
      panel.classList.add("is-open");
    }
  }

  function rebuildLogoTrack(root, category) {
    const C = window.SohailaContent;
    const track = $(root, "[data-logo-track]");
    const wall = $(root, "[data-logo-wall]");
    if (!track || !C) return;
    const items = window.SohailaRender.logoItems(C.trustedBy.clients, category);
    track.innerHTML = "";
    items.forEach((n) => track.appendChild(n));
    if (wall && wall.getAttribute("data-logo-wall") === "creative") {
      items.forEach((n) => {
        const clone = n.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("img").forEach((img) => img.setAttribute("alt", ""));
        track.appendChild(clone);
      });
    }
  }

  function initLogoWall(root) {
    const track = $(root, "[data-logo-track]");
    const pauseBtn = $(root, "[data-logo-pause]");
    if (!track) return;
    let paused = prefersReducedMotion();

    const setPaused = (p) => {
      paused = p;
      track.classList.toggle("is-paused", paused);
      root.classList.toggle("is-logo-paused", paused);
      if (pauseBtn) {
        const ui = uiFor(root);
        pauseBtn.textContent = paused ? t(ui, "playWall") : t(ui, "pauseWall");
        pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
        pauseBtn.setAttribute("data-ui", paused ? "playWall" : "pauseWall");
      }
    };
    setPaused(paused);
    pauseBtn?.addEventListener("click", () => setPaused(!paused));

    const tabs = $$ (root, "[data-trusted-cat]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((x) => x.setAttribute("aria-selected", "false"));
        tab.setAttribute("aria-selected", "true");
        const cat = tab.getAttribute("data-trusted-cat");
        rebuildLogoTrack(root, cat);
        setPaused(paused);
      });
    });
  }

  function scrollToForm(root) {
    const form = $(root, "#home-contact") || $(root, "[data-section='home.contact']");
    form?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }

  function selectService(root, serviceId) {
    const C = window.SohailaContent;
    const map = C.form.serviceIdToOption || {};
    const label = map[serviceId];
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
    scrollToForm(root);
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

  function encodeMailto(subject, body, email) {
    return (
      "mailto:" +
      encodeURIComponent(email).replace(/%40/g, "@") +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
  }

  function clearFieldErrors(form) {
    $$ (form, ".sh-field__error").forEach((n) => n.remove());
    $$ (form, ".is-invalid").forEach((n) => n.classList.remove("is-invalid"));
  }

  function setFieldError(input, message) {
    input.classList.add("is-invalid");
    const label = input.closest("label") || input.parentElement;
    if (!label) return;
    let err = label.querySelector(".sh-field__error");
    if (!err) {
      err = document.createElement("span");
      err.className = "sh-field__error";
      err.setAttribute("role", "alert");
      label.appendChild(err);
    }
    err.textContent = message;
  }

  function initForm(root) {
    const form = $(root, "[data-inquiry-form]");
    if (!form) return;
    const cfg = window.SohailaConfig;
    const C = window.SohailaContent;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearFieldErrors(form);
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
      let firstInvalid = null;

      required.forEach((name) => {
        const el = form.elements[name];
        if (!el) return;
        const empty = !String(fd.get(name) || "").trim();
        if (empty) {
          ok = false;
          setFieldError(el, ui.validationRequired);
          if (!firstInvalid) firstInvalid = el;
        }
      });

      const emailEl = form.elements.businessEmail;
      if (emailEl && String(fd.get("businessEmail") || "").trim() && !isValidEmail(fd.get("businessEmail"))) {
        ok = false;
        setFieldError(emailEl, ui.validationEmail);
        if (!firstInvalid) firstInvalid = emailEl;
      }

      const inquiry = fd.get("inquiryType");
      if (!inquiry) {
        ok = false;
        announce(root, ui.validationRequired);
        const radio = form.querySelector('input[name="inquiryType"]');
        if (!firstInvalid) firstInvalid = radio;
      }

      if (!ok) {
        announce(root, ui.validationRequired);
        firstInvalid?.focus();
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
      const href = encodeMailto(subject, lines.join("\n"), cfg.contact.email);
      window.__SohailaLastMailto = href;
      try {
        window.location.href = href;
      } catch (err) {
        /* mailto may throw in automated environments */
      }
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
    const svgSrc =
      theme === "dark" ? C.brand.logoRevealLightSvg : C.brand.logoRevealFuchsiaSvg;
    const pngSrc =
      theme === "dark" ? C.brand.logoRevealLightPng : C.brand.logoRevealFuchsiaPng;

    loader.innerHTML = "";
    loader.removeAttribute("hidden");
    loader.setAttribute("aria-hidden", "false");
    loader.setAttribute("role", "status");
    loader.setAttribute("aria-label", "Loading");

    const fallback = document.createElement("img");
    fallback.setAttribute("data-loader-fallback", "");
    fallback.src = pngSrc;
    fallback.alt = "";
    fallback.width = 372;
    fallback.height = 233;

    if (!cfg.features.pageTransition || prefersReducedMotion()) {
      loader.appendChild(fallback);
      loader.classList.add("is-static");
      const ready = () => dismissLoader(loader);
      if (document.readyState === "complete") ready();
      else window.addEventListener("load", ready, { once: true });
      window.setTimeout(ready, 2500);
      return;
    }

    const frame = document.createElement("object");
    frame.setAttribute("data-loader-frame", "");
    frame.setAttribute("type", "image/svg+xml");
    frame.setAttribute("data", svgSrc);
    frame.setAttribute("aria-hidden", "true");
    frame.setAttribute("tabindex", "-1");
    frame.className = "sh-page-loader__svg";
    fallback.className = "sh-page-loader__fallback";
    loader.append(frame, fallback);
    requestAnimationFrame(() => loader.classList.add("is-revealing"));

    let dismissed = false;
    const finish = () => {
      if (dismissed) return;
      dismissed = true;
      dismissLoader(loader);
    };

    // Usability first: dismiss when page is ready; ornamental reveal is not a blocker.
    const onReady = () => {
      window.setTimeout(finish, 180);
    };
    if (document.readyState === "complete") onReady();
    else window.addEventListener("load", onReady, { once: true });

    // Also dismiss shortly after DOM interactive for soft navigations / cached assets.
    if (document.readyState !== "loading") {
      window.setTimeout(finish, 900);
    } else {
      document.addEventListener(
        "DOMContentLoaded",
        () => window.setTimeout(finish, 900),
        { once: true }
      );
    }

    // Safety ceiling only — never block indefinitely.
    window.setTimeout(finish, 3200);

    // pageshow covers bfcache back/forward.
    window.addEventListener(
      "pageshow",
      (ev) => {
        if (ev.persisted) finish();
      },
      { once: true }
    );
  }

  function mountChrome(root) {
    const formPrivacy = $(root, "[data-content-id='form.privacy']");
    if (formPrivacy && !window.SohailaConfig.privacyPolicyUrl) {
      formPrivacy.setAttribute("data-privacy-pending", "true");
    }
  }

  window.SohailaV2 = {
    init(root) {
      if (!root || INIT.has(root)) return;
      INIT.set(root, true);
      root.setAttribute("data-sh-init", "1");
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
      mountChrome(root);
    },
    selectService,
    applyLang,
    applyTheme,
  };
})();
