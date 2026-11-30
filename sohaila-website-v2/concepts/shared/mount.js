/* Mount shared homepage content into concept shells */
(function () {
  const { el, logoItems, serviceCard, buildForm } = window.SohailaRender;

  function mountHeader(root, C) {
    const navs = root.querySelectorAll("[data-mount='nav']");
    if (!navs.length) return;
    navs.forEach((nav) => {
      nav.innerHTML = "";
      C.nav.forEach((item) => {
        const a = el("a", {
          href: item.href,
          text: item.labelEn,
          "aria-current": item.id === "home" ? "page" : null,
          className: item.available ? "" : "is-disabled",
          "data-unavailable-note": item.available
            ? null
            : window.SohailaContent.i18n.en.pageUnavailable + (item.note ? " — " + item.note : ""),
          title: item.available ? null : item.note,
        });
        nav.appendChild(a);
      });
    });
  }

  function $(root, sel) { return root.querySelector(sel); }

  function mountHero(root, C, layout) {
    const host = $(root, "[data-mount='hero']");
    if (!host) return;
    const counters = C.hero.counters.map((c) => {
      const isSince = c.id === "home.hero.counter.since";
      const valueAttrs = {
        className: "sh-stat__value",
        "data-count": String(c.value),
        "data-suffix": c.suffix || "",
        text: isSince ? String(c.value) : "0" + (c.suffix || ""),
        "aria-label": isSince ? "Working Since 2014" : undefined,
      };
      // Working Since: caption first, year once as the metric value (not duplicated in label)
      return el("div", { className: "sh-stat", "data-content-id": c.id, "data-reveal": true }, [
        isSince ? el("p", { className: "sh-stat__label", text: c.labelEn }) : null,
        el("p", valueAttrs),
        isSince ? null : el("p", { className: "sh-stat__label", text: c.labelEn }),
      ]);
    });

    const media = el("div", { className: "sh-hero__media" }, [
      el("img", {
        src: C.brand.heroPhoto,
        alt: "Sohaila Halim portrait",
        width: "640",
        height: "600",
        fetchpriority: "high",
      }),
    ]);

    const copy = el("div", { className: "sh-hero__copy" }, [
      el("p", { className: "sh-eyebrow", text: "Personal Branding" }),
      el("h1", { className: "sh-display sh-hero__name", "data-content-id": "home.hero.name", text: C.hero.name }),
      el("p", { className: "sh-hero__role", "data-i18n-match": "roleEn", text: C.hero.roleEn }),
      el("p", { className: "sh-hero__tag", "data-i18n-match": "taglineEn", text: C.hero.taglineEn }),
      el("p", { className: "sh-hero__support", text: C.hero.supportEn }),
      el("p", { className: "sh-ar-pending", "data-ar-pending": true, "data-ui": "translationFallback", hidden: true, text: "Arabic translation pending approval" }),
      el("div", { className: "sh-btn-row" }, [
        el("a", { className: "sh-btn sh-btn--primary", href: "#home-work-with-me", text: C.hero.ctaPrimary.labelEn }),
        el("a", {
          className: "sh-btn sh-btn--ghost",
          href: "#",
          text: C.hero.ctaSecondary.labelEn,
          "data-unavailable-note": C.hero.ctaSecondary.note,
        }),
      ]),
    ]);

    const stats = el("div", { className: "sh-hero__stats" }, counters);

    if (layout === "editorial") {
      host.append(copy, media, stats);
    } else if (layout === "creative") {
      host.append(
        el("div", { className: "sh-hero__graphic" }, [
          el("div", { className: "sh-hero__plane" }, [media]),
          el("img", { className: "sh-hero__mark", src: C.brand.logoDark, alt: "", "aria-hidden": "true" }),
        ]),
        copy,
        stats
      );
    } else {
      // executive modular
      host.append(
        el("div", { className: "sh-hero__module sh-hero__module--copy" }, [copy]),
        el("div", { className: "sh-hero__module sh-hero__module--media" }, [media]),
        el("div", { className: "sh-hero__module sh-hero__module--stats" }, [stats])
      );
    }
  }

  function mountCredibility(root, C, layout) {
    const host = $(root, "[data-mount='credibility']");
    if (!host) return;
    const list = el("div", { className: layout === "creative" ? "sh-industries sh-industries--geo" : layout === "executive" ? "sh-industries sh-industries--rail" : "sh-industries sh-industries--index" });
    const detail = el("div", { className: "sh-industries__detail" });
    C.credibility.industries.forEach((ind, i) => {
      const btn = el("button", {
        type: "button",
        className: "sh-industry",
        "data-industry": ind.id,
        "aria-expanded": "false",
        "aria-controls": "panel-" + ind.id,
        "data-reveal": true,
        style: "--i:" + i,
      }, [
        el("span", { className: "sh-industry__name", text: ind.nameEn }),
      ]);
      const panel = el("div", {
        className: "sh-industry-panel",
        id: "panel-" + ind.id,
        "data-industry-panel": ind.id,
        hidden: true,
        role: "region",
      }, [
        el("h3", { text: ind.nameEn }),
        el("ul", null, (ind.subEn || []).map((s) => el("li", { text: s }))),
        el("p", { className: "sh-note", text: "Client examples shown only when verified category mapping exists." }),
      ]);
      list.appendChild(btn);
      detail.appendChild(panel);
    });
    host.append(
      el("header", { className: "sh-sec-head", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", text: "Credibility Metrics" }),
        el("h2", { className: "sh-display", text: "Industry Experience Across Growth Markets" }),
      ]),
      el("div", { className: "sh-industries-wrap" }, [list, detail])
    );
  }

  function mountTrusted(root, C) {
    const host = $(root, "[data-mount='trusted']");
    if (!host) return;
    const cats = ["all", ...C.trustedBy.categoriesEn];
    const tabs = el("div", { className: "sh-trusted__tabs", role: "tablist" },
      cats.map((c, i) =>
        el("button", {
          type: "button",
          role: "tab",
          className: "sh-chip",
          "data-trusted-cat": c === "all" ? "all" : c,
          "aria-selected": i === 0 ? "true" : "false",
          text: c === "all" ? "All Mapped" : c,
        })
      )
    );
    const mapped = logoItems(C.trustedBy.clients, "all");
    // duplicate for marquee seam
    const track = el("div", { className: "sh-logo-track", "data-logo-track": true }, [...mapped, ...mapped.map((n) => n.cloneNode(true))]);
    host.append(
      el("header", { className: "sh-sec-head", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", text: "Trusted By" }),
        el("h2", { className: "sh-display", text: "Selected Clients & Partners" }),
      ]),
      tabs,
      el("div", { className: "sh-trusted__viewport" }, [track]),
      el("div", { className: "sh-btn-row" }, [
        el("button", { type: "button", className: "sh-chip", "data-logo-pause": true, "data-ui": "pauseWall", text: "Pause" }),
      ]),
      el("p", { className: "sh-note", text: "Logos pending classification (government/startups) are hidden until approved category mapping." })
    );
  }

  function mountAbout(root, C) {
    const host = $(root, "[data-mount='about']");
    if (!host) return;
    host.append(
      el("div", { className: "sh-about__media", "data-reveal": true }, [
        el("img", { src: C.brand.aboutPhoto, alt: "Sohaila Halim", width: "900", height: "1155", loading: "lazy" }),
      ]),
      el("div", { className: "sh-about__copy", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", "data-content-id": "home.about-me.eyebrow", text: C.about.eyebrow }),
        el("h2", { className: "sh-display", "data-content-id": "home.about-me.headline", text: C.about.headline }),
        el("p", { "data-content-id": "home.about-me.p1", text: C.about.p1 }),
        el("p", { "data-content-id": "home.about-me.p2", text: C.about.p2 }),
        el("p", { className: "sh-ar-pending", "data-ar-pending": true, "data-ui": "translationFallback", hidden: true }),
      ])
    );
  }

  function mountExpertise(root, C, layout) {
    const host = $(root, "[data-mount='expertise']");
    if (!host) return;
    const cards = C.expertise.cards.map((card, i) =>
      el("article", {
        className: "sh-exp" + (layout === "executive" && i < 2 ? " sh-exp--wide" : ""),
        "data-content-id": card.id,
        "data-reveal": true,
        style: "--i:" + i,
      }, [
        el("img", { src: C.brand.expertiseIcons[card.id], alt: "", width: "96", height: "96", loading: "lazy" }),
        el("h3", { text: card.titleEn }),
        el("p", { text: card.descEn }),
      ])
    );
    host.append(
      el("header", { className: "sh-sec-head", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", text: C.expertise.eyebrow }),
        el("h2", { className: "sh-display", text: C.expertise.headline }),
      ]),
      el("div", { className: "sh-exp-grid sh-exp-grid--" + layout }, cards)
    );
  }

  function mountImpact(root, C) {
    const host = $(root, "[data-mount='impact']");
    if (!host) return;
    host.append(
      el("div", { className: "sh-impact__inner", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", text: C.impact.eyebrow }),
        el("h2", { className: "sh-display", text: C.impact.headline }),
        el("p", { className: "sh-impact__body", text: C.impact.body }),
        el("p", {
          className: "sh-note",
          text: "Additional statistical figures from SOW imagery remain pending confirmation and are not displayed as verified results.",
        }),
      ])
    );
  }

  function mountMarkets(root, C) {
    const host = $(root, "[data-mount='markets']");
    if (!host) return;
    const markets = (C.markets.candidateMarkets || []).map((m) => el("li", { text: m }));
    host.append(
      el("div", { className: "sh-markets__copy", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", text: C.markets.eyebrow }),
        el("h2", { className: "sh-display", text: C.markets.headline }),
        el("p", { text: C.markets.body }),
        el("h3", { text: C.markets.marketsTitle }),
        el("ul", { className: "sh-markets__list" }, markets),
        el("p", { className: "sh-note", text: "Market list status: " + C.markets.marketsStatus }),
      ]),
      el("div", { className: "sh-markets__map", "data-reveal": true }, [
        el("img", { src: C.brand.map, alt: "Geographic markets map", loading: "lazy" }),
      ])
    );
  }

  function mountCredentials(root, C) {
    const host = $(root, "[data-mount='credentials']");
    if (!host) return;
    const quals = (C.credentials.qualifications || []).map((q) => el("li", { text: q }));
    host.append(
      el("div", { className: "sh-cred__copy", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", text: C.credentials.contentEn.eyebrow }),
        el("h2", { className: "sh-display", text: C.credentials.contentEn.headline }),
        el("p", { text: "Google Certified — " + C.credentials.google }),
        el("p", { text: "Meta (Facebook) Certified — " + C.credentials.meta.join(" · ") }),
        el("h3", { text: "Professional Qualifications" }),
        el("ul", null, quals),
        el("h3", { text: "Professional Experience" }),
        el("p", { text: C.credentials.experience.titleEn }),
        el("p", { text: C.credentials.experience.textEn }),
      ]),
      el("div", { className: "sh-cred__art", "data-reveal": true }, [
        el("img", { src: C.brand.credentialsCollage, alt: "Professional credentials collage", loading: "lazy" }),
      ])
    );
  }

  function mountServices(root, C, layout) {
    const host = $(root, "[data-mount='services']");
    if (!host) return;
    const partnership = C.workWithMe.services.filter((s) => s.group === "strategic-partnership");
    const specialized = C.workWithMe.services.filter((s) => s.group === "specialized");
    const variant = layout === "editorial" ? "open" : "accordion";
    host.append(
      el("header", { className: "sh-sec-head", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", text: C.workWithMe.intro.eyebrow }),
        el("h2", { className: "sh-display", text: C.workWithMe.intro.headline }),
        el("p", { text: C.workWithMe.intro.intro }),
      ]),
      el("h3", { className: "sh-subhead", text: "Strategic Partnership Services" }),
      el("div", { className: "sh-services sh-services--" + layout }, partnership.map((s) => serviceCard(s, layout === "creative" ? "accordion" : "open"))),
      el("h3", { className: "sh-subhead", text: C.workWithMe.specializedIntro.eyebrow }),
      el("p", { text: C.workWithMe.specializedIntro.headline }),
      el("p", { text: C.workWithMe.specializedIntro.body }),
      el("div", { className: "sh-services sh-services--" + layout }, specialized.map((s) => serviceCard(s, layout === "executive" ? "open" : variant)))
    );
  }

  function mountContact(root, C) {
    const host = $(root, "[data-mount='contact']");
    if (!host) return;
    host.append(
      el("div", { className: "sh-contact__intro", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", text: C.contact.eyebrow }),
        el("h2", { className: "sh-display", text: C.contact.headline }),
        el("p", { text: C.contact.body }),
        el("ul", { className: "sh-channels" }, [
          el("li", null, [el("a", { href: "mailto:" + C.contact.channels.email, text: C.contact.channels.email })]),
          el("li", null, [el("a", { href: "tel:" + C.contact.channels.phones[0], text: C.contact.channels.phones[0] })]),
          el("li", null, [el("a", { href: "tel:" + C.contact.channels.phones[1], text: C.contact.channels.phones[1] })]),
          el("li", null, [el("a", { href: C.contact.channels.linkedin, text: "LinkedIn", target: "_blank", rel: "noopener" })]),
        ]),
      ]),
      el("div", { className: "sh-contact__form", "data-reveal": true }, [buildForm(C)])
    );
  }

  window.SohailaMount = {
    mountAll(root, layout) {
      const C = window.SohailaContent;
      mountHeader(root, C);
      mountHero(root, C, layout);
      mountCredibility(root, C, layout);
      mountTrusted(root, C);
      mountAbout(root, C);
      mountExpertise(root, C, layout);
      mountImpact(root, C);
      mountMarkets(root, C);
      mountCredentials(root, C);
      mountServices(root, C, layout);
      mountContact(root, C);
      const logo = root.querySelector("[data-brand-logo]");
      if (logo) logo.src = C.brand.logoDark;
    },
  };
})();
