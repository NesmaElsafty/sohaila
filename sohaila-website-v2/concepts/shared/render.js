/* Shared DOM render helpers for concept scripts */
(function () {
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v == null || v === false) return;
        if (k === "className") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "html") node.innerHTML = v;
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    (children || []).forEach((c) => {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function logoItems(clients, categoryFilter) {
    return clients
      .filter((c) => {
        if (c.classificationStatus === "pending-classification") return categoryFilter === "pending";
        if (!categoryFilter || categoryFilter === "all") return c.classificationStatus === "mapped";
        return c.trustedByCategory === categoryFilter;
      })
      .map((c) =>
        el("div", {
          className: "sh-logo-item",
          "data-logo-item": true,
          "data-cat": c.trustedByCategory || "",
          "data-pending": c.classificationStatus === "pending-classification" ? "true" : "false",
          hidden: c.classificationStatus === "pending-classification" ? true : null,
        }, [
          el("div", { className: "sh-logo-tile" }, [
            el("img", { src: c.src, alt: c.name, loading: "lazy", width: "120", height: "80" }),
          ]),
        ])
      );
  }

  function serviceCard(svc, variant) {
    const includes = (svc.includesEn || []).map((x) => el("li", { text: x }));
    const body = el("div", {
      className: "sh-service__body",
      "data-service-panel": svc.id,
      id: "panel-" + svc.id,
      hidden: variant === "accordion" ? true : null,
    }, [
      el("p", { className: "sh-service__desc", text: svc.descEn }),
      svc.includesEn
        ? el("div", { className: "sh-service__inc" }, [
            el("h4", { text: "What's Included" }),
            el("ul", null, includes),
          ])
        : null,
      svc.outcomeEn
        ? el("p", { className: "sh-service__out" }, [
            el("strong", { text: "Expected Outcome" }),
            document.createTextNode(" " + svc.outcomeEn),
          ])
        : null,
    ]);

    const toggle =
      variant === "accordion"
        ? el("button", {
            type: "button",
            className: "sh-service__more",
            "data-service-toggle": svc.id,
            "aria-expanded": "false",
            "aria-controls": "panel-" + svc.id,
            text: "Details",
          })
        : null;

    return el("article", {
      className: "sh-service",
      "data-content-id": svc.id,
      "data-reveal": true,
    }, [
      el("p", { className: "sh-service__label", text: svc.labelEn }),
      el("h3", { className: "sh-service__title", text: svc.titleEn }),
      el("p", { className: "sh-service__price", text: svc.price }),
      variant === "accordion" ? null : body,
      toggle,
      variant === "accordion" ? body : null,
      el("button", {
        type: "button",
        className: "sh-btn sh-btn--primary",
        "data-service-id": svc.id,
        text: "Request This Service",
      }),
    ]);
  }

  function buildForm(C) {
    const f = C.form;
    const biz = f.groups[1].fields;
    const inq = f.groups[2].fields;
    const typeOpts = biz[1].optionsEn.map((o) => el("option", { value: o, text: o }));
    const roleOpts = biz[2].optionsEn.map((o) => el("option", { value: o, text: o }));
    const svcOpts = [
      el("option", { value: "", text: "Select a service" }),
      ...inq[0].optionsEn.map((o) => el("option", { value: o, text: o })),
    ];

    return el("form", {
      className: "sh-form",
      "data-inquiry-form": true,
      novalidate: true,
    }, [
      el("fieldset", { className: "sh-form__intro" }, [
        el("legend", { className: "sh-eyebrow", "data-content-id": "form.intro.eyebrow", text: f.introduction.eyebrowEn }),
        el("h3", { "data-content-id": "form.intro.headline", text: f.introduction.headlineEn }),
        el("p", { "data-content-id": "form.intro.desc", text: f.introduction.descriptionEn }),
      ]),
      el("fieldset", { className: "sh-form__type" }, [
        el("legend", { text: f.inquiryType.questionEn }),
        el("div", { className: "sh-form__type-grid" }, [
          el("label", { className: "sh-choice" }, [
            el("input", { type: "radio", name: "inquiryType", value: "request-service", required: true }),
            el("span", { className: "sh-choice__title", text: f.inquiryType.options[0].labelEn }),
            el("span", { className: "sh-choice__desc", text: f.inquiryType.options[0].descriptionEn }),
          ]),
          el("label", { className: "sh-choice" }, [
            el("input", { type: "radio", name: "inquiryType", value: "book-call" }),
            el("span", { className: "sh-choice__title", text: f.inquiryType.options[1].labelEn }),
            el("span", { className: "sh-choice__desc", text: f.inquiryType.options[1].descriptionEn }),
          ]),
        ]),
      ]),
      el("fieldset", null, [
        el("legend", { text: "Contact Information — 01" }),
        el("div", { className: "sh-form__grid" }, [
          field("fullName", "Full Name", "text", true, "Your full name"),
          field("businessEmail", "Business Email", "email", true, "name@company.com"),
          field("phoneWhatsapp", "Phone / WhatsApp", "tel", true, "+20..."),
          field("country", "Country", "text", true, "Country"),
        ]),
      ]),
      el("fieldset", null, [
        el("legend", { text: "Business Information — 02" }),
        el("div", { className: "sh-form__grid" }, [
          field("company", "Company / Brand / Project Name", "text", true, "Business or project name"),
          el("label", { className: "sh-field" }, [
            el("span", { html: 'Business Type / Industry <abbr title="required">*</abbr>' }),
            el("select", { name: "businessType", required: true }, [el("option", { value: "", text: "Select" }), ...typeOpts]),
          ]),
          el("label", { className: "sh-field" }, [
            el("span", { html: 'Your Role in the Business <abbr title="required">*</abbr>' }),
            el("select", { name: "role", required: true }, [el("option", { value: "", text: "Select" }), ...roleOpts]),
          ]),
        ]),
      ]),
      el("fieldset", null, [
        el("legend", { text: "Your Inquiry — 03" }),
        el("label", { className: "sh-field" }, [
          el("span", { html: "Service You're Interested In <abbr title=\"required\">*</abbr>" }),
          el("select", { name: "serviceInterest", required: true }, svcOpts),
        ]),
        el("label", { className: "sh-field" }, [
          el("span", { text: "Tell Me About Your Project & Goals" }),
          el("textarea", {
            name: "projectGoals",
            rows: "5",
            placeholder: inq[1].placeholderEn,
          }),
        ]),
      ]),
      el("button", { type: "submit", className: "sh-btn sh-btn--primary sh-btn--block", text: f.submit.labelEn }),
      el("p", { className: "sh-form__privacy", "data-privacy": true, text: f.privacyNotice.textEn }),
    ]);
  }

  function field(name, label, type, required, placeholder) {
    return el("label", { className: "sh-field" }, [
      el("span", {
        html: required ? label + ' <abbr title="required">*</abbr>' : label,
      }),
      el("input", { name, type, required: !!required, placeholder: placeholder || "" }),
    ]);
  }

  window.SohailaRender = { el, logoItems, serviceCard, buildForm };
})();
