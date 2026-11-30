/* Sohaila V2 — shared interactions (per-root init, GHL-safe) */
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
  }

  function applyLang(root, lang) {
    const dir = lang === "ar" ? "rtl" : "ltr";
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    root.setAttribute("dir", dir);
    $$ (root, "[data-lang-set]").forEach((btn) => {
      const on = btn.getAttribute("data-lang-set") === lang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    // Apply matched AR for identity only; mark missing as pending
    const C = window.SohailaContent;
    const matched = (C && C.arMatched) || {};
    $$ (root, "[data-i18n-match]").forEach((el) => {
      const key = el.getAttribute("data-i18n-match");
      if (lang === "ar" && matched[key]) {
        if (!el.dataset.srcEn) el.dataset.srcEn = el.textContent;
        el.textContent = matched[key];
      } else if (el.dataset.srcEn) {
        el.textContent = el.dataset.srcEn;
      }
    });
    $$ (root, "[data-ar-pending]").forEach((el) => {
      el.hidden = lang !== "ar";
    });
    // Update chrome strings
    const ui = C && C.i18n && C.i18n[lang];
    if (ui) {
      $$ (root, "[data-ui]").forEach((el) => {
        const k = el.getAttribute("data-ui");
        if (ui[k]) el.textContent = ui[k];
      });
    }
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

  function initNav(root) {
    const toggle = $(root, "[data-nav-toggle]");
    const panel = $(root, "[data-nav-panel]");
    if (!toggle || !panel) return;
    const close = () => {
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      root.classList.remove("nav-open");
    };
    const open = () => {
      panel.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      root.classList.add("nav-open");
      panel.querySelector("a,button")?.focus();
    };
    toggle.addEventListener("click", () => {
      panel.classList.contains("is-open") ? close() : open();
    });
    root.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    panel.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (a && a.getAttribute("href") === "#") {
        e.preventDefault();
        const note = a.getAttribute("data-unavailable-note");
        if (note) {
          const live = $(root, "[data-live]");
          if (live) live.textContent = note;
        }
      }
      if (a && a.getAttribute("href")?.startsWith("#")) close();
    });
  }

  function animateCounters(root) {
    if (prefersReducedMotion()) {
      $$ (root, "[data-count]").forEach((el) => {
        el.textContent = el.getAttribute("data-count") + (el.getAttribute("data-suffix") || "");
      });
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (el.dataset.done) return;
          el.dataset.done = "1";
          const end = Number(el.getAttribute("data-count"));
          const suffix = el.getAttribute("data-suffix") || "";
          const start = performance.now();
          const dur = 1200;
          const tick = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(end * eased) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    $$ (root, "[data-count]").forEach((el) => obs.observe(el));
  }

  function initReveals(root) {
    const nodes = $$ (root, "[data-reveal]");
    if (prefersReducedMotion()) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((n) => obs.observe(n));
  }

  function initIndustries(root) {
    const items = $$ (root, "[data-industry]");
    items.forEach((btn) => {
      btn.addEventListener("click", () => toggleIndustry(root, btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleIndustry(root, btn);
        }
      });
    });
  }

  function toggleIndustry(root, btn) {
    const id = btn.getAttribute("data-industry");
    const panel = $(root, `[data-industry-panel="${id}"]`);
    const expanded = btn.getAttribute("aria-expanded") === "true";
    $$ (root, "[data-industry]").forEach((b) => b.setAttribute("aria-expanded", "false"));
    $$ (root, "[data-industry-panel]").forEach((p) => {
      p.hidden = true;
      p.classList.remove("is-open");
    });
    if (!expanded && panel) {
      btn.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      panel.classList.add("is-open");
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
      if (pauseBtn) {
        const lang = root.getAttribute("data-lang") || "en";
        const ui = window.SohailaContent.i18n[lang];
        pauseBtn.textContent = paused ? t(ui, "playWall") : t(ui, "pauseWall");
        pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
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
        $$ (root, "[data-logo-item]").forEach((item) => {
          const itemCat = item.getAttribute("data-cat");
          const pending = item.getAttribute("data-pending") === "true";
          if (cat === "all") item.hidden = pending;
          else item.hidden = itemCat !== cat;
        });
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

  function initForm(root) {
    const form = $(root, "[data-inquiry-form]");
    if (!form) return;
    const cfg = window.SohailaConfig;
    const C = window.SohailaContent;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const required = ["fullName", "businessEmail", "phoneWhatsapp", "country", "company", "businessType", "role", "serviceInterest"];
      let ok = true;
      required.forEach((name) => {
        const el = form.elements[name];
        if (!el) return;
        const empty = !String(fd.get(name) || "").trim();
        el.classList.toggle("is-invalid", empty);
        if (empty) ok = false;
      });
      const inquiry = fd.get("inquiryType");
      if (!inquiry) ok = false;
      if (!ok) {
        const lang = root.getAttribute("data-lang") || "en";
        const live = $(root, "[data-live]");
        if (live) live.textContent = C.i18n[lang].validationRequired;
        form.querySelector(".is-invalid")?.focus();
        return;
      }

      const subject =
        inquiry === "book-call"
          ? "Business Inquiry — Book a Call — Sohaila Halim"
          : "Business Inquiry — Request a Service — Sohaila Halim";
      const lines = [
        "Inquiry Type: " + (inquiry === "book-call" ? "Book a Call" : "Request a Service"),
        "Full Name: " + fd.get("fullName"),
        "Business Email: " + fd.get("businessEmail"),
        "Phone / WhatsApp: " + fd.get("phoneWhatsapp"),
        "Country: " + fd.get("country"),
        "Company / Brand / Project Name: " + fd.get("company"),
        "Business Type / Industry: " + fd.get("businessType"),
        "Your Role in the Business: " + fd.get("role"),
        "Service You're Interested In: " + fd.get("serviceInterest"),
        "",
        "Project & Goals:",
        fd.get("projectGoals") || "(not provided)",
        "",
        "Note: This message was prepared from the website inquiry form. A call is requested only if selected — this does not confirm a booking.",
      ];
      const href = encodeMailto(subject, lines.join("\n"), cfg.contact.email);
      // Open mail client — do not claim email was sent
      window.location.href = href;
      const lang = root.getAttribute("data-lang") || "en";
      const live = $(root, "[data-live]");
      if (live) live.textContent = C.i18n[lang].emailPrepared;
    });
  }

  function initLoader(root) {
    const loader = $(root, "[data-page-loader]");
    if (!loader) return;
    const cfg = window.SohailaConfig;
    if (!cfg.features.pageTransition || prefersReducedMotion()) {
      loader.hidden = true;
      loader.classList.add("is-done");
      return;
    }
    const theme = root.getAttribute("data-theme") || "light";
    const img = $(loader, "img");
    const C = window.SohailaContent;
    if (img && C) {
      img.src = theme === "dark" ? C.brand.logoRevealLight : C.brand.logoRevealFuchsia;
    }
    requestAnimationFrame(() => loader.classList.add("is-revealing"));
    window.setTimeout(() => {
      loader.classList.add("is-done");
      loader.hidden = true;
    }, 1400);
  }

  function mountChrome(root) {
    // Privacy note: if URL missing, show text without fake link
    $$ (root, "[data-privacy]").forEach((el) => {
      if (!window.SohailaConfig.privacyPolicyUrl) {
        el.innerHTML =
          el.textContent +
          ' <span class="sh-privacy-pending" data-ui="privacyMissing"></span>';
      }
    });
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
  };
})();
