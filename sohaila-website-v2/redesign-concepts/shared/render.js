/* Shared DOM render helpers for concept scripts — Phase 03.2 redesign */
(function () {
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v == null || v === false) return;
        if (k === "className") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "html") node.innerHTML = v;
        else if (k === "lang") node.lang = v;
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    (children || []).forEach((c) => {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function ltr(text, className) {
    return el("span", { className: className || "rd-ltr", dir: "ltr", lang: "en", text: text });
  }

  function logoItems(clients, categoryFilter) {
    return clients
      .filter((c) => {
        if (c.classificationStatus === "pending-classification") return false;
        if (!categoryFilter || categoryFilter === "all") return c.classificationStatus === "mapped";
        return c.trustedByCategory === categoryFilter;
      })
      .map((c) =>
        el(
          "div",
          {
            className: "rd-logo-item",
            "data-logo-item": true,
            "data-cat": c.trustedByCategory || "",
          },
          [
            el("div", { className: "rd-logo-tile" }, [
              el("img", { src: c.src, alt: c.name, loading: "lazy", width: "120", height: "80" }),
            ]),
          ]
        )
      );
  }

  function serviceCard(svc, variant) {
    const includesLabel = svc.includesLabelEn || (svc.group === "specialized" ? "Service Includes" : "What's Included");
    const includes = (svc.includesEn || []).map((x) => el("li", { text: x }));
    const body = el(
      "div",
      {
        className: "rd-service__body",
        "data-service-panel": svc.id,
        id: "panel-" + svc.id,
        hidden: variant === "accordion" ? true : null,
      },
      [
        el("p", { className: "rd-service__desc", "data-content-id": svc.id + ".desc", text: svc.descEn }),
        svc.includesEn
          ? el("div", { className: "rd-service__inc", "data-content-id": svc.id + ".includes" }, [
              el("h4", { text: includesLabel }),
              el("ul", null, includes),
            ])
          : null,
        svc.outcomeEn
          ? el("p", { className: "rd-service__out", "data-content-id": svc.id + ".outcome" }, [
              el("strong", { text: "Expected Outcome" }),
              document.createTextNode(" "),
              document.createTextNode(svc.outcomeEn),
            ])
          : null,
      ]
    );

    const toggle =
      variant === "accordion"
        ? el("button", {
            type: "button",
            className: "rd-service__more",
            "data-service-toggle": svc.id,
            "aria-expanded": "false",
            "aria-controls": "panel-" + svc.id,
            "data-ui": "details",
            text: "Details",
          })
        : null;

    return el(
      "article",
      {
        className: "rd-service",
        "data-content-id": svc.id,
        "data-reveal": true,
      },
      [
        el("p", { className: "rd-service__label", "data-content-id": svc.id + ".label", text: svc.labelEn }),
        el("h3", { className: "rd-service__title", "data-content-id": svc.id + ".title", text: svc.titleEn }),
        el("p", { className: "rd-service__price", "data-content-id": svc.id + ".price" }, [ltr(svc.price)]),
        variant === "accordion" ? null : body,
        toggle,
        variant === "accordion" ? body : null,
        el("button", {
          type: "button",
          className: "rd-btn rd-btn--primary",
          "data-service-id": svc.id,
          "data-ui": "requestService",
          text: "Request This Service",
        }),
      ]
    );
  }

  function buildForm(C) {
    const f = C.form;
    const ui = C.i18n.en;
    const biz = f.groups[1].fields;
    const inq = f.groups[2].fields;
    const typeOpts = biz[1].optionsEn.map((o) => el("option", { value: o, text: o, lang: "en" }));
    const roleOpts = biz[2].optionsEn.map((o) => el("option", { value: o, text: o, lang: "en" }));
    const svcOpts = [
      el("option", { value: "", text: ui.selectService }),
      ...inq[0].optionsEn.map((o) => el("option", { value: o, text: o, lang: "en" })),
    ];

    const req = (label) =>
      el("span", null, [
        document.createTextNode(label + " "),
        el("abbr", { title: ui.required, text: "*" }),
      ]);

    return el(
      "form",
      {
        className: "rd-form",
        "data-inquiry-form": true,
        novalidate: true,
      },
      [
        el("fieldset", { className: "rd-form__intro" }, [
          el("legend", { className: "rd-eyebrow", "data-content-id": "form.intro.eyebrow", text: f.introduction.eyebrowEn }),
          el("h3", { "data-content-id": "form.intro.headline", text: f.introduction.headlineEn }),
          el("p", { "data-content-id": "form.intro.desc", text: f.introduction.descriptionEn }),
        ]),
        el("fieldset", { className: "rd-form__type" }, [
          el("legend", { "data-content-id": "form.inquiryType.question", text: f.inquiryType.questionEn }),
          el("div", { className: "rd-form__type-grid" }, [
            el("label", { className: "rd-choice" }, [
              el("input", { type: "radio", name: "inquiryType", value: "request-service", required: true }),
              el("span", { className: "rd-choice__title", text: f.inquiryType.options[0].labelEn }),
              el("span", { className: "rd-choice__desc", text: f.inquiryType.options[0].descriptionEn }),
            ]),
            el("label", { className: "rd-choice" }, [
              el("input", { type: "radio", name: "inquiryType", value: "book-call" }),
              el("span", { className: "rd-choice__title", text: f.inquiryType.options[1].labelEn }),
              el("span", { className: "rd-choice__desc", text: f.inquiryType.options[1].descriptionEn }),
            ]),
          ]),
        ]),
        el("fieldset", null, [
          el("legend", { text: "Contact Information — 01" }),
          el("div", { className: "rd-form__grid" }, [
            field("fullName", "Full Name", "text", true, "Your full name", req),
            field("businessEmail", "Business Email", "email", true, "name@company.com", req),
            field("phoneWhatsapp", "Phone / WhatsApp", "tel", true, "+20...", req),
            field("country", "Country", "text", true, "Country", req),
          ]),
        ]),
        el("fieldset", null, [
          el("legend", { text: "Business Information — 02" }),
          el("div", { className: "rd-form__grid" }, [
            field("company", "Company / Brand / Project Name", "text", true, "Business or project name", req),
            el("label", { className: "rd-field" }, [
              req("Business Type / Industry"),
              el("select", { name: "businessType", required: true, lang: "en", dir: "ltr" }, [
                el("option", { value: "", text: ui.select }),
                ...typeOpts,
              ]),
            ]),
            el("label", { className: "rd-field" }, [
              req("Your Role in the Business"),
              el("select", { name: "role", required: true, lang: "en", dir: "ltr" }, [
                el("option", { value: "", text: ui.select }),
                ...roleOpts,
              ]),
            ]),
          ]),
        ]),
        el("fieldset", null, [
          el("legend", { text: "Your Inquiry — 03" }),
          el("label", { className: "rd-field" }, [
            req("Service You're Interested In"),
            el("select", { name: "serviceInterest", required: true, lang: "en", dir: "ltr" }, svcOpts),
          ]),
          el("label", { className: "rd-field" }, [
            el("span", { text: "Tell Me About Your Project & Goals" }),
            el("textarea", {
              name: "projectGoals",
              rows: "5",
              placeholder: inq[1].placeholderEn,
            }),
          ]),
        ]),
        el("button", {
          type: "submit",
          className: "rd-btn rd-btn--primary rd-btn--block",
          "data-content-id": "form.submit",
          text: f.submit.labelEn,
        }),
        el("p", {
          className: "rd-form__privacy",
          "data-content-id": "form.privacy",
          text: f.privacyNotice.textEn,
        }),
      ]
    );
  }

  function field(name, label, type, required, placeholder, reqFn) {
    return el("label", { className: "rd-field" }, [
      required ? reqFn(label) : el("span", { text: label }),
      el("input", {
        name,
        type,
        required: !!required,
        placeholder: placeholder || "",
        dir: type === "email" || type === "tel" ? "ltr" : null,
        lang: type === "email" || type === "tel" ? "en" : null,
        autocomplete: name === "businessEmail" ? "email" : name === "fullName" ? "name" : "on",
      }),
    ]);
  }

  window.SohailaRedesignRender = { el, ltr, logoItems, serviceCard, buildForm };
})();
