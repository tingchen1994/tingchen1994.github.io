/**
 * Interactive controller for Ting Chen (陈挺) Academic Homepage.
 * Zero external runtime dependencies.
 */
(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const ICONS = {
    kidney: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V12"/><path d="M12 12c-1.5-2.5-5-3-7-1s-2 6 1 8 6-1 6-3"/><path d="M12 12c1.5-2.5 5-3 7-1s2 6-1 8-6-1-6-3"/><path d="M9 5a3 3 0 0 1 6 0v3a3 3 0 0 1-6 0V5z"/></svg>`,
    vesicle: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="12" r="4"/><circle cx="17.5" cy="12" r="4"/><line x1="10.5" y1="12" x2="13.5" y2="12"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="6.5" cy="12" r="1.3"/><circle cx="17.5" cy="12" r="1.3"/></svg>`,
    helix: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="M17 6l-2.5-2.5"/><path d="M14 8l-1-1"/><path d="M7 18l2.5 2.5"/><path d="M3.5 14.5l.5.5"/><path d="M20 9.5l-.5-.5"/><path d="M6.5 12.5l1 1"/><path d="M16.5 10.5l1 1"/><path d="M10 16l1.5 1.5"/></svg>`,
    lock: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    award: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    globe: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    chevron: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    sun: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`
  };

  function getInitialLang() {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang === "zh" || urlLang === "en") return urlLang;
    const saved = localStorage.getItem("tc-lang");
    if (saved === "zh" || saved === "en") return saved;
    const browserLang = (navigator.language || "").toLowerCase();
    return browserLang.startsWith("zh") ? "zh" : "en";
  }

  function getInitialTheme() {
    const saved = localStorage.getItem("tc-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  const state = {
    lang: getInitialLang(),
    theme: getInitialTheme(),
    filter: "all",
    query: "",
    openSummaries: new Set()
  };

  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast(DATA.i18n[state.lang].toast.copyFailed);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute(
        "aria-label",
        state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
  }

  function renderStaticI18n() {
    const t = DATA.i18n[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getNested(t, el.getAttribute("data-i18n"));
      if (typeof val === "string") el.textContent = val;
    });

    const searchInput = document.getElementById("pub-search");
    if (searchInput) searchInput.placeholder = t.filters.searchPlaceholder;

    // Brand and Hero Name
    const brandName = document.getElementById("brand-name");
    const heroName = document.getElementById("hero-name");
    const heroAlt = document.getElementById("hero-alt-name");
    if (state.lang === "zh") {
      if (brandName) brandName.textContent = DATA.profile.nameZh;
      if (heroName) heroName.textContent = DATA.profile.nameZh;
      if (heroAlt) heroAlt.textContent = `${DATA.profile.nameEn}, ${DATA.profile.degreeEn}`;
    } else {
      if (brandName) brandName.textContent = DATA.profile.nameEn;
      if (heroName) heroName.textContent = `${DATA.profile.nameEn}, ${DATA.profile.degreeEn}`;
      if (heroAlt) heroAlt.textContent = DATA.profile.nameZh;
    }

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.innerHTML =
        state.lang === "zh"
          ? `<span class="lang-pill">EN</span> / 中`
          : `<span class="lang-pill">中文</span> / EN`;
      langBtn.setAttribute(
        "aria-label",
        state.lang === "zh" ? "Switch language to English" : "切换语言为中文"
      );
    }

    // Hero Metrics
    const metricsEl = document.getElementById("metrics-strip");
    if (metricsEl) {
      metricsEl.innerHTML = t.hero.metrics
        .map(
          (m) => `
          <div class="metric-item">
            <span class="metric-value">${escapeHtml(m.value)}</span>
            <span class="metric-label">${escapeHtml(m.label)}</span>
          </div>`
        )
        .join("");
    }
  }

  function renderResearch() {
    const grid = document.getElementById("research-grid");
    if (!grid) return;
    const isZh = state.lang === "zh";

    grid.innerHTML = DATA.researchAreas
      .map((area) => {
        const title = isZh ? area.titleZh : area.titleEn;
        const desc = isZh ? area.descZh : area.descEn;
        const tags = isZh ? area.tagsZh : area.tagsEn;
        const cta = isZh ? "查看相关论文 →" : "Filter papers →";
        return `
          <article class="research-card reveal visible">
            <div class="research-card-top">
              <span class="research-icon" aria-hidden="true">${ICONS[area.icon] || ""}</span>
              <span class="research-num">${escapeHtml(area.number)}</span>
            </div>
            <h3>${escapeHtml(title)}</h3>
            <p>${escapeHtml(desc)}</p>
            <div class="tag-list">
              ${tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="research-venue">
              <span>${escapeHtml(area.venue)}</span>
              <button type="button" class="research-filter-link" data-jump-filter="${area.category}">${cta}</button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-jump-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-jump-filter");
        state.query = "";
        const searchInput = document.getElementById("pub-search");
        if (searchInput) searchInput.value = "";
        renderFilterTabs();
        renderPublications();
        document.getElementById("publications")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderFilterTabs() {
    const container = document.getElementById("filter-tabs");
    if (!container) return;
    const t = DATA.i18n[state.lang].filters;
    const counts = {
      all: DATA.publications.length,
      first: DATA.publications.filter((p) => p.isFirstGroup).length,
      urology: DATA.publications.filter((p) => p.category === "urology").length,
      cardiac: DATA.publications.filter((p) => p.category === "cardiac").length,
      metabolic: DATA.publications.filter((p) => p.category === "metabolic").length
    };

    const tabs = [
      { key: "all", label: `${t.all} (${counts.all})` },
      { key: "first", label: `${t.first} (${counts.first})` },
      { key: "urology", label: `${t.urology} (${counts.urology})` },
      { key: "cardiac", label: `${t.cardiac} (${counts.cardiac})` },
      { key: "metabolic", label: `${t.metabolic} (${counts.metabolic})` }
    ];

    container.innerHTML = tabs
      .map(
        (tab) => `
        <button type="button" class="filter-pill ${state.filter === tab.key ? "active" : ""}" data-filter="${tab.key}">
          ${escapeHtml(tab.label)}
        </button>`
      )
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-filter");
        renderFilterTabs();
        renderPublications();
      });
    });
  }

  function formatAuthors(authors) {
    return authors
      .map((a) => {
        let suffix = "";
        if (a.eq) suffix += "<sup>#</sup>";
        if (a.corr) suffix += "<sup>*</sup>";
        const safe = escapeHtml(a.name);
        return a.me ? `<span class="author-me">${safe}</span>${suffix}` : `${safe}${suffix}`;
      })
      .join(", ");
  }

  function renderPublications() {
    const listEl = document.getElementById("pub-list");
    const countEl = document.getElementById("pub-count-bar");
    if (!listEl) return;

    const isZh = state.lang === "zh";
    const t = DATA.i18n[state.lang];
    const q = state.query.trim().toLowerCase();

    const filtered = DATA.publications.filter((pub) => {
      if (state.filter === "first" && !pub.isFirstGroup) return false;
      if (["urology", "cardiac", "metabolic"].includes(state.filter) && pub.category !== state.filter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        pub.titleEn,
        pub.titleZh,
        pub.journalEn,
        pub.journalZh,
        String(pub.year),
        pub.doi,
        pub.summaryEn,
        pub.summaryZh,
        ...pub.authorsEn.map((a) => a.name),
        ...pub.authorsZh.map((a) => a.name)
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (countEl) {
      countEl.textContent = t.filters.showing
        .replace("{shown}", filtered.length)
        .replace("{total}", DATA.publications.length);
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="pub-empty">
          <p>${escapeHtml(t.filters.empty)}</p>
          <button type="button" class="btn btn-secondary" id="reset-pub-filters">${escapeHtml(t.filters.reset)}</button>
        </div>
      `;
      document.getElementById("reset-pub-filters")?.addEventListener("click", () => {
        state.filter = "all";
        state.query = "";
        const searchInput = document.getElementById("pub-search");
        if (searchInput) searchInput.value = "";
        renderFilterTabs();
        renderPublications();
      });
      return;
    }

    listEl.innerHTML = filtered
      .map((pub) => {
        const title = isZh ? pub.titleZh : pub.titleEn;
        const journal = isZh ? pub.journalZh : pub.journalEn;
        const authors = isZh ? pub.authorsZh : pub.authorsEn;
        const summary = isZh ? pub.summaryZh : pub.summaryEn;
        const doiUrl = `https://doi.org/${pub.doi}`;
        const isOpen = state.openSummaries.has(pub.id);

        let roleBadgeClass = "badge-coauthor";
        let roleLabel = t.pubActions.coAuthor;
        if (pub.role === "first") {
          roleBadgeClass = "badge-first";
          roleLabel = t.pubActions.firstAuthor;
        } else if (pub.role === "cofirst") {
          roleBadgeClass = "badge-first";
          roleLabel = t.pubActions.coFirstAuthor;
        }

        const indexLabel = pub.langTag === "sci" ? t.pubActions.sci : t.pubActions.chineseCore;

        return `
          <article class="pub-card" data-pub-id="${pub.id}">
            <div class="pub-meta-row">
              <span class="badge badge-year">${pub.year}</span>
              <span class="badge ${roleBadgeClass}">${escapeHtml(roleLabel)}</span>
              ${pub.isReview ? `<span class="badge badge-review">${escapeHtml(t.pubActions.review)}</span>` : ""}
              <span class="badge badge-index">${escapeHtml(indexLabel)}</span>
            </div>
            <h3 class="pub-title">
              <a href="${doiUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(title)}</a>
            </h3>
            <p class="pub-authors">${formatAuthors(authors)}</p>
            <p class="pub-venue">
              <em>${escapeHtml(journal)}</em>, ${escapeHtml(pub.citation)}
              <span class="doi-text">DOI: ${escapeHtml(pub.doi)}</span>
            </p>
            <div class="pub-actions">
              <a class="pub-action-btn primary-link" href="${doiUrl}" target="_blank" rel="noopener noreferrer">
                ${ICONS.external}
                <span>${escapeHtml(t.pubActions.doi)}</span>
              </a>
              <button type="button" class="pub-action-btn" data-toggle-summary="${pub.id}" aria-expanded="${isOpen}">
                ${ICONS.chevron}
                <span>${escapeHtml(isOpen ? t.pubActions.summaryHide : t.pubActions.summaryShow)}</span>
              </button>
              <button type="button" class="pub-action-btn" data-copy-bib="${pub.id}">
                ${ICONS.copy}
                <span>${escapeHtml(t.pubActions.bibtex)}</span>
              </button>
            </div>
            <div class="pub-summary ${isOpen ? "open" : ""}" id="summary-${pub.id}">
              ${escapeHtml(summary)}
            </div>
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-toggle-summary]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-summary");
        if (state.openSummaries.has(id)) {
          state.openSummaries.delete(id);
        } else {
          state.openSummaries.add(id);
        }
        renderPublications();
      });
    });

    listEl.querySelectorAll("[data-copy-bib]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-copy-bib");
        const pub = DATA.publications.find((p) => p.id === id);
        if (pub) copyText(pub.bibtex, DATA.i18n[state.lang].toast.bibtexCopied);
      });
    });
  }

  function renderFunding() {
    const grid = document.getElementById("funding-grid");
    if (!grid) return;
    const isZh = state.lang === "zh";

    grid.innerHTML = DATA.funding
      .map((item) => {
        const badge = isZh ? item.badgeZh : item.badgeEn;
        const title = isZh ? item.titleZh : item.titleEn;
        const role = isZh ? item.roleZh : item.roleEn;
        const meta = isZh ? item.metaZh : item.metaEn;
        const featuredClass = item.type === "grant" ? "featured" : "";
        const noteIcon = item.confidential ? ICONS.lock : ICONS.globe;

        const noteHtml = meta
          ? `<div class="funding-note">
              ${noteIcon}
              <span>${escapeHtml(meta)}</span>
            </div>`
          : "";

        return `
          <article class="funding-card ${featuredClass}">
            <span class="funding-badge">
              ${item.type === "grant" ? ICONS.award : ICONS.globe}
              <span>${escapeHtml(badge)}</span>
            </span>
            <h3>${escapeHtml(title)}</h3>
            <p class="funding-role">${escapeHtml(role)}</p>
            ${noteHtml}
          </article>
        `;
      })
      .join("");
  }

  function renderExperience() {
    const apptEl = document.getElementById("appointments-timeline");
    const eduEl = document.getElementById("education-timeline");
    const isZh = state.lang === "zh";

    if (apptEl) {
      apptEl.innerHTML = DATA.appointments
        .map(
          (item) => `
          <div class="timeline-item ${item.current ? "is-current" : ""}">
            <span class="timeline-period">${escapeHtml(isZh ? item.periodZh : item.periodEn)}</span>
            <h4 class="timeline-role">${escapeHtml(isZh ? item.roleZh : item.roleEn)}</h4>
            <p class="timeline-org">${escapeHtml(isZh ? item.orgZh : item.orgEn)}</p>
            <p class="timeline-detail">${escapeHtml(isZh ? item.detailZh : item.detailEn)}</p>
          </div>`
        )
        .join("");
    }

    if (eduEl) {
      eduEl.innerHTML = DATA.education
        .map((item) => {
          const sub = item.subEntry
            ? `
            <div class="timeline-sub">
              <span class="timeline-period">${escapeHtml(isZh ? item.subEntry.periodZh : item.subEntry.periodEn)}</span>
              <p class="timeline-sub-title">${escapeHtml(isZh ? item.subEntry.titleZh : item.subEntry.titleEn)}</p>
              <p class="timeline-sub-org">${escapeHtml(isZh ? item.subEntry.orgZh : item.subEntry.orgEn)}</p>
            </div>`
            : "";
          return `
            <div class="timeline-item">
              <span class="timeline-period">${escapeHtml(isZh ? item.periodZh : item.periodEn)}</span>
              <h4 class="timeline-role">${escapeHtml(isZh ? item.degreeZh : item.degreeEn)}</h4>
              <p class="timeline-org">${escapeHtml(isZh ? item.orgZh : item.orgEn)}</p>
              <p class="timeline-detail">${escapeHtml(isZh ? item.detailZh : item.detailEn)}</p>
              ${sub}
            </div>`;
        })
        .join("");
    }
  }

  function renderAll() {
    renderStaticI18n();
    renderResearch();
    renderFilterTabs();
    renderPublications();
    renderFunding();
    renderExperience();
  }

  function initInteractions() {
    // Language toggle
    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      state.lang = state.lang === "zh" ? "en" : "zh";
      localStorage.setItem("tc-lang", state.lang);
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", state.lang);
        window.history.replaceState({}, "", url.toString());
      }
      renderAll();
    });

    // Theme toggle
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("tc-theme", state.theme);
      applyTheme();
    });

    // Search publications
    document.getElementById("pub-search")?.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderPublications();
    });

    // Copy email buttons
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(DATA.profile.email, DATA.i18n[state.lang].toast.emailCopied);
      });
    });

    // Mobile nav drawer
    const menuBtn = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const open = mobileNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Active section scroll spy
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }

    // Gentle reveal on scroll
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const revObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px 100px 0px", threshold: 0.01 }
      );
      reveals.forEach((el) => revObs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    renderAll();
    initInteractions();
  });
})();
