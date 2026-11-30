/* Redesign mount — Phase 03.2 — concept-specific presentation shells */
(function () {
  const { el, ltr, logoItems, serviceCard, buildForm } = window.SohailaRedesignRender;

  function $(root, sel) {
    return root.querySelector(sel);
  }

  function mountDevBanner(root, C) {
    if ($(root, "[data-dev-banner]")) return;
    const banner = el(
      "div",
      { className: "rd-dev-banner", "data-dev-banner": true, "data-ar-pending": true, hidden: true, role: "status" },
      [el("p", { "data-ui": "devBanner", text: C.i18n.en.devBanner })]
    );
    const skip = $(root, ".rd-skip");
    if (skip && skip.nextSibling) root.insertBefore(banner, skip.nextSibling);
    else root.insertBefore(banner, root.firstChild);
  }

  function mountHeader(root, C) {
    root.querySelectorAll("[data-mount='nav']").forEach((nav) => {
      nav.innerHTML = "";
      C.nav.forEach((item) => {
        if (item.available) {
          nav.appendChild(
            el("a", {
              href: item.href,
              text: item.labelEn,
              "aria-current": item.id === "home" ? "page" : null,
            })
          );
        } else {
          nav.appendChild(
            el("button", {
              type: "button",
              className: "rd-nav__unavailable",
              "data-unavailable": true,
              "data-unavailable-note": C.i18n.en.pageUnavailable,
              text: item.labelEn,
            })
          );
        }
      });
    });
  }

  function metricNodes(C) {
    return C.hero.counters.map((c, i) => {
      const isSince = c.id === "home.hero.counter.since";
      return el(
        "div",
        {
          className: "rd-metric",
          "data-content-id": c.id,
          "data-rd-reveal": true,
          style: "--i:" + i,
        },
        [
          isSince ? el("p", { className: "rd-metric__label", text: c.labelEn }) : null,
          el("p", {
            className: "rd-metric__value",
            "data-count": String(c.value),
            "data-suffix": c.suffix || "",
            "data-animate": c.animate === false ? "false" : "true",
            text: isSince ? String(c.value) : "0" + (c.suffix || ""),
          }),
          isSince ? null : el("p", { className: "rd-metric__label", text: c.labelEn }),
        ]
      );
    });
  }

  function mountHeroA(root, C) {
    const host = $(root, "[data-mount='hero']");
    if (!host) return;
    host.innerHTML = "";
    const tagline = el("p", { className: "rd-hero-a__tag", "data-i18n-match": "taglineEn", "data-content-id": "home.hero.tagline" }, [
      el("span", { className: "rd-em-fuchsia", text: "Building Brands. Shaping Strategies. " }),
      el("span", { className: "rd-em-lime", text: "Driving Growth." }),
    ]);

    host.append(
      el("div", { className: "rd-hero-a__stage", "data-scrub-layer": "stage" }, [
        el("div", { className: "rd-hero-a__type", "data-scrub-layer": "type" }, [
          el("p", { className: "rd-hero-a__ghost", "aria-hidden": "true", text: "SOHAILA" }),
          el("h1", { className: "rd-display rd-hero-a__name", "data-content-id": "home.hero.name", text: C.hero.name }),
          el("p", { className: "rd-hero-a__role", "data-i18n-match": "roleEn", "data-content-id": "home.hero.role", text: C.hero.roleEn }),
          tagline,
          el("p", { className: "rd-hero-a__support", "data-content-id": "home.hero.support", text: C.hero.supportEn }),
          el("div", { className: "rd-btn-row" }, [
            el("a", { className: "rd-btn rd-btn--primary", href: "#home-work-with-me", "data-content-id": "home.hero.cta.work-with-me", text: C.hero.ctaPrimary.labelEn }),
            el("button", {
              type: "button",
              className: "rd-btn rd-btn--ghost",
              "data-unavailable": true,
              "data-unavailable-note": C.hero.ctaSecondary.note || C.i18n.en.pageUnavailable,
              "data-content-id": "home.hero.cta.explore-work",
              text: C.hero.ctaSecondary.labelEn,
            }),
          ]),
        ]),
        el("div", { className: "rd-hero-a__media", "data-scrub-layer": "media" }, [
          el("div", { className: "rd-hero-a__lime", "aria-hidden": "true" }),
          el("div", { className: "rd-hero-a__fuchsia", "aria-hidden": "true" }),
          el("div", { className: "rd-hero-a__frame" }, [
            el("img", { src: C.brand.heroPhoto, alt: "Sohaila Halim portrait", width: "640", height: "600", fetchpriority: "high" }),
          ]),
          el("img", { className: "rd-hero-a__mark", src: C.brand.logoDark, alt: "", "aria-hidden": "true" }),
        ]),
        el("div", { className: "rd-hero-a__metrics", "data-scrub-layer": "metrics" }, metricNodes(C)),
      ])
    );
  }

  function mountHeroB(root, C) {
    const host = $(root, "[data-mount='hero']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "rd-hero-b__canvas" }, [
        el("div", { className: "rd-hero-b__bg-shape rd-hero-b__bg-shape--f", "data-scrub-layer": "shapeF", "aria-hidden": "true" }),
        el("div", { className: "rd-hero-b__bg-shape rd-hero-b__bg-shape--l", "data-scrub-layer": "shapeL", "aria-hidden": "true" }),
        el("div", { className: "rd-hero-b__copy", "data-scrub-layer": "copy" }, [
          el("h1", { className: "rd-display rd-hero-b__name", "data-content-id": "home.hero.name", "aria-label": "SOHAILA HALIM" }, [
            el("span", { "data-kinetic": "line", text: "SOHAILA" }),
            el("span", { className: "rd-hero-b__name-gap", "aria-hidden": "true", text: " " }),
            el("span", { "data-kinetic": "line", text: "HALIM" }),
          ]),
          el("p", { className: "rd-hero-b__role", "data-i18n-match": "roleEn", "data-content-id": "home.hero.role", text: C.hero.roleEn }),
          el("p", { className: "rd-hero-b__tag", "data-i18n-match": "taglineEn", "data-content-id": "home.hero.tagline" }, [
            el("span", { className: "rd-em-fuchsia", text: "Building Brands. Shaping Strategies. " }),
            el("span", { className: "rd-em-lime", text: "Driving Growth." }),
          ]),
          el("p", { className: "rd-hero-b__support", "data-content-id": "home.hero.support", text: C.hero.supportEn }),
          el("div", { className: "rd-btn-row", "data-scrub-layer": "cta" }, [
            el("a", { className: "rd-btn rd-btn--primary", href: "#home-work-with-me", text: C.hero.ctaPrimary.labelEn }),
            el("button", {
              type: "button",
              className: "rd-btn rd-btn--lime",
              "data-unavailable": true,
              "data-unavailable-note": C.hero.ctaSecondary.note || C.i18n.en.pageUnavailable,
              text: C.hero.ctaSecondary.labelEn,
            }),
          ]),
        ]),
        el("div", { className: "rd-hero-b__portrait", "data-scrub-layer": "portrait" }, [
          el("div", { className: "rd-hero-b__mask" }, [
            el("img", { src: C.brand.heroPhoto, alt: "Sohaila Halim portrait", width: "640", height: "600", fetchpriority: "high" }),
          ]),
        ]),
        el("div", { className: "rd-hero-b__metrics", "data-scrub-layer": "metrics" }, metricNodes(C)),
      ])
    );
  }

  function mountHeroC(root, C) {
    const host = $(root, "[data-mount='hero']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "rd-hero-c__board" }, [
        el("div", { className: "rd-hero-c__block rd-hero-c__block--ink", "data-scrub-layer": "blockInk" }, [
          el("h1", { className: "rd-display rd-hero-c__name", "data-content-id": "home.hero.name", text: C.hero.name }),
          el("p", { className: "rd-hero-c__role", "data-i18n-match": "roleEn", text: C.hero.roleEn }),
        ]),
        el("div", { className: "rd-hero-c__block rd-hero-c__block--photo", "data-scrub-layer": "blockPhoto" }, [
          el("img", { src: C.brand.heroPhoto, alt: "Sohaila Halim portrait", width: "640", height: "600", fetchpriority: "high" }),
          el("img", { className: "rd-hero-c__mark", src: C.brand.logoLight, alt: "", "aria-hidden": "true" }),
        ]),
        el("div", { className: "rd-hero-c__block rd-hero-c__block--lime", "data-scrub-layer": "blockLime" }, [
          el("p", { className: "rd-hero-c__tag", "data-i18n-match": "taglineEn" }, [
            el("span", { text: "Building Brands. Shaping Strategies. " }),
            el("strong", { text: "Driving Growth." }),
          ]),
          el("p", { text: C.hero.supportEn }),
          el("div", { className: "rd-btn-row" }, [
            el("a", { className: "rd-btn rd-btn--primary", href: "#home-work-with-me", text: C.hero.ctaPrimary.labelEn }),
            el("button", {
              type: "button",
              className: "rd-btn rd-btn--ghost",
              "data-unavailable": true,
              "data-unavailable-note": C.hero.ctaSecondary.note || C.i18n.en.pageUnavailable,
              text: C.hero.ctaSecondary.labelEn,
            }),
          ]),
        ]),
        el("div", { className: "rd-hero-c__block rd-hero-c__block--metrics", "data-scrub-layer": "blockMetrics" }, metricNodes(C)),
      ])
    );
  }

  function mountCredibility(root, C, mode) {
    const host = $(root, "[data-mount='credibility']");
    if (!host) return;
    host.innerHTML = "";
    const listClass =
      mode === "kinetic" ? "rd-industries rd-industries--orbit" : mode === "luxury" ? "rd-industries rd-industries--stack" : "rd-industries rd-industries--slash";
    const list = el("div", { className: listClass, role: "tablist", "aria-label": "Industry categories" });
    const detail = el("div", { className: "rd-industries__detail" });
    C.credibility.industries.forEach((ind, i) => {
      const btn = el(
        "button",
        {
          type: "button",
          className: "rd-industry",
          role: "tab",
          "data-industry": ind.id,
          "aria-expanded": "false",
          "aria-controls": "panel-" + ind.id,
          id: "tab-" + ind.id,
          "data-rd-reveal": true,
          style: "--i:" + i,
        },
        [
          el("span", { className: "rd-industry__idx", text: String(i + 1).padStart(2, "0") }),
          el("span", { className: "rd-industry__name", text: ind.nameEn }),
        ]
      );
      const clients =
        ind.clientExamples && ind.clientExamples.length
          ? el("div", { className: "rd-industry__clients" }, [
              el(
                "div",
                { className: "rd-industry__client-row" },
                ind.clientExamples.map((c) =>
                  el("div", { className: "rd-logo-tile rd-logo-tile--sm" }, [
                    el("img", { src: c.src, alt: c.name, loading: "lazy", width: "96", height: "64" }),
                  ])
                )
              ),
            ])
          : null;
      const panel = el(
        "div",
        {
          className: "rd-industry-panel",
          id: "panel-" + ind.id,
          "data-industry-panel": ind.id,
          role: "tabpanel",
          "aria-labelledby": "tab-" + ind.id,
          hidden: true,
        },
        [el("h3", { text: ind.nameEn }), el("ul", null, (ind.subEn || []).map((s) => el("li", { text: s }))), clients]
      );
      list.appendChild(btn);
      detail.appendChild(panel);
    });
    host.append(el("div", { className: "rd-industries-wrap" }, [list, detail]));
  }

  function mountTrusted(root, C, mode) {
    const host = $(root, "[data-mount='trusted']");
    if (!host) return;
    host.innerHTML = "";
    const cats = ["all", ...C.trustedBy.categoriesEn];
    const tabs = el(
      "div",
      { className: "rd-trusted__tabs", role: "tablist", "aria-label": "Client categories" },
      cats.map((c, i) =>
        el("button", {
          type: "button",
          role: "tab",
          className: "rd-chip" + (mode !== "luxury" ? " rd-chip--lime" : ""),
          "data-trusted-cat": c === "all" ? "all" : c,
          "aria-selected": i === 0 ? "true" : "false",
          text: c === "all" ? "All" : c,
        })
      )
    );
    const mapped = logoItems(C.trustedBy.clients, "all");
    let wall;
    if (mode === "kinetic") {
      const seam = mapped.map((n) => {
        const clone = n.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("img").forEach((img) => img.setAttribute("alt", ""));
        return clone;
      });
      const seam2 = mapped.map((n) => {
        const clone = n.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("img").forEach((img) => img.setAttribute("alt", ""));
        return clone;
      });
      wall = el("div", { className: "rd-trusted__kinetic", "data-logo-wall": "kinetic" }, [
        el("div", { className: "rd-logo-rail" }, [
          el("div", { className: "rd-logo-track", "data-logo-track": true }, [...mapped, ...seam]),
        ]),
        el("div", { className: "rd-logo-rail" }, [
          el("div", { className: "rd-logo-track rd-logo-track--rev", "data-logo-track-b": true }, [...mapped.slice().reverse(), ...seam2]),
        ]),
      ]);
    } else if (mode === "luxury") {
      wall = el("div", { className: "rd-trusted__luxury", "data-logo-wall": "luxury" }, [
        el("div", { className: "rd-logo-modules", "data-logo-track": true }, mapped),
      ]);
    } else {
      wall = el("div", { className: "rd-trusted__editorial", "data-logo-wall": "editorial" }, [
        el("div", { className: "rd-logo-slash", "data-logo-track": true }, mapped),
      ]);
    }
    const pause =
      mode === "kinetic"
        ? el("button", {
            type: "button",
            className: "rd-chip",
            "data-logo-pause": true,
            "data-ui": "pauseWall",
            "aria-pressed": "false",
            text: "Pause",
          })
        : null;
    host.append(
      el("header", { className: "rd-sec-head", "data-rd-reveal": true }, [
        el("p", { className: "rd-eyebrow", text: "Trusted By" }),
        el("h2", { className: "rd-display", text: "Selected Clients & Partners" }),
      ]),
      tabs,
      wall,
      pause ? el("div", { className: "rd-btn-row" }, [pause]) : null
    );
  }

  function mountAbout(root, C, mode) {
    const host = $(root, "[data-mount='about']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "rd-about__media", "data-rd-reveal": true }, [
        el("img", { src: C.brand.aboutPhoto, alt: "Sohaila Halim", width: "900", height: "1155", loading: "lazy" }),
        el("img", { className: "rd-about__mark", src: C.brand.logoDark, alt: "", "aria-hidden": "true" }),
      ]),
      el("div", { className: "rd-about__copy", "data-rd-reveal": true }, [
        el("p", { className: "rd-eyebrow", "data-content-id": "home.about-me.eyebrow", text: C.about.eyebrow }),
        el("h2", { className: "rd-display", "data-content-id": "home.about-me.headline", text: C.about.headline }),
        el("p", { "data-content-id": "home.about-me.p1", text: C.about.p1 }),
        el("p", { "data-content-id": "home.about-me.p2", text: C.about.p2 }),
      ])
    );
    if (mode) host.setAttribute("data-about-mode", mode);
  }

  function mountExpertise(root, C, mode) {
    const host = $(root, "[data-mount='expertise']");
    if (!host) return;
    host.innerHTML = "";
    const cards = C.expertise.cards.map((card, i) =>
      el(
        "article",
        {
          className: "rd-exp rd-exp--" + mode,
          "data-content-id": card.id,
          "data-rd-reveal": true,
          "data-stack-card": mode === "kinetic" ? "true" : null,
          style: "--i:" + i,
        },
        [
          el("span", { className: "rd-exp__num", text: String(i + 1).padStart(2, "0") }),
          el("img", { src: C.brand.expertiseIcons[card.id], alt: "", width: "96", height: "96", loading: "lazy" }),
          el("h3", { text: card.titleEn }),
          el("p", { text: card.descEn }),
        ]
      )
    );
    host.append(
      el("header", { className: "rd-sec-head", "data-rd-reveal": true }, [
        el("p", { className: "rd-eyebrow", text: C.expertise.eyebrow }),
        el("h2", { className: "rd-display", text: C.expertise.headline }),
      ]),
      el("div", { className: "rd-exp-grid rd-exp-grid--" + mode, "data-stack-track": mode === "kinetic" ? true : null }, cards)
    );
  }

  function mountImpact(root, C) {
    const host = $(root, "[data-mount='impact']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "rd-impact__inner", "data-rd-reveal": true }, [
        el("p", { className: "rd-eyebrow", text: C.impact.eyebrow }),
        el("h2", { className: "rd-display", text: C.impact.headline }),
        el("p", { className: "rd-impact__body", text: C.impact.body }),
      ])
    );
  }

  function mountMarkets(root, C) {
    const host = $(root, "[data-mount='markets']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "rd-markets__copy", "data-rd-reveal": true }, [
        el("p", { className: "rd-eyebrow", text: C.markets.eyebrow }),
        el("h2", { className: "rd-display", text: C.markets.headline }),
        el("p", { text: C.markets.body }),
        el("h3", { text: C.markets.marketsTitle }),
        el(
          "ul",
          { className: "rd-markets__list" },
          (C.markets.candidateMarkets || []).map((m) => el("li", { text: m }))
        ),
      ]),
      el("div", { className: "rd-markets__map", "data-rd-reveal": true }, [
        el("img", { src: C.brand.map, alt: "Geographic markets map", loading: "lazy" }),
      ])
    );
  }

  function mountCredentials(root, C) {
    const host = $(root, "[data-mount='credentials']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "rd-cred__copy", "data-rd-reveal": true }, [
        el("p", { className: "rd-eyebrow", text: C.credentials.contentEn.eyebrow }),
        el("h2", { className: "rd-display", text: C.credentials.contentEn.headline }),
        el("p", { text: "Google Certified — " + C.credentials.google }),
        el("p", { text: "Meta (Facebook) Certified — " + C.credentials.meta.join(" · ") }),
        el("h3", { text: "Professional Qualifications" }),
        el(
          "ol",
          { className: "rd-cred__list" },
          (C.credentials.qualifications || []).map((q) => el("li", { text: q }))
        ),
        el("h3", { text: "Professional Experience" }),
        el("p", { text: C.credentials.experience.titleEn }),
        el("p", { text: C.credentials.experience.textEn }),
      ]),
      el("div", { className: "rd-cred__art", "data-rd-reveal": true }, [
        el("img", { src: C.brand.credentialsCollage, alt: "Professional credentials collage", loading: "lazy" }),
      ])
    );
  }

  function mountServices(root, C, mode) {
    const host = $(root, "[data-mount='services']");
    if (!host) return;
    host.innerHTML = "";
    const partnership = C.workWithMe.services.filter((s) => s.group === "strategic-partnership");
    const specialized = C.workWithMe.services.filter((s) => s.group === "specialized");
    const open = mode === "editorial" || mode === "luxury";
    host.append(
      el("header", { className: "rd-sec-head", "data-rd-reveal": true }, [
        el("p", { className: "rd-eyebrow", text: C.workWithMe.intro.eyebrow }),
        el("h2", { className: "rd-display", text: C.workWithMe.intro.headline }),
        el("h3", { className: "rd-explore", "data-content-id": "home.work-with-me.explore", text: C.workWithMe.intro.explore }),
        el("p", { text: C.workWithMe.intro.intro }),
      ]),
      el("h3", { className: "rd-subhead", text: C.workWithMe.partnershipHeadingEn }),
      el(
        "div",
        { className: "rd-services rd-services--" + mode },
        partnership.map((s) => serviceCard(s, open ? "open" : "accordion"))
      ),
      el("h3", { className: "rd-subhead", text: C.workWithMe.specializedIntro.eyebrow }),
      el("p", { className: "rd-special-head", text: C.workWithMe.specializedIntro.headline }),
      el("p", { text: C.workWithMe.specializedIntro.body }),
      el(
        "div",
        { className: "rd-services rd-services--" + mode },
        specialized.map((s) => serviceCard(s, mode === "kinetic" ? "accordion" : "open"))
      )
    );
  }

  function mountContact(root, C) {
    const host = $(root, "[data-mount='contact']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "rd-contact__intro", "data-rd-reveal": true }, [
        el("p", { className: "rd-eyebrow", text: C.contact.eyebrow }),
        el("h2", { className: "rd-display", text: C.contact.headline }),
        el("p", { text: C.contact.body }),
        el("ul", { className: "rd-channels" }, [
          el("li", null, [el("a", { href: "mailto:" + C.contact.channels.email, dir: "ltr", lang: "en", text: C.contact.channels.email })]),
          el("li", null, [el("a", { href: "tel:" + C.contact.channels.phones[0], dir: "ltr", lang: "en", text: C.contact.channels.phones[0] })]),
          el("li", null, [el("a", { href: "tel:" + C.contact.channels.phones[1], dir: "ltr", lang: "en", text: C.contact.channels.phones[1] })]),
          el("li", null, [
            el("a", { href: C.contact.channels.linkedin, dir: "ltr", lang: "en", text: "LinkedIn", target: "_blank", rel: "noopener" }),
          ]),
        ]),
      ]),
      el("div", { className: "rd-contact__form", "data-rd-reveal": true }, [buildForm(C)])
    );
  }

  // Patch buildForm class names if still sh- — render was rewritten to rd-
  window.SohailaRedesignMount = {
    mountAll(root, mode) {
      const C = window.SohailaContent;
      const map = { editorial: "editorial", kinetic: "kinetic", luxury: "luxury" };
      const m = map[mode] || mode;
      mountDevBanner(root, C);
      mountHeader(root, C);
      if (m === "kinetic") mountHeroB(root, C);
      else if (m === "luxury") mountHeroC(root, C);
      else mountHeroA(root, C);
      mountCredibility(root, C, m);
      mountTrusted(root, C, m);
      mountAbout(root, C, m);
      mountExpertise(root, C, m);
      mountImpact(root, C);
      mountMarkets(root, C);
      mountCredentials(root, C);
      mountServices(root, C, m);
      mountContact(root, C);
      const logo = root.querySelector("[data-brand-logo]");
      if (logo) logo.src = C.brand.logoDark;
    },
  };
})();
