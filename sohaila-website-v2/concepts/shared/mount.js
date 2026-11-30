/* Mount homepage content into concept shells — Phase 03.1 */
(function () {
  const { el, ltr, logoItems, serviceCard, buildForm } = window.SohailaRender;

  function $(root, sel) {
    return root.querySelector(sel);
  }

  function mountDevBanner(root, C) {
    if ($(root, "[data-dev-banner]")) return;
    const banner = el("div", {
      className: "sh-dev-banner",
      "data-dev-banner": true,
      "data-ar-pending": true,
      hidden: true,
      role: "status",
    }, [el("p", { "data-ui": "devBanner", text: C.i18n.en.devBanner })]);
    root.insertBefore(banner, root.firstChild.nextSibling);
  }

  function mountHeader(root, C) {
    const navs = root.querySelectorAll("[data-mount='nav']");
    navs.forEach((nav) => {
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
              className: "sh-nav__unavailable",
              "data-unavailable": true,
              "data-unavailable-note": C.i18n.en.pageUnavailable,
              text: item.labelEn,
            })
          );
        }
      });
    });
  }

  function mountHero(root, C, layout) {
    const host = $(root, "[data-mount='hero']");
    if (!host) return;
    host.innerHTML = "";
    const counters = C.hero.counters.map((c) => {
      const isSince = c.id === "home.hero.counter.since";
      const valueAttrs = {
        className: "sh-stat__value",
        "data-count": String(c.value),
        "data-suffix": c.suffix || "",
        "data-animate": c.animate === false ? "false" : "true",
        text: isSince ? String(c.value) : "0" + (c.suffix || ""),
        "aria-label": isSince ? "Working Since 2014" : undefined,
      };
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
      el("h1", { className: "sh-display sh-hero__name", "data-content-id": "home.hero.name", text: C.hero.name }),
      el("p", { className: "sh-hero__role", "data-i18n-match": "roleEn", "data-content-id": "home.hero.role", text: C.hero.roleEn }),
      el("p", { className: "sh-hero__tag", "data-i18n-match": "taglineEn", "data-content-id": "home.hero.tagline", text: C.hero.taglineEn }),
      el("p", { className: "sh-hero__support", "data-content-id": "home.hero.support", text: C.hero.supportEn }),
      el("div", { className: "sh-btn-row" }, [
        el("a", { className: "sh-btn sh-btn--primary", href: "#home-work-with-me", "data-content-id": "home.hero.cta.work-with-me", text: C.hero.ctaPrimary.labelEn }),
        el("button", {
          type: "button",
          className: "sh-btn sh-btn--ghost",
          "data-unavailable": true,
          "data-unavailable-note": C.hero.ctaSecondary.note || C.i18n.en.pageUnavailable,
          "data-content-id": "home.hero.cta.explore-work",
          text: C.hero.ctaSecondary.labelEn,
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
          el("img", {
            className: "sh-hero__mark",
            src: C.brand.logoDark,
            alt: "",
            "aria-hidden": "true",
          }),
        ]),
        copy,
        stats
      );
    } else {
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
    host.innerHTML = "";
    const list = el(
      "div",
      {
        className:
          layout === "creative"
            ? "sh-industries sh-industries--geo"
            : layout === "executive"
            ? "sh-industries sh-industries--rail"
            : "sh-industries sh-industries--index",
        role: "tablist",
        "aria-label": "Industry categories",
      }
    );
    const detail = el("div", { className: "sh-industries__detail" });

    C.credibility.industries.forEach((ind, i) => {
      const btn = el(
        "button",
        {
          type: "button",
          className: "sh-industry",
          role: "tab",
          "data-industry": ind.id,
          "aria-expanded": "false",
          "aria-controls": "panel-" + ind.id,
          id: "tab-" + ind.id,
          "data-reveal": true,
          style: "--i:" + i,
        },
        [el("span", { className: "sh-industry__name", text: ind.nameEn })]
      );

      const clients =
        ind.clientExamples && ind.clientExamples.length
          ? el("div", { className: "sh-industry__clients" }, [
              el(
                "div",
                { className: "sh-industry__client-row" },
                ind.clientExamples.map((c) =>
                  el("div", { className: "sh-logo-tile sh-logo-tile--sm" }, [
                    el("img", { src: c.src, alt: c.name, loading: "lazy", width: "96", height: "64" }),
                  ])
                )
              ),
            ])
          : null;

      const panel = el(
        "div",
        {
          className: "sh-industry-panel",
          id: "panel-" + ind.id,
          "data-industry-panel": ind.id,
          role: "tabpanel",
          "aria-labelledby": "tab-" + ind.id,
          hidden: true,
        },
        [
          el("h3", { text: ind.nameEn }),
          el(
            "ul",
            null,
            (ind.subEn || []).map((s) => el("li", { text: s }))
          ),
          clients,
        ]
      );
      list.appendChild(btn);
      detail.appendChild(panel);
    });

    // No invented section headline — structure from SOW Section 02
    host.append(el("div", { className: "sh-industries-wrap" }, [list, detail]));
  }

  function mountTrusted(root, C, layout) {
    const host = $(root, "[data-mount='trusted']");
    if (!host) return;
    host.innerHTML = "";
    const cats = ["all", ...C.trustedBy.categoriesEn];
    const tabs = el(
      "div",
      { className: "sh-trusted__tabs", role: "tablist", "aria-label": "Client categories" },
      cats.map((c, i) =>
        el("button", {
          type: "button",
          role: "tab",
          className: "sh-chip",
          "data-trusted-cat": c === "all" ? "all" : c,
          "aria-selected": i === 0 ? "true" : "false",
          text: c === "all" ? "All" : c,
        })
      )
    );

    const mapped = logoItems(C.trustedBy.clients, "all");
    let wall;
    if (layout === "editorial") {
      wall = el("div", { className: "sh-trusted__editorial", "data-logo-wall": "editorial" }, [
        el("div", { className: "sh-logo-rows", "data-logo-track": true }, mapped),
      ]);
    } else if (layout === "creative") {
      const seam = mapped.map((n) => {
        const clone = n.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("img").forEach((img) => img.setAttribute("alt", ""));
        return clone;
      });
      wall = el("div", { className: "sh-trusted__creative", "data-logo-wall": "creative" }, [
        el("div", { className: "sh-logo-track sh-logo-track--layered", "data-logo-track": true }, [...mapped, ...seam]),
      ]);
    } else {
      wall = el("div", { className: "sh-trusted__modular", "data-logo-wall": "executive" }, [
        el("div", { className: "sh-logo-modules", "data-logo-track": true }, mapped),
      ]);
    }

    const controls =
      layout === "creative"
        ? el("div", { className: "sh-btn-row" }, [
            el("button", {
              type: "button",
              className: "sh-chip",
              "data-logo-pause": true,
              "data-ui": "pauseWall",
              "aria-pressed": "false",
              text: "Pause",
            }),
          ])
        : null;

    host.append(
      el("header", { className: "sh-sec-head", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", text: "Trusted By" }),
        el("h2", { className: "sh-display", text: "Selected Clients & Partners" }),
      ]),
      tabs,
      wall,
      controls
    );
  }

  function mountAbout(root, C) {
    const host = $(root, "[data-mount='about']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "sh-about__media", "data-reveal": true }, [
        el("img", { src: C.brand.aboutPhoto, alt: "Sohaila Halim", width: "900", height: "1155", loading: "lazy" }),
      ]),
      el("div", { className: "sh-about__copy", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", "data-content-id": "home.about-me.eyebrow", text: C.about.eyebrow }),
        el("h2", { className: "sh-display", "data-content-id": "home.about-me.headline", text: C.about.headline }),
        el("p", { "data-content-id": "home.about-me.p1", text: C.about.p1 }),
        el("p", { "data-content-id": "home.about-me.p2", text: C.about.p2 }),
      ])
    );
  }

  function mountExpertise(root, C, layout) {
    const host = $(root, "[data-mount='expertise']");
    if (!host) return;
    host.innerHTML = "";
    const cards = C.expertise.cards.map((card, i) =>
      el(
        "article",
        {
          className: "sh-exp" + (layout === "executive" && i < 2 ? " sh-exp--wide" : ""),
          "data-content-id": card.id,
          "data-reveal": true,
          style: "--i:" + i,
        },
        [
          el("img", { src: C.brand.expertiseIcons[card.id], alt: "", width: "96", height: "96", loading: "lazy" }),
          el("h3", { text: card.titleEn }),
          el("p", { text: card.descEn }),
        ]
      )
    );
    host.append(
      el("header", { className: "sh-sec-head", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", "data-content-id": "home.strategic-expertise.eyebrow", text: C.expertise.eyebrow }),
        el("h2", { className: "sh-display", "data-content-id": "home.strategic-expertise.headline", text: C.expertise.headline }),
      ]),
      el("div", { className: "sh-exp-grid sh-exp-grid--" + layout }, cards)
    );
  }

  function mountImpact(root, C) {
    const host = $(root, "[data-mount='impact']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "sh-impact__inner", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", "data-content-id": "home.business-impact.eyebrow", text: C.impact.eyebrow }),
        el("h2", { className: "sh-display", "data-content-id": "home.business-impact.headline", text: C.impact.headline }),
        el("p", { className: "sh-impact__body", "data-content-id": "home.business-impact.body", text: C.impact.body }),
      ])
    );
  }

  function mountMarkets(root, C) {
    const host = $(root, "[data-mount='markets']");
    if (!host) return;
    host.innerHTML = "";
    const markets = (C.markets.candidateMarkets || []).map((m) => el("li", { text: m }));
    host.append(
      el("div", { className: "sh-markets__copy", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", "data-content-id": "home.industries-markets.eyebrow", text: C.markets.eyebrow }),
        el("h2", { className: "sh-display", "data-content-id": "home.industries-markets.headline", text: C.markets.headline }),
        el("p", { "data-content-id": "home.industries-markets.body", text: C.markets.body }),
        el("h3", { "data-content-id": "home.industries-markets.marketsTitle", text: C.markets.marketsTitle }),
        el("ul", { className: "sh-markets__list" }, markets),
      ]),
      el("div", { className: "sh-markets__map", "data-reveal": true }, [
        el("img", { src: C.brand.map, alt: "Geographic markets map", loading: "lazy" }),
      ])
    );
  }

  function mountCredentials(root, C) {
    const host = $(root, "[data-mount='credentials']");
    if (!host) return;
    host.innerHTML = "";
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
    host.innerHTML = "";
    const partnership = C.workWithMe.services.filter((s) => s.group === "strategic-partnership");
    const specialized = C.workWithMe.services.filter((s) => s.group === "specialized");
    const variant = layout === "editorial" ? "open" : "accordion";
    host.append(
      el("header", { className: "sh-sec-head", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", "data-content-id": "home.work-with-me.eyebrow", text: C.workWithMe.intro.eyebrow }),
        el("h2", { className: "sh-display", "data-content-id": "home.work-with-me.headline", text: C.workWithMe.intro.headline }),
        el("h3", { className: "sh-explore", "data-content-id": "home.work-with-me.explore", text: C.workWithMe.intro.explore }),
        el("p", { "data-content-id": "home.work-with-me.intro", text: C.workWithMe.intro.intro }),
      ]),
      el("h3", { className: "sh-subhead", "data-content-id": "home.work-with-me.partnershipHeading", text: C.workWithMe.partnershipHeadingEn }),
      el(
        "div",
        { className: "sh-services sh-services--" + layout },
        partnership.map((s) => serviceCard(s, layout === "creative" ? "accordion" : "open"))
      ),
      el("h3", { className: "sh-subhead", "data-content-id": "home.work-with-me.specialized.eyebrow", text: C.workWithMe.specializedIntro.eyebrow }),
      el("p", { className: "sh-special-head", "data-content-id": "home.work-with-me.specialized.headline", text: C.workWithMe.specializedIntro.headline }),
      el("p", { "data-content-id": "home.work-with-me.specialized.body", text: C.workWithMe.specializedIntro.body }),
      el(
        "div",
        { className: "sh-services sh-services--" + layout },
        specialized.map((s) => serviceCard(s, layout === "executive" ? "open" : variant))
      )
    );
  }

  function mountContact(root, C) {
    const host = $(root, "[data-mount='contact']");
    if (!host) return;
    host.innerHTML = "";
    host.append(
      el("div", { className: "sh-contact__intro", "data-reveal": true }, [
        el("p", { className: "sh-eyebrow", "data-content-id": "home.contact.eyebrow", text: C.contact.eyebrow }),
        el("h2", { className: "sh-display", "data-content-id": "home.contact.headline", text: C.contact.headline }),
        el("p", { "data-content-id": "home.contact.body", text: C.contact.body }),
        el("ul", { className: "sh-channels" }, [
          el("li", null, [el("a", { href: "mailto:" + C.contact.channels.email, dir: "ltr", lang: "en", text: C.contact.channels.email })]),
          el("li", null, [el("a", { href: "tel:" + C.contact.channels.phones[0], dir: "ltr", lang: "en", text: C.contact.channels.phones[0] })]),
          el("li", null, [el("a", { href: "tel:" + C.contact.channels.phones[1], dir: "ltr", lang: "en", text: C.contact.channels.phones[1] })]),
          el("li", null, [el("a", { href: C.contact.channels.linkedin, dir: "ltr", lang: "en", text: "LinkedIn", target: "_blank", rel: "noopener" })]),
        ]),
      ]),
      el("div", { className: "sh-contact__form", "data-reveal": true }, [buildForm(C)])
    );
  }

  window.SohailaMount = {
    mountAll(root, layout) {
      const C = window.SohailaContent;
      mountDevBanner(root, C);
      mountHeader(root, C);
      mountHero(root, C, layout);
      mountCredibility(root, C, layout);
      mountTrusted(root, C, layout);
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
